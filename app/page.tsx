import type { Metadata } from "next"
import Link from "next/link"
import type { Graph } from "schema-dts"

import { QuoteForm } from "@/components/QuoteForm/QuoteForm"
import { SunMark } from "@/components/SunMark"
import {
  businessLocality,
  businessName,
  sectionIds,
  siteDescription,
  website,
} from "@/globals/globals.const"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
}

const services = [
  {
    title: "Taxis",
    description:
      "Local journeys, station and airport runs, and nights out when there are just a few of you.",
  },
  {
    title: "Weddings",
    description:
      "Guests from the ceremony to the reception, and home at the end of the night.",
  },
  {
    title: "Family occasions",
    description:
      "Christenings, anniversaries and get-togethers, with everyone travelling together.",
  },
  {
    title: "Corporate travel",
    description:
      "Staff transfers, client visits and team events. We can invoice your business.",
  },
  {
    title: "Airports, ports and stations",
    description:
      "To and from your flight, ferry or train, with room for everyone’s luggage.",
  },
  {
    title: "Group days out",
    description:
      "Match days, evenings out and club trips for friends, families and teams.",
  },
]

const questions = [
  {
    question: "How many passengers can travel?",
    answer:
      "Up to 17 in the minibus. For smaller groups we also run taxis. If you’re close to 17, mention any large luggage or equipment so we can make sure everything fits.",
  },
  {
    question: "Is the minibus wheelchair accessible?",
    answer:
      "Yes. Tell us how many wheelchair users are travelling when you get in touch.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "We’re based in Portsmouth and cover the south coast. For longer journeys, send us the details and we’ll let you know.",
  },
  {
    question: "How does booking work?",
    answer:
      "Send us your journey details and we’ll reply with a price. To book, accept the quote and pay a deposit to hold the date.",
  },
  {
    question: "How far ahead should I book?",
    answer:
      "As early as you can for weddings and summer weekends. For anything else, it’s worth asking even at short notice.",
  },
  {
    question: "Can the driver wait for us?",
    answer:
      "Yes, choose “Return, with the driver waiting” on the quote form and tell us roughly how long.",
  },
]

const businessId = `${website}/#business`

const jsonLd: Graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${website}/#website`,
      name: businessName,
      url: website,
      inLanguage: "en-GB",
      publisher: { "@id": businessId },
    },
    {
      "@type": "LocalBusiness",
      "@id": businessId,
      name: businessName,
      description: siteDescription,
      url: website,
      image: `${website}/opengraph-image`,
      address: {
        "@type": "PostalAddress",
        addressLocality: businessLocality,
        addressCountry: "GB",
      },
      areaServed: [
        { "@type": "City", name: businessLocality },
        { "@type": "Place", name: "South coast of England" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Taxi and minibus hire",
        itemListElement: services.map(({ title, description }) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: title, description },
        })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: questions.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
}

export default function Home() {
  return (
    <main>
      <section className="pt-[clamp(3rem,7vw,5.5rem)]">
        <div className="page-wrap grid grid-cols-1 items-stretch gap-[clamp(2rem,5vw,4.5rem)] md:grid-cols-[1.45fr_1fr]">
          <div>
            <p className="flex items-center gap-[.6rem] font-serif text-[clamp(1.2rem,1.8vw,1.45rem)] text-gold italic">
              <SunMark
                gradientId="sun-kicker"
                width={30}
                className="shrink-0"
              />
              Portsmouth and the south coast
            </p>

            <h1 className="mt-[.6rem] text-display">
              Everyone arrives together.
            </h1>

            <p className="mt-[1.8rem] mb-[2.2rem] max-w-[30em] text-[clamp(1.08rem,1.5vw,1.22rem)] font-light text-soft">
              Taxis and minibus hire with a professional driver, for airport
              runs, weddings, work trips and group days out.
            </p>

            <div className="flex flex-col gap-[.9rem] sm:flex-row sm:flex-wrap">
              <Link
                href={`#${sectionIds.quote}`}
                className="btn-solid"
              >
                Request a quote
              </Link>
              <Link
                href={`#${sectionIds.services}`}
                className="btn"
              >
                Our services
              </Link>
            </div>
          </div>

          <div className="flex flex-col border-t border-ink/20 sm:grid sm:grid-cols-[auto_1fr] sm:gap-x-8 md:flex md:border-t-0 md:border-l md:pl-[clamp(1.5rem,3.5vw,3rem)]">
            <div className="border-b border-ink/20 py-[1.4rem] sm:row-span-2 sm:border-r sm:border-b-0 sm:pr-8 md:border-r-0 md:border-b md:pt-0 md:pr-0 md:pb-[1.6rem]">
              <div className="font-serif text-figure">17</div>
              <p className="mt-[.45rem] text-[.98rem] font-light text-soft">
                passengers in our minibus, with one driver.
              </p>
            </div>

            <div className="border-b border-ink/20 py-[1.4rem] md:py-[1.6rem]">
              <h2 className="text-[clamp(1.8rem,2.6vw,2.3rem)]">
                Wheelchair accessible
              </h2>
              <p className="mt-[.45rem] text-[.98rem] font-light text-soft">
                Tell us who’s travelling and we’ll plan around them.
              </p>
            </div>

            <div className="py-[1.4rem] md:py-[1.6rem]">
              <h2 className="text-[clamp(1.8rem,2.6vw,2.3rem)]">Price first</h2>
              <p className="mt-[.45rem] text-[.98rem] font-light text-soft">
                You get a quote before anything is booked.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id={sectionIds.services}
        className="mt-[clamp(3.5rem,7vw,5.5rem)] border-t border-ink"
      >
        <div className="page-wrap">
          <div className="flex flex-wrap items-baseline justify-between gap-8 pt-[1.4rem] pb-[2.4rem]">
            <h2 className="text-section">What we do</h2>
            <p className="max-w-[26em] font-light text-soft">
              A taxi when there are just a few of you, or a minibus for the
              whole group, always with a professional driver.
            </p>
          </div>

          <ul className="grid grid-cols-1 border-t border-ink/20 sm:grid-cols-2 md:grid-cols-3">
            {services.map(({ title, description }) => (
              <li
                key={title}
                className="border-b border-ink/20 pt-[1.8rem] pb-[2.2rem] sm:border-l sm:px-[clamp(1.2rem,2.5vw,2rem)] sm:max-md:odd:border-l-0 sm:max-md:odd:pl-0 md:nth-[3n+1]:border-l-0 md:nth-[3n+1]:pl-0"
              >
                <h3 className="text-[clamp(1.7rem,2.4vw,2.1rem)]">{title}</h3>
                <p className="mt-[.7rem] font-light text-soft">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id={sectionIds.quote}
        className="mt-[clamp(4rem,8vw,6rem)] border-y border-ink bg-lilac-deep py-[clamp(3.5rem,7vw,5.5rem)]"
      >
        <div className="page-wrap grid grid-cols-1 items-start gap-[clamp(2rem,6vw,5rem)] md:grid-cols-[.85fr_1.15fr]">
          <div>
            <h2 className="text-section">Request a quote</h2>
            <p className="mt-[1.2rem] max-w-[22em] font-light text-soft first-letter:float-left first-letter:pt-[.08em] first-letter:pr-[.12em] first-letter:font-serif first-letter:text-[4.2em] first-letter:leading-[.8] first-letter:font-normal first-letter:text-ink">
              Tell us the date, where you’re going and how many are travelling,
              and we’ll reply with a price.
            </p>
          </div>

          <QuoteForm />
        </div>
      </section>

      <section
        id={sectionIds.questions}
        className="py-[clamp(4rem,8vw,6rem)]"
      >
        <div className="page-wrap">
          <div className="flex flex-wrap items-baseline justify-between gap-8 pb-[2.4rem]">
            <h2 className="text-section">Questions</h2>
            <p className="max-w-[26em] font-light text-soft">
              Anything else, just ask when you{" "}
              <Link
                href={`#${sectionIds.quote}`}
                className="underline"
              >
                request a quote
              </Link>
              .
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-x-[clamp(2rem,5vw,4rem)] border-t border-ink/20 sm:grid-cols-2">
            {questions.map(({ question, answer }) => (
              <li
                key={question}
                className="border-b border-ink/20 py-[1.7rem]"
              >
                <h3 className="text-[clamp(1.4rem,2vw,1.65rem)] leading-[1.15]">
                  {question}
                </h3>
                <p className="mt-[.55rem] font-light text-soft">{answer}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  )
}
