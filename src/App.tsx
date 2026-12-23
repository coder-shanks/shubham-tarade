import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"
import { Nav } from "@/components/portfolio/Nav"
import { Hero } from "@/components/portfolio/Hero"
import { Work, WorkDialog } from "@/components/portfolio/Work"
import { Stack } from "@/components/portfolio/Stack"
import { Experience } from "@/components/portfolio/Experience"
import { projects, type Project } from "@/data/work"
import { closeProject, openProject } from "@/lib/project-transition"
import { usePastHero } from "@/lib/use-past-hero"

function currentProject() {
  return (
    projects.find(
      (project) => window.location.hash === "#work/" + project.slug
    ) ?? null
  )
}

export default function App() {
  const [selected, setSelected] = useState(currentProject)
  const pastHero = usePastHero()
  const [hour, setHour] = useState(0)
  useEffect(() => {
    const sync = (event: PopStateEvent) => {
      const next = currentProject()
      const update = () => setSelected(next)
      // The browser may already have animated a back or forward swipe.
      if (next === selected || event.hasUAVisualTransition) update()
      else if (next) openProject(next.slug, update)
      else closeProject(selected?.slug, update)
    }
    window.addEventListener("popstate", sync)
    return () => window.removeEventListener("popstate", sync)
  }, [selected])

  function showProject(project: Project) {
    window.history.pushState(
      { fromPortfolio: true },
      "",
      "#work/" + project.slug
    )
    openProject(project.slug, () => setSelected(project))
  }

  function closeDialog() {
    if (window.history.state?.fromPortfolio) {
      window.history.back()
      return
    }
    window.history.replaceState(null, "", "#work")
    closeProject(undefined, () => {
      setSelected(null)
      document.getElementById("work")?.scrollIntoView({ behavior: "instant" })
    })
  }
  return (
    <div id="top">
      <a className="skip" href="#experience">
        Skip to experience
      </a>
      <Nav pastHero={pastHero} />
      <div className="page">
        <main>
          <Hero />
          <Experience />
          <Work onSelect={showProject} hour={hour} onHour={setHour} />
          <Stack />
        </main>
      </div>
      <a
        className={pastHero ? "icon to-top showing" : "icon to-top"}
        href="#top"
        aria-label="Back to top"
      >
        <ArrowUp />
      </a>
      {selected && (
        <WorkDialog
          selected={selected}
          onClose={closeDialog}
          hour={hour}
          onHour={setHour}
        />
      )}
    </div>
  )
}
