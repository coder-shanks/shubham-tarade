interface Project {
  slug: string
  image: string
  alt: string
  title: string
  description: string
  stack: string[]
  notes: [string, string][]
  play?: string
}

export const products: Project[] = [
  {
    slug: "globant",
    image: "/work/globant.svg",
    alt: "",
    title: "Frontend platform for Deloitte",
    description:
      "At Globant, I built tools for managing workspaces and access for Deloitte. They helped automate infrastructure setup and cut DevOps overhead by about 40%.",
    stack: ["Micro-frontends", "Service registry", "Analytics"],
    notes: [
      [
        "Adding an application",
        "Since joining Globant in May 2022, I’ve worked on projects for Deloitte. Different teams built the applications on Deloitte’s platform. I designed a central registry where teams could register a service and control who could use it.",
      ],
      [
        "Automating setup",
        "I built the interfaces for setting up workspaces, managing access, bringing in data and checking infrastructure health. Together, these features helped the team automate setup and reduce DevOps overhead by about 40%.",
      ],
      [
        "Tracking usage",
        "I designed a shared analytics system so teams could see how people used features across applications. I also taught more than 300 colleagues how to use the platform.",
      ],
    ],
  },
  {
    slug: "redbrick",
    image: "/work/redbrick.svg",
    alt: "",
    title: "Product UI at RedBrick AI",
    description:
      "As the primary frontend engineer, I built the React interface and a library of components the team could reuse across screens.",
    stack: ["React", "TypeScript", "GraphQL"],
    notes: [
      [
        "From design to release",
        "I met with the UX team each week to review designs, then built the screens in React and TypeScript. I connected them to the product’s data through GraphQL.",
      ],
      [
        "Reusing interactions",
        "When the same interaction appeared on several screens, I moved it into a shared component. That gave the team one place to update the behaviour across the product.",
      ],
    ],
  },
]

export const games: Project[] = [
  {
    slug: "konkan-summer",
    image: "/work/konkan-summer.jpg",
    alt: "A village on the Konkan coast",
    title: "Konkan Summer",
    description:
      "I built a 3D village on the Konkan coast and packed its models, lighting and sound into one HTML file that works offline.",
    stack: ["Three.js", "WebGL 2", "JavaScript"],
    play: "https://konkan-summer.strawhatss.workers.dev",
    notes: [
      [
        "Exploring Sagarwadi",
        "I built the tiled roofs, fishing boats and roadside tea shop in code. You can look for five hidden kites or take the dog for a walk. Vicente Lucendo’s Summer Afternoon inspired the visual style.",
      ],
      [
        "One clock for the village",
        "The sun, haze, lamps and ambient sound follow the same clock. Try the three times of day above. In the game, picking a time stops the clock so you can stay at sunset.",
      ],
      [
        "Testing the journey",
        "Automated tests play through the kite hunt, reload the game and start a second round. They also check touch controls and small interactions like throwing a stick for the dog.",
      ],
    ],
  },
  {
    slug: "ginja-ninja",
    image: "/work/ginja-ninja.jpg",
    alt: "A ninja swinging above rooftops at sunset",
    title: "Ginja Ninja",
    description:
      "I recreated the feel of a cable TV game with an on-screen remote, a grappling hook and an optional 50 ms input delay.",
    stack: ["Phaser", "TypeScript", "Vite"],
    play: "https://ginja-ninja.strawhatss.workers.dev",
    notes: [
      [
        "Playing with a remote",
        "On the remote, every tap makes the ninja jump to the same height. In authentic mode, the directional pad accepts one direction at a time and adds a 50 ms delay. You can switch to a keyboard for finer control.",
      ],
      [
        "From AI art to sprites",
        "I used Gemini for the source art and wrote a script to remove backgrounds, cut character sheets into poses and resize each frame. I can now replace a sheet without cutting out the poses by hand.",
      ],
      [
        "Racing yourself",
        "The game saves your fastest route in your browser. On your next attempt, you can race a replay that passes through enemies and leaves collectibles for you.",
      ],
    ],
  },
]

export const tools: Project[] = [
  {
    slug: "tier-list-maker",
    image: "/work/tier-list-maker.avif",
    alt: "Live Tier List Studio with options to create a list or explore templates",
    title: "Tier List Maker",
    description:
      "I built a ranking board for live streams. Viewers vote from their phones, and the host can move each item to its winning tier.",
    stack: ["React", "TypeScript", "NestJS"],
    notes: [
      [
        "Ranking on a touchscreen",
        "People can drag a card between tiers or tap it and pick a tier from a menu. The menu also lets them edit a card or return it to the unranked pile.",
      ],
      [
        "Letting the audience vote",
        "The host opens a room and shares a code or QR code. Viewers vote on the items. The host can apply one winning vote at a time or update the whole board at once.",
      ],
      [
        "From live show to saved list",
        "Presentation mode hides the editing controls during a stream. After the vote, the host can export a PNG for sharing or save the rankings as JSON to edit later.",
      ],
    ],
  },
  {
    slug: "redact-privately",
    image: "/work/redact-privately.avif",
    alt: "Redact Privately with the upload area and sample documents",
    title: "Redact Privately",
    description:
      "I built a browser tool that removes sensitive details from PDFs and screenshots without uploading the files. It also checks for text hidden under black boxes.",
    stack: ["Astro", "Preact", "PDF.js"],
    notes: [
      [
        "Why a black box can leak text",
        "A rectangle can hide a line on screen while leaving the text underneath selectable. I built a checker that compares text positions with the pixels on the rendered page and flags likely gaps in a redaction.",
      ],
      [
        "Keeping files on the device",
        "The browser reads the document and suggests sensitive details to cover. People can review those suggestions or draw their own boxes. The document stays on the device throughout.",
      ],
      [
        "The trade-off in the export",
        "The tool writes the redactions into the pixels of each page and creates a new PDF from those images. That removes the original text layer, so the remaining text also loses its search and copy functions.",
      ],
    ],
  },
]

export const projects = [...products, ...tools, ...games]
export type { Project }
