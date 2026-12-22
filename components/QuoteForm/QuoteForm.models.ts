import type { journeyOptions, vehicleOptions } from "./QuoteForm.const"

export type Vehicle = (typeof vehicleOptions)[number]
export type Journey = (typeof journeyOptions)[number]

export type QuoteInputs = {
  vehicle: Vehicle
  date: string
  passengers: number
  pickUp: string
  destination: string
  journey: Journey
  email: string
  message: string
  website: string
}

export type QuoteResponse = {
  message: string
}
