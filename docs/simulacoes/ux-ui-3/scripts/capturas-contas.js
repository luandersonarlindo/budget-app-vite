// Rodada 3: contas, parcelas e estados. Sessão --mobile (toque). Troque __PASTA__ por antes/depois.
async page => {
  const OUT = '/home/luan/Documentos/Projetos/budget-app-vite/docs/simulacoes/ux-ui-3/__PASTA__/'
  const combos = [
    { id: '390-claro-normal', w: 390, theme: 'light', font: 'normal' },
    { id: '390-escuro-normal', w: 390, theme: 'dark', font: 'normal' },
    { id: '390-claro-maior', w: 390, theme: 'light', font: 'maior' },
    { id: '360-claro-maior', w: 360, theme: 'light', font: 'maior' },
  ]
  const log = [], small = {}
  await page.goto('http://localhost:5173/'); await page.getByRole('link', { name: 'Ver um exemplo do app' }).click(); await page.waitForTimeout(800)
  const orig = await page.evaluate(() => localStorage.getItem('budgets'))
  const measure = () => page.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !e.closest('[aria-hidden=true]') }
    return [...document.querySelectorAll('button,a[href],[role=tab],summary,[role=menuitem]')].filter(vis).map(e => [(e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 30), Math.round(e.getBoundingClientRect().height)]).filter(x => x[1] < 43.5)
  })
  for (const c of combos) {
    await page.setViewportSize({ width: c.w, height: 844 })
    await page.goto('http://localhost:5173/dashboard')
    await page.evaluate(({ theme, font, orig }) => { localStorage.setItem('theme', theme); localStorage.setItem('fontSize', font); localStorage.setItem('budgets', orig) }, { ...c, orig })
    await page.reload()
    const open = async () => { await page.getByRole('button', { name: 'Menu', exact: true }).click(); await page.getByRole('button', { name: 'Dinheiro de casa', exact: true }).click(); await page.getByRole('button', { name: 'Abrir o mês' }).click(); await page.waitForTimeout(500) }
    await open()
    const bills = page.getByText('Falta pagar', { exact: true }).first().locator('xpath=ancestor::*[@data-slot="card"][1]')
    const shotCard = async (n, loc) => { await page.waitForTimeout(250); await loc.screenshot({ path: `${OUT}${c.id}__${n}.png` }); small[`${c.id} ${n}`] = await measure() }
    const shotPage = async (n) => { await page.waitForTimeout(300); await page.screenshot({ path: `${OUT}${c.id}__${n}.png`, fullPage: true }); small[`${c.id} ${n}`] = await measure() }
    const step = async (n, fn, shot) => { try { await fn(); await shot(n) } catch (e) { log.push(`${c.id} ${n}: ${String(e.message).split('\n')[0]}`) } }
    await step('01-falta-pagar', async () => {}, (n) => shotCard(n, bills))
    await step('02-paguei-confirmacao', async () => { await page.getByRole('button', { name: 'Paguei: Geladeira' }).click() }, (n) => shotCard(n, bills))
    await step('03-listas-abertas', async () => { for (const s of await page.locator('summary').all()) await s.click() }, shotPage)
    await step('04-opcoes-menu', async () => { await page.getByRole('button', { name: /Opções: ações de Aluguel/ }).click() }, shotPage)
    await page.keyboard.press('Escape')
    await step('05-opcoes-mover', async () => { await page.getByRole('button', { name: /Opções: ações de Aluguel/ }).click(); await page.getByRole('menuitem', { name: 'Mover para' }).click() }, shotPage)
    await page.keyboard.press('Escape'); await page.keyboard.press('Escape')
    await step('06-parcelas', async () => { await page.getByRole('tab', { name: 'Parcelas' }).click() }, shotPage)
    // dados cheios: nomes longos, valor grande, muitas contas a pagar
    await page.evaluate((orig) => {
      const b = JSON.parse(orig); const budget = b[0] || b
      const list = Array.isArray(b) ? b : [b]
      const bud = list[0]; const cat = bud.categories[0]
      const d = (n) => { const x = new Date(); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10) }
      const names = ['Conta de luz da casa da minha mãe, segunda via atrasada', 'Água', 'Gás de cozinha', 'Escola do João, mensalidade de dezembro com material', 'Plano de saúde da família', 'Internet fibra', 'Celular da Maria', 'IPTU parcela única', 'Condomínio', 'Remédio da vovó']
      names.forEach((name, i) => cat.expenses.push({ id: 'st' + i, description: name, value: i === 0 ? 12345.67 : 80 + i * 37.5, date: d(i < 3 ? -(i + 2) : i * 2), status: 'pendente' }))
      localStorage.setItem('budgets', JSON.stringify(list))
    }, orig)
    await page.goto('http://localhost:5173/dashboard'); await open()
    await step('07-dados-cheios', async () => {}, shotPage)
  }
  return JSON.stringify({ log, small }, null, 1)
}
