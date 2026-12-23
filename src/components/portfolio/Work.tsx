import { useLayoutEffect, useRef, useState } from "react"
import { ArrowUpRight, Moon, Play, Sun, Sunset, X } from "lucide-react"
import { games, products, projects, tools, type Project } from "@/data/work"
import { animateReorder } from "@/lib/reorder"

const filters = {
  All: projects,
  Professional: products,
  Tools: tools,
  Games: games,
}
const scenes = [
  { name: "Afternoon", slug: "konkan-summer", icon: Sun },
  { name: "Golden hour", slug: "golden", icon: Sunset },
  { name: "Dusk", slug: "dusk", icon: Moon },
]

interface Clock {
  hour: number
  onHour: (hour: number) => void
}

function Artwork({
  project,
  card = false,
  hour,
  onHour,
}: { project: Project; card?: boolean } & Clock) {
  const village = project.slug === "konkan-summer"
  return (
    <div className="art" data-project={card ? project.slug : undefined}>
      {village ? (
        <div className="scenes">
          {scenes.map(({ name, slug }, index) => (
            <img
              key={slug}
              src={`/work/${slug}.jpg`}
              className={index === hour ? "showing" : undefined}
              alt={index === hour ? `Sagarwadi at ${name.toLowerCase()}` : ""}
            />
          ))}
        </div>
      ) : (
        <img src={project.image} alt={project.alt} />
      )}
      {village && (
        <div className="hours" role="group" aria-label="Time of day">
          {scenes.map(({ name, icon: Icon }, index) => (
            <button
              key={name}
              title={name}
              aria-label={name}
              aria-pressed={index === hour}
              onClick={() => onHour(index)}
            >
              <Icon size={16} />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function LiveLink({ project }: { project: Project }) {
  if (project.site)
    return (
      <a
        className="pill play"
        href={project.site}
        aria-label={`Try ${project.title} in a new tab`}
        target="_blank"
        rel="noreferrer"
      >
        Try it <ArrowUpRight size={14} />
      </a>
    )
  if (!project.play) return null
  return (
    <a
      className="pill play"
      href={project.play}
      aria-label={`Play ${project.title} in a new tab`}
      target="_blank"
      rel="noreferrer"
    >
      <Play size={13} fill="currentColor" /> Play
    </a>
  )
}

export function Work({
  onSelect,
  hour,
  onHour,
}: { onSelect: (project: Project) => void } & Clock) {
  const [filter, setFilter] = useState<keyof typeof filters>("All")
  const grid = useRef<HTMLDivElement>(null)
  return (
    <section id="work">
      <div className="section-top">
        <h2>Selected work</h2>
        <div className="filters" role="group" aria-label="Filter work">
          {(Object.keys(filters) as Array<keyof typeof filters>).map((key) => (
            <button
              key={key}
              aria-pressed={key === filter}
              onClick={() => animateReorder(grid.current, () => setFilter(key))}
            >
              {key}
            </button>
          ))}
        </div>
      </div>
      <div className="grid" ref={grid}>
        {filters[filter].map((project) => (
          <article key={project.slug}>
            <Artwork project={project} card hour={hour} onHour={onHour} />
            <div className="card-title">
              <h3>
                <a
                  className="read"
                  href={"#work/" + project.slug}
                  onClick={(event) => {
                    if (
                      event.metaKey ||
                      event.ctrlKey ||
                      event.shiftKey ||
                      event.altKey
                    )
                      return
                    event.preventDefault()
                    onSelect(project)
                  }}
                  aria-haspopup="dialog"
                >
                  {project.title}
                  <ArrowUpRight size={20} />
                </a>
              </h3>
              <LiveLink project={project} />
            </div>
            <p>{project.description}</p>
            <ul className="stack">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export function WorkDialog({
  selected,
  onClose,
  hour,
  onHour,
}: {
  selected: Project
  onClose: () => void
} & Clock) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
    >
      <div className="dialog-content">
        <div className="section-top">
          <h2 id="dialog-title">{selected.title}</h2>
          <button className="icon close" onClick={onClose} aria-label="Close">
            <X />
          </button>
        </div>
        <Artwork project={selected} hour={hour} onHour={onHour} />
        <div className="card-title">
          <ul className="stack">
            {selected.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <LiveLink project={selected} />
        </div>
        {selected.notes.map(([heading, text]) => (
          <div className="note" key={heading}>
            <h3>{heading}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </dialog>
  )
}
