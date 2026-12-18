// Precisa de uma sessão entrada na conta de teste do Docker local (docs: .env.local). Não há segredo neste arquivo.
async page => {
  const OUT = '/home/luan/Documentos/Projetos/budget-app-vite/docs/simulacoes/ux-ui-6/__PASTA__/'
  const only = '__SO__'
  const combos = [
    { id: '390-claro-normal', w: 390, theme: 'light', font: 'normal', pin: true },
    { id: '390-escuro-normal', w: 390, theme: 'dark', font: 'normal' },
    { id: '390-claro-maior', w: 390, theme: 'light', font: 'maior' },
    { id: '360-claro-maior', w: 360, theme: 'light', font: 'maior', pin: true },
  ]
  const log = [], small = {}
  const todos = combos
  const measure = () => page.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && !e.closest('[aria-hidden=true]') }
    return [...document.querySelectorAll('button,a[href],[role=tab],input:not([type=checkbox]),select,[role=menuitem]')].filter(vis).map(e => ({ e, r: e.getBoundingClientRect() })).filter(x => x.r.height < 43.5 && !x.e.closest('p')).map(x => `${(x.e.getAttribute('aria-label') || x.e.textContent || x.e.tagName).trim().slice(0, 28)} ${Math.round(x.r.width)}x${Math.round(x.r.height)}`)
  })
  for (const c of combos.filter((x) => only === 'todos' || only.split(',').includes(x.id))) {
    await page.setViewportSize({ width: c.w, height: 844 })
    await page.goto('http://localhost:5173/dashboard')
    await page.evaluate(({ theme, font }) => { localStorage.setItem('theme', theme); localStorage.setItem('fontSize', font) }, c)
    const open = async () => { await page.goto('http://localhost:5173/dashboard'); await page.getByRole('button', { name: 'Menu', exact: true }).waitFor() }
    const menu = async (item) => { await page.getByRole('button', { name: 'Menu', exact: true }).click(); await page.getByRole('button', { name: item, exact: true }).click(); await page.waitForTimeout(400) }
    const shot = async (name) => { await page.waitForTimeout(300); await page.screenshot({ path: `${OUT}${c.id}__${name}.png`, fullPage: true }); small[`${c.id} ${name}`] = await measure() }
    const step = async (name, fn) => { try { await fn(); await shot(name) } catch (e) { log.push(`${c.id} ${name}: ${String(e.message).split('\n')[0]}`) } }
    await open(); await menu('Minha conta')
    await step('01-conta', async () => {})
    // cada estado parte da tela de conta recarregada (os formulários abrem na própria página)
    const conta = async () => { await open(); await menu('Minha conta') }
    await conta()
    await step('02-conta-outra-pessoa', async () => { await page.getByRole('button', { name: 'Celular de outra pessoa?' }).click() })
    await conta()
    await step('03-corrigir-nome', async () => { await page.getByRole('button', { name: 'Corrigir meu nome' }).click() })
    await conta()
    await step('04-apagar-conta', async () => { await page.getByRole('button', { name: 'Apagar a conta' }).click() })
    await open(); await menu('Sobre e privacidade')
    await step('05-sobre', async () => {})
    await step('06-pin-formulario', async () => { await page.getByRole('button', { name: /Pedir um PIN/ }).click() })
    if (c.pin) {
      await step('07-pin-bloqueio', async () => {
        await page.locator('#pin-new').fill('2468'); await page.locator('#pin-repeat').fill('2468')
        await page.getByRole('button', { name: 'Ligar o PIN' }).click(); await page.waitForTimeout(500)
        await page.evaluate(() => sessionStorage.clear())
        await page.reload(); await page.getByLabel('PIN do Budget App').waitFor({ timeout: 8000 })
      })
      // desfaz: tira o PIN de teste direto do armazenamento do aparelho de teste e volta a destravado
      await page.evaluate(() => { localStorage.removeItem('pinLock'); sessionStorage.clear() })
    }
  }
  return JSON.stringify({ log, small }, null, 1)
}
