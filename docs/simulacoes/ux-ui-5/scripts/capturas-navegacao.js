async page => {
  const OUT = '/home/luan/Documentos/Projetos/budget-app-vite/docs/simulacoes/ux-ui-5/__PASTA__/'
  const combos = [
    { id: '390-claro-normal', w: 390, theme: 'light', font: 'normal' },
    { id: '390-escuro-normal', w: 390, theme: 'dark', font: 'normal' },
    { id: '390-claro-maior', w: 390, theme: 'light', font: 'maior' },
    { id: '360-claro-maior', w: 360, theme: 'light', font: 'maior' },
  ]
  const log = [], small = {}
  await page.goto('http://localhost:5173/')
  await page.getByRole('link', { name: 'Ver um exemplo do app' }).click()
  await page.getByRole('button', { name: 'Menu', exact: true }).waitFor()
  const snap = await page.evaluate(() => JSON.stringify(Object.fromEntries(Object.entries(localStorage))))
  const measure = () => page.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && !e.closest('[aria-hidden=true]') }
    return [...document.querySelectorAll('button,a[href],[role=tab],input:not([type=checkbox]),select,[role=menuitem],[role=radio]')].filter(vis).map(e => ({ e, r: e.getBoundingClientRect() })).filter(x => x.r.height < 43.5).map(x => `${(x.e.getAttribute('aria-label') || x.e.textContent || x.e.tagName).trim().slice(0, 28)} ${Math.round(x.r.width)}x${Math.round(x.r.height)}`)
  })
  for (const c of combos) {
    await page.setViewportSize({ width: c.w, height: 844 })
    await page.evaluate(({ snap, theme, font }) => { localStorage.clear(); for (const [k, v] of Object.entries(JSON.parse(snap))) localStorage.setItem(k, v); localStorage.setItem('theme', theme); localStorage.setItem('fontSize', font) }, { snap, theme: c.theme, font: c.font })
    const open = async () => { await page.goto('http://localhost:5173/dashboard'); await page.getByRole('button', { name: 'Menu', exact: true }).waitFor() }
    await open()
    const shot = async (name) => { await page.waitForTimeout(250); await page.screenshot({ path: `${OUT}${c.id}__${name}.png`, fullPage: true }); small[`${c.id} ${name}`] = await measure() }
    const step = async (name, fn) => { try { await fn(); await shot(name) } catch (e) { log.push(`${c.id} ${name}: ${String(e.message).split('\n')[0]}`) } }
    const menu = async (item) => { await page.getByRole('button', { name: 'Menu', exact: true }).click(); await page.getByRole('button', { name: item, exact: true }).click(); await page.waitForTimeout(300) }
    await step('01-menu-aberto', async () => { await page.getByRole('button', { name: 'Menu', exact: true }).click() })
    await page.keyboard.press('Escape')
    await step('02-casa-lista', async () => { await menu('Dinheiro de casa') })
    await step('03-casa-opcoes-do-mes', async () => { await page.getByRole('button', { name: /Opções/ }).first().click() })
    await page.keyboard.press('Escape')
    await step('04-casa-novo-mes', async () => { await page.getByRole('button', { name: 'Novo mês' }).click() })
    await open(); await menu('Dinheiro de casa')
    await step('05-casa-tipos-de-gasto', async () => { await page.getByRole('button', { name: 'Tipos de gasto' }).click() })
    await open(); await menu('Dinheiro de casa')
    await page.getByRole('button', { name: 'Abrir o mês' }).click()
    await step('06-mes-mais', async () => { await page.getByRole('button', { name: 'Mais', exact: true }).click() })
    await page.keyboard.press('Escape')
    await step('07-tamanho-da-letra', async () => { await page.getByRole('button', { name: /Tamanho da letra/ }).click() })
    await page.keyboard.press('Escape')
    await open(); await menu('Sobre e privacidade')
    await step('08-sobre', async () => {})
  }
  return JSON.stringify({ log, small }, null, 1)
}
