import type { MetadataRoute } from "next"

import { website } from "@/globals/globals.const"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${website}/sitemap.xml`,
  }
}
