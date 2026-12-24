function paseo(){
 const stops=[
 ['2 OCT · 04:00','El día de Baku',0,'🥃','Un cubata…','',[]],
 ['2 OCT · 04:00','El día de Baku',0,'🥃','Y otro cubata…','',[]],
 ['2 OCT · 04:00','El día de Baku',0,'♥','Lola, te quiero.','De aquella noche me quedo con ese abrazo. Y con que aquí empezó lo nuestro.',[0,1,2]],
 ['AL DÍA SIGUIENTE','De la mano',1,'?','¿Yo? No me acuerdo…','Y ahí estábamos los dos, ya de la mano.',[]],
 ['RECUERDO · 2 OCT','De la biblioteca al cine',2,'🎬','Nuestra primera peli','Biblioteca, La bola negra y nuestro primer sushi. Todo en una cita.',[4,3,5,6]],
 ['10 OCT','El ramo',2,'💐','Flores para Lola','Rosas, blancas y de color vino. Y una foto de los dos en el sofá.',[8,7,9]],
 ['24 OCT','Pizza fallida',2,'🍕','Bueno… ¿pedimos algo?','La pizza salió mal. Menos mal que nos quedaron ganas de volver a intentarlo.',['pizza']],
 ['31 OCT','Nuestra primera pizza',2,'🍕','¡A la tercera va la vencida!','Por fin salió la pizza. Mucho queso y pepperoni.',[13,14,10,11,12]],
 ['7 NOV · SEVILLA','Mi cumple con Lola',3,'🎁','Un «te quiero» en un globo','La carta con el sello, los regalos en la cama, los tacos y nosotros en el espejo.',[21,22,19,15,16,17,18,20]],
 ['13 NOV','Primer gym juntos',4,'🏋️','Hasta la camiseta a juego','El primer entrenamiento juntos quedó retratado en el espejo del ascensor.',[24,23]],
 ['28 NOV · LA ANTILLA','Mi cumple junto al mar',5,'🎂','¡Ya es Navidad en noviembre!','Los amigos, el saco de boxeo y nuestros pijamas de renos a juego.',[27,26,25,28]],
 ['20 DIC · SEVILLA','La Macarena',3,'virgen','Juntos en la Macarena','Entre las velas y las flores blancas, esta vez fuimos a verla juntos.',[31,30,29]],
 ['HUGO & LOLA','Y lo que nos queda',5,'💌','Lola, te quiero.','Y de esto sí me acuerdo. ♥',[]]
 ]
 view('Nuestro paseo',`<div id="walk">
 <div class="wScene">
 <div class="wSky"></div><div class="wDawn"></div><div class="wShore"></div><div class="wPave"></div>
 <div class="wHud"><button id="wBack" aria-label="Volver a Recreativos">‹</button><div><small id="wDate"></small><b id="wTitle"></b></div><button id="wMap" aria-label="Etapas">☰</button></div>
 <div id="wDots"></div>
 <div id="wHelp"></div>
 <div id="wPrize"></div><div id="wHeart">♥</div>
 <div id="wPair"><div id="wPeople"></div><div id="wGlass">🥃</div><div id="wConfused">? ¿ ?</div></div>
 <div id="wCard" hidden aria-live="polite"></div></div>
 <div class="wPad"><button id="wLeft" aria-label="Izquierda">←</button><button id="wRight" aria-label="Derecha">→</button><span id="wTotal"></span><button id="wJump">Saltar ↑</button><button id="wNext" hidden>Seguir →</button></div></div>`)
 const run=epoch,root=$('walk'),scene=root.querySelector('.wScene'),sky=root.querySelector('.wSky'),shore=root.querySelector('.wShore'),pave=root.querySelector('.wPave'),pair=$('wPair'),people=$('wPeople'),heart=$('wHeart'),prize=$('wPrize'),card=$('wCard')
 let index=0,dist=0,origin=0,limit=0,auto=false,dir=0,jump=0,open=false,last=0,photo=0,collected=new Set((S.paseoHearts||[]).filter(id=>id!==9)),caught=false,pending=false,walking=false,u=0,period=1,center=0,prevX=-1,prevY=-1
 // Keep the original save IDs for later stages.
 const stageId=i=>i<9?i:i+1
 const speed=.95
 const tx=(el,n)=>el.style.transform='translate3d('+n+'px,0,0)'
 function measure(){
  const w=scene.clientWidth,h=scene.clientHeight
  u=Math.min(w,h*.92)
  period=Math.max(1,h*.93*1.5)
  center=((period-w)/2+period)%period
  prevX=prevY=-1
  draw(!open&&Boolean(dir||auto))
 }
 function schedule(){
  if(!pending&&!open&&epoch===run){
   pending=true;last=performance.now();requestAnimationFrame(frame)
  }
 }
 function stop(){
  dir=0;auto=false
  if(walking){walking=false;people.classList.remove('walking')}
 }
 const src=n=>n==='pizza'?'photos/pizza.webp':'photos/oct'+n+'.webp'
 function start(i,reset=false){
  if(reset)origin=0
  else origin+=dist
  index=i;dist=jump=dir=0;open=auto=false;card.hidden=true;card.innerHTML=''
  const [date,title,outfit,token]=stops[i]
  $('wDate').textContent=date;$('wTitle').textContent=title
  $('wDots').innerHTML=many(stops.length,j=>'<i class="'+(j<i?'done':j===i?'here':'')+'"></i>')
  scene.classList.toggle('morning',[3,5,7,9].includes(i))
  scene.classList.toggle('beach',i===10)
  people.style.setProperty('--pos',(outfit%2)*100+'% '+Math.floor(outfit/2)*50+'%')
  if(!people.childElementCount)people.innerHTML=many(2,k=>'<i class="walker person'+k+'"><i></i><i></i><i></i></i>')
  prize.innerHTML=token==='virgen'?'<img src="photos/oct31-mini.webp" alt="La Macarena">':token
  prize.hidden=false;prize.classList.remove('taken')
  $('wConfused').hidden=i!==3;$('wGlass').hidden=true
  $('wNext').hidden=true;$('wJump').hidden=false
  $('wHelp').textContent=i===0?'Pulsa → para caminar juntos':i===1?'Salta para recoger corazones':i===3?'A la mañana siguiente…':''
  caught=collected.has(stageId(i));heart.hidden=caught
  $('wTotal').textContent='♥ '+collected.size
  limit=i===0?.45:i<3?.76:1.4
  prevX=-1
  if(!u)measure()
  else draw(false)
 }
 function draw(moving){
  const x=(origin+dist)*u,y=Math.sin(jump*Math.PI)*.34*u
  if(prevX!==x){
   prevX=x
   tx(sky,-((center+x*.23)%period))
   tx(shore,-(x*.56%25))
   tx(pave,-(x%56))
   tx(prize,(limit-dist)*u)
   if(!caught)tx(heart,(limit*.52-dist)*u)
  }
  if(prevY!==y){
   prevY=y
   pair.style.transform='translate3d(0,'+(-y)+'px,0)'
  }
  const movingFeet=moving&&!jump
  if(walking!==movingFeet){walking=movingFeet;people.classList.toggle('walking',walking)}
  if(!caught&&Math.abs(dist-limit*.52)<.16&&y>u*.17){
   caught=true;heart.hidden=true;collected.add(stageId(index));save('paseoHearts',[...collected])
   $('wTotal').textContent='♥ '+collected.size
   $('wTotal').animate?.([{transform:'scale(1.45)'},{transform:'scale(1)'}],{duration:320})
  }
 }
 function showPic(delta){
  const list=stops[index][6]
  photo=(photo+delta+list.length)%list.length
  $('wPic').src=src(list[photo]);$('wNum').textContent=list[photo]==='pizza'?'▶ Ver vídeo':(photo+1)+' / '+list.length
 }
 function arrive(){
  dir=jump=0;auto=false;open=true;draw(false)
  const [date,title,outfit,token,quote,text,list]=stops[index]
  prize.hidden=true;$('wHelp').textContent='';heart.hidden=true
  if(index<2){
   $('wGlass').hidden=false;$('wHelp').textContent=quote
   const current=index
   setTimeout(()=>{if(run===epoch&&current===index&&open)start(index+1)},480)
   return
  }
  save('paseoMax',Math.max(S.paseoMax||0,stageId(index)))
  if(index===stops.length-1){save('game6');burst()}
  photo=0
  card.innerHTML=(list.length?`<div class="wAlbum"><button id="wZoom" aria-label="Ampliar foto"><img id="wPic" alt="${title}"></button><div>${list.length>1?'<button id="wPrev" aria-label="Foto anterior">‹</button>':''}<span id="wNum"></span>${list.length>1?'<button id="wMore" aria-label="Foto siguiente">›</button>':''}</div></div>`:'')+
   '<div class="wWords">'+([2,3,12].includes(index)?'<small>HUGO</small>':'')+'<strong>'+quote+'</strong><p>'+text+'</p></div>'
  if(list.length){
   showPic(0)
   if(list.length>1){$('wPrev').onclick=()=>showPic(-1);$('wMore').onclick=()=>showPic(1)}
   $('wZoom').onclick=()=>pop(list[photo]==='pizza'?'<video src="photos/pizza.mp4" controls playsinline style="width:100%;max-height:68dvh"></video>':'<img style="max-width:100%;max-height:73dvh" src="'+src(list[photo])+'" alt="'+title+'">')
  }
  card.hidden=false;$('wNext').hidden=false;$('wJump').hidden=true
  $('wNext').textContent=index===stops.length-1?'Repetir ↻':'Seguir →'
 }
 function advance(){
  if(!open||index<2)return
  if(index===stops.length-1)start(0,true)
  else start(index+1)
 }
 function leap(){if(!open&&!jump){jump=.001;schedule()}}
 function walk(d){if(open)return;dir=d;auto=false;schedule();$('wHelp').textContent=''}
 for(const [id,d] of [['wLeft',-1],['wRight',1]]){
  const el=$(id)
  let down
  el.onpointerdown=e=>{if(open)return;down=performance.now();el.setPointerCapture(e.pointerId);walk(d)}
  el.onpointerup=()=>{if(!open&&dir===d){dir=0;auto=d>0&&performance.now()-down<240}}
  el.onpointercancel=stop;el.onlostpointercapture=()=>{if(dir===d)stop()}
  el.onclick=e=>{if(!e.detail&&!open){if(d>0){auto=true;schedule()}else dist=Math.max(0,dist-.2);draw(false)}}
 }
 $('wJump').onpointerdown=e=>{if(e.button===0)leap()}
 $('wJump').onclick=e=>{if(!e.detail)leap()}
 $('wNext').onclick=advance
 $('wBack').onclick=arcade
 $('wMap').onclick=()=>{
  stop();jump=0;draw(false)
  pop('<h3>Nuestro paseo</h3>'+stops.map(([date,title],i)=>i===1||i===2?'':'<button style="display:block;width:100%;margin:6px auto" data-stage="'+i+'">'+date+' · '+title+'</button>').join(''))
  note.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>{popup.close();start(+b.dataset.stage,true)})
 }
 root.tabIndex=-1;root.focus({preventScroll:true})
 root.onkeydown=e=>{
  if(e.code==='Space'&&e.target.tagName==='BUTTON')return
  if(['ArrowRight','ArrowLeft','Space','ArrowUp'].includes(e.code)){
   e.preventDefault()
   if(e.repeat)return
   if(open&&e.code==='ArrowRight')advance()
   else if(e.code==='Space'||e.code==='ArrowUp')leap()
   else walk(e.code==='ArrowRight'?1:-1)
  }
 }
 root.onkeyup=e=>{if(e.code==='ArrowRight'||e.code==='ArrowLeft')dir=0}
 function frame(t){
  pending=false
  if(epoch!==run||!root.isConnected||open||popup.open)return
  const dt=Math.max(0,Math.min(.1,(t-last)/1000))
  last=t
  const v=auto?1:dir
  dist=Math.max(0,Math.min(limit,dist+v*dt*speed))
  if(jump){jump+=dt/.56;if(jump>=1)jump=0}
  if(dist>=limit){arrive();return}
  if(!dist&&v<0)dir=0
  draw(Boolean(dir||auto))
  if(dir||auto||jump){pending=true;requestAnimationFrame(frame)}
 }
 start(0,true)
 const observer=new ResizeObserver(()=>{
  if(epoch!==run||!root.isConnected){observer.disconnect();return}
  measure()
 })
 observer.observe(scene)

}
const classicArcade=arcade
arcade=function(){
 classicArcade()
 const banner=document.createElement('button')
 banner.id='paseoBanner'
 banner.innerHTML='<span>Nuestro paseo</span><br>'+(S.game6?'★ Volver a jugar':'Hugo y Lola · Jugar →')
 banner.onclick=()=>paseo()
 page.querySelector('.arcade').before(banner)
}
if(location.hash==='#paseo'){town();zone=7;paseo()}
