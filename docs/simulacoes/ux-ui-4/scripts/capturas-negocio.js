async page => {
  const OUT = '/home/luan/Documentos/Projetos/budget-app-vite/docs/simulacoes/ux-ui-4/__PASTA__/'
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
    return [...document.querySelectorAll('button,a[href],[role=tab],input:not([type=checkbox]),select,[role=menuitem]')].filter(vis).map(e => ({ e, r: e.getBoundingClientRect() })).filter(x => x.r.height < 43.5).map(x => `${(x.e.getAttribute('aria-label') || x.e.textContent || x.e.tagName).trim().slice(0, 28)} ${Math.round(x.r.width)}x${Math.round(x.r.height)}`)
  })
  for (const c of combos) {
    await page.setViewportSize({ width: c.w, height: 844 })
    await page.evaluate(({ snap, theme, font }) => { localStorage.clear(); for (const [k, v] of Object.entries(JSON.parse(snap))) localStorage.setItem(k, v); localStorage.setItem('theme', theme); localStorage.setItem('fontSize', font) }, { snap, theme: c.theme, font: c.font })
    await page.goto('http://localhost:5173/dashboard')
    await page.getByRole('button', { name: 'Menu', exact: true }).waitFor()
    const shot = async (name) => { await page.waitForTimeout(250); await page.screenshot({ path: `${OUT}${c.id}__${name}.png`, fullPage: true }); small[`${c.id} ${name}`] = await measure() }
    const step = async (name, fn) => { try { await fn(); await shot(name) } catch (e) { log.push(`${c.id} ${name}: ${String(e.message).split('\n')[0]}`) } }
    const menu = async (item) => { await page.getByRole('button', { name: 'Menu', exact: true }).click(); await page.getByRole('button', { name: item, exact: true }).click(); await page.waitForTimeout(300) }
    await menu('Meu negócio')
    await step('01-lista-periodos', async () => {})
    await step('02-lista-quem-me-deve', async () => { await page.getByRole('tab', { name: /Quem me deve/ }).click() })
    await page.getByRole('tab', { name: 'Períodos' }).click()
    await step('03-lista-opcoes-periodo', async () => { await page.getByRole('button', { name: /Opções/ }).first().click() })
    await page.keyboard.press('Escape')
    await page.getByRole('button', { name: 'Abrir o período' }).click()
    await step('04-periodo-vendas-e-gastos', async () => {})
    await step('05-periodo-opcoes-venda', async () => { await page.getByRole('button', { name: /Opções: ações de Marmitas/ }).click() })
    await page.keyboard.press('Escape')
    await step('06-periodo-detalhes-lucro', async () => { await page.getByRole('tab', { name: 'Detalhes do lucro' }).click() })
    await page.getByRole('tab', { name: 'Vendas e gastos' }).click()
    await step('07-periodo-adicionar-venda', async () => { await page.getByRole('button', { name: /(Adicionar )?[Vv]enda com detalhes/ }).click() })
    await page.keyboard.press('Escape')
    await step('08-periodo-recebi-tudo', async () => { await page.getByRole('button', { name: /Recebi tudo/ }).first().click() })
  }
  return JSON.stringify({ log, small }, null, 1)
}
