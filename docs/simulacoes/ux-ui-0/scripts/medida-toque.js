async page => {
  await page.goto('http://localhost:5173/'); await page.getByRole('link', { name: 'Ver um exemplo do app' }).click(); await page.waitForTimeout(800)
  await page.goto('http://localhost:5173/dashboard')
  await page.evaluate(() => { localStorage.setItem('fontSize','normal'); localStorage.setItem('theme','light') })
  await page.reload()
  await page.getByRole('button', { name: 'Menu', exact: true }).waitFor()
  await page.getByRole('button', { name: 'Menu', exact: true }).click(); await page.getByRole('button', { name: 'Dinheiro de casa', exact: true }).click()
  await page.getByRole('button', { name: 'Abrir o mês' }).click(); await page.waitForTimeout(500)
  return await page.evaluate(() => {
    const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !e.closest('[aria-hidden=true]') }
    return { coarse: matchMedia('(pointer: coarse)').matches, vw: innerWidth,
      small: [...document.querySelectorAll('button,a[href],[role=tab],input:not([type=checkbox]),select')].filter(vis).map(e => [(e.getAttribute('aria-label')||e.textContent||e.placeholder||'').trim().slice(0,26), Math.round(e.getBoundingClientRect().height)]).filter(x => x[1] < 43.5) }
  })
}
