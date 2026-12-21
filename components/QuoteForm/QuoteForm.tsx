"use client"

import { useState, type ReactNode } from "react"

import { QuoteFormDatePicker } from "./QuoteFormDatePicker"
import { QuoteFormSelect } from "./QuoteFormSelect"

const vehicleOptions = ["Taxi", "Minibus", "Not sure yet"] as const
const journeyOptions = [
  "One way",
  "Return",
  "Return, with the driver waiting",
] as const

type Vehicle = (typeof vehicleOptions)[number]
type Journey = (typeof journeyOptions)[number]

type QuoteFormFieldProps = {
  id: string
  label: string
  children: ReactNode
}

const QuoteFormField = ({ id, label, children }: QuoteFormFieldProps) => (
  <div className="flex flex-col gap-[.35rem]">
    <label htmlFor={id}>{label}</label>
    {children}
  </div>
)

export const QuoteForm = () => {
  const [vehicle, setVehicle] = useState<Vehicle>(vehicleOptions[0])
  const [date, setDate] = useState<Date>()
  const [journey, setJourney] = useState<Journey>(journeyOptions[0])

  return (
    <form noValidate>
      <div className="grid grid-cols-1 gap-x-8 gap-y-[1.6rem] sm:grid-cols-2">
        <QuoteFormSelect
          label="Vehicle"
          options={vehicleOptions}
          value={vehicle}
          onChange={setVehicle}
        />

        <QuoteFormDatePicker
          label="Date"
          value={date}
          onChange={setDate}
        />

        <QuoteFormField
          id="quote-passengers"
          label="Passengers"
        >
          <input
            id="quote-passengers"
            name="passengers"
            type="number"
            min={1}
            max={17}
            inputMode="numeric"
            placeholder="1 to 17"
            className="form-control"
          />
        </QuoteFormField>

        <QuoteFormField
          id="quote-pick-up"
          label="Pick-up"
        >
          <input
            id="quote-pick-up"
            name="pickUp"
            type="text"
            placeholder="Town or postcode"
            autoComplete="off"
            className="form-control"
          />
        </QuoteFormField>

        <QuoteFormField
          id="quote-destination"
          label="Destination"
        >
          <input
            id="quote-destination"
            name="destination"
            type="text"
            placeholder="Venue, airport or town"
            autoComplete="off"
            className="form-control"
          />
        </QuoteFormField>

        <QuoteFormSelect
          label="Journey"
          options={journeyOptions}
          value={journey}
          onChange={setJourney}
        />
      </div>

      <div className="mt-[2.2rem] flex flex-wrap items-center gap-[1.4rem]">
        <button
          type="submit"
          className="btn-solid"
        >
          Send request
        </button>
        <p className="text-[.88rem] font-light text-soft">
          Opens your email app with these details filled in.
        </p>
      </div>
    </form>
  )
}
