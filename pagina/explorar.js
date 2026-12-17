const one=(s,r=document)=>r.querySelector(s)
const many=(s,r=document)=>Array.from(r.querySelectorAll(s))
const byId=id=>document.getElementById(id)
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const quick=byId('quick')
const english=document.documentElement.lang==='en'
const assets=new URL(english?'../img/':'img/',location.href)
for(const a of many('.selector-idioma a:not([aria-current])')){
 a.addEventListener('click',e=>{
  if(motion.matches||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.button!==0)return
  e.preventDefault()
  a.closest('.selector-idioma').classList.add('switching')
  setTimeout(()=>location.assign(a.href),165)
 })
}
addEventListener('pageshow',()=>one('.selector-idioma')?.classList.remove('switching'))
const drops=many('.drop')
function menu(which){
 for(const button of drops){
  button.setAttribute('aria-expanded',button===which)
  byId(button.getAttribute('aria-controls')).hidden=button!==which
 }
}
for(const b of drops)b.onclick=()=>menu(b.getAttribute('aria-expanded')==='true'?null:b)
document.addEventListener('click',e=>{if(!e.target.closest('.drop'))menu(null)})
document.addEventListener('focusin',e=>{if(!e.target.closest('.desk'))menu(null)})
for(const a of many('.desk>a'))if(a.pathname===location.pathname)a.setAttribute('aria-current','page')
const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
const find=one('input',quick)
const results=many('a',quick)
find.oninput=()=>{
 const terms=clean(find.value).trim().split(/\s+/)
 let total=0
 for(const a of results){
  const text=clean(a.textContent+' '+(a.dataset.terms||''))
  a.hidden=!terms.every(t=>text.includes(t))
  if(!a.hidden)total++
 }
 one('p',quick).hidden=total>0
}
byId('search').onclick=()=>{menu(null);quick.showModal();find.select()}
quick.onclick=e=>{if(e.target===quick||e.target.closest('a,.dismiss'))quick.close()}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if(quick.open){e.preventDefault();quick.close()}
  one('.drop[aria-expanded=true]')?.focus();menu(null)
 }
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
  e.preventDefault()
  if(quick.open)quick.close()
  else if(!one('dialog[open]'))byId('search').click()
 }
 if(!quick.open)return
 const a=results.filter(o=>!o.hidden)
 if(e.key==='Enter'&&e.target===find){e.preventDefault();a[0]?.click()}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault()
  const next=a.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)
  ;(a[next]||find).focus()
 }
})
const library=one('.library')
if(library){
 const faces=many('[data-face]',library)
 for(const face of faces){
  const figure=one('#importar .'+face.dataset.face)
  face.onclick=()=>{
   for(const option of faces)option.setAttribute('aria-pressed',option===face)
   for(const fig of many('#importar figure'))fig.classList.toggle('behind',fig!==figure)
  }
  one('button',figure).addEventListener('click',e=>{
   if(!figure.classList.contains('behind'))return
   e.stopImmediatePropagation()
   face.click()
  },true)
 }
 for(const b of many('[data-photo]',library))b.onclick=()=>{
  const holder=b.closest('.screens')
  const img=one('.result img',holder)
  const key=b.dataset.photo
  const original=one('.original img',holder)
  const selected=one('[data-photo][aria-pressed=true]',holder)
  if(selected===b)return
  if(original){
   const source=key.slice(4)
   const file={proteus:'CompuAnalogica.pdsprj',ltspice:'Rectificadores.asc',kicad:'amplifier-ac.kicad_sch',falstad:'colpitts.txt'}[source]
   original.dataset.full=new URL('antes-'+source+'.png',assets).href
   original.src=new URL('orig-'+(source==='falstad'?'falstad-colpitts':source)+'.webp',assets)
   original.alt=b.textContent+' · '+file
   one('.switch-view span',holder).textContent=b.textContent
  }
  if(key==='editor'){
   delete img.dataset.img
   img.src=new URL('editor.png',assets)
  }else{
   img.dataset.img=key
   const theme=document.documentElement.dataset.tema==='oscuro'?'o':'c'
   img.src=new URL(theme+'/'+key+'-'+document.documentElement.lang+'.webp',assets)
  }
  img.alt=one('h2',holder.parentElement).textContent+' · '+b.textContent
  for(const button of many('[data-photo]',holder))button.setAttribute('aria-pressed',b===button)
  if(!motion.matches)one('.preview',holder).animate([{opacity:.4,translate:'0 6px'},{opacity:1,translate:'0'}],{duration:330})
 }
 const links=many('[data-section]')
 const home=!!one('.tour')
 function select(button){
  for(const b of links){
   if(button===b)b.setAttribute('aria-current','true')
   else b.removeAttribute('aria-current')
   if(home)byId(b.dataset.section).hidden=button!==b
  }
 }
 if(home){
  select(links[0])
  for(const b of links)b.onclick=e=>{
   if(e.ctrlKey||e.metaKey)return
   e.preventDefault()
   select(b)
   if(innerWidth<=800)byId(b.dataset.section).scrollIntoView({block:'start'})
   else{
    const r=library.getBoundingClientRect()
    const header=one('.cab').offsetHeight
    if(r.top<header-10||r.bottom>innerHeight+10)library.scrollIntoView({block:'start'})
   }
  }
  for(const d of many('details',library))d.addEventListener('toggle',()=>{
   if(d.open)for(const other of many('details',d.parentElement))if(other!==d)other.open=false
  })
 }else{
  const sync=()=>select(links.filter(l=>byId(l.dataset.section).getBoundingClientRect().top<innerHeight*.35).at(-1)||links[0])
  addEventListener('scroll',sync,{passive:true});sync()
 }
}
const tour=one('.tour')
if(tour){
 const model=one('.model')
 model.onpointermove=e=>{
  if(motion.matches||e.pointerType!=='mouse')return
  const rect=model.getBoundingClientRect()
  model.style.setProperty('--rx',(0.5-(e.clientY-rect.top)/rect.height)*8+'deg')
  model.style.setProperty('--ry',((e.clientX-rect.left)/rect.width-.5)*10+'deg')
 }
 model.onpointerleave=()=>model.removeAttribute('style')
 const station=one('.station'),steps=many('.deskview article'),tabs=many('.route a')
 const short=matchMedia('(max-width:800px), (max-height:620px), (prefers-reduced-motion:reduce)')
 const prev=byId('prev'),next=byId('next')
 const frames=steps.map(a=>many('.frames .picture',a))
 const controls=steps.map(a=>many('.frameset button',a))
 let stage=-1,sub=-1,active=false,locked=-1
 function frame(k,index){
  frames[k].forEach((b,j)=>{b.hidden=index!==j})
  controls[k].forEach((b,j)=>b.setAttribute('aria-pressed',index===j))
 }
 controls.forEach((set,k)=>set.forEach((b,j)=>b.onclick=()=>{locked=k;frame(k,j)}))
 const breakpoints=[0,.14,.32,.57,.72,.87,1]
 function show(k,frac){
  if(stage!==k){
   stage=k;locked=-1;sub=-1
   steps.forEach((a,j)=>{
    a.hidden=k!==j
    if(k===j)tabs[j].setAttribute('aria-current','step')
    else tabs[j].removeAttribute('aria-current')
   })
   for(const img of many('img',steps[k]))img.loading='eager'
   // Decode the next chapter ahead of the scroll, especially the wiring sequence.
   if(steps[k+1]&&!short.matches&&!navigator.connection?.saveData){
    for(const img of many('img',steps[k+1])){
     img.fetchPriority='low'
     img.loading='eager'
     img.decode().catch(()=>{})
    }
   }
   prev.disabled=k===0
  }
  const n=Math.min(frames[k].length-1,Math.floor(frac*frames[k].length))
  if(n!==sub&&locked!==k&&n>=0){frame(k,n);sub=n}
  one('.route').style.setProperty('--pct',Math.min(100,(k+frac)*20)+'%')
 }
 const height=()=>tour.offsetHeight-station.offsetHeight
 const header=()=>one('.cab').offsetHeight
 function jump(k){
  if(k>=steps.length){byId('explora').scrollIntoView();return}
  if(k<0)return
  if(short.matches)show(k,0)
  window.scrollTo({top:scrollY+tour.getBoundingClientRect().top-header()+(short.matches?0:breakpoints[k]*height()+2),behavior:'instant'})
  sync()
 }
 for(const a of many('[data-go]'))a.onclick=e=>{
  if(e.ctrlKey||e.metaKey)return
  e.preventDefault()
  if(a.closest('.lead')&&!motion.matches&&document.startViewTransition){
   const transition=document.startViewTransition(()=>jump(+a.dataset.go))
   transition.ready.catch(()=>{/* The browser may skip the animation when switching tabs. */})
  }
  else jump(+a.dataset.go)
 }
 prev.onclick=()=>jump(stage-1);next.onclick=()=>jump(stage+1)
 station.onkeydown=e=>{
  if(e.target.matches('input'))return
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault();jump(stage+(e.key==='ArrowRight'?1:-1))
  }
 }
 const input=one('.plot input'),meter=one('.instrument'),readouts=many('output',meter),play=byId('play')
 const data=JSON.parse(byId('data').textContent)
 let playing=!motion.matches,last=0,raf=0
 function display(j){
  input.value=j
  readouts.forEach((o,k)=>o.textContent='AB'[k]+'  '+(data[k][j]/1000).toFixed(2)+' V')
  one('time',meter).textContent=((j+1)*.004).toFixed(3)+' s'
  one('.cursor').style.left=j*100/999+'%'
  meter.classList.toggle('off',data[0][j]<1500)
 }
 function tick(time){
  if(time-last>=32){
   display((Number(input.value)+Math.round((time-last)/4))%1000)
   last=time
  }
  raf=requestAnimationFrame(tick)
 }
 function status(){
  const run=playing&&active&&!document.hidden
  if(run&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}
  if(!run&&raf){cancelAnimationFrame(raf);raf=0}
  play.setAttribute('aria-pressed',playing)
  play.setAttribute('aria-label',document.documentElement.lang==='en'?(playing?'Pause':'Play'):(playing?'Pausar':'Reproducir'))
 }
 input.oninput=()=>{playing=false;status();display(+input.value)}
 play.onclick=()=>{playing=!playing;status()}
 document.addEventListener('visibilitychange',status)
 display(100);status()
 let scheduled=false
 function sync(){
  scheduled=false
  const rect=tour.getBoundingClientRect()
  model.style.setProperty('--depart',short.matches?0:Math.max(0,Math.min(1,1-(rect.top-header())/(innerHeight-header()))))
  if(!short.matches){
   const p=Math.max(0,Math.min(.9999,(header()-rect.top)/Math.max(1,height())))
   const k=breakpoints.findLastIndex(b=>b<=p)
   show(k,(p-breakpoints[k])/(breakpoints[k+1]-breakpoints[k]))
  }else if(stage===-1)show(0,0)
  const visible=stage===1&&rect.bottom>header()&&rect.top<innerHeight
  if(active!==visible){active=visible;status()}
 }
 const queue=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(sync)}}
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue)
 motion.onchange=()=>{playing=!motion.matches;status();queue()}
 sync()
 const anchor=()=>{if(/^#paso[0-5]$/.test(location.hash))jump(+location.hash.at(-1))}
 anchor();addEventListener('load',anchor);addEventListener('hashchange',anchor)
 if(document.body.dataset.entry==='trailer')one('[data-demo]').click()
}
