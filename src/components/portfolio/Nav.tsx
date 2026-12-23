import { useRef, useState } from "react"
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { resume } from "@/lib/resume"

export function Nav() {
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const dark = theme === "dark"
  return (
    <header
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
        <svg viewBox="0 0 60 34" width="51" height="30" aria-hidden="true">
          <path
            fill="currentColor"
            d="M8 2h26l-3 7H12l-1 4h17l-4 14-5 4H0l2-7h16l1-4H2l3-15zm29 0h23l-2 7h-8l-6 22h-8l6-22h-8z"
          />
          <circle cx="53" cy="27" r="4.4" fill="var(--accent)" />
        </svg>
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
        <a href="#work">Work</a>
        <a href="#experience">Experience</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <a
        className="pill resume"
        href={resume.driveLink}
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
    </header>
  )
}
