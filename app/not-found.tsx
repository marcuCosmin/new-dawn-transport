import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Page not found",
}

export default function NotFound() {
  return (
    <main className="grow py-[clamp(4rem,8vw,6rem)]">
      <div className="page-wrap">
        <h1 className="text-section">Page not found</h1>
        <p className="mt-[1.2rem] max-w-[26em] font-light text-soft">
          This page doesn’t exist or has moved.
        </p>
        <Link
          href="/"
          className="btn-solid mt-[2.2rem]"
        >
          Back to the home page
        </Link>
      </div>
    </main>
  )
}
