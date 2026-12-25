(()=>{
const frames=[-123000,-10000,-8000,-5000,-4000,-3000,-2000,-1500,-1000,-700,-500,-400,-323,-300,-200,-100,-1,100,200,300,400,500,600,700,800,900,1000,1100,1200,1279,1300,1400,1492,1500,1530,1600,1650,1700,1715,1783,1800,1815,1878,1880,1900,1914,1920,1930,1938,1945,1960,1994,2000,2010,2026]
let moments=[...new Set([...frames,...routes.map(r=>r[0]),...sites.map(r=>r[0])])].sort((a,b)=>a-b)
const canvas=$('#earth'),ctx=canvas.getContext('2d'),info=$('#mapInfo'),slider=$('#years'),tip=$('#tip')
const palette=['#bf7353','#6a9a89','#d1a256','#8597ac','#b98996','#93a264','#9a86ab','#5e9eac','#d79775','#aaa06c','#89a9bf','#bd825f']
const active={regions:true,flows:true,trade:true,places:true,labels:true}
let open=false,year,frame,current=[],spots=[],tracks=[],hit=[],timer,speed=1,selected=null,mode='',query=''
let w,h,unit,lon=10,lat=15,z=1,raf,failed=false
const cache=new Map(),loading=new Set()
const globe='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12H22"/></svg>'
const toggle=$('#switchMap')
toggle.innerHTML=globe+'World map'
function switchMode(value){
 stop();open=value;document.body.classList.toggle('mapping',open)
 toggle.innerHTML=open?icon('drag')+'Timeline':globe+'World map'
 toggle.setAttribute('aria-pressed',open)
 if(open){clear();resize();syncMap(calendar(Math.round(center)))}
 else render()
}
toggle.onclick=()=>switchMode(!open)
$('#home').addEventListener('click',()=>{if(open)switchMode(false)})
function color(name){let v=0;for(let c of name)v=(Math.imul(v,31)+c.charCodeAt(0))|0;return palette[Math.abs(v)%palette.length]}
// Convert each polygon once. Retain holes and disconnected islands.
function geometry(polys){
 let primary
 const path=new Path2D()
 let big=-1,anchor,area=0
 for(const poly of polys){
  for(const ring of poly){
   if(ring.length<6)continue
   let left=180,right=-180,top=90,bottom=-90
   for(let j=0;j<ring.length;j+=2){
    let x=ring[j]/100,y=-ring[j+1]/100
    if(!j)path.moveTo(x,y);else path.lineTo(x,y)
    left=Math.min(x,left);right=Math.max(x,right);top=Math.min(top,y);bottom=Math.max(bottom,y)
   }
   path.closePath()
   let a=(right-left)*(bottom-top)
   if(a>big){primary=poly;anchor=[(left+right)/2,(top+bottom)/2,right-left,bottom-top];big=a}
   area+=a
  }
 }
 return {path,anchor,area,primary}
}
const coast=geometry(coastlines).path
let clio=[],usingClio=false,busy=false,progressText='',remembered=false
const originalMoments=moments.slice()
const inClio=y=>usingClio&&y>=-3400&&y<=2024
function changeSource(on){
 usingClio=on;stop();clear()
 moments=on?[...new Set([...originalMoments,...clio.flatMap(r=>[r[1],r[2]+1]).filter(t=>t&&t>=-3400&&t<=2024)])].sort((a,b)=>a-b):originalMoments
 configureSlider()
 $('#mapData').textContent=on?'Cliopatria':'Map data'
 syncMap(year)
}
function dataDialog(){
 stop()
 openPanel('<h2>Territory data</h2><p><b>Historical Basemaps</b> includes cultural regions and political entities in 54 offline snapshots.</p><button class="box" id="baseData">'+(usingClio?'Use bundled maps':'✓ Using bundled maps')+'</button><p><b>Cliopatria</b> adds finer time intervals for political groups between 3400 BCE and 2024 CE. It replaces the cultural snapshots for those years. Outside that period, Epoch uses the bundled maps.</p><p>From Bennett, Mutch, Chalstrey et al., <a href="https://doi.org/10.1038/s41597-025-04516-9" target="_blank">Scientific Data</a>, via <a href="https://github.com/Seshat-Global-History-Databank/cliopatria" target="_blank">Seshat</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0</a>. Epoch rounds coordinates and simplifies outlines.</p><div class="row"><button id="useClio" class="dark">'+(clio.length?'Use Cliopatria':remembered?'Load saved Cliopatria':'Download Cliopatria · 45 MB')+'</button><button id="localClio" class="box">Import file</button></div><input type="file" hidden id="archive" accept=".zip,.geojson"><p id="clioMsg" role="status"></p><p>Import the official ZIP or GeoJSON. The archive is saved in this browser when storage allows. Loading can take a minute.</p>')
 $('#baseData').onclick=()=>{changeSource(false);dialog.close()}
 $('#useClio').onclick=async()=>{if(clio.length){changeSource(true);dialog.close();return}
 let file=remembered?(await photos('cliopatria'))[0]:null
 install(file)}
 $('#localClio').onclick=()=>$('#archive').click()
 $('#archive').onchange=e=>{let f=e.target.files[0];if(f)install(f)}
 progress(progressText)
}
function progress(s){
 progressText=s
 if($('#clioMsg')){$('#clioMsg').textContent=s;$('#useClio').disabled=busy;$('#localClio').disabled=busy}
}
async function install(file){
 if(busy)return
 busy=true;progress(file?'Opening file…':'Downloading from Seshat…')
 try{
  const result=await loadClio(file,progress)
  clio=result.rows
  let message=clio.length.toLocaleString()+' records loaded.'
  try{await photos('cliopatria',[result.blob]);remembered=true}catch{message+=' Browser storage unavailable. Loaded for this session only.'}
  busy=false;progress(message)
  if(open&&$('#clioMsg')&&dialog.open){changeSource(true);dialog.close()}
 }catch(e){busy=false;progress('Could not load the dataset. '+e.message+' You can also import the ZIP from the Seshat repository.')}
}
photos('cliopatria').then(files=>remembered=!!files.length).catch(()=>{})
$('#mapData').onclick=dataDialog
function clioFrame(y){
 return clio.filter(row=>row[1]<=y&&row[2]>=y).map(row=>{
  if(!row.shape)row.shape={name:row[0],accuracy:1,type:row[3],from:row[1],to:row[2],fill:color(row[0]),...geometry(row[4])}
  return row.shape
 }).filter(r=>r.anchor).sort((a,b)=>b.area-a.area)
}
// Find a label position inside the largest component, including crescent-shaped territories.
function anchorPoint(r){
 const [x,y,w,h]=r.anchor
 let best=-1,point=[x,y]
 for(let j=-6;j<=6;j++){
  const yy=y+h*j/14,cross=[]
  for(let ring of r.primary){
   for(let k=0,i=ring.length-2;k<ring.length;i=k,k+=2){
    let a=-ring[i+1]/100,b=-ring[k+1]/100
    if((a>yy)!==(b>yy))cross.push((ring[i]+(ring[k]-ring[i])*(yy-a)/(b-a))/100)
   }
  }
  cross.sort((a,b)=>a-b)
  for(let i=1;i<cross.length;i+=2){
   let score=(cross[i]-cross[i-1])*(1-Math.abs(j)/12)
   if(score>best){point=[(cross[i]+cross[i-1])/2,yy];best=score}
  }
 }
 return point
}

window.EpochFrame=(y,rows)=>{
 let data=rows.map(([name,accuracy,type,parent,polys])=>({name,accuracy,type,parent,fill:color(parent||name),...geometry(polys)})).filter(r=>r.anchor).sort((a,b)=>b.area-a.area)
 cache.set(y,data);loading.delete(y)
 if(y===frame&&!inClio(year)){current=data;refresh()}
}
function loadFrame(y){
 if(!y||loading.has(y)||cache.has(y))return
 loading.add(y)
 let s=document.createElement('script');s.src='maps/'+y+'.js';s.onload=()=>s.remove()
 s.onerror=()=>{loading.delete(y);s.remove();if(y===frame&&!inClio(year)){failed=true;stop();refresh()}}
 document.head.append(s)
}
function indexAt(y){return moments.findLastIndex(t=>t<=y)}
window.syncMap=y=>{
 if(!open)return false
 year=y;slider.value=Math.max(0,indexAt(y));$('#yearJump').textContent=date(y)+' ⌄'
 $('#prevFrame').disabled=y<=moments[0];$('#nextFrame').disabled=y>=moments.at(-1)
 frame=frames.findLast(t=>t<=y)
 if(frame===-123000&&y> -95000)frame=undefined
 failed=false;current=inClio(y)?clioFrame(y):cache.get(frame)||[]
 tracks=routes.filter(r=>r[0]<=year&&r[1]>=year)
 spots=sites.filter(r=>r[0]<=year&&r[1]>=year)
 selected=null;tip.textContent=''
 if(mode==='detail')mode=''
 if(!inClio(year))loadFrame(frame);refresh()
 return true
}
const enabledRoute=r=>r.trade?active.trade:active.flows
window.openRoute=e=>{
 const id=e.route.trade?'trade':'flows'
 if(!active[id])$('#'+id).click()
 go(e.y,eventStep(e.y),e.id)
 switchMode(true)
 inspect(e.route,true)
}
function refresh(){
 if(!open)return
 let msg=!active.regions?'Territories hidden':inClio(year)?'Cliopatria · '+current.length+' records':failed?'Map unavailable':!frame?'No territory snapshot':!cache.has(frame)?'Loading map…':frame===2026?'Modern reference · Natural Earth':'Snapshot · '+date(frame)
 const moving=tracks.filter(r=>!r.trade).length
 if(active.flows&&moving)msg+='   ·   '+moving+' migration'+(moving===1?'':'s')
 if(active.trade&&tracks.length>moving)msg+='   ·   '+(tracks.length-moving)+' trade'
 if(active.places&&spots.length)msg+='   ·   '+spots.length+' site'+(spots.length===1?'':'s')
 if(!frame&&!spots.length&&!tracks.length)msg='No features for this date · Next stop '+date(moments.find(t=>t>year))
 $('#status').textContent=msg
 if(mode==='list'){$('#mapInfo small').textContent=date(year);listItems()}else if(!mode)info.replaceChildren()
 requestDraw()
}
function resize(){
 if(!open)return
 w=canvas.clientWidth;h=canvas.clientHeight
 let d=Math.min(devicePixelRatio,2)
 canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
 requestDraw()
}
new ResizeObserver(resize).observe(canvas)
function requestDraw(){cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)}
function draw(){
 if(!open||!w||!h)return
 const d=canvas.width/w
 unit=Math.min(w/361,h/168)*z
 let sy=unit*1.14
 const X=x=>w/2+(x-lon)*unit,Y=y=>h/2+(lat-y)*sy
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h)
 ctx.lineWidth=.65;ctx.strokeStyle='#879e9b48'
 ctx.beginPath()
 for(let x=-900;x<=900;x+=z>3?10:30){ctx.moveTo(X(x),0);ctx.lineTo(X(x),h)}
 for(let y=-90;y<=90;y+=z>3?10:30){ctx.moveTo(0,Y(y));ctx.lineTo(w,Y(y))}
 ctx.stroke()
 hit=[]
 let boxes=[],namesSeen=new Set()
 function label(title,x,y,size,ink='#372f24',halo='#fffaf1e0'){
  if(!active.labels||x<0||x>w||y<0||y>h)return
  ctx.font='500 '+size+'px Georgia';ctx.textAlign='center';ctx.textBaseline='middle'
  let half=ctx.measureText(title).width/2+5
  if(x<half||x>w-half||boxes.some(([a,b,r])=>Math.abs(x-a)<half+r&&Math.abs(y-b)<size+6))return
  boxes.push([x,y,half]);ctx.lineJoin='round';ctx.strokeStyle=halo;ctx.lineWidth=3
  ctx.strokeText(title,x,y);ctx.fillStyle=ink;ctx.fillText(title,x,y)
 }
 let copies=[]
 for(let n=-720;n<=720;n+=360){
  if(X(n+180)<0||X(n-180)>w)continue
  copies.push(n)
  ctx.save();ctx.translate(X(n),Y(0));ctx.scale(unit,sy)
  ctx.fillStyle='#f1ebd9';ctx.strokeStyle='#a3ae9d';ctx.lineWidth=.72/unit
  ctx.fill(coast,'evenodd');ctx.stroke(coast)
  if(active.regions)for(const r of current){
   ctx.fillStyle=r.fill;ctx.globalAlpha=selected===r ? .97 : selected?.path ? .5 : .79
   ctx.fill(r.path,'evenodd')
   ctx.globalAlpha=1;ctx.lineWidth=(selected===r?2:.75)/unit
   ctx.strokeStyle=selected===r?'#212b2a':'#52483599'
   ctx.setLineDash(+r.accuracy===1?[2.3/unit,2/unit]:[])
   ctx.stroke(r.path)
  }
  ctx.restore()
 }
 // Trade legs crossing the date line may start in the neighboring world copy.
 const visibleRoutes=tracks.filter(enabledRoute)
 for(let n of new Set(copies.flatMap(c=>[c-360,c,c+360]))){
  for(let r of visibleRoutes)for(let points of r[5]){
   let p=new Path2D(),u,v,a
   for(let i=0;i<points.length;i+=2){
    let x=X(n+points[i]),y=Y(points[i+1])
    if(i){p.lineTo(x,y);a=Math.atan2(y-v,x-u)}else p.moveTo(x,y)
    u=x;v=y
   }
   ctx.save();ctx.lineJoin='round';ctx.lineCap='round';ctx.lineWidth=4.2;ctx.strokeStyle='#fffef7b8';ctx.stroke(p)
   ctx.setLineDash(r.trade?[2,4]:[6,5]);ctx.strokeStyle=selected===r?'#b05331':r.trade?'#8c5611':'#15476a';ctx.lineWidth=2.3;ctx.stroke(p)
   if(!r.trade){ctx.translate(u,v);ctx.rotate(a);ctx.beginPath();ctx.moveTo(3,0);ctx.lineTo(-9,-5);ctx.lineTo(-7,0);ctx.lineTo(-9,5);ctx.closePath();ctx.fillStyle=ctx.strokeStyle;ctx.fill()}ctx.restore()
   hit.push({r,p})
   if((selected===r||z>1.5||!frame)&&points===r[5][0])label(r[2],u,v-15,13,r.trade?'#754311':'#17415a')
  }
  if(active.places&&copies.includes(n))for(let r of spots){
   let x=X(n+r[3]),y=Y(r[4]),p=new Path2D()
   p.arc(x,y,selected===r?7:5,0,Math.PI*2);ctx.fillStyle='#ac402a';ctx.fill(p);ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke(p)
   hit.push({r,p});label(r[2],x,y-15,14)
  }
 }
 if(active.regions&&active.labels)for(let r of current){
  let [x,y,dx,dy]=r.anchor
  if(namesSeen.has(r.name)||Math.max(dx,dy)*unit<Math.min(60,r.name.length*3+8)&&selected!==r)continue
  for(let n of copies)if(X(x+n)>0&&X(x+n)<w){
   let pos=r.label||(r.label=anchorPoint(r));label(r.name,X(pos[0]+n),Y(-pos[1]),clamp(11+dx*unit/56,12,18))
   namesSeen.add(r.name)
  }
 }
 ctx.setTransform(1,0,0,1,0,0)
}
function at(x,y){
 ctx.save();ctx.resetTransform();ctx.lineWidth=13
 let found=hit.findLast(t=>ctx.isPointInStroke(t.p,x,y))?.r
 if(!found&&active.regions){
  let a=lon+(x-w/2)/unit,b=(y-h/2)/(unit*1.14)-lat
  a=((a+540)%360+360)%360-180
  found=current.findLast(r=>ctx.isPointInPath(r.path,a,b,'evenodd'))
 }
 ctx.restore();return found
}
function geoZoom(factor,x=w/2,y=h/2){
 let next=clamp(z*factor,1,26),s=(1-z/next)/unit
 lon+=(x-w/2)*s;lat=clamp(lat-(y-h/2)*s/1.14,-75,80);z=next
 requestDraw()
}
$('#closer').onclick=()=>geoZoom(1.6)
$('#farther').onclick=()=>geoZoom(1/1.6)
$('#fit').onclick=()=>{z=1;lat=15;lon=10;requestDraw()}
function moveMap(base,from,to,ratio=1){
 z=clamp(base.z*ratio,1,26)
 const before=Math.min(w/361,h/168)*base.z
 const after=Math.min(w/361,h/168)*z
 // Hold the geographic point below the original midpoint under the fingers.
 const x=base.lon+(from.x-w/2)/before-(to.x-w/2)/after
 lon=((x+180)%360+360)%360-180
 lat=clamp(base.lat+((to.y-h/2)/after-(from.y-h/2)/before)/1.14,-75,80)
 canvas.style.cursor='grabbing'
 requestDraw()
}
bindPanZoom(canvas,{
 start:()=>{tip.textContent='';return {z,lon,lat}},
 pan:moveMap,
 pinch:moveMap,
 tap:({x,y})=>{
  const r=at(x,y)
  if(r)inspect(r);else clear()
 },
 hover:({x,y})=>{
  const r=at(x,y)
  canvas.style.cursor=r?'pointer':'grab'
  tip.textContent=r?(r.name||r[2]):''
  tip.style.left=Math.min(w-tip.offsetWidth-8,x+14)+'px'
  tip.style.top=Math.max(4,y-tip.offsetHeight-12)+'px'
 },
 finish:()=>{canvas.style.cursor='grab'}
})
canvas.onpointerleave=()=>tip.textContent=''
let delta=0,last=0
canvas.onwheel=e=>{
 e.preventDefault();tip.textContent=''
 if(e.ctrlKey||e.metaKey||e.shiftKey){geoZoom(e.deltaY>0?.83:1.2,e.offsetX,e.offsetY);return}
 delta+=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX
 if((Math.abs(delta)>=40||e.deltaMode)&&performance.now()-last>110){stop();advance(Math.sign(delta));last=performance.now();delta=0}
}
function clear(){mode='';info.replaceChildren();selected=null;requestDraw()}
function show(html){
 info.innerHTML='<button class="dismiss" aria-label="Close map details">×</button>'+html
 $('.dismiss').onclick=clear;info.scrollTop=0
}
function listItems(){
 let items=[...tracks.filter(enabledRoute),...(active.places?spots:[]),...(active.regions?current.slice().sort((a,b)=>a.name.localeCompare(b.name)):[])]
 let matches=items.filter(r=>(r.name||r[2]).toLowerCase().includes(query.toLowerCase()))
 let list=$('#mapList');list.innerHTML=matches.map((r,i)=>'<button data-i="'+i+'"><i style="--c:'+(r.fill||(r.trade?'#8c5611':tracks.includes(r)?'#15476a':'#ac402a'))+'"></i>'+esc(r.name||r[2])+'</button>').join('')||'<p>No matching features at this date. Try another year or layer.</p>'
 list.onclick=e=>{let b=e.target.closest('button');if(b)inspect(matches[+b.dataset.i],true)}
}
function catalogue(){
 stop();mode='list';selected=null;requestDraw()
 show('<small>'+date(year)+'</small><h2>Map index</h2><input id="filterMap" placeholder="Find a territory, route or site" value="'+esc(query)+'"><div id="mapList"></div>')
 $('#filterMap').oninput=e=>{query=e.target.value;listItems()};listItems();$('#filterMap').focus()
}
function inspect(r,focus=false){
 stop();selected=r;mode='detail';tip.textContent=''
 let title=esc(r.name||r[2]),html=''
 if(r.path){
  let accuracy=['Modern reference','Approximate extent','Moderate precision','Treaty or legal boundary'][+r.accuracy]||'Approximate extent'
  html='<small>'+accuracy+'</small><h2>'+title+'</h2><p>'+(frame===2026?'Natural Earth · modern reference':'Atlas snapshot · '+date(frame))+'</p>'
  if(r.type)html+='<p>'+esc(r.type)+'</p>'
  if(r.parent)html+='<p>Listed within '+esc(r.parent)+'</p>'
  if(inClio(year))html='<small>Approximate extent</small><h2>'+title+'</h2><p>Cliopatria · '+date(r.from)+' – '+date(r.to)+'</p><p>'+esc(r.type)+'</p>'
  else if(frame!==year)html+='<p>The selected year is '+date(year)+'. This outline comes from the preceding map. Changes between surveys are unknown.</p>'
  html+='<p>Regions can overlap. A cultural range does not imply state control or exclusive occupation.</p><a target="_blank" rel="noopener" href="'+(inClio(year)?'https://github.com/Seshat-Global-History-Databank/cliopatria':frame===2026?'https://www.naturalearthdata.com/':'https://github.com/aourednik/historical-basemaps')+'">Map source ↗</a>'
 }else{
  let flow=tracks.includes(r),src=flow?r[3]:r[5]
  html='<small>'+(r.trade?'Schematic trade network':flow?'Schematic migration':'Archaeological site')+'</small><h2>'+title+'</h2><b>c. '+date(r[0])+(flow?' – '+date(r[1]):'')+'</b><p>'+esc(flow?r[4]:r[6])+'</p><a target="_blank" rel="noopener" href="'+(papers[src]||src)+'">Read the evidence ↗</a>'
 }
 show('<button class="back">‹ Map index</button><div>'+html+'</div><div class="row"><button class="box" id="locateMap">Zoom to feature</button></div>')
 $('.back').onclick=catalogue
 $('#locateMap').onclick=()=>{
  let bounds=r.anchor
  if(!bounds&&tracks.includes(r)){
   let xs=[],ys=[]
   for(let path of r[5])for(let i=0;i<path.length;i+=2){xs.push(path[i]);ys.push(path[i+1])}
   let x=Math.min(...xs),y=Math.min(...ys),a=Math.max(...xs),b=Math.max(...ys)
   bounds=[(a+x)/2,-(b+y)/2,a-x,b-y]
  }
  let [x,y,dx,dy]=bounds||[r[3],-r[4],12,12]
  let side=w>760?370:0
  z=clamp(Math.min((w-side)/(dx+6),h/(dy+6)/1.14)*.78/Math.min(w/361,h/168),1,18)
  lon=x-side/(2*z*Math.min(w/361,h/168));lat=-y
  if(!side){mode='';info.replaceChildren()}
  requestDraw()
 }
 if(focus)$('#locateMap').click()
 requestDraw()
}
$('#catalog').onclick=catalogue
$('#sources').onclick=()=>{
 stop()
 openPanel('<h2>Reading the map</h2><p><b>Colored areas</b> show states, peoples and cultural regions. Dotted edges indicate especially uncertain outlines. Colors help separate neighbors. Blank land means no named area in this dataset.</p><p><b>Ochre dots</b> connect selected trading hubs. Goods could move in either direction through many hands. The lines show broad networks and may cross land or water away from the actual route.</p><p><b>Dashed blue arrows</b> summarize broad movements. Select an arrow or red site marker for its evidence. Site dates and display windows are approximate.</p><p><b>Time</b> advances one available map or evidence date at a time. Intervals vary. Between maps, the last available snapshot stays visible with its own date. Modern coastlines are fixed, even when sea levels differed.</p><p>54 snapshots adapted from André Ourednik and contributors, <a target="_blank" href="https://github.com/aourednik/historical-basemaps">Historical Basemaps</a> (<a href="maps/LICENSE.txt" target="_blank">GPL v3</a>). Geometry simplified and rounded. The collection is a work in progress. Some names and classifications reflect older scholarship.</p><p>Coastlines and the modern reference use <a target="_blank" href="https://www.naturalearthdata.com/">Natural Earth</a>, 1:50m. Modern borders are illustrative and may be disputed.</p><p>Use the arrow keys to step, Space to play or pause, and + or − to zoom the map.</p>')
}
for(let id in active){
 let button=$('#'+id)
 button.classList.add('active');button.setAttribute('aria-pressed','true')
 button.onclick=()=>{active[id]=!active[id];button.classList.toggle('active',active[id]);button.setAttribute('aria-pressed',active[id]);if(mode==='detail')clear();refresh()}
}
function seek(y){go(y,eras[era(y)][2])}
function advance(d){
 let y=d>0?moments.find(t=>t>year):moments.findLast(t=>t<year)
 if(y!=null)seek(y)
 if(year===moments.at(-1))stop()
}
function stop(){clearInterval(timer);timer=null;$('#play').textContent='▶';$('#play').setAttribute('aria-label','Play through time')}
function play(){
 if(timer)return stop()
 if(year>=moments.at(-1))seek(moments[0])
 clear();$('#play').textContent='Ⅱ';$('#play').setAttribute('aria-label','Pause')
 timer=setInterval(()=>{if(dialog.open)return stop();advance(1)},1450/speed)
}
function configureSlider(){
slider.max=moments.length-1
slider.oninput=()=>{stop();seek(moments[+slider.value])}
$('#rangeNames').innerHTML=[0,indexAt(-10000),indexAt(-1000),indexAt(500),indexAt(1500),indexAt(1800),moments.length-1].map((i,k)=>'<span style="left:'+100*i/(moments.length-1)+'%">'+['1.85M BCE','10k BCE','1k BCE','500 CE','1500','1800','Today'][k]+'</span>').join('')
if(usingClio)$('#rangeNames').innerHTML=[0,1,2,3,4,5,6].map(i=>'<span style="left:'+100*i/6+'%">'+date(moments[Math.round(i*(moments.length-1)/6)])+'</span>').join('')
}
configureSlider()
$('#yearJump').onclick=()=>{stop();form(false)}
$('#prevFrame').onclick=()=>{stop();advance(-1)}
$('#nextFrame').onclick=()=>{stop();advance(1)}
$('#play').onclick=play
$('#speed').onclick=()=>{speed=speed===1?2:speed===2?4:speed===4?.5:1;$('#speed').textContent=speed+'×';if(timer){stop();play()}}
document.addEventListener('keydown',e=>{
 if(!open||dialog.open||e.target.id==='filterMap'&&e.key!=='Escape')return
 if(e.key==='Escape'){stop();clear()}
 else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){stop();advance(e.key==='ArrowRight'?1:-1)}
 else if(e.key===' '&&e.target.tagName!=='BUTTON')play()
 else if(e.key==='+'||e.key==='=')geoZoom(1.5)
 else if(e.key==='-')geoZoom(1/1.5)
 else return
 e.preventDefault()
})
$('#track').addEventListener('pointerdown',stop)
if(location.hash==='#map')switchMode(true)
})()

