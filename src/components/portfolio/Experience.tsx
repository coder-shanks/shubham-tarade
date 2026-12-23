import { Plus } from "lucide-react"
import { resume } from "@/lib/resume"

export function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {resume.experience.map(
        ({ company, period, title, achievements, overview }) => (
          <details key={company}>
            <summary>
              <span>{company}</span>
              <span>{title}</span>
              <span>{period.replace(" - ", " – ")}</span>
              <Plus size={19} />
            </summary>
            <p>{overview}</p>
            {achievements?.map((award) => (
              <p key={award.title}>
                {award.count} {award.title} · {award.description}
              </p>
            ))}
          </details>
        )
      )}
    </section>
  )
}
