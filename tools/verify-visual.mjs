// Captura ambas versiones y las compara pixel a pixel.
// uso: node verify.mjs <scratchpad> <urlOriginal> <urlReact>
import fs from 'node:fs'
import { chromium } from 'playwright'
import { PNG } from 'pngjs'
import pixelmatch from 'pixelmatch'

const [SP, ORIG, REACT] = process.argv.slice(2)

const ROUTES = [
  ['/', '/', 'home'],
  ['/growth-driven-design/', '/growth-driven-design', 'gdd'],
  ['/inbound-marketing/', '/inbound-marketing', 'inbound'],
  ['/contact-us/', '/contact-us', 'contact'],
  ['/wave-of-social-media-overwhelms-digital-marketing-in-2018/', '/wave-of-social-media-overwhelms-digital-marketing-in-2018', 'post-social'],
  ['/how-can-a-growth-driven-design-optimize-your-website/', '/how-can-a-growth-driven-design-optimize-your-website', 'post-gdd'],
  ['/inbound-marketing-a-coming-of-age-technique-loved-by-all/', '/inbound-marketing-a-coming-of-age-technique-loved-by-all', 'post-inbound'],
]

async function shoot(page, url, out) {
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)
  // recorre la pagina para disparar las animaciones "almost visible"
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.8
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 110))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(1400)
  await page.screenshot({ path: out, fullPage: true })
}

const browser = await chromium.launch({ args: ['--no-sandbox'] })
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
const errors = []
const page = await ctx.newPage()
page.on('pageerror', (e) => errors.push(e.message.slice(0, 140)))
page.on('console', (m) => m.type() === 'error' && errors.push('CONSOLE: ' + m.text().slice(0, 140)))

fs.mkdirSync(`${SP}/A`, { recursive: true })
fs.mkdirSync(`${SP}/B`, { recursive: true })

const rows = []
for (const [ro, rr, name] of ROUTES) {
  await shoot(page, ORIG + ro, `${SP}/A/${name}.png`)
  await shoot(page, REACT + rr, `${SP}/B/${name}.png`)

  const a = PNG.sync.read(fs.readFileSync(`${SP}/A/${name}.png`))
  const b = PNG.sync.read(fs.readFileSync(`${SP}/B/${name}.png`))
  if (a.width !== b.width || a.height !== b.height) {
    rows.push({ pagina: name, tamano: `${a.width}x${a.height} vs ${b.width}x${b.height}`, distintos: 'DIMENSIONES DISTINTAS', pct: '-' })
    continue
  }
  const diff = new PNG({ width: a.width, height: a.height })
  const px = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.1 })
  fs.writeFileSync(`${SP}/diff-${name}.png`, PNG.sync.write(diff))
  rows.push({
    pagina: name,
    tamano: `${a.width}x${a.height}`,
    distintos: px,
    pct: (px / (a.width * a.height) * 100).toFixed(3) + '%',
  })
}

console.table(rows)
console.log(errors.length ? 'ERRORES JS:\n' + [...new Set(errors)].join('\n') : 'Sin errores de JavaScript')
await browser.close()
