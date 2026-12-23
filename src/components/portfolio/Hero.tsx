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
        <div className="intro">
          <p>
            <strong>{years}+ years</strong> across frontend, backend, testing
            and CI/CD.
          </p>
          <p>
            At Globant, I helped scale a client platform to{" "}
            <strong>10,000+ users</strong>. At RedBrick AI, I led UI development
            as the company’s revenue grew <strong>15×</strong>.
          </p>
          <p>
            I use AI to build faster, then run automated tests and security
            checks before release.
          </p>
        </div>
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
