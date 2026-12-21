import Link from "next/link"

import { SunMark } from "@/components/SunMark"
import { businessName } from "@/globals/globals.const"

const logoVariants = {
  header: {
    markWidth: 48,
    markClassName: "w-10 sm:w-12",
    nameClassName: "text-[1.35rem] sm:text-[1.65rem]",
    taglineClassName: "text-[.7rem] sm:text-[.8rem]",
  },
  footer: {
    markWidth: 56,
    markClassName: "w-14",
    nameClassName: "text-[1.9rem]",
    taglineClassName: "text-[.86rem]",
  },
}

type LogoProps = {
  variant: keyof typeof logoVariants
}

export const Logo = ({ variant }: LogoProps) => {
  const { markWidth, markClassName, nameClassName, taglineClassName } =
    logoVariants[variant]

  return (
    <Link
      href="/"
      aria-label={`${businessName}, home`}
      className="flex items-center gap-[.65rem] whitespace-nowrap"
    >
      <SunMark
        gradientId={`sun-${variant}`}
        width={markWidth}
        className={`h-auto shrink-0 ${markClassName}`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-medium tracking-[-0.025em] text-ink ${nameClassName}`}
        >
          New Dawn
        </span>{" "}
        <span
          className={`mt-[.3rem] pl-[.1em] font-sans font-semibold tracking-[.32em] text-gold sm:tracking-[.38em] ${taglineClassName}`}
        >
          Transport
        </span>
      </span>
    </Link>
  )
}
