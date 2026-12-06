// Mede o contraste (WCAG) dos tokens de cor de src/index.css nos dois temas.
// Regra dos 4,5 (docs/DESIGN.md): todo par que carrega sentido mede 4,5:1 ou mais.
// Uso: node scripts/contraste.mjs   (sai com erro se algum par falhar)
import { readFileSync } from 'node:fs'
function oklchToLinear(L, C, H) {
  const h = H * Math.PI / 180, a = C * Math.cos(h), b = C * Math.sin(h)
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b
  const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3
  const r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s
  const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s
  const bb = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  return [r, g, bb].map((v) => Math.min(1, Math.max(0, v)))
}
function lin(c) {
  if (c.startsWith('#')) {
    const n = c.slice(1); const v = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255)
    return v.map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
  }
  const [L, C, H] = c.match(/[\d.]+/g).map(Number); return oklchToLinear(L, C, H)
}
// mistura (para fundos com transparência: cor a X% sobre a base), no espaço linear (aproximação)
const enc = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055)
const dec = (x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
// o navegador compõe a opacidade no sRGB codificado (com gama)
function mix(fg, bg, p) { const a = lin(fg).map(enc), b = lin(bg).map(enc); return a.map((v, i) => dec(v * p + b[i] * (1 - p))) }
const Y = (rgb) => 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]
const ratio = (a, b) => { const [x, y] = [Y(a), Y(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
export function check(theme, pairs) {
  let ok = true
  for (const [name, fg, bg, tint, min = 4.5] of pairs) {
    const back = tint ? mix(tint[0], bg, tint[1]) : lin(bg)
    const r = ratio(lin(fg), back); if (r < min) ok = false
    console.log(`${r >= min ? '✓' : '✗'} ${theme.padEnd(6)} ${name.padEnd(34)} ${r.toFixed(2)}:1`)
  }
  return ok
}
function block(css, selector) {
  const start = css.indexOf(`${selector} {`)
  const body = css.slice(start, css.indexOf('}', start))
  return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]))
}
const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8')
const T = { claro: block(css, ':root'), escuro: block(css, '.dark') }
let all = true
for (const theme of ['claro', 'escuro']) {
  const t = T[theme]
  const pairs = []
  for (const s of ['background', 'card', 'muted']) {
    for (const fg of ['foreground', 'muted-foreground', 'destaque', 'success', 'warning', 'destructive', 'viz-entrada', 'viz-saida', 'viz-serie-1', 'viz-acumulado']) pairs.push([`${fg} / ${s}`, t[fg], t[s]])
  }
  pairs.push(['primary-foreground / primary', t['primary-foreground'], t.primary])
  pairs.push(['primary / card', t.primary, t.card])
  pairs.push(['primary / background', t.primary, t.background])
  pairs.push(['nota-foreground / nota', t['nota-foreground'], t.nota])
  pairs.push(['nota-suave / nota', t['nota-suave'], t.nota])
  pairs.push(['nota-foreground / nota-falta', t['nota-foreground'], t['nota-falta']])
  pairs.push(['nota-suave / nota-falta', t['nota-suave'], t['nota-falta']])
  pairs.push(['cedula-fg / cedula', t['cedula-foreground'], t.cedula])
  pairs.push(['moeda-fg / moeda', t['moeda-foreground'], t.moeda])
  pairs.push(['rodape-fg / rodape', t['rodape-foreground'], t.rodape])
  pairs.push(['input (borda) / card', t.input, t.card, null, 3])
  pairs.push(['ring / card', t.ring, t.card])
  pairs.push(['foreground / destaque-suave', t.foreground, t['destaque-suave']])
  pairs.push(['muted-fg / destaque-suave', t['muted-foreground'], t['destaque-suave']])
  pairs.push(['destaque / destaque-suave', t.destaque, t['destaque-suave']])
  for (const c of ['success', 'warning', 'destructive']) pairs.push([`${c} / tinta 10% no card`, t[c], t.card, [t[c], 0.10]])
  all = check(theme, pairs) && all
}
process.exit(all ? 0 : 1)
