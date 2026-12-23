import { ArrowUpRight } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { resume } from "@/lib/resume"
import { Arcade } from "./Arcade"

export function Hero({ onPlay }: { onPlay: () => void }) {
  const now = new Date()
  const years = now.getFullYear() - 2017 - Number(now.getMonth() < 7)
  return (
    <section className="hero" aria-labelledby="name">
      <div>
        <div className="status">Open to work</div>
        <h1 id="name">
          Shubham Tarade<span>.</span>
        </h1>
        <p className="role">Senior Frontend Engineer</p>
        <p className="intro">
          {years}+ years in software. I lead frontend architecture at{" "}
          <strong>Globant</strong> for a platform used by{" "}
          <strong>100,000+ people</strong>. After hours, I build games for the
          browser.
        </p>
        <div className="actions">
          <a className="pill primary" href={`mailto:${resume.contact.email}`}>
            Get in touch <ArrowUpRight size={18} />
          </a>
          <a
            className="icon"
            href={resume.socials?.github}
            aria-label="GitHub"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>
          <a
            className="icon"
            href={resume.socials?.linkedin}
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
      <Arcade onPlay={onPlay} />
    </section>
  )
}
