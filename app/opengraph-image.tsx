import { ImageResponse } from "next/og"

import { SunMark } from "@/components/SunMark"
import { brandColors, businessName } from "@/globals/globals.const"

export const alt = `${businessName}, taxi and minibus hire in Portsmouth and the south coast`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const headline = "Everyone arrives together."
const subline = "Taxi and minibus hire in Portsmouth and the south coast"

type LoadGoogleFontProps = {
  family: string
  text: string
}

const loadGoogleFont = async ({ family, text }: LoadGoogleFontProps) => {
  const cssResponse = await fetch(
    `https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`
  )
  const css = await cssResponse.text()
  const fontUrl = css.match(
    /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/
  )?.[1]

  if (!fontUrl) {
    throw new Error(`Google Fonts returned no TrueType file for ${family}`)
  }

  const fontResponse = await fetch(fontUrl)

  if (!fontResponse.ok) {
    throw new Error(
      `Google Fonts responded with ${fontResponse.status} for ${family}`
    )
  }

  return fontResponse.arrayBuffer()
}

const [frauncesRegular, frauncesMedium, dmSansRegular, dmSansSemiBold] =
  await Promise.all([
    loadGoogleFont({ family: "Fraunces:opsz,wght@144,400", text: headline }),
    loadGoogleFont({ family: "Fraunces:opsz,wght@72,500", text: "New Dawn" }),
    loadGoogleFont({ family: "DM+Sans:opsz,wght@32,400", text: subline }),
    loadGoogleFont({ family: "DM+Sans:opsz,wght@24,600", text: "Transport" }),
  ])

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "72px 80px 86px",
        background: brandColors.lilac,
        color: brandColors.ink,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <SunMark
          gradientId="sun"
          width={96}
        />
        <div
          style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}
        >
          <div
            style={{
              fontFamily: "Fraunces",
              fontWeight: 500,
              fontSize: 52,
              letterSpacing: -1.3,
            }}
          >
            New Dawn
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: "DM Sans",
              fontWeight: 600,
              fontSize: 25,
              letterSpacing: 9.5,
              color: brandColors.gold,
            }}
          >
            Transport
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontFamily: "Fraunces",
            fontSize: 120,
            lineHeight: 0.92,
            letterSpacing: -4.2,
          }}
        >
          {headline}
        </div>
        <div
          style={{
            marginTop: 32,
            fontFamily: "DM Sans",
            fontSize: 36,
            color: brandColors.soft,
          }}
        >
          {subline}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 14,
          backgroundImage: `linear-gradient(90deg, ${brandColors.sunLight}, ${brandColors.sun} 45%, ${brandColors.sunDeep} 70%, ${brandColors.ink})`,
        }}
      />
    </div>,
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: frauncesRegular, weight: 400 },
        { name: "Fraunces", data: frauncesMedium, weight: 500 },
        { name: "DM Sans", data: dmSansRegular, weight: 400 },
        { name: "DM Sans", data: dmSansSemiBold, weight: 600 },
      ],
    }
  )
}
