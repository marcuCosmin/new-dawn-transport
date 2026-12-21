import { brandColors } from "@/globals/globals.const"

export const contentType = "image/svg+xml"

export default function Icon() {
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -10 64 64"><path d="M12 34a20 20 0 0 1 40 0z" fill="${brandColors.sun}"/><rect x="4" y="36" width="56" height="4.5" rx="2.25" fill="${brandColors.ink}"/></svg>`,
    { headers: { "Content-Type": contentType } }
  )
}
