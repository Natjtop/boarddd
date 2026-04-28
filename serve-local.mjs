import { createReadStream, existsSync } from "node:fs"
import { readFile } from "node:fs/promises"
import { createServer } from "node:http"
import { extname, join, normalize } from "node:path"

const root = "C:/Users/roman/Downloads/b_0dV0Oa1qutW"
const appRoot = join(root, ".next", "server", "app")
const staticRoot = join(root, ".next", "static")
const publicRoot = join(root, "public")
const port = 3000

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".ico": "image/x-icon",
}

function sendFile(res, path) {
  const type = contentTypes[extname(path)] ?? "application/octet-stream"
  res.writeHead(200, { "Content-Type": type })
  createReadStream(path).pipe(res)
}

function notFound(res) {
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" })
  res.end("Not found")
}

function appHtmlPath(urlPath) {
  const trimmed = urlPath.replace(/^\/+|\/+$/g, "")
  if (!trimmed) return join(appRoot, "index.html")
  return join(appRoot, `${trimmed}.html`)
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://127.0.0.1:${port}`)
  const pathname = decodeURIComponent(url.pathname)

  if (pathname.startsWith("/_next/static/")) {
    const rel = pathname.replace("/_next/static/", "")
    const target = normalize(join(staticRoot, rel))
    if (existsSync(target)) return sendFile(res, target)
    return notFound(res)
  }

  const publicTarget = normalize(join(publicRoot, pathname.replace(/^\/+/, "")))
  if (pathname !== "/" && existsSync(publicTarget)) {
    return sendFile(res, publicTarget)
  }

  const htmlTarget = appHtmlPath(pathname)
  if (existsSync(htmlTarget)) {
    const html = await readFile(htmlTarget, "utf8")
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" })
    res.end(html)
    return
  }

  return notFound(res)
})

server.listen(port, "127.0.0.1", () => {
  console.log(`Static preview ready on http://127.0.0.1:${port}`)
})
