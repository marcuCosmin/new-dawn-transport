// The standalone server doesn't include the browser files (JS, CSS, fonts): copy them in
import { cpSync } from "node:fs"

cpSync(".next/static", ".next/standalone/.next/static", { recursive: true })
