export const website = "https://newdawntransport.co.uk"
export const businessName = "New Dawn Transport"
export const businessLocality = "Portsmouth"

export const siteTitle = `${businessName} | Taxi and minibus hire in Portsmouth and the south coast`
export const siteDescription =
  "Taxis and minibus hire with a driver in Portsmouth and across the south coast. Minibus for up to 17 passengers, wheelchair accessible."

export const brandColors = {
  lilac: "#e3d7f3",
  lilacDeep: "#d9caef",
  ink: "#2a1840",
  soft: "#55436d",
  gold: "#7d5311",
  cream: "#f3e2bd",
  plum: "#43285f",
  sunLight: "#ffbe14",
  sun: "#ff9a1a",
  sunDeep: "#ff7a1a",
  error: "#b5000f",
  success: "#00662b",
}

export const sectionIds = {
  services: "services",
  quote: "quote",
  questions: "questions",
} as const

export const navLinks = [
  { sectionId: sectionIds.services, label: "Services" },
  { sectionId: sectionIds.questions, label: "Questions" },
  { sectionId: sectionIds.quote, label: "Request a quote" },
]
