// Адреса картинок в коде написаны от корня домена (`/ars/…`).
// На GitHub Pages сайт лежит в /ModulRosta/, и такой адрес уходит мимо сборки.
// Сборка подставляет withBase вокруг каждого корневого пути к файлу.

const EXT = 'svg|png|jpe?g|webp|gif|avif|mp4|webm|woff2?|mp3'
const IMPORT = `import { withBase } from 'vitepress'\n`

function alreadyWrapped(source, index) {
  const before = source.slice(Math.max(0, index - 24), index)
  return /(?:^|[^\w.])(?:withBase|asset|to)\(\s*$/.test(before)
}

export function prefixAssetSources(code, id = '') {
  const styles = []
  let next = code.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, (block) => {
    styles.push(block)
    return `\0STYLE${styles.length - 1}\0`
  })

  next = next.replace(
    new RegExp(String.raw`(?<!:)\b(src|poster)\s*=\s*(["'])(\/[^"']+\.(?:${EXT}))\2`, 'g'),
    (match, attr, _q, path, offset) => {
      if (alreadyWrapped(next, offset)) return match
      return `:${attr}="withBase('${path}')"`
    },
  )

  next = next.replace(
    new RegExp(String.raw`(["'\`])(\/(?:\\.|[^"'\`\\\n])+?\.(?:${EXT}))\1`, 'g'),
    (match, q, path, offset) => {
      if (alreadyWrapped(next, offset)) return match
      return `withBase(${q}${path}${q})`
    },
  )

  next = next.replace(
    new RegExp(String.raw`\`(\/[^\\\`]{0,240}\$\{[^\\\`]*\.(?:${EXT})[^\\\`]*)\``, 'g'),
    (match, body, offset) => {
      if (alreadyWrapped(next, offset)) return match
      return `withBase(\`${body}\`)`
    },
  )

  next = next.replace(/\0STYLE(\d+)\0/g, (_, n) => styles[Number(n)])

  if (!next.includes('withBase(')) return code
  if (/import\s*\{[^}]*\bwithBase\b[^}]*\}\s*from\s*['"]vitepress['"]/.test(next)) return next

  const file = id.split('?')[0]
  if (file.endsWith('.vue') || file.endsWith('.md')) {
    if (/<script\b[^>]*\bsetup\b[^>]*>/.test(next)) {
      return next.replace(/<script\b([^>]*\bsetup\b[^>]*)>/, `<script$1>\n${IMPORT}`)
    }
    const block = `<script setup>\n${IMPORT}</script>\n`
    if (file.endsWith('.md') && next.startsWith('---')) {
      return next.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, (fm) => `${fm}\n${block}`)
    }
    return block + next
  }
  return IMPORT + next
}

export function prefixPublicAssets() {
  return {
    name: 'prefix-public-assets',
    enforce: 'pre',
    transform(code, id) {
      const file = id.split('?')[0]
      if (file.includes('node_modules') || file.includes('/.vitepress/dist/') || file.includes('/.vitepress/cache/')) return
      if (file.endsWith('prefix-assets.mjs') || file.endsWith('config.mts')) return
      if (!/\.(vue|md|js|mjs|ts|mts)$/.test(file)) return
      const out = prefixAssetSources(code, file)
      if (out === code) return
      return out
    },
  }
}

const isMain = process.argv[1] && process.argv[1].endsWith('prefix-assets.mjs')
if (isMain) {
  const cases = [
    ["icon: '/ars/id.svg'", "icon: withBase('/ars/id.svg')"],
    ['src="/icons/aktiv-icon.svg"', `:src="withBase('/icons/aktiv-icon.svg')"`],
    ['src= "/icons/aktiv-icon.svg"', `:src="withBase('/icons/aktiv-icon.svg')"`],
    [':src="asset(img.src)"', ':src="asset(img.src)"'],
    ["to('/runscale_logo_2026_2.svg')", "to('/runscale_logo_2026_2.svg')"],
    ["withBase('/ars/id.svg')", "withBase('/ars/id.svg')"],
    ['`/woodled/lp/wdld-lp-slider-${i + 1}.jpg`', 'withBase(`/woodled/lp/wdld-lp-slider-${i + 1}.jpg`)'],
    ['![бан](/brew_intro_ban.svg)', '![бан](/brew_intro_ban.svg)'],
    ["href: '/launches'", "href: '/launches'"],
    ['<style>\n.a{background:url(/icons/x.svg)}\n</style>', '<style>\n.a{background:url(/icons/x.svg)}\n</style>'],
  ]
  let failed = 0
  for (const [input, expect] of cases) {
    const out = prefixAssetSources(`<script setup>\n${input}\n</script>\n`, 't.vue')
    const body = out.replace(/import \{ withBase \} from 'vitepress'\n/, '')
    if (!body.includes(expect)) {
      failed++
      console.log('FAIL\n in: ', input, '\n out:', body.trim(), '\n want:', expect)
    }
  }
  const injected = prefixAssetSources(`<template><img src="/a.svg"></template>\n`, 't.vue')
  if (!injected.includes(`import { withBase }`)) {
    failed++
    console.log('FAIL import', injected)
  }
  const js = prefixAssetSources(`export const IMG = { oak: '/woodled/oak.svg' }\n`, 'woodled-data.js')
  if (!js.startsWith('import { withBase }')) {
    failed++
    console.log('FAIL js import', js)
  }
  console.log(failed ? `failed ${failed}` : 'ok')
  process.exit(failed ? 1 : 0)
}
