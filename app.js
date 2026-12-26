const $=s=>document.querySelector(s), field=$('#field'), dialog=$('dialog'),panel=$('#panel')
const covers=new Map();const paths={
layers:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5M2 17l10 5 10-5',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
saved:'M5 3h14v18l-7-5-7 5z',
add:'M12 4v16M4 12h16',out:'M4 12h16',
jump:'M3 6h18v15H3zM7 3v6M17 3v6M3 11h18',
down:'M6 9l6 6 6-6',drag:'M2 12h20M7 7l-5 5 5 5M17 7l5 5-5 5',
mouse:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0zM12 6v4'}
function icon(k,w=18){return '<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
for(let k of ['search','saved','add','out','in'])$('#'+k).insertAdjacentHTML('afterbegin',icon(k==='in'?'add':k,k==='saved'||k==='search'?21:17))
$('#jump').innerHTML=icon('jump',16)+'<span>Jump to</span>'+icon('down',15)
$('#hint').innerHTML=icon('drag',17)+' Drag to explore <b>·</b>'+icon('mouse',16)+' Scroll to zoom'
const names=['Civilizations','Technology','Culture','Migrations','Environment','Daily Life','Religion & ideas','Trade','Human species'],colors=['#b15032','#277578','#89568f','#476cb0','#678045','#aa6718','#7053a0','#116f91','#785045']
const eras=[['Early humans',-2000000,200000],['Stone Age',-100000,10000],['Neolithic',-10000,1000],['Bronze Age',-3300,200],['Iron Age',-1200,100],['Classical',-500,100],['Middle Ages',500,100],['Early modern',1500,25],['Modern',1800,20]]
const steps=[1,2,5,10,20,25,50,100,200,500,1000,2000,5000,10000,20000,50000,100000,200000,500000]
const read=k=>JSON.parse(localStorage.getItem('epoch-'+k)||'[]'), save=(k,v)=>localStorage.setItem('epoch-'+k,JSON.stringify(v))
let custom=read('custom'), saved=read('saved'),layer=-1,center=-2600,step=200,preferred='',pixels=1,shown=[]
const all=()=>events.concat(custom).sort((a,b)=>a.y-b.y),filtered=()=>all().filter(e=>layer<0||layer===e.l||layer===e.theme)
const num=n=>Math.abs(n).toLocaleString('en-US'),date=y=>(Math.abs(y)<10000?Math.abs(y||1):num(y))+(y<0?' BCE':' CE'),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const illustration=e=>e.textOnly?null:e.id.startsWith('u')?'contours.svg':'images/'+e.p+'.webp'
const photoEvents=new Map(events.filter(e=>photographs.has(e.id)).map(e=>[new URL(photographs.get(e.id).src,document.baseURI).href,e]))
const retryPhoto=new Map()
window.addEventListener('online',()=>retryPhoto.clear())
function baseImage(e){
 const photo=photographs.get(e.id)
 if(photo&&(navigator.onLine||photo.src.startsWith('images/'))&&!(retryPhoto.get(e.id)>Date.now()))return photo.src
 return illustration(e)
}
function credit(e,shown){
 const p=photographs.get(e.id)
 if(!p)return 'AI illustration · interpretive'
 const label=shown?'Photograph':illustration(e)?'AI illustration<br>See photograph':'See photograph'
 return label+' · <a target="_blank" rel="noopener noreferrer" href="'+p.page+'">'+esc(p.caption)+'</a> · '+esc(p.author)+' · <a target="_blank" rel="noopener noreferrer" href="'+p.terms+'">'+p.license+'</a>'
}
// A failed remote image must never replace a personal attachment or break the panel.
document.addEventListener('error',event=>{
 const node=event.target
 if(!(node instanceof HTMLImageElement))return
 const e=photoEvents.get(node.src)
 if(!e)return
 retryPhoto.set(e.id,Date.now()+60000)
 const fallback=illustration(e)
 if(node.classList.contains('hero')){
  node.nextElementSibling.querySelector('small').innerHTML=credit(e,false)
  node.alt=e.title
 }
 if(fallback)node.src=fallback
 else node.remove()
},true)
const img=e=>covers.get(e.id)||baseImage(e),dot=i=>'<i style="--c:'+colors[i]+'"></i>'
const era=y=>eras.findLastIndex(a=>a[1]<=y)
$('nav').innerHTML=['All layers',...names].map((n,i)=>'<button data-l="'+(i-1)+'">'+(i?dot(i-1):icon('layers',16))+n+'</button>').join('')
const menu=document.createElement('button')
menu.id='layerMenu'
menu.title='Browse layers'
menu.setAttribute('aria-label','Browse all timeline layers')
menu.innerHTML=icon('layers',17)+icon('down',12)
menu.onclick=()=>{
 openPanel('<h2>Explore a layer</h2><div id="themes"></div>')
 for(const button of document.querySelectorAll('nav [data-l]')){
  const i=+button.dataset.l
  const choice=document.createElement('button')
  choice.className='result'
  choice.innerHTML=button.innerHTML+'<span>'+(i===layer?'✓ · ':'')+all().filter(e=>i<0||e.l===i||e.theme===i).length+'</span>'
  choice.onclick=()=>{dialog.close();button.click();button.scrollIntoView({block:'nearest',inline:'center'})}
  $('#themes').append(choice)
 }
}
$('nav').prepend(menu)
$('#track').innerHTML=eras.map(([n],i)=>'<button data-era="'+i+'" style="--c:'+['#958470','#9d8156','#8e963f','#bf603a','#a47859','#7e6485','#597693','#518982','#426347'][i]+'">'+n+'</button>').join('')
const axis=y=>y>0?y-1:y, calendar=t=>t>=0?t+1:t
// Pinching changes the scale continuously. Labels still use the standard tick steps.
let touchPixels=null
function tickPixels(s,width=field.clientWidth){
 return (s===steps.at(-1)?width/4.6:clamp(width/8,108,195))/s
}
function go(y,s,id=s===undefined?preferred:''){
 stopZoom()
 if(s!==undefined){step=s;touchPixels=null}
 center=clamp(axis(y),-2000000,2025)
 preferred=id
 render()
}
// Keep surrounding finds on screen. A decade is useful for recent history,
// but a prehistoric date can have an uncertainty of many thousands of years.
function eventStep(y){
 if(y<=-1000000)return 100000
 if(y<=-400000)return 50000
 if(y<=-120000)return 20000
 if(y<=-60000)return 10000
 if(y<=-22000)return 5000
 if(y<=-10000)return 2000
 if(y<=-3500)return 1000
 if(y<=-1500)return 200
 if(y<=-700)return 100
 if(y>=1800||y>=-336&&y<=-323)return 5
 return y>=1400?10:25
}
function focusEvent(e){
 if(layer!==e.l&&layer!==e.theme)layer=-1
 go(e.y,e.textOnly?eventStep(e.y):eras[era(e.y)][2],e.id)
}
const landmarks=new Set(['h1','e0','e1','e2','e4','e5','e7','e8','e9','e10','e11','e13','e18','e20','e31','e33','e40','e43','e46','e48','h14','h144','h25','h60','h160','h100','h111'])
const eventDate=e=>(e.approx||e.prehistoric||e.id==='h160'?'c. ':'')+date(e.y)
// Build the two rows once in date space. No viewport position is involved.
// Add detail between existing anchors as the minimum date spacing shrinks.
// A card's row and the distance to its earlier neighbors never change on pan.
let planKey='',planned=[],measuredIds=[]
function cardPlan(){
 const key=JSON.stringify([layer,preferred,measuredIds,custom.map(e=>[e.id,e.y,e.l])])
 if(planKey===key)return planned
 const priority=['e20','e48','e2','e0','e1','h14','e5','e7','e13','e18','e19','e21','e24','e17','e25','e33','h160','e40','e46']
 // Reserve the two familiar rows around Giza, then fill their gaps.
 const top=new Set(['e20','e18','e24'])
 const bottom=new Set(['e19','e21','e17','e25'])
 const list=filtered().map((e,i)=>({
  e,year:axis(e.y),lane:-1,room:0,
  first:measuredIds.includes(e.id)?measuredIds.indexOf(e.id):top.has(e.id)?0:bottom.has(e.id)?1:i%2,
  rank:e.id===preferred?-3:measuredIds.includes(e.id)?-2:e.id.startsWith('u')?-1:priority.includes(e.id)?priority.indexOf(e.id):landmarks.has(e.id)?30:e.textOnly?50:40
 }))
 const order=list.slice().sort((a,b)=>a.rank-b.rank)
 const lanes=[[],[]]
 for(let gap=5000000;gap>.35;gap*=.86){
  for(const item of order){
   if(item.lane!==-1)continue
   const fixed=measuredIds.includes(item.e.id)||top.has(item.e.id)||bottom.has(item.e.id)
   const space=gap*(item.rank<30?1:item.rank===30?1.22:item.rank===40?1.55:2.1)
   for(const lane of fixed?[item.first]:[item.first,1-item.first]){
    let room=Infinity
    for(const year of lanes[lane]){
     room=Math.min(room,Math.abs(year-item.year))
     if(room<space)break
    }
    if(room<space)continue
    item.lane=lane
    item.room=room
    lanes[lane].push(item.year)
    break
   }
  }
 }
 planKey=key
 planned=list
 return planned
}

// Keep the same image and button elements while an event is on screen.
const mounted=new Map()
function eventElements(e){
 let parts=mounted.get(e.id)
 if(!parts){
  const node=document.createElement('button')
  node.className='node'
  node.dataset.id=e.id
  node.title=date(e.y)+' · '+e.title
  node.style.setProperty('--c',colors[e.l])
  $('#cards').append(node)
  parts={node}
  mounted.set(e.id,parts)
 }
 return parts
}
function updateCard(parts,e,lane,w,h,gap,excerpt){
 const art=img(e)
 if(!parts.card){
  parts.stem=document.createElement('div')
  parts.stem.className='stem'
  parts.card=document.createElement('button')
  parts.card.dataset.id=e.id
  for(const element of [parts.stem,parts.card]){
   element.style.setProperty('--c',colors[e.l])
   $('#cards').append(element)
  }
 }
 const {card,stem}=parts
 if(parts.art!==art||parts.excerpt!==excerpt||parts.layer!==layer){
  parts.layer=layer
  parts.art=art
  parts.excerpt=excerpt
  card.className=art?'card':'card text-card'
  const media=art?'<img draggable="false" alt="" src="'+art+'">':''
  const note=!art&&excerpt?'<span class="excerpt">'+esc(e.body)+'</span>':''
  card.innerHTML=media+'<span class="caption"><span class="meta"><i></i>'+eventDate(e)+' &nbsp;·&nbsp; '+(layer===e.theme?names[layer]:names[e.l])+'</span><span class="title">'+esc(e.title)+'</span>'+note+'</span>'
 }
 card.style.setProperty('--w',w+'px')
 card.style.setProperty('--h',h+'px')
 card.style.top=lane?gap+'px':''
 card.style.bottom=lane?'':gap+'px'
 stem.style.top=(lane?34:-gap)+'px'
 stem.style.height=(lane?gap-34:gap)+'px'
}
function fadeIn(element,opacity){
 if(!reducedMotion.matches)element.animate([{opacity:0},{opacity}],{duration:135,easing:'ease-out'})
}
function drawCards(W,H,w,h){
 const plan=cardPlan(),mid=W/2,gap=clamp(H*.103,46,83)
 const keep=new Set()
 shown=[]
 let inView=false
 for(const {e,year,lane,room} of plan){
  const offset=(year-center)*pixels
  if(Math.abs(offset)>mid+w)continue
  keep.add(e.id)
  const parts=eventElements(e)
  const x=mid+offset
  // Visibility depends on available room, never on distance to the viewport center.
  const visible=room*pixels>=w+12
  parts.node.style.left=x+'px'
  parts.node.classList.toggle('minor-event',!visible)
  if(!visible){
   if(parts.card){parts.card.hidden=true;parts.stem.hidden=true}
   continue
  }
  const emerging=!parts.card||parts.card.hidden
  shown.push(e)
  if(Math.abs(offset)<mid+w/2)inView=true
  updateCard(parts,e,lane,w,h,gap,H>=370)
  const {card,stem}=parts
  card.hidden=stem.hidden=false
  card.style.left=(x-w/2)+'px'
  stem.style.left=x+'px'
  const leaving=motion&&room*motion.scale<w+12
  const remaining=leaving?clamp((room*pixels-w-12)/32,0,1):1
  card.style.opacity=remaining
  stem.style.opacity=.65*remaining
  if(emerging&&!leaving){
   fadeIn(card,1)
   fadeIn(stem,.65)
  }
 }
 for(const [id,parts] of mounted){
  if(keep.has(id))continue
  parts.node.remove()
  parts.card?.remove()
  parts.stem?.remove()
  mounted.delete(id)
 }
 let near=$('#near')
 if(inView||!plan.length){near?.remove();return}
 if(!near){
  near=document.createElement('button')
  near.id='near'
  near.className='box'
  $('#cards').append(near)
 }
 const closest=plan.reduce((a,b)=>Math.abs(a.year-center)<=Math.abs(b.year-center)?a:b)
 near.textContent='Nearest event · '+date(closest.e.y)
 near.onclick=()=>focusEvent(closest.e)
}


// Slide a padded section of the ruler when dragging. Rebuild the tick
// labels only as a new section enters the viewport or the scale changes.
let ruler=null
function drawTicks(W,interval){
 const ticks=$('#ticks')
 if(ruler&&ruler.width===W&&ruler.step===step&&ruler.scale===pixels&&Math.abs(center-ruler.center)*pixels<interval){
  ticks.firstElementChild.style.transform='translateX('+((ruler.center-center)*pixels)+'px)'
  return
 }
 ruler={width:W,step,scale:pixels,center}
 const mid=W/2
 let html=''
 const start=Math.floor(center/step-mid/interval)-1
 const end=Math.ceil(center/step+mid/interval)+1
 for(let j=start;j<=end;j++){
  const y=step===1?calendar(j):j*step
  const left=mid+(axis(y)-center)*pixels
  if(y>=-2000000&&y<=2026)html+='<div class="tick" style="left:'+left+'px"><span>'+date(y)+'</span></div>'
  for(let k=1;k<10;k++){
   const t=j*step+k*step/10
   if(t>=-2000000&&t<=2025)html+='<div class="minor" style="left:'+(mid+(t-center)*pixels)+'px"></div>'
  }
 }
 ticks.innerHTML='<div>'+html+'</div>'
}
function render(){
 let W=field.clientWidth,H=field.clientHeight,interval=(touchPixels??tickPixels(step,W))*step,w=clamp(W*.194,196,320),h=clamp(H/2-146,35,w*.56)
 pixels=interval/step
 let yr=calendar(Math.round(center)),a=era(yr)
 $('#date').innerHTML=num(yr)+' <span>'+(yr<0?'BCE':'CE')+'</span>'
 $('#period').textContent=eras[a][0]
 $('#scale').textContent=(step>=1000?step/1000+'k':step)+' yr'+(step===1?'':'s')
 $('#out').disabled=pixels<=tickPixels(steps.at(-1));$('#in').disabled=pixels>=tickPixels(1)
 document.querySelectorAll('nav [data-l]').forEach(b=>{b.classList.toggle('active',+b.dataset.l===layer);b.setAttribute('aria-pressed',+b.dataset.l===layer)})
 let b=$('[data-era="'+a+'"]')
 document.querySelectorAll('#track button').forEach((t,i)=>{t.classList.toggle('current',t===b);t.title=date(eras[i][1])+' – '+date(eras[i+1]?.[1]||2026)})
 $('#marker').style.left=b.offsetLeft+b.offsetWidth*(center-eras[a][1])/((eras[a+1]?.[1]||2026)-eras[a][1])-2+'px'
 if(window.syncMap?.(yr)){stopZoom();return}
 drawTicks(W,interval)
 drawCards(W,H,w,h)
 window.renderContext?.(W,H)
 window.drawTrend?.()
}
$('nav').onclick=e=>{let b=e.target.closest('[data-l]');if(b){stopZoom();layer=+b.dataset.l;preferred=''
 const subset=filtered()
 if(layer>=5&&subset.length&&!subset.some(e=>Math.abs(axis(e.y)-center)*pixels<field.clientWidth*.45)){
  const near=subset.reduce((a,b)=>Math.abs(axis(a.y)-center)<Math.abs(axis(b.y)-center)?a:b)
  go(near.y,eventStep(near.y),near.id)
 }else render()}}
$('#home').onclick=()=>{$('nav').scrollLeft=0;layer=-1;go(-2600,200)}
// Smooth wheel bursts as a single change of scale. Keep the date under
// the pointer fixed, including when a second wheel event arrives mid-zoom.
let motion=null,animationFrame=0
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)')
function stopZoom(){
 if(animationFrame)cancelAnimationFrame(animationFrame)
 if(motion){
  for(const {card,stem} of mounted.values()){
   if(card){card.style.opacity=1;stem.style.opacity=.65}
  }
 }
 animationFrame=0
 motion=null
}
function setScale(scale){
 touchPixels=scale
 const width=field.clientWidth
 const distance=s=>Math.abs(Math.log(tickPixels(s,width)/scale))
 step=steps.reduce((best,s)=>distance(s)<distance(best)?s:best)
}
function zoomTo(scale,offset){
 const min=tickPixels(steps.at(-1)),max=tickPixels(1)
 const target=clamp(scale,min,max)
 const anchor=center+offset/pixels
 const end=target===min?-999000:clamp(anchor-offset/target,-2000000,2025)
 motion={scale:target,end,offset,anchor,start:center,initial:pixels,time:performance.now()}
 if(reducedMotion.matches){animateZoom(Infinity);return}
 if(!animationFrame)animationFrame=requestAnimationFrame(animateZoom)
}
function animateZoom(now){
 animationFrame=0
 if(!motion)return
 const {scale,end,offset,anchor,start,initial,time}=motion
 const t=clamp((now-time)/170,0,1)
 const eased=1-(1-t)**3
 const next=t===1?scale:initial*Math.pow(scale/initial,eased)
 setScale(next)
 center=t===1?end:scale===tickPixels(steps.at(-1))?start+(end-start)*eased:clamp(anchor-offset/next,-2000000,2025)
 render()
 if(t===1)motion=null
 else animationFrame=requestAnimationFrame(animateZoom)
}
function zoom(d,offset=0){
 const scale=motion?.scale??pixels
 const target=d>0?steps.find(s=>tickPixels(s)<scale-1e-10):steps.findLast(s=>tickPixels(s)>scale+1e-10)
 if(target)zoomTo(tickPixels(target),offset)
}
$('#out').onclick=()=>zoom(1);$('#in').onclick=()=>zoom(-1)
field.onwheel=e=>{
 e.preventDefault()
 const units=e.deltaMode===1?16:e.deltaMode===2?field.clientWidth:1
 if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey){
  go(calendar(center+(e.deltaX||e.deltaY)*units/pixels))
  return
 }
 const delta=clamp(e.deltaY*units,-150,150)
 zoomTo((motion?.scale??pixels)*Math.pow(2,-delta/120),e.clientX-field.getBoundingClientRect().left-field.clientWidth/2)
}

bindPanZoom(field,{
 start:point=>{stopZoom();return {center,pixels,anchor:center+(point.x-field.clientWidth/2)/pixels}},
 pan:(base,from,to)=>{
  field.classList.add('moving')
  go(calendar(base.center-(to.x-from.x)/base.pixels))
 },
 pinch:(base,from,to,ratio)=>{
  const width=field.clientWidth
  const min=tickPixels(steps.at(-1),width)
  setScale(clamp(base.pixels*ratio,min,tickPixels(1,width)))
  const target=base.anchor-(to.x-width/2)/touchPixels
  go(calendar(touchPixels===min?-999000:target))
 },
 finish:()=>field.classList.remove('moving')
})
field.onclick=e=>{let id=e.target.closest('[data-id]')?.dataset.id;if(!id)return
 const event=all().find(t=>t.id===id)
 if(e.target.closest('.node')){
  const nearby=filtered().filter(t=>Math.abs(axis(t.y)-axis(event.y))*pixels<12)
  if(nearby.length>1)return browse(false,nearby)
 }
 detail(event)}
function moveEra(e){let b=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-era]');if(!b)return
let i=+b.dataset.era,[,start,s]=eras[i],end=eras[i+1]?.[1]||2026
go(start+(end-start)*clamp((e.clientX-b.offsetLeft)/b.offsetWidth,0,1),s)}
$('#track').onpointerdown=moveEra
$('#track').onpointermove=e=>{if(e.buttons===1)moveEra(e)}
$('#track').onclick=e=>{if(!e.detail){let i=+e.target.dataset.era;go((eras[i][1]+(eras[i+1]?.[1]||2026))/2,eras[i][2])}}
window.onresize=()=>{stopZoom();if(touchPixels!==null)touchPixels=clamp(touchPixels,tickPixels(steps.at(-1)),tickPixels(1));render()}
window.onkeydown=e=>{if(dialog.open||document.body.classList.contains("mapping"))return
if(e.key==='ArrowRight'||e.key==='ArrowLeft')go(calendar(center+(e.key==='ArrowRight'?step:-step)))
if(['+','='].includes(e.key))zoom(-1)
if(e.key==='-')zoom(1)
if(e.key==='/'){e.preventDefault();browse()}
if(e.key==='Home')$('#home').click()}
render()
function openPanel(html){stopZoom();panel.innerHTML=html;if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
const searchText=value=>value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f,’']/g,'').trim()
function browse(only=false,nearby=null){
let kind='everything'
openPanel('<h2>'+(nearby?'Nearby events':only?'Bookmarks':'Search history')+'</h2><input placeholder="Search events, places or years" id="query">'+(only||nearby?'':'<div class="row"><button id="everything" class="dark">All events</button><button id="recent" class="box">New events</button><button id="illustrated" class="box">Illustrated</button><button id="textOnly" class="box">Text only</button></div>')+'<div id="results"></div>')
function results(){
 let q=searchText($('#query').value)
 let matches=(nearby||all()).filter(e=>(kind==='everything'||(kind==='illustrated'?!!img(e):kind==='recent'?/^(x|life|f-)/.test(e.id):!img(e)))&&(!only||saved.includes(e.id))&&searchText([e.title,e.place,e.body,names[e.l],names[e.theme],e.y<=-3500?'prehistory prehistoric':'',date(e.y)].join(' ')).includes(q))
 if(q)matches.sort((a,b)=>Number(searchText(b.title).includes(q))-Number(searchText(a.title).includes(q)))
 $('#results').innerHTML=matches.map(e=>'<button class="result" data-id="'+e.id+'">'+(img(e)?'<img loading="lazy" width="60" height="42" style="object-fit:cover;border-radius:5px" alt="" src="'+img(e)+'">':dot(e.l))+''+esc(e.title)+'<span>'+eventDate(e)+'</span></button>').join('')||'<p>'+(only&&!q?'Open an event and select Bookmark to save it here.':'No matching events.')+'</p>'
}
if($('#recent')){
 const options=['everything','recent','illustrated','textOnly']
 for(const key of options)$('#'+key).onclick=()=>{
  kind=key
  for(const k of options)$('#'+k).className=k===kind?'dark':'box'
  results()
 }
}
$('#query').oninput=results;$('#query').focus();results()
$('#results').onclick=e=>{let b=e.target.closest('button');if(b){let t=all().find(t=>t.id===b.dataset.id);focusEvent(t);detail(t)}}
}
$('#search').onclick=()=>browse();$('#saved').onclick=()=>browse(true)
const database=new Promise((resolve,reject)=>{let r=indexedDB.open('EpochAtlas',1);r.onupgradeneeded=()=>r.result.createObjectStore('images');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})
async function photos(id,data){
 let db=await database
 return new Promise((resolve,reject)=>{let tx=db.transaction('images',data?'readwrite':'readonly'),s=tx.objectStore('images'),r=data?s.put(data,id):s.get(id)
 tx.oncomplete=()=>resolve(data||r.result||[]);tx.onabort=()=>reject(tx.error)})
}

async function cover(id,files){
 if(covers.has(id))URL.revokeObjectURL(covers.get(id))
 covers.delete(id)
 if(files.length)covers.set(id,URL.createObjectURL(files.at(-1)))
}
database.then(async db=>{let r=db.transaction('images').objectStore('images').openCursor();r.onsuccess=()=>{let c=r.result;if(c){cover(c.key,c.value);c.continue()}else if(covers.size)render()}}).catch(()=>{})
let preview
function readingLinks(e){
 const links=[e.additionalReading,e.url].filter(Boolean)
 if(!links.length)return ''
 return '<div class="reading"><small>Further reading</small>'+links.map(url=>{
  const publisher=new URL(url).hostname.replace(/^www[.]/,'')
  return '<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(publisher)+' ↗</a>'
 }).join('')+'</div>'
}
async function detail(e,index){
 let files=[]
 try{files=await photos(e.id)}catch{}
 if(index==null)index=files.length
 if(preview)URL.revokeObjectURL(preview)
 let src=index?(preview=URL.createObjectURL(files[index-1])):baseImage(e),book=saved.includes(e.id)
 const photo=photographs.get(e.id),shown=!!photo&&photo.src===src
 const hero=src||photo?(src?'<img class="hero" alt="'+esc(shown?photo.caption:e.title)+'" src="'+src+'">':'')+'<div class="row"><small style="font-size:12px;line-height:1.5">'+(index?'Attachment '+index+' of '+files.length:e.id.startsWith('u')?'Personal event':credit(e,shown))+'</small>'+(files.length>(e.textOnly&&!photo?1:0)?'<button id="prev" aria-label="Previous image">←</button><button id="next" aria-label="Next image">→</button>':'')+(index?'<button id="remove">Remove</button>':'')+'</div>':''
 openPanel(hero+'<div class="meta" style="--c:'+colors[e.l]+'">'+dot(e.l)+eventDate(e)+' · '+names[e.l]+'</div><h2>'+esc(e.title)+'</h2><strong>'+esc(e.place)+'</strong><p>'+esc(e.body)+'</p>'+readingLinks(e)+'<div class="row"><button class="dark" id="locate">View on timeline</button><button id="book">'+icon('saved')+(book?'Bookmarked ✓':'Bookmark')+'</button></div><button class="box" id="attach">+ Attach image</button> <button id="prompt">Image prompt</button><input hidden type="file" id="file" accept="image/png,image/jpeg,image/webp"><div id="extra"></div><p style="font-size:12px">Dates and regional era boundaries are approximate. Your attachments and personal events stay in this browser.</p>'+(e.id.startsWith('u')?'<button id="del">Delete event</button>':''))
 if(e.prehistoric){
  const age=document.createElement('p')
  age.className='age-note'
  age.textContent='About '+num(e.y<=-100000?Math.round((2000-e.y)/1000)*1000:Math.round((2000-e.y)/100)*100)+' years ago. The timeline uses a rounded date for this evidence.'
  $('#panel strong').after(age)
 }
 $('#book').onclick=()=>{saved=book?saved.filter(id=>id!==e.id):saved.concat(e.id);save('saved',saved);detail(e,index)}
 $('#locate').onclick=()=>{focusEvent(e);dialog.close()}
 if(e.l===5)$('#panel strong').insertAdjacentHTML('afterend','<p class="age-note">Daily Life · An illustrative scene from one community. Households varied by wealth, work and location.</p>')
 if(e.route){
  const link=document.createElement('button')
  link.className='box'
  link.textContent='Explore route on map'
  link.onclick=()=>{dialog.close();window.openRoute(e)}
  $('#locate').parentElement.append(link)
 }
 window.eventContext?.(e)
 const related=connections.get(e.id)
 if(related){
  const group=document.createElement('div')
  group.className='related'
  group.innerHTML='<small>Connected events</small>'
  for(const t of [...related].sort((a,b)=>a.y-b.y)){
   const link=document.createElement('button')
   link.className='result'
   link.innerHTML=dot(t.l)+esc(t.title)+'<span>'+date(t.y)+'</span>'
   link.onclick=()=>{focusEvent(t);detail(t)}
   group.append(link)
  }
  $('#locate').parentElement.before(group)
 }
 const sequence=filtered(),at=sequence.findIndex(t=>t.id===e.id)
 if(at>=0){
  const controls=document.createElement('div')
  controls.className='row'
  for(const offset of [-1,1]){
   const next=sequence[at+offset]
   if(!next)continue
   const button=document.createElement('button')
   button.className='box'
   button.textContent=offset<0?'‹ Earlier event':'Later event ›'
   button.title=date(next.y)+' · '+next.title
   button.onclick=()=>{focusEvent(next);detail(next)}
   controls.append(button)
  }
  $('#locate').parentElement.before(controls)
 }
 $('#attach').onclick=()=>$('#file').click()
 $('#file').onchange=async ev=>{let f=ev.target.files[0];if(!f)return
 try{await validate(f);let data=await photos(e.id,files.concat(f));cover(e.id,data);render();detail(e)}catch{alert('Could not save this image. Check the file format and available browser storage.')}}
 if($('#prev')){
  const first=e.textOnly&&!photo?1:0
  $('#prev').onclick=()=>detail(e,index===first?files.length:index-1)
  $('#next').onclick=()=>detail(e,index===files.length?first:index+1)
 }
 if(index)$('#remove').onclick=async()=>{if(confirm('Remove this image?')){files.splice(index-1,1);await photos(e.id,files);cover(e.id,files);render();detail(e)}}
 if($('#del'))$('#del').onclick=async()=>{if(confirm('Delete this event and its images?')){await photos(e.id,[]);cover(e.id,[]);custom=custom.filter(t=>t.id!==e.id);save('custom',custom);dialog.close();render()}}
 $('#prompt').onclick=()=>{$('#extra').innerHTML='<p>Use this prompt in your preferred image generator, then attach the result here.</p><textarea rows="5" id="promptText"></textarea><button id="copy">Copy prompt</button>'
 let t=$('#promptText');t.value='Create a panoramic museum illustration of '+e.title+', '+e.place+', around '+date(e.y)+'. '+e.body+' Use period-appropriate clothing, tools, architecture and landscape. Natural light, earthy colors, finely detailed oil painting. No captions.'
 $('#copy').onclick=async()=>{t.select();try{await navigator.clipboard.writeText(t.value);$('#copy').textContent='Copied'}catch{$('#copy').textContent='Press Ctrl+C'}};t.scrollIntoView({block:'nearest'})}
}
async function validate(f){if(!['image/png','image/jpeg','image/webp'].includes(f.type))throw Error();let bitmap=await createImageBitmap(f);bitmap.close()}
$('#scale').onclick=()=>{openPanel('<h2>Years per tick</h2><p>The visible span covers about '+num(Math.round(Math.min(2026,center+field.clientWidth/2/pixels)-Math.max(-2000000,center-field.clientWidth/2/pixels)))+' years. An 80-year lifetime measures '+(pixels*80).toLocaleString('en-US',{maximumSignificantDigits:3})+' pixels at this scale.</p><div class="row">'+steps.map(s=>'<button data-s="'+s+'" class="'+(s===step?'dark':'box')+'">'+num(s)+'</button>').join('')+'</div><p>Each space between labeled dates covers the same number of years. The era bar below gives each period equal room for navigation.</p>');panel.onclick=ev=>{if(ev.target.dataset.s){go(+ev.target.dataset.s===500000?-999000:calendar(center),+ev.target.dataset.s);dialog.close()}}}
function form(add){
 let y=calendar(Math.round(center))
 openPanel('<h2>'+(add?'Add event':'Jump to a year')+'</h2><form>'+(add?'<label>Event title</label><input required name="title" maxlength="80" placeholder="What happened?">':'')+'<div class="row"><input required type="number" aria-label="Year" name="year" min="1" max="2000000" value="'+Math.abs(y)+'"><select aria-label="Era" name="sign"><option value="-1">BCE</option><option value="1" '+(y>0?'selected':'')+'>CE</option></select></div>'+(add?'<label>Layer</label><select name="layer">'+names.map((n,i)=>'<option value="'+i+'" '+(layer===i?'selected':'')+'>'+n+'</option>').join('')+'</select><label>Location</label><input name="place" maxlength="100"><label>Description</label><textarea name="body" maxlength="3000"></textarea><label>Image or map (optional)</label><input type="file" name="picture" accept="image/jpeg,image/png,image/webp"><p>Saved only in this browser.</p>':'<p>Enter a year from 2,000,000 BCE through 2026 CE.</p>')+'<div class="row"><button class="dark">'+(add?'Save event':'Jump to year')+'</button></div></form>')
 $('form').onsubmit=async ev=>{ev.preventDefault();let d=new FormData(ev.target),y=d.get('year')*d.get('sign')
 if(y>2026)return alert('Choose a year through 2026 CE.')
 if(add){
 let t={id:'u'+Date.now(),title:d.get('title').trim(),place:d.get('place'),body:d.get('body'),y,l:+d.get('layer'),p:all().sort((a,b)=>Math.abs(a.y-y)-Math.abs(b.y-y))[0].p}
 if(!t.title)return alert('Enter a title.')
 let f=d.get('picture')
 try{if(f.size){await validate(f);await photos(t.id,[f]);cover(t.id,[f])}save('custom',custom.concat(t));custom.push(t)}catch{return alert('Unable to save. Check image format and browser storage.')}
 focusEvent(t)
 }else go(y,y<=-10000?eventStep(y):eras[era(y)][2])
 dialog.close()}
}
$('#jump').onclick=()=>form(false);$('#add').onclick=()=>form(true)

