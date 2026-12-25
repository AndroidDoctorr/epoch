// Sample historical records on the same horizontal scale as the event dots.
;(()=>{
const census='https://www.census.gov/data/tables/time-series/demo/international-programs/historical-est-worldpop.html'
const un='https://population.un.org/wpp/'
const noaa='https://www.ncei.noaa.gov/pub/data/paleo/'
const views=[
 ['Population',populationSeries,'#216c61',-1500,500,'World population','Millions of people on a logarithmic scale. Early figures are highly uncertain. Shading spans selected low and high published estimates where available. The center follows their geometric midpoint. Later values use rounded UN milestones, including a projection for 2026.',[[census,'US Census Bureau · historical estimates'],[un,'UN World Population Prospects']]],
 ['Climate',temperatureSeries,'#994426',-180000,50000,'Temperature at Dome C','Local Antarctic temperature relative to the mean of the most recent 1,000 years in the ice-core study. These 500-year averages of available isotope-based estimates show glacial cycles. They do not measure global temperature or recent warming.',[[noaa+'icecore/antarctica/epica_domec/edc3deuttemp2007-noaa.txt','Jouzel et al. (2007) · NOAA ice cores']]],
 ['Sea level',seaSeries,'#3c6491',-60000,10000,'Global sea level','Meters relative to modern sea level. This reconstruction combines five marine records. Shading shows one bootstrap standard deviation. The series ends about 7,000 years ago here because its resolution is too coarse for recent changes.',[['https://doi.org/10.25921/rd66-5820','Spratt & Lisiecki (2016) · NOAA sea level stack']]]
]
$('#measure').insertAdjacentHTML('beforebegin','<button class="box" id="trends" aria-expanded="false" aria-controls="plotArea"><svg width="17" height="15" viewBox="0 0 20 16" aria-hidden="true"><path d="M1 14L6 7L10 10L18 2" stroke="currentColor" stroke-width="2" fill="none"/></svg><span>Trends</span></button>')
$('#tools').insertAdjacentHTML('beforebegin','<div id="plotArea" hidden><canvas id="chart"></canvas><div id="chartBar"><select id="metric" aria-label="Select trend">'+views.map(([name],i)=>'<option value="'+i+'">'+name+'</option>').join('')+'</select><output id="reading"></output><button id="overview">Fit</button><button id="method" aria-label="Data and sources">ⓘ</button></div></div>')
const plot=$('#plotArea'),canvas=$('#chart'),ctx=canvas.getContext('2d')
let index=0,points=[]
function prepare(){
 const [,data]=views[index]
 points=data.map(([y,n,m])=>{
  const low=index===0?Math.log(n):index===1?n:n-m
  const high=index===0?Math.log(m||n):index===1?n:n+m
  return {t:axis(y),low,high,mid:(low+high)/2}
 })
}
function number(v){
 if(index===0){
  const n=Math.exp(v)
  return (n>=1000?(n/1000).toPrecision(3)+' billion':Number(n.toPrecision(3))+' million')
 }
 return (v>0?'+':'')+v.toFixed(index===1?1:0)+(index===1?' °C':' m')
}
function paint(){
 if(plot.hidden)return
 const [,data,color]=views[index],W=field.clientWidth,H=canvas.clientHeight,dpr=window.devicePixelRatio||1
 if(!W||!H)return
 if(canvas.width!==Math.round(W*dpr)||canvas.height!==Math.round(H*dpr)){
  canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr)
 }
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H)
 const x=p=>W/2+(p.t-center)*pixels
 const min=[0,-12,-155][index],max=[Math.log(10000),6,35][index]
 const y=v=>H-5-(v-min)*(H-10)/(max-min)
 const first=Math.max(0,points.findLastIndex(p=>x(p)<0))
 const last=points.findIndex(p=>x(p)>W)
 const visible=points.slice(first,last<0?points.length:last+1)
 function line(key,pts){for(const p of pts)ctx.lineTo(x(p),y(p[key]))}
 if(index!==1){
  ctx.beginPath();line('low',visible);line('high',visible.slice().reverse())
  ctx.fillStyle=color+'33';ctx.fill()
 }
 ctx.beginPath();line('mid',visible);ctx.lineWidth=2;ctx.strokeStyle=color;ctx.stroke()
 // Fixed reference on each scale keeps slopes comparable across pans.
 const ref=index===0?Math.log(100):0
 ctx.fillStyle='#716b602b';ctx.fillRect(0,y(ref),W,1)
 ctx.font='11px Segoe UI, sans-serif';ctx.textAlign='left'
 ctx.fillStyle='#635e54';ctx.fillText(index===0?'100 million':index===1?'0 °C':'0 m',8,Math.max(10,y(ref)-3))
 ctx.fillStyle='#5554';ctx.fillRect(W/2,0,1,H)
 const read=$('#reading')
 read.style.color=color
 read.title=''
 const a=points.findLast(p=>p.t<=center),b=points.find(p=>p.t>=center)
 if(!a||!b){
  read.textContent='Outside record'
  if(visible.length<2){
   ctx.fillStyle=color;ctx.font='12px Segoe UI, sans-serif';ctx.textAlign='center'
   ctx.fillText(date(data[0][0])+' – '+date(data.at(-1)[0]),W/2,H/2+4)
  }
  return
 }
 const t=a===b?0:(center-a.t)/(b.t-a.t)
 const at=k=>a[k]+(b[k]-a[k])*t
 ctx.beginPath();ctx.arc(W/2,y(at('mid')),4,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()
 read.textContent='≈ '+number(at('mid'))+(index===1?' · Antarctica':'')
 read.title=at('low')!==at('high')?number(at('low'))+' – '+number(at('high')):''
}
function toggle(yes){
 plot.hidden=!yes
 $('main').classList.toggle('trending',yes)
 $('#trends').setAttribute('aria-expanded',yes)
 if(yes&& !$('#bands').hidden)$('#dur').click()
 render()
}
$('#trends').onclick=()=>toggle(plot.hidden)
$('#dur').addEventListener('click',()=>{if(!$('#bands').hidden)toggle(false)})
$('#home').addEventListener('click',()=>{toggle(false);index=0;$('#metric').value=0;prepare()})
$('#metric').onchange=e=>{index=+e.target.value;prepare();paint()}
$('#overview').onclick=()=>{
 const [,data]=views[index]
 const start=axis(data[0][0]),end=axis(data.at(-1)[0])
 setScale(clamp(field.clientWidth*.94/(end-start),tickPixels(steps.at(-1)),tickPixels(1)))
 go(calendar((start+end)/2),undefined,'')
}
$('#method').onclick=()=>{
 const [,,,,,title,note,links]=views[index]
 openPanel('<h2>'+title+'</h2><p>'+note+'</p><p>The vertical marker follows the timeline date. Values between available samples are interpolated for orientation. Gaps in sampling and local variation limit precision.</p>'+($('#reading').title?'<p>Estimated band at center · '+$('#reading').title+'</p>':'')+links.map(([url,label])=>'<p><a href="'+url+'" target="_blank" rel="noopener">'+label+' ↗</a></p>').join(''))
}
prepare()
window.drawTrend=paint
})()
