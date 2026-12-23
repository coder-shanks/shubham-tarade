import { flushSync } from "react-dom"

const ID = "reorder"

/**
 * Runs a state update, then slides the list's items from where they were to
 * where they landed. Items that weren't there before fade in.
 */
export function animateReorder(list: HTMLElement | null, update: () => void) {
  if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    update()
    return
  }
  // Includes any slide in progress, so a quick second click carries on from it.
  const before = new Map(
    Array.from(list.children, (item) => [item, item.getBoundingClientRect()])
  )
  flushSync(update)

  const items = Array.from(list.children)
  for (const item of items)
    for (const animation of item.getAnimations())
      if (animation.id === ID) animation.cancel()

  const moves = items.map((item) => {
    const from = before.get(item)
    const to = item.getBoundingClientRect()
    return {
      item,
      from,
      x: from ? from.left - to.left : 0,
      y: from ? from.top - to.top : 0,
    }
  })
  for (const { item, from, x, y } of moves) {
    if (from && !x && !y) continue
    item.animate(
      from
        ? [
            { translate: `${x}px ${y}px`, opacity: 1 },
            { opacity: 0.4, offset: 0.3 },
            { translate: "0 0", opacity: 1 },
          ]
        : [
            { opacity: 0, scale: 0.97 },
            { opacity: 1, scale: 1 },
          ],
      { id: ID, duration: 280, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
    )
  }
}
