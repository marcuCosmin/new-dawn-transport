"use client"

import { validate as isValidEmail } from "email-validator"
import { useState, type ReactNode } from "react"
import { useController, useForm, type SubmitHandler } from "react-hook-form"

import {
  journeyOptions,
  quoteFieldErrors,
  quoteFormRules,
  vehicleOptions,
} from "./QuoteForm.const"
import type { QuoteInputs } from "./QuoteForm.models"
import {
  isLocation,
  isPassengerCount,
  isQuoteDate,
  sendQuoteRequest,
  toIsoDate,
} from "./QuoteForm.utils"
import { QuoteFormDatePicker } from "./QuoteFormDatePicker"
import { QuoteFormError } from "./QuoteFormError"
import { QuoteFormSelect } from "./QuoteFormSelect"

type QuoteFormFieldProps = {
  id: string
  label: string
  error?: string
  className?: string
  children: ReactNode
}

const QuoteFormField = ({
  id,
  label,
  error,
  className = "",
  children,
}: QuoteFormFieldProps) => (
  <div className={`flex flex-col gap-[.35rem] ${className}`}>
    <label htmlFor={id}>{label}</label>
    {children}
    <QuoteFormError
      id={`${id}-error`}
      message={error}
    />
  </div>
)

export const QuoteForm = () => {
  const {
    control,
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<QuoteInputs>({
    defaultValues: {
      vehicle: vehicleOptions[0],
      date: "",
      pickUp: "",
      destination: "",
      journey: journeyOptions[0],
      email: "",
      message: "",
      website: "",
    },
  })
  const { field: vehicleField } = useController({ control, name: "vehicle" })
  const {
    field: { ref: dateRef, value: date, onChange: setDate },
  } = useController({
    control,
    name: "date",
    rules: { validate: isQuoteDate },
  })
  const { field: journeyField } = useController({ control, name: "journey" })

  const [successMessage, setSuccessMessage] = useState<string>()

  const clearSuccessMessage = () => setSuccessMessage(undefined)

  const onSubmit: SubmitHandler<QuoteInputs> = async inputs => {
    clearSuccessMessage()

    try {
      const { isSuccess, message } = await sendQuoteRequest(inputs)

      if (!isSuccess) {
        setError("root", { message })
        return
      }

      reset()
      setSuccessMessage(message)
    } catch {
      setError("root", {
        message: "Something went wrong. Please try again later.",
      })
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit, clearSuccessMessage)}
      className="relative"
    >
      <div className="grid grid-cols-1 gap-x-8 gap-y-[1.6rem] sm:grid-cols-2">
        <QuoteFormSelect
          label="Vehicle"
          options={vehicleOptions}
          value={vehicleField.value}
          onChange={vehicleField.onChange}
        />

        <QuoteFormDatePicker
          ref={dateRef}
          label="Date"
          value={date ? new Date(`${date}T00:00`) : undefined}
          onChange={newDate => setDate(toIsoDate(newDate))}
          error={errors.date && quoteFieldErrors.date}
        />

        <QuoteFormField
          id="quote-passengers"
          label="Passengers"
          error={errors.passengers && quoteFieldErrors.passengers}
        >
          <input
            {...register("passengers", {
              valueAsNumber: true,
              validate: isPassengerCount,
            })}
            id="quote-passengers"
            type="number"
            min={quoteFormRules.passengers.min}
            max={quoteFormRules.passengers.max}
            inputMode="numeric"
            placeholder="1 to 17"
            aria-invalid={!!errors.passengers}
            aria-describedby="quote-passengers-error"
            className="form-control"
          />
        </QuoteFormField>

        <QuoteFormField
          id="quote-pick-up"
          label="Pick-up"
          error={errors.pickUp && quoteFieldErrors.pickUp}
        >
          <input
            {...register("pickUp", { validate: isLocation })}
            id="quote-pick-up"
            type="text"
            maxLength={quoteFormRules.location.maxLength}
            placeholder="Town or postcode"
            autoComplete="off"
            aria-invalid={!!errors.pickUp}
            aria-describedby="quote-pick-up-error"
            className="form-control"
          />
        </QuoteFormField>

        <QuoteFormField
          id="quote-destination"
          label="Destination"
          error={errors.destination && quoteFieldErrors.destination}
        >
          <input
            {...register("destination", { validate: isLocation })}
            id="quote-destination"
            type="text"
            maxLength={quoteFormRules.location.maxLength}
            placeholder="Venue, airport or town"
            autoComplete="off"
            aria-invalid={!!errors.destination}
            aria-describedby="quote-destination-error"
            className="form-control"
          />
        </QuoteFormField>

        <QuoteFormSelect
          label="Journey"
          options={journeyOptions}
          value={journeyField.value}
          onChange={journeyField.onChange}
        />

        <QuoteFormField
          id="quote-email"
          label="Email"
          error={errors.email && quoteFieldErrors.email}
          className="col-span-full"
        >
          <input
            {...register("email", { validate: isValidEmail })}
            id="quote-email"
            type="email"
            placeholder="Where we’ll send your price"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby="quote-email-error"
            className="form-control"
          />
        </QuoteFormField>

        <QuoteFormField
          id="quote-message"
          label="Message (optional)"
          className="col-span-full"
        >
          <textarea
            {...register("message")}
            id="quote-message"
            rows={3}
            maxLength={quoteFormRules.message.maxLength}
            placeholder="Luggage, wheelchair users, waiting time"
            className="form-control resize-none"
          />
        </QuoteFormField>
      </div>

      {/* Honeypot: people never see it, bots fill it in and the server rejects them */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px]"
      >
        <input
          {...register("website")}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="mt-[2.2rem] flex flex-wrap items-center gap-[1.4rem]">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-solid disabled:pointer-events-none disabled:opacity-60"
        >
          {isSubmitting ? "Sending…" : "Send request"}
        </button>
        <p className="text-[.88rem] font-light text-soft">
          We’ll reply by email with a price.
        </p>
      </div>

      <p
        role="alert"
        className="mt-[1.2rem] text-error empty:hidden"
      >
        {errors.root?.message}
      </p>
      <p
        role="status"
        className="mt-[1.2rem] text-success empty:hidden"
      >
        {successMessage}
      </p>
    </form>
  )
}
