import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"
import { Nav } from "@/components/portfolio/Nav"
import { Hero } from "@/components/portfolio/Hero"
import { Work, WorkDialog } from "@/components/portfolio/Work"
import { Stack } from "@/components/portfolio/Stack"
import { Experience } from "@/components/portfolio/Experience"
import { projects, type Project } from "@/data/work"

function currentProject() {
  return (
    projects.find(
      (project) => window.location.hash === "#work/" + project.slug
    ) ?? null
  )
}

export default function App() {
  const [selected, setSelected] = useState(currentProject)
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
    if (window.history.state?.fromPortfolio) {
      window.history.back()
      return
    }
    window.history.replaceState(null, "", "#work")
    document.getElementById("work")?.scrollIntoView()
    setSelected(null)
  }
  return (
    <div id="top">
      <a className="skip" href="#experience">
        Skip to experience
      </a>
      <Nav />
      <main>
        <Hero />
        <Experience />
        <Work onSelect={showProject} />
        <Stack />
      </main>
      <footer>
        <a className="inline" href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
      {selected && <WorkDialog selected={selected} onClose={closeDialog} />}
    </div>
  )
}
