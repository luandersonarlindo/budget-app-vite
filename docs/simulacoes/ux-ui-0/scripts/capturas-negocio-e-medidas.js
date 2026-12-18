async page => {
  const OUT = '/home/luan/Documentos/Projetos/budget-app-vite/docs/simulacoes/ux-ui-0/antes/'
  const combos = [
    { id: '390-claro-normal', w: 390, theme: 'light', font: 'normal' },
    { id: '390-escuro-normal', w: 390, theme: 'dark', font: 'normal' },
    { id: '390-claro-maior', w: 390, theme: 'light', font: 'maior' },
    { id: '390-escuro-maior', w: 390, theme: 'dark', font: 'maior' },
    { id: '360-claro-maior', w: 360, theme: 'light', font: 'maior' },
  ]
  const log = [], audit = {}
  const measure = () => page.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && !e.closest('[aria-hidden=true]') }
    const small = [...document.querySelectorAll('button,a[href],[role=tab],input:not([type=checkbox]),select,[role=menuitem]')].filter(vis).map(e => ({ e, r: e.getBoundingClientRect() })).filter(x => x.r.height < 43.5).map(x => `${(x.e.getAttribute('aria-label') || x.e.textContent || x.e.placeholder || x.e.tagName).trim().slice(0, 28)} ${Math.round(x.r.width)}x${Math.round(x.r.height)}`)
    const over = document.documentElement.scrollWidth - document.documentElement.clientWidth
    return { small, over }
  })
  for (const c of combos) {
    await page.setViewportSize({ width: c.w, height: 844 })
    await page.goto('http://localhost:5173/dashboard')
    await page.evaluate(({ theme, font }) => { localStorage.setItem('theme', theme); localStorage.setItem('fontSize', font) }, c)
    await page.reload()
    await page.getByRole('button', { name: 'Menu', exact: true }).waitFor()
    const shot = async (name) => { await page.waitForTimeout(250); await page.screenshot({ path: `${OUT}${c.id}__${name}.png`, fullPage: true }); audit[`${c.id} ${name}`] = await measure() }
    const step = async (name, fn) => { try { await fn(); await shot(name) } catch (e) { log.push(`${c.id} ${name}: ${String(e.message).split('\n')[0]}`) } }
    const menu = async (item) => { await page.getByRole('button', { name: 'Menu', exact: true }).click(); await page.getByRole('button', { name: item, exact: true }).click(); await page.waitForTimeout(300) }
    await menu('Meu negócio')
    await step('12-negocio-periodo', async () => { await page.getByRole('button', { name: 'Abrir o período' }).click() })
    for (const t of await page.getByRole('tab').allInnerTexts()) {
      await step('13-negocio-aba-' + t.trim().toLowerCase().replace(/[^a-z]+/g, '-').slice(0, 16), async () => { await page.getByRole('tab', { name: t.trim() }).click() })
    }
    await page.goto('http://localhost:5173/dashboard'); await page.getByRole('button', { name: 'Menu', exact: true }).waitFor(); await menu('Meu negócio')
    await step('14-negocio-novo-periodo', async () => { await page.getByRole('button', { name: 'Novo período' }).click() })
    // medidas das telas já capturadas por etapa 1
    await page.goto('http://localhost:5173/dashboard'); await page.getByRole('button', { name: 'Menu', exact: true }).waitFor(); await menu('Dinheiro de casa')
    await step('15-casa-lista-medida', async () => {})
    await page.getByRole('button', { name: 'Abrir o mês' }).click()
    await step('16-casa-mes-medida', async () => {})
  }
  return JSON.stringify({ log, audit }, null, 1)
}
