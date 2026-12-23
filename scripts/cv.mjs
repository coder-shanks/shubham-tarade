import { execFileSync } from "node:child_process"
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { pathToFileURL } from "node:url"

const { profile, contact, socials, experience, education, summary, cv } =
  JSON.parse(readFileSync("src/data/resume.json", "utf8"))

const jobs = experience
  .map(
    (job) => `
  <section>
    <h3><span>${job.company} · ${job.title}</span><time>${job.period}</time></h3>
    <ul>${job.bullets
      .slice(0, job.cvBullets)
      .map((item) => `<li>${item}</li>`)
      .join("")}</ul>
  </section>`
  )
  .join("")

const html = `<!doctype html>
<html lang="en">
<meta charset="UTF-8">
<title>${profile.name} — ${profile.title}</title>
<style>
  @page { size: A4; margin: 14mm 16mm }
  body { margin: 0; font: 11pt/1.39 Arial, sans-serif; color: #222 }
  h1, h2, h3, p, ul { margin: 0 }
  h1 { font-size: 26pt; line-height: 1.1; letter-spacing: -.8pt }
  header p { margin: 3pt 0 6pt; font-size: 14pt }
  address { font-style: normal; font-size: 10.5pt; margin-bottom: 10pt }
  a { color: inherit; text-underline-offset: 2pt }
  h2 { font-size: 14pt; margin: 13pt 0 6pt; border-bottom: 1px solid #bbb; padding-bottom: 2pt }
  section { margin: 8pt 0; break-inside: avoid }
  h3 { display: flex; align-items: baseline; justify-content: space-between; font-size: 11.5pt }
  time { font-size: 10.5pt; font-weight: normal; white-space: nowrap }
  ul { padding-left: 15pt }
  li, p + p { margin-top: 3pt }
</style>
<header>
  <h1>${profile.name}</h1>
  <p>${profile.title}</p>
  <address>
    <a href="mailto:${contact.email}">${contact.email}</a> &nbsp; · &nbsp;
    <a href="${socials.linkedin}">${socials.linkedin.replace("https://www.", "")}</a> &nbsp; · &nbsp;
    <a href="${socials.github}">${socials.github.replace("https://", "")}</a>
  </address>
</header>
<p>${summary}</p>
<h2>Experience</h2>
${jobs}
<h2>Selected projects</h2>
<p><strong>Tier List Maker</strong> — Built a React ranking board where viewers vote from their phones and the host can apply the results during a live stream.</p>
<p><strong>Redact Privately</strong> — Used PDF.js to check for text hidden under black boxes. The tool redacts PDFs and screenshots in the browser without uploading files.</p>
<p><strong><a href="https://konkan-summer.strawhatss.workers.dev">Konkan Summer</a></strong> — Built a 3D village in Three.js with lighting that changes from afternoon to dusk. Packaged the game and its assets in a single HTML file that runs offline.</p>
<p><strong><a href="https://ginja-ninja.strawhatss.workers.dev">Ginja Ninja</a></strong> — Built a platform game in Phaser and TypeScript. Wrote a script to turn Gemini artwork into game sprites without cropping each frame by hand.</p>
<h2>Education</h2>
<h3><span>${education.degree}</span><time>${education.period}</time></h3>
<p>${education.school} · CGPA ${education.grade}</p>
</html>`

const chrome =
  process.env.CHROMIUM_PATH ||
  (process.platform === "darwin"
    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    : "google-chrome")
const dir = mkdtempSync(join(tmpdir(), "portfolio-cv-"))
try {
  const source = join(dir, "cv.html")
  writeFileSync(source, html)
  execFileSync(chrome, [
    "--headless",
    "--disable-gpu",
    "--disable-background-networking",
    "--no-pdf-header-footer",
    "--user-data-dir=" + join(dir, "profile"),
    "--print-to-pdf=" + resolve("public", cv.slice(1)),
    pathToFileURL(source).href,
  ])
} finally {
  rmSync(dir, { recursive: true, force: true, maxRetries: 3 })
}
