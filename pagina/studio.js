import './explorar.js'
const $ = (selector,el=document)=>el.querySelector(selector)
const all = (selector,el=document)=>[...el.querySelectorAll(selector)]
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const en=document.documentElement.lang==='en'
const id=key=>document.getElementById(key)
const hash=()=>location.hash.substring(1)

for(const a of all('[data-pay]')){
 const url=window.KIRCHI.APOYO[a.dataset.pay]
 if(url) a.href=url
 else $('[data-tab="'+a.dataset.pay+'"]').hidden=true
}
for(const box of all('[data-tabs]')){
 const controls=all('[data-tab]',box)
 const select=button=>{
   for(const b of controls){
     b.setAttribute('aria-pressed',b===button)
     id(b.dataset.tab).hidden=b!==button
     if(b!==button)$('video',id(b.dataset.tab))?.pause()
   }
   if(box.classList.contains('showcase'))id('scene-label').textContent=$('img',id(button.dataset.tab)).alt
 }
 controls.forEach(b=>b.addEventListener('click',()=>select(b)))
 const initial=controls.find(b=>b.getAttribute('aria-pressed')==='true'&&!b.hidden)
 if(!initial&&controls.some(b=>!b.hidden))select(controls.find(b=>!b.hidden))
}
for(const group of all('.choices,#proveedores,.nv-filtros')){
 group.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
   const buttons=all('button:not([hidden])',group)
   const k=buttons.indexOf(e.target)
   if(k<0)return
   e.preventDefault()
   const step=e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:1
   const next=buttons[(k+step+buttons.length)%buttons.length]
   next.focus()
   next.click()
 })
}
const zoom=id('zoom')
function showZoom(img){
 if(!img)return
 const full=new Image()
 full.src=img.dataset.full||img.src
 full.alt=img.alt
 zoom.append(full)
 zoom.setAttribute('aria-label',img.alt||'Kirchi')
 zoom.showModal()
}
zoom.addEventListener('click',()=>zoom.close())
zoom.addEventListener('close',()=> $('img',zoom)?.remove())
for(const b of all('[data-expand]'))b.addEventListener('click',()=>{
 showZoom($('img',b)||$('.viewport:not([hidden]) img')||$('[data-scene]:not([hidden]) img'))
})
const demo=id('demo')
if(demo){
 const video=$('video',demo)
 const captions=all('[data-time]',demo)
 $('[data-demo]').addEventListener('click',()=>{
   demo.showModal()
   video.currentTime=0
   video.play().catch(()=>{})
 })
 video.addEventListener('timeupdate',()=>{
   const show=captions.findLast(c=>video.currentTime>=Number(c.dataset.time))
   for(const c of captions)c.hidden=show!==c
 })
 $('.dismiss',demo).addEventListener('click',()=>demo.close())
 demo.addEventListener('click',e=>{if(e.target===demo)demo.close()})
 demo.addEventListener('close',()=>video.pause())
}
if(id('g-buscar')){
 const input=id('g-buscar')
 document.addEventListener('keydown',e=>{
  if(e.key==='/'&&e.target!==input&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
   e.preventDefault();input.focus();input.select()
  }
 })
 const links=all('.manual aside nav a')
 const active=()=>{
  const topic=links.filter(l=>!l.hidden&&$(l.hash)?.getBoundingClientRect().top<innerHeight*.38).at(-1)
  links.forEach(a=>a.classList.toggle('current',a===topic))
 }
 window.addEventListener('scroll',active,{passive:true})
 active()
}
const legacy={uso:'recorrido',descargas:en?'download':'descargar',participa:en?'suggestions':'sugerencias',apoyar:en?'support':'apoyar',sugerir:en?'suggestions':'sugerencias',crecimiento:en?'versions':'versiones'}
function go(){
 const h=hash()
 if(id(h)?.closest('.nv[hidden]'))$('.nv-filtro')?.click()
 if(h&&id(h)?.hasAttribute('data-panel')){
   all('[data-tab]').find(b=>b.dataset.tab===h)?.click()
   id(h).scrollIntoView()
 }
 if(h&&document.body.classList.contains('page-0')&&!id(h)){
   if(h==='uso')location.replace((en?'features':'funciones')+(location.protocol==='file:'?'.html':''))
   else{
    const os=['windows','linux','macos'].includes(h)
    const page=os?legacy.descargas:legacy[h]
    if(page)location.replace(page+(location.protocol==='file:'?'.html':'')+(os?'?so='+h:''))
   }
 }
 const entry=document.body.dataset.entry
 if(!h&&['versions','versiones'].includes(entry))id('crecimiento')?.scrollIntoView()
 if(!h&&entry==='trailer')id('trailer-sec')?.scrollIntoView()
}
go()
addEventListener('hashchange',go)
for(const b of all('[data-os]'))b.addEventListener('click',()=>{
 if(location.protocol!=='file:')history.replaceState(null,'','?so='+b.dataset.os)
})
document.addEventListener('click',e=>{
 const b=e.target.closest('.btn, .choices button, .social a, #proveedores button, .nv-filtro, .tools button, .expand')
 if(!b||reduced.matches)return
 b.animate([{scale:'1'},{scale:'.958'},{scale:'1'}],{duration:230,easing:'ease-out'})
})
