async page => {
  const OUT = '/home/luan/Documentos/Projetos/budget-app-vite/docs/simulacoes/ux-ui-9/capturas/'
  const combos = [
    { id: '390-claro-normal', w: 390, theme: 'light', font: 'normal' },
    { id: '390-escuro-normal', w: 390, theme: 'dark', font: 'normal' },
    { id: '360-claro-maior', w: 360, theme: 'light', font: 'maior' },
  ]
  const log = []
  await page.goto('http://localhost:5173/')
  await page.getByRole('link', { name: 'Ver um exemplo do app' }).click()
  await page.getByRole('button', { name: 'Menu', exact: true }).waitFor()
  const snap = await page.evaluate(() => JSON.stringify(Object.fromEntries(Object.entries(localStorage))))
  for (const c of combos) {
    await page.setViewportSize({ width: c.w, height: 844 })
    await page.evaluate(({ snap, theme, font }) => { localStorage.clear(); for (const [k, v] of Object.entries(JSON.parse(snap))) localStorage.setItem(k, v); localStorage.setItem('theme', theme); localStorage.setItem('fontSize', font) }, { snap, theme: c.theme, font: c.font })
    const open = async () => { await page.goto('http://localhost:5173/dashboard'); await page.getByRole('button', { name: 'Menu', exact: true }).waitFor() }
    const menu = async (item) => { await page.getByRole('button', { name: 'Menu', exact: true }).click(); await page.getByRole('button', { name: item, exact: true }).click(); await page.waitForTimeout(400) }
    const shot = async (name) => { await page.waitForTimeout(300); await page.screenshot({ path: `${OUT}${c.id}__${name}.png`, fullPage: true }) }
    const step = async (name, fn) => { try { await fn(); await shot(name) } catch (e) { log.push(`${c.id} ${name}: ${String(e.message).split('\n')[0]}`) } }
    await open()
    await step('01-inicio', async () => {})
    await menu('Dinheiro de casa')
    await step('02-casa-lista', async () => {})
    await step('03-casa-novo-mes', async () => { await page.getByRole('button', { name: 'Novo mês' }).click() })
    await open(); await menu('Dinheiro de casa')
    await step('04-casa-tipos-de-gasto', async () => { await page.getByRole('button', { name: 'Tipos de gasto' }).click() })
    await open(); await menu('Dinheiro de casa'); await page.getByRole('button', { name: 'Abrir o mês' }).first().click(); await page.waitForTimeout(600)
    await step('05-mes-aberto', async () => {})
    await step('06-mes-gastos-abertos', async () => { for (const s of await page.locator('summary').all()) await s.click().catch(() => {}) })
    await step('07-mes-anotar-detalhes', async () => { await page.getByRole('button', { name: 'Anotar com mais detalhes' }).click() })
    await page.keyboard.press('Escape')
    await step('08-mes-mais', async () => { await page.getByRole('button', { name: 'Mais', exact: true }).click() })
    await page.keyboard.press('Escape')
    await open(); await menu('Meu negócio')
    await step('09-negocio-lista', async () => {})
    await page.getByRole('button', { name: /Abrir o mês/ }).first().click().catch(() => log.push('abrir mês negócio falhou'))
    await page.waitForTimeout(600)
    await step('10-negocio-mes', async () => {})
    await step('11-negocio-detalhes-lucro', async () => { await page.getByRole('tab', { name: 'Detalhes do lucro' }).click() })
    await step('12-negocio-venda-detalhes', async () => { await page.getByRole('tab', { name: 'Vendas e gastos' }).click(); await page.getByRole('button', { name: 'Venda com detalhes' }).click() })
    await page.keyboard.press('Escape')
    await open(); await menu('Meu negócio')
    await step('13-negocio-relatorio-ano', async () => { await page.getByRole('tab', { name: /Relatório|Ano/ }).first().click() })
    await open(); await menu('Sobre e privacidade')
    await step('14-sobre', async () => {})
  }
  return JSON.stringify({ log }, null, 1)
}
