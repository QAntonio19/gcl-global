import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.argv[2]
const PORT = Number(process.argv[3] || 8899)
const TYPES = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.ttf': 'font/ttf', '.eot': 'application/vnd.ms-fontobject', '.cur': 'image/x-icon',
  '.json': 'application/json',
}

http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0])
  let file = path.join(ROOT, p)
  try {
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html')
    if (!fs.existsSync(file)) {
      // WordPress-style extensionless permalinks
      const alt = path.join(ROOT, p, 'index.html')
      if (fs.existsSync(alt)) file = alt
      else if (!path.extname(p) && fs.existsSync(path.join(ROOT, 'index.html'))) {
        file = path.join(ROOT, 'index.html') // SPA fallback
      } else { res.writeHead(404); return res.end('not found: ' + p) }
    }
    let type = TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream'
    if (/^(text\/|application\/json)/.test(type)) type += '; charset=utf-8'
    res.writeHead(200, { 'Content-Type': type })
    fs.createReadStream(file).pipe(res)
  } catch (e) {
    res.writeHead(500); res.end(String(e))
  }
}).listen(PORT, () => console.log('serving ' + ROOT + ' on http://localhost:' + PORT))
