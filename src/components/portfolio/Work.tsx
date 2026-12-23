import { useLayoutEffect, useRef, useState } from "react"
import { ArrowUpRight, Moon, Play, Sun, Sunset, X } from "lucide-react"
import { games, products, projects, type Project } from "@/data/work"

const filters = { All: projects, Professional: products, Games: games }
const scenes = [
  { name: "Afternoon", slug: "konkan-summer", icon: Sun },
  { name: "Golden hour", slug: "golden", icon: Sunset },
  { name: "Dusk", slug: "dusk", icon: Moon },
]

function Artwork({ project }: { project: Project }) {
  const [hour, setHour] = useState(0)
  const village = project.slug === "konkan-summer"
  const slug = village ? scenes[hour].slug : project.slug
  return (
    <div className="art">
      <img
        src={`/work/${slug}.${project.play ? "jpg" : "svg"}`}
        alt={village ? `Sagarwadi at ${scenes[hour].name.toLowerCase()}` : ""}
      />
      {village && (
        <div className="hours" role="group" aria-label="Time of day">
          {scenes.map(({ name, icon: Icon }, index) => (
            <button
              key={name}
              title={name}
              aria-label={name}
              aria-pressed={index === hour}
              onClick={() => setHour(index)}
            >
              <Icon size={16} />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function PlayLink({ project }: { project: Project }) {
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

export function Work({ onSelect }: { onSelect: (project: Project) => void }) {
  const [filter, setFilter] = useState<keyof typeof filters>("All")
  return (
    <section id="work">
      <div className="section-top">
        <h2>Selected work</h2>
        <div className="filters" role="group" aria-label="Filter work">
          {(Object.keys(filters) as Array<keyof typeof filters>).map((key) => (
            <button
              key={key}
              aria-pressed={key === filter}
              onClick={() => setFilter(key)}
            >
              {key}
            </button>
          ))}
        </div>
      </div>
      <div className="grid">
        {filters[filter].map((project) => (
          <article key={project.slug}>
            <Artwork project={project} />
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
              {project.play && <PlayLink project={project} />}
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
}: {
  selected: Project | "arcade"
  onClose: () => void
}) {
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
          <h2 id="dialog-title">
            {selected === "arcade" ? "Choose a game" : selected.title}
          </h2>
          <button className="icon close" onClick={onClose} aria-label="Close">
            <X />
          </button>
        </div>
        {selected === "arcade" ? (
          <div className="games">
            {games.map((game) => (
              <a
                key={game.slug}
                href={game.play}
                target="_blank"
                rel="noreferrer"
              >
                <img src={`/work/${game.slug}.jpg`} alt="" />
                <span>
                  {game.title}
                  <small>{game.stack[0]} · Play in a new tab</small>
                </span>
                <ArrowUpRight />
              </a>
            ))}
          </div>
        ) : (
          <>
            <Artwork project={selected} />
            <div className="card-title">
              <ul className="stack">
                {selected.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {selected.play && <PlayLink project={selected} />}
            </div>
            {selected.notes.map(([heading, text]) => (
              <div className="note" key={heading}>
                <h3>{heading}</h3>
                <p>{text}</p>
              </div>
            ))}
          </>
        )}
      </div>
    </dialog>
  )
}
