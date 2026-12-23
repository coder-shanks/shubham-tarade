import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "@fontsource-variable/geist/index.css"
import "./index.css"
import App from "./App"
import { ThemeProvider } from "@/components/theme-provider"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="system" storageKey="portfolio-theme">
      <App />
    </ThemeProvider>
  </StrictMode>
)
