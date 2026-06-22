import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { App } from "./App"
import { readStorage, STORAGE_KEYS } from "./lib/storage"
import "./index.css"

document.documentElement.dataset.theme = readStorage(STORAGE_KEYS.theme, "light")

const rootElement = document.getElementById("root")

if (!rootElement) {
  throw new Error("Root element was not found")
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
