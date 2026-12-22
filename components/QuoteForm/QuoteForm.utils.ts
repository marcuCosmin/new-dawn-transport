import { quoteFormRules } from "./QuoteForm.const"
import type { QuoteInputs, QuoteResponse } from "./QuoteForm.models"

// The Swedish locale formats dates as YYYY-MM-DD
const isoDateFormat = new Intl.DateTimeFormat("sv-SE")
const ukIsoDateFormat = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/London",
})

export const toIsoDate = (date: Date) => isoDateFormat.format(date)

export const isQuoteDate = (value: unknown): value is string => {
  if (typeof value !== "string") {
    return false
  }

  const date = new Date(`${value}T00:00:00Z`)

  if (Number.isNaN(date.getTime())) {
    return false
  }

  // Dates like 2027-02-31 parse, but roll over to the next month
  const isRealDate = date.toISOString().slice(0, 10) === value

  return isRealDate && value >= ukIsoDateFormat.format(new Date())
}

export const isPassengerCount = (value: unknown): value is number =>
  typeof value === "number" &&
  Number.isInteger(value) &&
  value >= quoteFormRules.passengers.min &&
  value <= quoteFormRules.passengers.max

export const isLocation = (value: unknown): value is string =>
  typeof value === "string" &&
  value.trim() !== "" &&
  value.length <= quoteFormRules.location.maxLength

export const sendQuoteRequest = async (inputs: QuoteInputs) => {
  const response = await fetch("/api/quote", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(inputs),
  })

  const { message }: QuoteResponse = await response.json()

  return { isSuccess: response.ok, message }
}
