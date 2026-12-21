import Link from "next/link"

import { Logo } from "@/components/Logo"
import { navLinks, sectionIds } from "@/globals/globals.const"

export const Header = () => (
  <header className="sticky top-0 z-20 bg-lilac/88 pt-[env(safe-area-inset-top,0px)] backdrop-blur-[14px] after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:dawn-gradient">
    <div className="page-wrap flex h-[72px] items-center justify-between gap-4 sm:h-[84px]">
      <Logo variant="header" />

      <nav
        aria-label="Main"
        className="flex items-center gap-[2.2rem] text-[.95rem]"
      >
        {navLinks.map(({ sectionId, label }) => (
          <Link
            key={sectionId}
            href={`/#${sectionId}`}
            className={
              sectionId === sectionIds.quote
                ? "font-medium text-gold hover:text-ink"
                : "hidden text-soft hover:text-ink sm:block"
            }
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  </header>
)
