import { flushSync } from "react-dom"
import { canAnimate } from "@/lib/project-transition"

const REVEAL = "theme-reveal"
let latest: ViewTransition | undefined

/** Reveals the new theme in a circle that grows out of the toggle. */
export function revealTheme(origin: HTMLElement, update: () => void) {
  if (!canAnimate()) return update()

  const { left, top, width, height } = origin.getBoundingClientRect()
  const x = left + width / 2
  const y = top + height / 2
  // Far enough to reach the corner furthest from the toggle.
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  )

  const root = document.documentElement
  root.style.setProperty("--reveal-x", `${x}px`)
  root.style.setProperty("--reveal-y", `${y}px`)
  root.style.setProperty("--reveal-radius", `${radius}px`)
  root.classList.add(REVEAL)

  const transition = document.startViewTransition(() => flushSync(update))
  latest = transition
  // A quick second click takes over, so only the latest one cleans up.
  transition.finished.finally(() => {
    if (latest === transition) root.classList.remove(REVEAL)
  })
}
