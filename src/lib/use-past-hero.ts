import { useEffect, useState } from "react"

/** True once the introduction's contact button has scrolled under the header. */
export function usePastHero() {
  const [pastHero, setPastHero] = useState(false)
  useEffect(() => {
    const button = document.getElementById("contact")
    if (!button) return
    const observer = new IntersectionObserver(
      ([entry]) =>
        setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 72),
      { rootMargin: "-72px 0px 0px" }
    )
    observer.observe(button)
    return () => observer.disconnect()
  }, [])
  return pastHero
}
