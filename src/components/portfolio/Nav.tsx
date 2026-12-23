import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { resume } from "@/lib/resume"

export function Nav() {
  const { resolvedTheme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const [pastHero, setPastHero] = useState(false)
  const dark = resolvedTheme === "dark"
  const mail = `mailto:${resume.contact.email}`

  // Offer "Get in touch" here once the introduction's button is out of view.
  useEffect(() => {
    const button = document.getElementById("contact")
    if (!button) return
    const observer = new IntersectionObserver(
      ([entry]) =>
        setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 72),
      { rootMargin: "-72px 0px 0px" }
    )
    observer.observe(button)
    return () => observer.disconnect()
  }, [])
  return (
    <header
      className={pastHero ? "past-hero" : undefined}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      <a
        href="#top"
        aria-label="Shubham Tarade, home"
        className="brand"
        onClick={() => setOpen(false)}
      >
        <img src="/code.svg" width="44" height="44" alt="" />
      </a>
      <button
        ref={menuButton}
        className="icon menu"
        aria-label="Navigation menu"
        aria-expanded={open}
        aria-controls="navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav
        id="navigation"
        className={open ? "expanded" : ""}
        onClick={() => setOpen(false)}
      >
        <a href="#experience">Experience</a>
        <a href="#work">Work</a>
        <a href="#stack">Stack</a>
        <a className="menu-contact" href={mail}>
          Get in touch
        </a>
      </nav>
      <a
        className="pill resume"
        href={resume.cv}
        target="_blank"
        rel="noreferrer"
      >
        Résumé <ArrowUpRight size={16} />
      </a>
      <button
        className="icon theme"
        onClick={() => setTheme(dark ? "light" : "dark")}
        aria-label={dark ? "Use light theme" : "Use dark theme"}
      >
        {dark ? <Sun /> : <Moon />}
      </button>
      <a className="pill primary header-contact" href={mail}>
        Get in touch
      </a>
    </header>
  )
}
