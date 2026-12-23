interface Project {
  slug: string
  title: string
  description: string
  stack: string[]
  notes: [string, string][]
  play?: string
}

export const games: Project[] = [
  {
    slug: "konkan-summer",
    title: "Konkan Summer",
    description:
      "A 3D village on Maharashtra’s coast. Find five kites or just take the dog for a walk.",
    stack: ["Three.js", "WebGL 2", "JavaScript"],
    play: "https://konkan-summer.strawhatss.workers.dev",
    notes: [
      [
        "A place built in code",
        "Sagarwadi is fictional, but its details come from the Konkan coast. I built the tiled roofs, fishing boats and roadside tea shop in code. The visual style takes inspiration from Vicente Lucendo’s Summer Afternoon.",
      ],
      [
        "One clock for the whole village",
        "Try the three times of day above. In the game, the sun, haze, lamps and ambient sound share a clock. Changing the time by hand stops the automatic cycle, so you can stay at sunset.",
      ],
      [
        "A complete game in one file",
        "The build packs the models, shaders, fonts and sounds into a single HTML file that also works offline. Automated playthroughs cover keyboard and touch controls, finding the kites and starting again.",
      ],
    ],
  },
  {
    slug: "ginja-ninja",
    title: "Ginja Ninja",
    description:
      "A grappling-hook platformer with the feel of a cable TV game, right down to the remote.",
    stack: ["Phaser", "TypeScript", "Vite"],
    play: "https://ginja-ninja.strawhatss.workers.dev",
    notes: [
      [
        "Why a remote?",
        "A set-top box has no thumbstick or pressure-sensitive buttons. You can use a keyboard or pick up the on-screen remote, where a tap always gives you the same jump height.",
      ],
      [
        "Recreating the delay",
        "In authentic mode, the directional pad accepts one direction at a time and adds a 50 ms delay. I kept that behaviour optional so you can also swing through a level with responsive controls.",
      ],
      [
        "From AI art to sprites",
        "I used Gemini to generate source art. A build script removes the magenta backgrounds, slices character sheets into individual poses and scales them for the game. I can replace a sheet and rebuild the assets without cutting out every frame by hand.",
      ],
      [
        "Racing yourself",
        "The game saves your fastest route locally for each difficulty. Race the ghost on your next attempt. It can show a quicker way through the level without touching enemies or collecting anything.",
      ],
    ],
  },
]

export const products: Project[] = [
  {
    slug: "globant",
    title: "Frontend platform at Globant",
    description:
      "A shared home for enterprise applications serving 100,000+ users worldwide.",
    stack: ["Micro-frontends", "Service registry", "Analytics"],
    notes: [
      [
        "Getting teams onto the platform",
        "I led frontend architecture and delivery across a platform made up of multiple applications. Teams needed a consistent way to onboard a service and control who could use it. I designed and rolled out a central service registry for both tasks.",
      ],
      [
        "From setup to health checks",
        "I delivered workspace management, access management, data ingress and infrastructure health integration. Together these supported automated provisioning and helped reduce DevOps overhead by about 40%.",
      ],
      [
        "Seeing across applications",
        "I designed shared analytics to understand how people moved through the different frontends. I also trained more than 300 people across the organisation and mentored engineers through design reviews and architecture walkthroughs.",
      ],
    ],
  },
  {
    slug: "redbrick",
    title: "Product UI at RedBrick AI",
    description:
      "The frontend and reusable UI components for a fast-growing Y Combinator startup.",
    stack: ["React", "TypeScript", "GraphQL"],
    notes: [
      [
        "Owning the interface",
        "As the primary frontend engineer at RedBrick AI (YC W22), I was responsible for UI delivery and frontend architecture. I worked with the UX team every week to take features from design to working software.",
      ],
      [
        "Keeping screens consistent",
        "I built and extended a shared React component library. Pulling repeated interactions into components meant that new screens could use the same behaviour and visual details as existing ones.",
      ],
      [
        "Working through growth",
        "I used TypeScript and GraphQL to connect the interface to the product’s data. During four months of this work, the company’s revenue grew 15×.",
      ],
    ],
  },
]
export const projects = [...games, ...products]
export type { Project }
