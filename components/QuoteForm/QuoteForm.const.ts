export const vehicleOptions = ["Taxi", "Minibus", "Not sure yet"] as const
export const journeyOptions = [
  "One way",
  "Return",
  "Return, with the driver waiting",
] as const

export const quoteFormRules = {
  passengers: { min: 1, max: 17 },
  location: { maxLength: 100 },
  message: { maxLength: 2000 },
}

export const quoteFieldErrors = {
  date: "Choose a date, today or later.",
  passengers: `Enter a whole number from ${quoteFormRules.passengers.min} to ${quoteFormRules.passengers.max}.`,
  pickUp: "Enter a pick-up town or postcode.",
  destination: "Enter a destination.",
  email: "Enter a valid email address.",
}
