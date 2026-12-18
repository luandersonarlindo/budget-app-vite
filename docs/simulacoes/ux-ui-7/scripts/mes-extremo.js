async page => {
  const O='/home/luan/Documentos/Projetos/budget-app-vite/docs/simulacoes/ux-ui-7/__P__/'
  const out=[]
  await page.setViewportSize({width:360,height:844})
  await page.goto('http://localhost:5173/dashboard'); await page.evaluate(()=>{localStorage.setItem('fontSize','maior')})
  await page.reload(); await page.getByRole('button',{name:'Menu',exact:true}).click(); await page.locator('[data-sidebar=menu-button]',{hasText:'Dinheiro de casa'}).click(); await page.waitForTimeout(600)
  try {
    await page.getByPlaceholder('0,00').first().fill('99999999,99')
    await page.getByLabel('Nome do mês').fill('Mês com um nome extremamente comprido de propósito para testar a quebra de linha')
    await page.getByRole('button',{name:'Começar'}).click(); await page.waitForTimeout(1200)
    await page.screenshot({path:O+'360-maior__mes-enorme.png',fullPage:true})
    out.push((await page.innerText('body')).slice(0,400).replace(/\n/g,'|'))
    out.push('overflowX '+await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth))
  } catch(e){ out.push('ERR '+String(e.message).split('\n')[0]) }
  return JSON.stringify(out,null,1)
}
