import { ArrowUpRight } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { resume } from "@/lib/resume"

export function Hero() {
  const now = new Date()
  const years = now.getFullYear() - 2017 - Number(now.getMonth() < 7)
  return (
    <section className="hero" aria-labelledby="name">
      <div>
        <div className="status">Open to work</div>
        <h1 id="name">
          {resume.profile.name}
          <span>.</span>
        </h1>
        <p className="role">{resume.profile.title}</p>
      </div>
      <div>
        <p className="intro">
          I’ve worked in software for {years}+ years. At{" "}
          <strong>Globant</strong>, I lead frontend development for{" "}
          <strong>Deloitte’s</strong> App Store v2, used by{" "}
          <strong>100,000+ people</strong>.
        </p>
        <div className="actions" id="contact">
          <a className="pill primary" href={`mailto:${resume.contact.email}`}>
            Get in touch <ArrowUpRight size={17} />
          </a>
          <a
            className="icon"
            href={resume.socials.github}
            aria-label="GitHub"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>
          <a
            className="icon"
            href={resume.socials.linkedin}
            aria-label="LinkedIn"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>
    </section>
  )
}
