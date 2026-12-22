import { validate as isValidEmail } from "email-validator"

import {
  journeyOptions,
  quoteFormRules,
  vehicleOptions,
} from "@/components/QuoteForm/QuoteForm.const"
import type {
  QuoteInputs,
  QuoteResponse,
} from "@/components/QuoteForm/QuoteForm.models"
import {
  isLocation,
  isPassengerCount,
  isQuoteDate,
} from "@/components/QuoteForm/QuoteForm.utils"
import { businessName } from "@/globals/globals.const"

import { quoteErrors, type QuoteErrorKey } from "./quote.const"

type QuoteErrorOptions = {
  key: QuoteErrorKey
  logMessage?: string
}

// key selects the response sent to the browser; logMessage only goes to the server log
class QuoteError extends Error {
  key: QuoteErrorKey
  isLogged: boolean

  constructor({ key, logMessage }: QuoteErrorOptions) {
    super(logMessage ?? key)

    this.name = "QuoteError"
    this.key = key
    this.isLogged = logMessage !== undefined
  }
}

export const getErrorResponse = (error: unknown) => {
  const isQuoteError = error instanceof QuoteError

  if (!isQuoteError || error.isLogged) {
    console.error("[quote]", error)
  }

  const { status, message } =
    quoteErrors[isQuoteError ? error.key : "sendFailed"]

  return Response.json({ message } satisfies QuoteResponse, { status })
}

type RateWindow = {
  count: number
  resetAt: number
}

// Kept in memory: each server process has its own counters
const rateWindows = new Map<string, RateWindow>()

type AssertNotRateLimitedOptions = {
  key: string
  limit: { max: number; windowMs: number }
  logMessage?: string
}

export const assertNotRateLimited = ({
  key,
  limit: { max, windowMs },
  logMessage,
}: AssertNotRateLimitedOptions) => {
  const now = Date.now()

  for (const [windowKey, { resetAt }] of rateWindows) {
    if (resetAt <= now) {
      rateWindows.delete(windowKey)
    }
  }

  const { count, resetAt } = rateWindows.get(key) ?? {
    count: 0,
    resetAt: now + windowMs,
  }

  if (count >= max) {
    throw new QuoteError({ key: "tooManyRequests", logMessage })
  }

  rateWindows.set(key, { count: count + 1, resetAt })
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value)

const readJson = async (request: Request): Promise<unknown> => {
  try {
    return await request.json()
  } catch {
    throw new QuoteError({ key: "invalidData" })
  }
}

type QuotePayload = Omit<QuoteInputs, "website">

export const parseQuotePayload = async (
  request: Request
): Promise<QuotePayload> => {
  const body = await readJson(request)

  if (!isRecord(body)) {
    throw new QuoteError({ key: "invalidData" })
  }

  const { date, passengers, pickUp, destination, email, message, website } =
    body
  const vehicle = vehicleOptions.find(option => option === body.vehicle)
  const journey = journeyOptions.find(option => option === body.journey)

  const isEmailValid = typeof email === "string" && isValidEmail(email)

  const isMessageValid =
    typeof message === "string" &&
    message.length <= quoteFormRules.message.maxLength

  const isHoneypotEmpty = website === ""

  if (
    !vehicle ||
    !isQuoteDate(date) ||
    !isPassengerCount(passengers) ||
    !isLocation(pickUp) ||
    !isLocation(destination) ||
    !journey ||
    !isEmailValid ||
    !isMessageValid ||
    !isHoneypotEmpty
  ) {
    throw new QuoteError({ key: "invalidData" })
  }

  return {
    vehicle,
    date,
    passengers,
    pickUp,
    destination,
    journey,
    email,
    message,
  }
}

const emailDateFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
})

export const sendQuoteEmail = async ({
  vehicle,
  date,
  passengers,
  pickUp,
  destination,
  journey,
  email,
  message,
}: QuotePayload) => {
  const apiKey = process.env.RESEND_API_KEY
  const recipient = process.env.CONTACT_FORM_RECIPIENT

  if (!apiKey || !recipient) {
    throw new QuoteError({
      key: "sendFailed",
      logMessage: "RESEND_API_KEY or CONTACT_FORM_RECIPIENT is not set",
    })
  }

  const formattedDate = emailDateFormat.format(new Date(date))

  const text = [
    "New quote request from newdawntransport.co.uk",
    "",
    `Vehicle: ${vehicle}`,
    `Date: ${formattedDate}`,
    `Passengers: ${passengers}`,
    `Pick-up: ${pickUp}`,
    `Destination: ${destination}`,
    `Journey: ${journey}`,
    `Email: ${email}`,
    "",
    "Message:",
    message.trim() || "None",
  ].join("\n")

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "User-Agent": "new-dawn-transport-website",
    },
    body: JSON.stringify({
      from: `${businessName} <noreply@newdawntransport.co.uk>`,
      to: recipient,
      reply_to: email,
      subject: `Quote request: ${vehicle}, ${formattedDate}`,
      text,
    }),
    signal: AbortSignal.timeout(10 * 1000),
  })

  if (!response.ok) {
    throw new QuoteError({
      key: "sendFailed",
      logMessage: `Resend responded with ${response.status}: ${await response.text()}`,
    })
  }
}
