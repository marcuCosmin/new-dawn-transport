import Link from "next/link"

import { Logo } from "@/components/Logo"
import {
  businessLocality,
  businessName,
  navLinks,
} from "@/globals/globals.const"

export const Footer = () => (
  <footer className="relative border-t border-ink pt-[2.6rem] pb-[calc(2.6rem_+_env(safe-area-inset-bottom,0px))] text-[.92rem] font-light text-soft before:absolute before:inset-x-0 before:-top-px before:h-[3px] before:dawn-gradient">
    <div className="page-wrap flex flex-wrap items-center justify-between gap-6">
      <Logo variant="footer" />

      <nav
        aria-label="Footer"
        className="flex gap-[1.8rem]"
      >
        {navLinks.map(({ sectionId, label }) => (
          <Link
            key={sectionId}
            href={`/#${sectionId}`}
            className="hover:text-ink"
          >
            {label}
          </Link>
        ))}
      </nav>

      <span>{`© ${new Date().getFullYear()} ${businessName}, ${businessLocality}`}</span>
    </div>
  </footer>
)
