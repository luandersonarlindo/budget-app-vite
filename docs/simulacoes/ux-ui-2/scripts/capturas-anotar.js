// Rodada 2: anotar em segundos. Rodar em sessão --mobile (toque). Troque OUT para antes/ ou depois/.
async page => {
  const OUT = '/home/luan/Documentos/Projetos/budget-app-vite/docs/simulacoes/ux-ui-2/__PASTA__/'
  const combos = [
    { id: '390-claro-normal', w: 390, theme: 'light', font: 'normal' },
    { id: '390-escuro-normal', w: 390, theme: 'dark', font: 'normal' },
    { id: '390-claro-maior', w: 390, theme: 'light', font: 'maior' },
    { id: '360-claro-maior', w: 360, theme: 'light', font: 'maior' },
  ]
  const log = [], small = {}
  await page.goto('http://localhost:5173/'); await page.getByRole('link', { name: 'Ver um exemplo do app' }).click(); await page.waitForTimeout(800)
  const measure = () => page.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !e.closest('[aria-hidden=true]') }
    return [...document.querySelectorAll('button,a[href],[role=tab],[role=checkbox],input:not([type=checkbox]),select,label')].filter(vis).map(e => [(e.getAttribute('aria-label') || e.textContent || e.placeholder || e.id || '').trim().slice(0, 30), Math.round(e.getBoundingClientRect().height)]).filter(x => x[1] < 43.5)
  })
  for (const c of combos) {
    await page.setViewportSize({ width: c.w, height: 844 })
    await page.goto('http://localhost:5173/dashboard')
    await page.evaluate(({ theme, font }) => { localStorage.setItem('theme', theme); localStorage.setItem('fontSize', font) }, c)
    await page.reload()
    await page.getByRole('button', { name: 'Menu', exact: true }).click(); await page.getByRole('button', { name: 'Dinheiro de casa', exact: true }).click()
    await page.getByRole('button', { name: 'Abrir o mês' }).click(); await page.waitForTimeout(500)
    const card = page.getByRole('textbox', { name: 'Anotar um gasto' }).locator('xpath=ancestor::*[contains(@class,"mb-6")][1]')
    const shotCard = async (n) => { await page.waitForTimeout(200); await card.screenshot({ path: `${OUT}${c.id}__${n}.png` }); small[`${c.id} ${n}`] = await measure() }
    const shotPage = async (n) => { await page.waitForTimeout(300); await page.screenshot({ path: `${OUT}${c.id}__${n}.png`, fullPage: true }); small[`${c.id} ${n}`] = await measure() }
    const step = async (n, fn, shot) => { try { await fn(); await shot(n) } catch (e) { log.push(`${c.id} ${n}: ${String(e.message).split('\n')[0]}`) } }
    const box = page.getByRole('textbox', { name: 'Anotar um gasto' })
    await step('01-anotar-parado', async () => {}, shotCard)
    await step('02-anotar-digitado', async () => { await box.fill('pão 12,50') }, shotCard)
    await step('03-anotar-anotado', async () => { await page.getByRole('button', { name: 'Anotar', exact: true }).first().click() }, shotCard)
    await step('04-anotar-vazio', async () => { await page.getByRole('button', { name: 'Anotar', exact: true }).first().click() }, shotCard)
    await step('05-detalhes', async () => { await page.getByRole('button', { name: /(Adicionar gasto com detalhes|Anotar com mais detalhes)/ }).click() }, shotPage)
    await step('06-detalhes-fixa', async () => { await page.getByLabel(/(Conta fixa \(repete todo mês\)|Repete todo mês)/).check() }, shotPage)
    await step('07-detalhes-parcelada', async () => { await page.getByLabel('Compra parcelada').check() }, shotPage)
    await step('08-detalhes-erro', async () => { await page.getByRole('button', { name: 'Salvar' }).click() }, shotPage)
    await page.keyboard.press('Escape')
    const cancel = page.getByRole('button', { name: 'Cancelar' }); if (await cancel.count()) await cancel.first().click().catch(() => {})
    await step('09-entrou', async () => { await page.locator('dl button').first().click() }, shotPage)
  }
  return JSON.stringify({ log, small }, null, 1)
}
