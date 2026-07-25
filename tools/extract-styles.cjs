// Extracts the <style> blocks WordPress inlined in each page <head> into a
// single deduplicated stylesheet: public/css/wp-inline.css
// Run: node tools/extract-styles.js

const fs = require('fs')
const path = require('path')

const ROOT = path.join(__dirname, '..', 'legacy')
const OUT = path.join(__dirname, '..', 'public', 'css', 'wp-inline.css')

const FILES = {
  home: 'index.html',
  gdd: 'growth-driven-design/index.html',
  inbound: 'inbound-marketing/index.html',
  contact: 'contact-us/index.html',
  'post-social': 'wave-of-social-media-overwhelms-digital-marketing-in-2018/index.html',
  'post-gdd': 'how-can-a-growth-driven-design-optimize-your-website/index.html',
  'post-inbound': 'inbound-marketing-a-coming-of-age-technique-loved-by-all/index.html',
}

// The blocks used to live in the page HTML, so relative url() paths were
// resolved against the site root. Now they live in /css/, so make them absolute.
function fixUrls(css) {
  return css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (match, quote, url) => {
    const u = url.trim()
    if (!u || /^(https?:|\/\/|\/|data:|#)/i.test(u)) return match
    const abs = '/' + u.replace(/^(\.\.\/)+/, '').replace(/^\.\//, '')
    return `url(${quote}${abs}${quote})`
  })
}

const seen = new Set()
const out = []

for (const [name, file] of Object.entries(FILES)) {
  let html = fs.readFileSync(path.join(ROOT, file), 'utf8')

  // <noscript> holds no-JS fallbacks (e.g. forcing .wpb_animate_when_almost_visible
  // to opacity:1). Including them would disable the Visual Composer animations.
  html = html.replace(/<noscript[\s\S]*?<\/noscript>/gi, '')

  const blocks = [...html.matchAll(/<style[^>]*id="([^"]*)"[^>]*>([\s\S]*?)<\/style>|<style[^>]*>([\s\S]*?)<\/style>/gi)]
  let added = 0

  for (const m of blocks) {
    const id = m[1] || '(anon)'
    const css = (m[2] !== undefined ? m[2] : m[3]).trim()
    if (!css) continue

    const key = css.length + ':' + css.slice(0, 200)
    if (seen.has(key)) continue // identical block already emitted by another page
    seen.add(key)

    out.push(`/* ===== ${name} — <style id="${id}"> ===== */\n${fixUrls(css)}\n`)
    added++
  }
  console.log(`${name.padEnd(14)} bloques=${blocks.length} nuevos=${added}`)
}

fs.mkdirSync(path.dirname(OUT), { recursive: true })
fs.writeFileSync(OUT, out.join('\n'))
console.log(`\nwp-inline.css: ${fs.statSync(OUT).size} bytes`)
