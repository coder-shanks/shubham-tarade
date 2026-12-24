import { flushSync } from "react-dom"

const ART = "project-art"
let latest: ViewTransition | undefined

function clearCards() {
  document
    .querySelectorAll<HTMLElement>("[data-project]")
    .forEach((art) => (art.style.viewTransitionName = ""))
}

function nameCard(slug?: string) {
  const art = slug
    ? document.querySelector<HTMLElement>(`[data-project="${slug}"]`)
    : null
  if (art) art.style.viewTransitionName = ART
}

function run(update: () => void, finish?: () => void) {
  const transition = document.startViewTransition(() => {
    clearCards()
    flushSync(update)
    finish?.()
  })
  latest = transition
  // A newer transition owns the names, so only the latest one clears them.
  transition.finished.finally(() => {
    if (latest === transition) clearCards()
  })
}

export function canAnimate() {
  return (
    "startViewTransition" in document &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/** Grows the card's artwork into the case study. */
export function openProject(slug: string, update: () => void) {
  if (!canAnimate()) return update()
  clearCards()
  nameCard(slug)
  run(update)
}

/** Shrinks the artwork back into its card, or fades if it is out of view. */
export function closeProject(slug: string | undefined, update: () => void) {
  if (!canAnimate()) return update()
  const dialog = document.querySelector("dialog")
  const art = dialog?.querySelector<HTMLElement>(".art")
  const morph = Boolean(slug && dialog && dialog.scrollTop < 8)
  if (art && !morph) art.style.viewTransitionName = "none"
  run(update, () => {
    if (morph) nameCard(slug)
  })
}
