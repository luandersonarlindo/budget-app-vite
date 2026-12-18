async page => {
  const OUT = '/home/luan/Documentos/Projetos/budget-app-vite/docs/simulacoes/ux-ui-0/antes/'
  const combos = [
    { id: '390-claro-normal', w: 390, theme: 'light', font: 'normal' },
    { id: '390-escuro-normal', w: 390, theme: 'dark', font: 'normal' },
    { id: '390-claro-maior', w: 390, theme: 'light', font: 'maior' },
    { id: '390-escuro-maior', w: 390, theme: 'dark', font: 'maior' },
    { id: '360-claro-maior', w: 360, theme: 'light', font: 'maior' },
  ]
  const log = []
  for (const c of combos) {
    await page.setViewportSize({ width: c.w, height: 844 })
    await page.goto('http://localhost:5173/dashboard')
    await page.evaluate(({ theme, font }) => { localStorage.setItem('theme', theme); localStorage.setItem('fontSize', font) }, c)
    await page.reload()
    await page.waitForTimeout(600)
    const shot = async (name) => { await page.waitForTimeout(250); await page.screenshot({ path: `${OUT}${c.id}__${name}.png`, fullPage: true }) }
    const step = async (name, fn) => { try { await fn(); await shot(name) } catch (e) { log.push(`${c.id} ${name}: ${String(e.message).split('\n')[0]}`) } }
    const menu = async (item) => { await page.getByRole('button', { name: 'Menu', exact: true }).click(); await page.getByRole('button', { name: item, exact: true }).click(); await page.waitForTimeout(300) }
    const home = async () => { await page.goto('http://localhost:5173/dashboard'); await page.getByRole('button', { name: 'Menu', exact: true }).waitFor(); await menu('Dinheiro de casa') }
    await step('01-menu-aberto', async () => { await page.getByRole('button', { name: 'Menu', exact: true }).click() })
    await page.keyboard.press('Escape')
    await step('02-casa-lista', async () => { await menu('Dinheiro de casa') })
    await step('03-casa-novo-mes', async () => { await page.getByRole('button', { name: 'Novo mês' }).click() })
    await home()
    await step('04-casa-tipos-de-gasto', async () => { await page.getByRole('button', { name: 'Tipos de gasto' }).click() })
    await home()
    await step('05-casa-opcoes', async () => { await page.getByRole('button', { name: 'Opções' }).first().click() })
    await home()
    await step('06-casa-mes-gastos', async () => { await page.getByRole('button', { name: 'Abrir o mês' }).click() })
    await step('07-casa-mes-mais', async () => { await page.getByRole('button', { name: 'Mais', exact: true }).click() })
    await page.keyboard.press('Escape')
    await step('08-casa-mes-parcelas', async () => { await page.getByRole('tab', { name: 'Parcelas' }).click() })
    await step('09-casa-mes-detalhes', async () => { await page.getByRole('button', { name: 'Adicionar gasto com detalhes' }).click() })
    await page.keyboard.press('Escape')
    await menu('Meu negócio')
    await step('10-negocio-lista', async () => {})
    await menu('Sobre e privacidade')
    await step('11-sobre', async () => {})
  }
  return log.join('\n') || 'ok'
}
