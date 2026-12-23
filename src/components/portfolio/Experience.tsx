import { useRef, useState } from "react"
import {
  ArrowUpRight,
  ArrowDownWideNarrow,
  ArrowUpWideNarrow,
  Award,
  TrendingUp,
} from "lucide-react"
import { animateReorder } from "@/lib/reorder"
import { resume } from "@/lib/resume"

export function Experience() {
  const [oldestFirst, setOldestFirst] = useState(false)
  const timeline = useRef<HTMLOListElement>(null)
  const jobs = oldestFirst
    ? [...resume.experience].reverse()
    : resume.experience
  const SortIcon = oldestFirst ? ArrowUpWideNarrow : ArrowDownWideNarrow
  return (
    <section id="experience" aria-labelledby="experience-title">
      <div className="section-top">
        <h2 id="experience-title">Experience</h2>
        <button
          className="pill order"
          onClick={() =>
            animateReorder(timeline.current, () => setOldestFirst(!oldestFirst))
          }
          aria-controls="timeline"
        >
          <SortIcon size={16} aria-hidden="true" />
          {oldestFirst ? "Oldest first" : "Newest first"}
        </button>
      </div>
      <ol id="timeline" ref={timeline}>
        {jobs.map((job) => (
          <li className="job" key={job.company}>
            <div className="job-meta">
              <h3>{job.company}</h3>
              <p>{job.title}</p>
              {job.client && (
                <div className="client">Client · {job.client}</div>
              )}
              <span className={job.current ? "current" : undefined}>
                {job.period}
              </span>
            </div>
            <div className="rail" aria-hidden="true">
              <div className="milestone">
                <img src={job.logo} alt="" />
              </div>
            </div>
            <div className="job-story">
              <p>{job.overview}</p>
              {job.openSource && (
                <a
                  className="contribution inline"
                  href={job.openSource.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {job.openSource.name} <ArrowUpRight size={15} />
                </a>
              )}
              {job.achievements?.map((award) => (
                <div className="recognition" key={award.title}>
                  <Award size={19} aria-hidden="true" />
                  <p>
                    <strong>
                      {award.count} {award.title}
                    </strong>{" "}
                    {award.description}
                  </p>
                </div>
              ))}
              {job.companyResult && (
                <div className="recognition growth">
                  <TrendingUp size={19} aria-hidden="true" />
                  <p>{job.companyResult}</p>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
