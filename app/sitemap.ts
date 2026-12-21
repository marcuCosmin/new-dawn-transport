import type { MetadataRoute } from "next"

import { website } from "@/globals/globals.const"

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: website }]
}
