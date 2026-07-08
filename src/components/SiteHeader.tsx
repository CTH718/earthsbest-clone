"use client"

import { useEffect, useState } from "react"
import { EarthsBestLogo, SearchIcon, ChevronIcon } from "@/components/icons"

const NAV_LINKS: { label: string; href: string; hasDropdown?: boolean }[] = [
  { label: "Products", href: "/products", hasDropdown: true },
  { label: "Good Food Made Fun™", href: "/good-food-made-fun" },
  { label: "Starting Solids", href: "/starting-solids", hasDropdown: true },
  { label: "Recipes", href: "/recipes" },
  { label: "Helpful Stuff", href: "/helpful-stuff" },
  { label: "Why Earth's Best™", href: "/why-earths-best" },
  { label: "Our Standards", href: "/our-standards" },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`site-header sticky top-0 z-30 bg-[rgb(255,238,174)]${scrolled ? " -out" : ""}`}
    >
      {/* overflow management */}
      <div className="overflow-hidden">
        {/* container */}
        <div className="mx-auto max-w-[1440px] px-4 lg:px-8">
          {/* inner layout — relative so desktop nav can be absolutely positioned */}
          <div className="relative pb-8 lg:pb-10">
            {/* top row: logo left, right cluster right */}
            <div className="flex items-center justify-between py-3 lg:py-4">
              {/* Logo */}
              <a href="/" aria-label="Earth's Best — go to homepage">
                <EarthsBestLogo
                  className="w-[60px] lg:w-[127px] h-auto"
                />
              </a>

              {/* Right cluster */}
              <div className="flex items-center gap-4">
                {/* Search icon */}
                <button
                  type="button"
                  aria-label="Search"
                  className="text-[rgb(104,48,40)] hover:opacity-70 transition-opacity"
                >
                  <SearchIcon
                    width={24}
                    height={25}
                    className="w-6 h-6 lg:w-[30px] lg:h-[31px]"
                  />
                </button>

                {/* Besties CTA — desktop only */}
                <a
                  href="https://besties.earthsbest.com/public/signup"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden lg:block"
                >
                  <span className="btn -brown -flusht font-['ruddy'] normal-case font-bold text-xs">
                    <span>Join the Earth&apos;s Besties™ Family</span>
                    <span>
                      <svg
                        viewBox="0 0 44 31"
                        width={44}
                        height={31}
                        fill="currentColor"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M11 7c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm-3 8c0-1.7 1.3-3 3-3s3 1.3 3 3-1.3 3-3 3-3-1.3-3-3zm3 1.5c.8 0 1.5.7 1.5 1.5S11.8 17.5 11 17.5s-1.5-.7-1.5-1.5.7-1.5 1.5-1.5zm-5-7c0-1.1.9-2 2-2h6c1.1 0 2 .9 2 2v.5H6V9.5zm16.5 5.5c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm-3 8c0-1.7 1.3-3 3-3s3 1.3 3 3-1.3 3-3 3-3-1.3-3-3zm3 1.5c.8 0 1.5.7 1.5 1.5S22.8 26 22 26s-1.5-.7-1.5-1.5.7-1.5 1.5-1.5zm-5-7c0-1.1.9-2 2-2h6c1.1 0 2 .9 2 2v.5H17V17.5z" />
                      </svg>
                    </span>
                  </span>
                </a>

                {/* Hamburger — mobile only */}
                <button
                  type="button"
                  aria-label={mobileOpen ? "Close menu" : "Open menu"}
                  aria-expanded={mobileOpen}
                  onClick={() => setMobileOpen((open) => !open)}
                  className="lg:hidden flex flex-col justify-center items-center gap-[5px] w-8 h-8 text-[rgb(104,48,40)]"
                >
                  <span
                    className={`block h-[2px] w-6 bg-current transition-transform duration-300 origin-center${
                      mobileOpen ? " translate-y-[7px] rotate-45" : ""
                    }`}
                  />
                  <span
                    className={`block h-[2px] w-6 bg-current transition-opacity duration-300${
                      mobileOpen ? " opacity-0" : ""
                    }`}
                  />
                  <span
                    className={`block h-[2px] w-6 bg-current transition-transform duration-300 origin-center${
                      mobileOpen ? " -translate-y-[7px] -rotate-45" : ""
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Desktop nav — absolutely positioned at bottom of inner layout */}
            <nav
              aria-label="Main navigation"
              className="hidden lg:flex absolute bottom-0 left-0 right-0 items-center justify-center gap-6"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-1 text-[13px] font-bold text-[rgb(104,48,40)] hover:opacity-70 transition-opacity whitespace-nowrap font-['ff-ernestine-pro']"
                >
                  {link.label}
                  {link.hasDropdown && (
                    <ChevronIcon
                      width={10}
                      height={7}
                      className="w-[10px] h-[7px] mt-px"
                    />
                  )}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Mobile nav — shown when hamburger is clicked */}
      <div
        className={`lg:hidden bg-[rgb(255,238,174)] border-t border-[rgba(104,48,40,0.15)]${
          mobileOpen ? " block" : " hidden"
        }`}
      >
        <nav aria-label="Mobile navigation" className="mx-auto max-w-[1440px] px-4 py-4">
          <ul className="flex flex-col gap-0">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3 text-[15px] font-bold text-[rgb(104,48,40)] border-b border-[rgba(104,48,40,0.1)] hover:opacity-70 transition-opacity"
                >
                  {link.label}
                  {link.hasDropdown && (
                    <ChevronIcon
                      width={10}
                      height={7}
                      className="w-[10px] h-[7px] -rotate-90"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
          {/* Mobile Besties CTA */}
          <div className="mt-6 pb-2">
            <a
              href="https://besties.earthsbest.com/public/signup"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="btn -brown font-['ruddy'] normal-case font-bold text-xs w-full justify-center">
                <span>Join the Earth&apos;s Besties™ Family</span>
              </span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
