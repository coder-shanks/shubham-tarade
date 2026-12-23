import { useEffect, useState } from "react"
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react"
import { Nav } from "@/components/portfolio/Nav"
import { Hero } from "@/components/portfolio/Hero"
import { Work, WorkDialog } from "@/components/portfolio/Work"
import { Experience } from "@/components/portfolio/Experience"
import { resume } from "@/lib/resume"
import { projects, type Project } from "@/data/work"

function Contact() {
  const { email } = resume.contact
  const [message, setMessage] = useState("")
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setMessage("Copied")
    } catch {
      setMessage("Select the address to copy it")
    }
  }
  return (
    <footer id="contact">
      <h2>Get in touch</h2>
      <div className="email">
        <a href={`mailto:${email}`}>{email}</a>
        <button
          className="icon"
          aria-label="Copy email address"
          onClick={copyEmail}
          onBlur={() => setMessage("")}
        >
          {message === "Copied" ? <Check /> : <Copy />}
        </button>
        <span role="status">{message}</span>
      </div>
      <div className="links">
        <a href={resume.socials?.github} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight />
        </a>
        <a href={resume.socials?.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <ArrowUpRight />
        </a>
        <a href={resume.driveLink} target="_blank" rel="noreferrer">
          Résumé <ArrowUpRight />
        </a>
        <a href="#top">
          Back to top <ArrowUp />
        </a>
      </div>
    </footer>
  )
}

function currentProject() {
  return (
    projects.find(
      (project) => window.location.hash === "#work/" + project.slug
    ) ?? null
  )
}

export default function App() {
  const [selected, setSelected] = useState<Project | "arcade" | null>(
    currentProject
  )
  useEffect(() => {
    const sync = () => setSelected(currentProject())
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [])

  function showProject(project: Project) {
    window.history.pushState(
      { fromPortfolio: true },
      "",
      "#work/" + project.slug
    )
    setSelected(project)
  }

  function closeDialog() {
    if (selected !== "arcade") {
      if (window.history.state?.fromPortfolio) {
        window.history.back()
        return
      }
      window.history.replaceState(null, "", "#work")
      document.getElementById("work")?.scrollIntoView()
    }
    setSelected(null)
  }
  return (
    <div id="top">
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Nav />
      <main>
        <Hero onPlay={() => setSelected("arcade")} />
        <Work onSelect={showProject} />
        <Experience />
        <section id="about">
          <h2>About me</h2>
          <div>
            <p>
              I started out looking after SQL servers. At Siemens I moved into
              test automation and frontend development, building a project
              dashboard and contributing to the Angular charting library behind
              it.
            </p>
            <p>
              My frontend toolkit includes React, TypeScript and Next.js. I like
              questions that cross the boundary between design and engineering.
              How do you make the same control feel right on a keyboard, a
              touchscreen and a TV remote?
            </p>
            <a
              className="inline"
              href="https://github.com/apexcharts/ng-apexcharts"
              target="_blank"
              rel="noreferrer"
            >
              Open source · ng-apexcharts <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
      </main>
      <Contact />
      {selected && <WorkDialog selected={selected} onClose={closeDialog} />}
    </div>
  )
}
