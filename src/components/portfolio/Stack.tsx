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
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si"
import { TbTestPipe } from "react-icons/tb"
import { VscAzure } from "react-icons/vsc"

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
      ["Node.js", SiNodedotjs, "#529d41"],
      ["NestJS", SiNestjs, "#e0234e"],
      ["GraphQL", SiGraphql, "#dd329b"],
      [".NET Core", SiDotnet, "#9066e8"],
      ["PostgreSQL", SiPostgresql, "#497ead"],
      ["SQL Server", FaDatabase, "#df5444"],
    ],
  },
  {
    name: "Cloud and testing",
    tools: [
      ["GCP", SiGooglecloud, "#4384ef"],
      ["AWS", FaAws, "#df8711"],
      ["Azure", VscAzure, "#1684d5"],
      ["Jest", SiJest, "#c04a60"],
      ["Cypress", SiCypress],
      ["NUnit", TbTestPipe, "#339e6d"],
      ["GitHub Actions", SiGithubactions, "#3889f5"],
      ["Jenkins", SiJenkins],
    ],
  },
] as const

export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title">
      <h2 id="stack-title">Tech stack</h2>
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
      </dl>
    </section>
  )
}
