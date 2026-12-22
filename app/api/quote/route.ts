import type { QuoteResponse } from "@/components/QuoteForm/QuoteForm.models"

import { quoteRateLimits } from "./quote.const"
import {
  assertNotRateLimited,
  getErrorResponse,
  parseQuotePayload,
  sendQuoteEmail,
} from "./quote.utils"

export const POST = async (request: Request) => {
  try {
    // Set by nginx
    const ip = request.headers.get("x-real-ip") ?? "unknown"

    assertNotRateLimited({ key: `ip:${ip}`, limit: quoteRateLimits.perIp })

    const payload = await parseQuotePayload(request)

    assertNotRateLimited({
      key: "global",
      limit: quoteRateLimits.global,
      logMessage: "Global quote request limit reached",
    })

    await sendQuoteEmail(payload)

    return Response.json({
      message: "Thank you, your request has been sent.",
    } satisfies QuoteResponse)
  } catch (error) {
    return getErrorResponse(error)
  }
}
