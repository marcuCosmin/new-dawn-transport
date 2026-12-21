import { ImageResponse } from "next/og"

import { SunMark } from "@/components/SunMark"
import { brandColors } from "@/globals/globals.const"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: brandColors.lilac,
      }}
    >
      <SunMark
        gradientId="sun"
        width={128}
      />
    </div>,
    size
  )
}
