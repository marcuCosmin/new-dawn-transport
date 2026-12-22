export const quoteRateLimits = {
  perIp: { max: 3, windowMs: 10 * 60 * 1000 },
  global: { max: 20, windowMs: 60 * 60 * 1000 },
}

export const quoteErrors = {
  tooManyRequests: {
    status: 429,
    message: "Too many requests, please try again later.",
  },
  invalidData: {
    status: 400,
    message: "Some details aren’t valid. Please check them and try again.",
  },
  sendFailed: {
    status: 500,
    message: "We couldn’t send your request. Please try again later.",
  },
}

export type QuoteErrorKey = keyof typeof quoteErrors
