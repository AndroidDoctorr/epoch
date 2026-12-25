// Optional timeline tools. All positions use the same no-year-zero axis as the cards.
;(()=>{
const kinds=['Early humans','Civilizations','Lifetimes','Conflicts','Movements']
const inks=['#596f40','#246969','#855387','#aa4d2e','#356994']
const range=r=>date(r.start)+' – '+(r.end===2026?'present':date(r.end))
const distance=(a,b)=>Math.abs(axis(a)-axis(b))
const years=n=>num(n)+(n===1?' year':' years')
const hint=$('#hint')
paths.bars='M3 5h10v3H3z M9 11h12v3H9z M5 17h11v3H5z'
paths.measure='M2 7h20v10H2z M6 7v5 M10 7v3 M14 7v5 M18 7v3'
hint.insertAdjacentHTML('beforebegin',
 '<div id="tools"><button id="dur" class="box" aria-controls="bands" aria-expanded="false">'+icon('bars')+'Durations</button>'+
 '<div id="bandTools" hidden><select aria-label="Duration category" id="bandFilter"><option value="-1">All spans</option>'+kinds.map((k,i)=>'<option value="'+i+'">'+k+'</option>').join('')+'</select><button class="box" id="spanList">List</button></div>'+
 '<button id="measure" class="box">'+icon('measure')+'Measure</button></div>'+
 '<div id="bands" hidden><div id="lanes"></div></div>'+
 '<div id="summary" hidden><button id="editPair"></button><button id="fitPair">Fit</button><button id="clearPair" aria-label="Clear measurement">×</button></div>')
field.insertAdjacentHTML('beforeend','<div id="bracket" hidden><span></span></div>')
let active=false,kind=-1,pair=null,gen=25,layout=[],slots=[]
const bands=$('#bands'),lanes=$('#lanes'),summary=$('#summary'),bracket=$('#bracket')
function toggle(on){
 active=on
 $('#dur').setAttribute('aria-expanded',on)
 bands.hidden=$('#bandTools').hidden=!on
 $('main').classList.toggle('withBands',on)
 if(on)plan()
 render()
}
$('#dur').onclick=()=>toggle(!active)
$('#bandFilter').onchange=e=>{kind=+e.target.value;plan();render()}
const selected=()=>durations.filter(r=>kind<0||r.kind===kind).sort((a,b)=>a.start-b.start)
// Assign lanes globally so scrolling cannot reorder overlapping bars.
function plan(){
 const ends=[]
 slots=[]
 lanes.replaceChildren()
 layout=selected().map(r=>{
  let row=ends.findIndex(end=>end<r.start)
  if(row<0)row=ends.length
  ends[row]=r.end
  const bar=document.createElement('button')
  bar.textContent=r.name
  bar.title=r.name+' · '+r.region+' · '+range(r)
  bar.setAttribute('aria-label',bar.title)
  bar.style.setProperty('--inkBar',inks[r.kind])
  bar.onclick=()=>spanInfo(r)
  lanes.append(bar)
  return {r,row,bar}
 })
 bands.scrollTop=0
}
function paint(W,H){
 field.classList.toggle('shortField',H<305)
 field.classList.toggle('tinyField',H<215)
 const x=y=>W/2+(axis(y)-center)*pixels
 if(active){
  const rows=new Set()
  for(const item of layout){
   const {r,row,bar}=item
   item.left=Math.max(0,x(r.start))
   item.width=Math.min(W,x(r.end))-item.left
   bar.hidden=item.width<0
   if(!bar.hidden)rows.add(row)
  }
  // Reuse empty rows first. Newly visible ranges never push a neighbor down.
  slots=slots.map(row=>rows.has(row)?row:null)
  // When opening, prioritize shorter intervals over continent-wide fossil ranges.
  const visible=layout.filter(item=>!item.bar.hidden)
  visible.sort((a,b)=>a.r.end-a.r.start-(b.r.end-b.r.start))
  for(const {row} of visible){
   if(slots.includes(row))continue
   const empty=slots.indexOf(null)
   if(empty<0)slots.push(row)
   else slots[empty]=row
  }
  while(slots.length&&slots.at(-1)===null)slots.pop()
  if(slots.slice(0,3).includes(null))slots=slots.filter(row=>row!==null)
  lanes.style.height=slots.length*29+'px'
  lanes.dataset.empty=rows.size?'':'No spans here. Try another category or open List.'
  for(const {row,bar,width,left} of layout){
   if(bar.hidden)continue
   bar.style.top=slots.indexOf(row)*29+'px'
   bar.style.left=left+'px'
   bar.style.width=Math.max(3,width-1)+'px'
   bar.classList.toggle('sliver',width<30)
  }
 }
 if(!pair)return
 const [a,b]=pair.map(e=>x(e.y)).sort((a,b)=>a-b)
 bracket.hidden=b<0||a>W
 bracket.style.left=Math.max(0,a)+'px'
 const width=Math.max(2,Math.min(W,b)-Math.max(0,a))
 bracket.style.width=width+'px'
 bracket.classList.toggle('past',a<0)
 bracket.classList.toggle('future',b>W)
 bracket.firstChild.hidden=width<155
}
function timeline(){
 dialog.close()
 if(document.body.classList.contains('mapping'))$('#switchMap').click()
 stopZoom()
}
function fit(a,b,comparison=false){
 timeline()
 const W=field.clientWidth
 const room=comparison?W-clamp(W*.194,196,320)-16:W*.74
 setScale(clamp(Math.max(W*.3,room)/Math.max(1,distance(a,b)),tickPixels(steps.at(-1)),tickPixels(1)))
 go(calendar((axis(a)+axis(b))/2),undefined,'')
}
function row(name,place,when,color,fn){
 const btn=document.createElement('button')
 btn.className='contextRow'
 btn.style.setProperty('--inkBar',color)
 btn.innerHTML='<span>'+esc(name)+'<small>'+esc(place)+'</small></span><time>'+esc(when)+'</time>'
 btn.onclick=fn
 return btn
}
function spanRow(r,back){
 return row(r.name,r.region,range(r),inks[r.kind],()=>spanInfo(r,back))
}
function eventRow(t,when=eventDate(t)){
 return row(t.title,t.place,when,colors[t.l],()=>{focusEvent(t);detail(t)})
}
function spanList(){
 openPanel('<h2>Durations</h2><p>Explore '+(kind<0?'all spans':kinds[kind].toLowerCase())+' across the timeline. Boundaries are approximate.</p><input id="findSpan" placeholder="Search by name or region" aria-label="Search spans"><div id="spanResults"></div>')
 const input=$('#findSpan')
 function refresh(){
  const results=$('#spanResults')
  results.replaceChildren()
  for(const r of selected())if(searchText(r.name+' '+r.region).includes(searchText(input.value)))results.append(spanRow(r,spanList))
  if(!results.children.length)results.textContent='No matches in this category.'
 }
 input.oninput=refresh
 refresh()
}
$('#spanList').onclick=spanList
function spanInfo(r,back){
 const items=all().filter(e=>e.y>=r.start&&e.y<=r.end)
 openPanel('<small style="color:'+inks[r.kind]+'">'+kinds[r.kind]+' · '+r.region+'</small><h2>'+r.name+'</h2><strong>'+range(r)+'</strong><p>About '+years(distance(r.start,r.end))+' between these dates. '+(r.kind===0?'Fossil dates are rounded. Ranges reflect known evidence.':r.kind===1?'These broad periods can include interruptions and changes in territory.':'Dates are shown to the year. Some are approximate.')+'</p>'+
 '<a href="'+r.url+'" target="_blank" rel="noopener">Reading · '+new URL(r.url).hostname.replace('www.','')+' ↗</a><div class="row"><button id="fitRange" class="dark">Show full span</button><button class="box" id="startRange">Start</button><button class="box" id="endRange">End</button></div><div id="within"></div>')
 if(back){
  const b=document.createElement('button')
  b.textContent='← Back'
  b.onclick=back
  panel.prepend(b)
 }
 function locate(y){
  timeline()
  if(kind!==r.kind)kind=-1
  $('#bandFilter').value=kind
  toggle(true)
  if(y)go(y,eventStep(y))
  else fit(r.start,r.end)
  const bar=layout.find(l=>l.r===r).bar
  bands.scrollTop=bar.offsetTop-29
  bar.focus({preventScroll:true})
 }
 $('#fitRange').onclick=()=>locate()
 $('#startRange').onclick=()=>locate(r.start)
 $('#endRange').onclick=()=>locate(r.end)
 if(items.length){
  $('#within').innerHTML='<small>Across the world during this span · '+items.length+'</small>'
  for(const t of items)$('#within').append(eventRow(t))
 }
}
// Prefer geographic variety. Unclassified locations keep their original label.
function region(place){
 const groups=[/egypt|africa|ethiopia|kenya|tanzania|nile|nigeria|mali|morocco|sudan|congo|zimbabwe|tunisia|giza/i,
 /americ|peru|mexico|brazil|andes|united states|canada|caribbean|chile|guatemala|virginia|california|york|washington/i,
 /china|japan|korea|mongolia|beijing|yangtze|yellow river|taiwan/i,
 /india|pakistan|indus|sri lanka|nepal|bangladesh/i,
 /ira[nq]|persia|turkey|anatolia|syria|israel|levant|arabia|mesopotamia|jordan|babylon|lebanon/i,
 /indonesia|australia|vietnam|pacific|zealand|philippines|thailand|cambodia|guinea/i,
 /europe|rome|roman|italy|greece|england|france|germany|spain|athens|britain|london|ukraine|russia|portugal|poland|netherlands|scotland|paris|switzerland/i]
 const n=groups.findIndex(re=>re.test(place))
 return n<0?place:n
}
window.eventContext=e=>{
 const box=document.createElement('div')
 box.className='elsewhere'
 $('#locate').parentElement.before(box)
 const windowYears=e.y<-10000?Math.round(-e.y*.15):e.y<-3000?500:e.y<-700?150:e.y<1500?50:e.y<1800?25:10
 const overlaps=durations.filter(r=>r.start<=e.y&&r.end>=e.y&&(r.kind!==0||e.y<-10000))
 const near=all().filter(t=>t.id!==e.id&&distance(t.y,e.y)<=windowYears).sort((a,b)=>distance(a.y,e.y)-distance(b.y,e.y))
 const seen=new Set([region(e.place)])
 const other=near.filter(t=>{
  const key=region(t.place)
  if(seen.has(key))return false
  seen.add(key)
  return true
 }).slice(0,4)
 box.innerHTML='<button class="box" id="fromEvent">'+icon('measure')+'Measure from here</button><h3>Meanwhile, around the world</h3>'
 $('#fromEvent').onclick=()=>measure(e)
 if(overlaps.length){
  box.insertAdjacentHTML('beforeend','<small>Spanning '+eventDate(e)+' · approximate</small>')
  const ranked=overlaps.sort((a,b)=>(a.end-a.start)-(b.end-b.start))
  const first=[],rest=[],regions=new Set()
  for(const r of ranked){
   if(first.length<5&&!regions.has(r.region)){first.push(r);regions.add(r.region)}
   else rest.push(r)
  }
  for(const r of first)box.append(spanRow(r,()=>detail(e)))
  if(rest.length){
   const more=document.createElement('details')
   more.innerHTML='<summary>Show '+rest.length+' more overlapping spans</summary>'
   for(const r of rest)more.append(spanRow(r,()=>detail(e)))
   box.append(more)
  }
 }
 if(other.length){
  box.insertAdjacentHTML('beforeend','<small>Nearby in time · within '+years(windowYears)+'</small>')
  for(const t of other){
   const d=distance(t.y,e.y)
   box.append(eventRow(t,eventDate(t)+' · '+(d?num(d)+' yr '+(t.y<e.y?'earlier':'later'):'same year')))
  }
 }
 if(!other.length&&!overlaps.length)box.querySelector('h3').remove()
}
function clear(){
 pair=null
 measuredIds=[]
 summary.hidden=bracket.hidden=true
 $('main').classList.remove('measuring')
 render()
}
function showPair(a,b){
 timeline()
 pair=[a,b]
 measuredIds=pair.map(e=>e.id)
 if(layer!==a.l||layer!==b.l)layer=-1
 const label=years(distance(a.y,b.y))
 bracket.firstChild.textContent=label
 $('#editPair').innerHTML='<span>'+esc(a.title)+' ↔ '+esc(b.title)+'</span><b>'+label+'</b>'
 summary.hidden=false
 $('main').classList.add('measuring')
 fit(a.y,b.y,true)
}
function measure(a,b){
 openPanel('<h2>Measure time</h2><p>Choose two events, or try a comparison below.</p><div id="points"></div><div id="readout"></div>'+
 '<div id="picker"><input id="findPoint" aria-label="Search events" placeholder="Search events, places or years"><div id="matches"></div></div>'+
 '<div class="row"><button class="box" id="giza">Giza → Cleopatra</button><button class="box" id="moon">Cleopatra → Moon landing</button></div>')
 let editing=a?1:0
 const input=$('#findPoint'),results=$('#matches')
 function choose(i){
  editing=i
  input.value=''
  $('#readout').replaceChildren()
  $('#picker').hidden=false
  refresh()
  input.focus()
 }
 function points(){
  $('#points').replaceChildren()
  ;[a,b].forEach((e,i)=>{
   const btn=row(e?.title||'Choose an event',i?'Second event':'First event',e?eventDate(e):'+',i?'#277578':'#b15032',()=>choose(i))
   btn.classList.toggle('choosing',!$('#picker').hidden&&editing===i)
   $('#points').append(btn)
  })
 }
 function refresh(){
  points()
  const q=searchText(input.value)
  const hits=all().filter(t=>t.id!==(editing?a:b)?.id && searchText(t.title+' '+t.place+' '+date(t.y)+' '+num(t.y).replaceAll(',','')).includes(q))
  if(!q)hits.sort((t,u)=>Math.abs(axis(t.y)-center)-Math.abs(axis(u.y)-center))
  results.replaceChildren()
  for(const t of hits){
   const btn=eventRow(t)
   btn.onclick=()=>{
    if(editing)b=t
    else a=t
    if(a&&b)calculate()
    else choose(a?1:0)
   }
   results.append(btn)
  }
  if(!hits.length)results.textContent='No matching events.'
  results.scrollTop=0
 }
 function calculate(){
  const d=distance(a.y,b.y)
  const ratio=n=>(d/n).toLocaleString('en-US',{maximumFractionDigits:2})
  $('#picker').hidden=true
  points()
  $('#readout').innerHTML='<h3>'+years(d)+' apart</h3>'+
   (d?'<p>About <b>'+ratio(gen)+'</b> generations of <button class="box" id="generation" title="Switch generation length">'+gen+' years ⇄</button><br>or <b>'+ratio(80)+'</b> lifetimes of 80 years.</p>':'<p>Both events share a calendar year.</p>')+
   '<small>Based on timeline years. Early dates are approximate.</small><div class="row"><button class="dark" id="plot">Show on timeline</button></div>'
  if(d)$('#generation').onclick=()=>{gen=gen===25?30:25;calculate()}
  $('#plot').onclick=()=>showPair(a,b)
 }
 input.oninput=refresh
 $('#giza').onclick=()=>measure(events.find(e=>e.title==='Pyramids of Giza'),events.find(e=>e.id==='t29'))
 $('#moon').onclick=()=>measure(events.find(e=>e.id==='t29'),events.find(e=>e.title==='Moon landing'))
 if(a&&b)calculate()
 else refresh()
}
$('#editPair').onclick=()=>measure(...pair)
$('#fitPair').onclick=()=>showPair(...pair)
$('#clearPair').onclick=clear
$('#measure').onclick=()=>measure(...(pair||[]))
$('#home').addEventListener('click',()=>{
 kind=-1
 $('#bandFilter').value=kind
 clear()
 toggle(false)
})
window.renderContext=(W,H)=>{
 if(pair&&pair.some(e=>e.id.startsWith('u')&&!custom.includes(e)))return clear()
 paint(W,H)
}
render()
})()
