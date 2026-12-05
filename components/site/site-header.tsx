"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { consultationEmailHref, navLinks } from "@/lib/site-config"

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <nav aria-label="Navigation principale" className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm tracking-wide text-foreground/80 transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          className="inline-flex size-10 items-center justify-center rounded-full text-foreground hover:bg-secondary md:hidden"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          <span className="sr-only">{open ? "Fermer le menu" : "Ouvrir le menu"}</span>
        </button>

        <a
          href={consultationEmailHref}
          className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm tracking-wide text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Contact
        </a>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="border-t border-border/60 bg-background px-6 pb-6 pt-2 md:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border/60 py-4 font-serif text-2xl text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href={consultationEmailHref} onClick={() => setOpen(false)} className="block py-4 font-serif text-2xl text-foreground">
                Contact
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
