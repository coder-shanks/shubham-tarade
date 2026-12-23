import { resume } from "@/lib/resume"

export function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {resume.experience.map(({ company, period, title, overview }) => (
        <div className="job" key={company}>
          <div>
            <h3>{company}</h3>
            <p>{period}</p>
          </div>
          <div>
            <h4>{title}</h4>
            <p>{overview}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
