import { useEffect, useState } from "react"
import { ArrowUp, ArrowUpRight } from "lucide-react"
import { Nav } from "@/components/portfolio/Nav"
import { Hero } from "@/components/portfolio/Hero"
import { Work, WorkDialog } from "@/components/portfolio/Work"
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
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Nav />
      <main>
        <Hero />
        <Work onSelect={showProject} />
        <Experience />
        <section id="about">
          <h2>About me</h2>
          <div>
            <p>
              I got into frontend development while building a dashboard at
              Siemens. I also contributed changes to ng-apexcharts, the
              open-source Angular library behind its charts.
            </p>
            <p>
              Outside work, I build browser games. In Ginja Ninja, I wanted the
              controls to feel like an old TV remote. I made every jump the same
              height and let players choose whether to bring back the input
              delay, too.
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
      <footer>
        <a className="inline" href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
      {selected && <WorkDialog selected={selected} onClose={closeDialog} />}
    </div>
  )
}
