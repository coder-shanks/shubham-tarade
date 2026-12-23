import { GraduationCap } from "lucide-react"
import { FaAws, FaDatabase } from "react-icons/fa"
import {
  SiAngular,
  SiCypress,
  SiDotnet,
  SiExpress,
  SiGithubactions,
  SiGooglecloud,
  SiGraphql,
  SiJenkins,
  SiJest,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si"
import { TbTestPipe } from "react-icons/tb"
import { resume } from "@/lib/resume"

const groups = [
  {
    name: "Frontend",
    tools: [
      ["React", SiReact, "#139ac4"],
      ["TypeScript", SiTypescript, "#397dd3"],
      ["Next.js", SiNextdotjs],
      ["Angular", SiAngular, "#e32f58"],
      ["Tailwind CSS", SiTailwindcss, "#0ba8c5"],
    ],
  },
  {
    name: "Backend and data",
    tools: [
      ["Express", SiExpress],
      ["GraphQL", SiGraphql, "#dd329b"],
      [".NET Core", SiDotnet, "#9066e8"],
      ["PostgreSQL", SiPostgresql, "#497ead"],
      ["SQL Server", FaDatabase, "#df5444"],
    ],
  },
  {
    name: "Testing and cloud",
    tools: [
      ["Jest", SiJest, "#c04a60"],
      ["Cypress", SiCypress],
      ["NUnit", TbTestPipe, "#339e6d"],
      ["GitHub Actions", SiGithubactions, "#3889f5"],
      ["Jenkins", SiJenkins],
      ["GCP", SiGooglecloud, "#4384ef"],
      ["AWS", FaAws, "#df8711"],
    ],
  },
] as const

export function Stack() {
  const { education } = resume
  return (
    <section id="stack" aria-labelledby="stack-title">
      <h2 id="stack-title">Stack &amp; education</h2>
      <dl className="toolkit">
        {groups.map((group) => (
          <div key={group.name}>
            <dt>{group.name}</dt>
            <dd>
              <ul>
                {group.tools.map(([name, Icon, color]) => (
                  <li key={name}>
                    <Icon size={18} color={color} aria-hidden="true" />
                    {name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
        <div>
          <dt>Education</dt>
          <dd className="education">
            <GraduationCap size={23} aria-hidden="true" />
            <div>
              {education.degree}
              <p>
                {education.school} · {education.period}
              </p>
            </div>
          </dd>
        </div>
      </dl>
    </section>
  )
}
