async page => {
  const O='/home/luan/Documentos/Projetos/budget-app-vite/docs/simulacoes/ux-ui-7/__P__/'
  const out=[]
  const go=async(item)=>{await page.goto('http://localhost:5173/dashboard');await page.getByRole('button',{name:'Menu',exact:true}).waitFor();await page.getByRole('button',{name:'Menu',exact:true}).click();await page.locator('[data-sidebar=menu-button]',{hasText:item}).click();await page.waitForTimeout(700)}
  for (const c of [{id:'390-claro-normal',w:390,f:'normal'},{id:'360-claro-maior',w:360,f:'maior'}]) {
    await page.setViewportSize({width:c.w,height:844})
    await page.goto('http://localhost:5173/dashboard'); await page.evaluate(f=>{localStorage.setItem('fontSize',f);localStorage.setItem('theme','light')},c.f)
    for (const it of ['Início','Dinheiro de casa','Meu negócio']) {
      try { await go(it); await page.screenshot({path:O+c.id+'__'+it.replace(/\W/g,'')+'.png',fullPage:true}); out.push(it+' '+c.id+' ok '+(await page.innerText('main,body')).slice(0,80).replace(/\n/g,'|')) } catch(e){out.push(it+' '+c.id+' ERR '+String(e.message).split('\n')[0])}
    }
    try { await go('Dinheiro de casa'); const ctx=page.context(); await ctx.setOffline(true); await page.waitForTimeout(800); await page.screenshot({path:O+c.id+'__offline.png',fullPage:true}); await ctx.setOffline(false)} catch(e){out.push('off ERR '+e.message.split('\n')[0]); await page.context().setOffline(false)}
  }
  return JSON.stringify(out,null,1)
}
