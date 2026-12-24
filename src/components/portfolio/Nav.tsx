import { useRef, useState } from "react"
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { resume } from "@/lib/resume"
import { revealTheme } from "@/lib/theme-transition"

export function Nav({ pastHero }: { pastHero: boolean }) {
  const { resolvedTheme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const dark = resolvedTheme === "dark"
  const mail = `mailto:${resume.contact.email}`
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
        onClick={(event) =>
          revealTheme(event.currentTarget, () =>
            setTheme(dark ? "light" : "dark")
          )
        }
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
