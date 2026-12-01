"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronsRight, Github, Linkedin } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { RollingLabel } from "@/components/motion/rolling-label"

const links = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Selected work" },
  { href: "/projects", label: "All projects" },
  { href: "/#contact", label: "Contact" },
]

const sectionLinks = [
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#education", label: "Education" },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const container = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    if (!isOpen) return

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false)
        toggle.current?.focus()
      }
    }

    function closeOnOutsideClick(event: PointerEvent) {
      if (!container.current?.contains(event.target as Node)) setIsOpen(false)
    }

    document.addEventListener("keydown", closeOnEscape)
    document.addEventListener("pointerdown", closeOnOutsideClick)
    return () => {
      document.removeEventListener("keydown", closeOnEscape)
      document.removeEventListener("pointerdown", closeOnOutsideClick)
    }
  }, [isOpen])

  const localHref = (href: string) => pathname === "/" && href.startsWith("/#") ? href.slice(1) : href

  return (
    <>
      <div className="nav-scrim" aria-hidden="true" data-open={isOpen} />
      <nav
        ref={container}
        className="portfolio-navigation"
        aria-label="Main navigation"
        data-open={isOpen}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
        }}
      >
        <div className="nav-bar">
          <Link href="/" className="nav-brand" onClick={() => setIsOpen(false)} aria-label="Ayoub Cherguelaine, home">
            <span className="portfolio-mark" aria-hidden="true"><ChevronsRight size={23} strokeWidth={3.4} /></span>
            Ayoub<span className="nav-brand-suffix"> C.</span>
          </Link>
          <button
            ref={toggle}
            className="nav-toggle"
            type="button"
            aria-expanded={isOpen}
            aria-controls="portfolio-menu"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setIsOpen(!isOpen)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
          <div className="nav-cta">
            <Link href={pathname === "/" ? "#contact" : "/#contact"} className="secondary-action" onClick={() => setIsOpen(false)}>
              <RollingLabel>Get in touch</RollingLabel>
            </Link>
          </div>
        </div>
        <div id="portfolio-menu" className="nav-panel" inert={!isOpen}>
          <div>
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={localHref(href)}
                className="nav-menu-link"
                aria-current={pathname === href ? "page" : undefined}
                onClick={() => setIsOpen(false)}
              >
                <RollingLabel>{label}</RollingLabel>
              </Link>
            ))}
            <div className="nav-menu-footer">
              {sectionLinks.map(({ href, label }) => (
                <Link key={href} href={localHref(href)} onClick={() => setIsOpen(false)}>{label}</Link>
              ))}
              <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={16} /></a>
              <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
