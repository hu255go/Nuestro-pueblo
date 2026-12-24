let clawAudio
function garra(){
 const names=['Lola','Hugo','Osito','Corazón','Regalo','Unicornio','Oso polar','Estrella']
 const toy=i=>`<i class="plush" style="background-position:${i%4*100/3}% ${i<4?0:100}%" role="img" aria-label="${names[i]}"></i>`
 const arm=d=>`<g transform="scale(${d} 1)"><g id="jaw${d}"><path d="M7 0 L32 22 Q36 26 33 32 L20 53" fill="none" stroke="#291d46" stroke-width="12" stroke-linecap="round"/><path d="M7 0 L32 22 Q36 26 33 32 L20 53" fill="none" stroke="url(#chrome)" stroke-width="8" stroke-linecap="round"/><circle cx="32" cy="27" r="5" fill="#ffb24e" stroke="#713830" stroke-width="2"/><path d="M23 49 L19 55 L14 55" stroke="#d33052" stroke-width="7" stroke-linecap="round"/></g></g>`
 view('Máquina de peluches',`<div id="clawGame">
 <div class="clawNav"><button id="cExit">‹ Recreativos</button><button id="cSound"></button><button aria-label="Cómo jugar" id="cHelp">?</button></div>
 <div class="cabinet">
 <div class="marquee">✦ <strong>Garra de amor</strong> ✦</div>
 <div class="glass" id="cGlass">
 <div class="cSky">${many(21,i=>'<i style="left:'+(i*83%98)+'%;top:'+(i*31%78)+'%;animation-delay:-'+i*.3+'s">'+(i%4?'·':'✦')+'</i>')}</div>
 <div class="cCloud"></div><div class="rail"></div>
 <div class="belt"><div id="cStrip"></div></div>
 <div class="cSlot"></div>
 <div id="cGuide"></div>
 <div class="toyWindow">${names.map((n,i)=>'<div id="prize'+i+'" class="beltToy">'+toy(i)+'</div>').join('')}</div>
 <div id="cCarry" hidden></div>
 <svg id="cCrane" viewBox="0 0 400 366" aria-hidden="true">
 <defs><linearGradient id="chrome"><stop stop-color="#647895"/><stop offset=".24" stop-color="#fff"/><stop offset=".52" stop-color="#adcbe3"/><stop offset=".8" stop-color="#f8ffff"/><stop offset="1" stop-color="#54718d"/></linearGradient><linearGradient id="cRed" x2="0" y2="1"><stop stop-color="#ffabb0"/><stop offset=".45" stop-color="#ff435d"/><stop offset="1" stop-color="#9b1036"/></linearGradient></defs>
 <g id="cTruck">
 <rect x="-5" y="20" id="cCord" width="10" height="48" fill="url(#chrome)" stroke="#392c53" stroke-width="2"/>
 <rect x="-31" y="5" width="62" height="25" rx="8" fill="url(#cRed)" stroke="#581735" stroke-width="3"/>
 ${many(5,i=>'<circle cx="'+(i*10-20)+'" cy="17" r="3" fill="#fffdb7"/>')}
 <g id="cHead"><rect x="-9" y="-23" width="18" height="18" rx="4" fill="url(#chrome)"/>${arm(-1)}${arm(1)}
 <circle r="19" fill="url(#cRed)" stroke="#79223a" stroke-width="2"/><circle r="15" fill="none" stroke="#ffd28a" stroke-width="2"/>
 <path fill="#fff4ba" d="M0 10 C-23 -5 -6 -14 0 -6 C6 -14 23 -5 0 10"/></g></g></svg>
 <div class="cHatch">PREMIO</div>
 <div class="cNotice" id="cNotice" aria-live="polite"></div>
 </div>
 <div class="console"><div class="cArrows"><button id="cLeft" aria-label="Izquierda">◀</button><button id="cRight" aria-label="Derecha">▶</button></div><button id="cPause">Pausa</button><button id="cDrop">Bajar</button></div>
 </div>
 <button id="cAlbum"><span>Mi colección</span><span id="cCount"></span><span>›</span></button>
 <div id="cShelf"></div></div>`)
 const run=epoch,game=$('clawGame'),glass=$('cGlass'),notice=$('cNotice'),carry=$('cCarry'),drop=$('cDrop'),guide=$('cGuide')
 const reduced=document.body.classList.contains('still'),speed=reduced?20:32
 const prizes=names.map((_,i)=>$('prize'+i))
 const truck=$('cTruck'),head=$('cHead'),cord=$('cCord'),left=$('jaw-1'),right=$('jaw1'),strip=$('cStrip')
 let x=210,shift=0,dir=0,paused=false,t=-1,grab=-1,from=0,last=0,drag=null,muted=!!S.clawQuiet,noticeUntil=0,removed=new Set()
 const clamp=v=>Math.min(348,Math.max(127,v))
 const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
 const where=i=>(i*84-shift+672+138)%672
 const owned=i=>!!S['toy'+i]
 const countOwned=()=>names.filter((_,i)=>owned(i)).length
 function speak(s,duration=1500){notice.textContent=s;noticeUntil=performance.now()+duration}
 function soundLabel(){$('cSound').textContent=muted?'Sonido ×':'Sonido ♪'}
 function unlock(){if(muted)return;try{clawAudio??=new (window.AudioContext||window.webkitAudioContext)();if(clawAudio.state==='suspended')clawAudio.resume()}catch{}}
 function ping(hz,delay=0){
  if(muted||!clawAudio)return
  const a=clawAudio,v=a.createGain(),o=a.createOscillator(),at=a.currentTime+delay
  o.frequency.value=hz;v.gain.setValueAtTime(.055,at);v.gain.exponentialRampToValueAtTime(.0001,at+.22)
  o.connect(v);v.connect(a.destination);o.start(at);o.stop(at+.24)
 }
 function shelf(){
  $('cCount').textContent=countOwned()+' / 8'
  $('cShelf').innerHTML=names.map((_,i)=>'<div class="'+(owned(i)?'won':'missing')+'">'+toy(i)+'</div>').join('')
 }
 function stop(){dir=0;drag=null}
 function album(){
  stop()
  pop('<h3>Mi colección · '+countOwned()+'/8</h3><div class="cList">'+names.map((n,i)=>'<div class="'+(owned(i)?'won':'missing')+'">'+toy(i)+n+'</div>').join('')+'</div><p>'+btn('Volver a jugar','popup.close()')+'</p>')
 }
 function award(i){
  const fresh=!owned(i)
  save('toy'+i);save('game4');shelf()
  ;[523,659,784,1047].forEach((f,j)=>ping(f,j*.095))
  pop('<div class="cWin"><small>'+(fresh?(countOwned()===8?'¡COLECCIÓN COMPLETA!':'¡NUEVO PELUCHE!'):'¡OTRO ABRAZO!')+'</small>'+toy(i)+'<h3>'+names[i]+'</h3>'+esc(C.mensajes[i])+'<p>'+btn('Seguir jugando','popup.close()')+'</p></div>')
  if(!reduced)burst()
 }
 function paintBelt(){
  strip.style.transform='translate3d('+(-shift%24)+'px,0,0)'
  prizes.forEach((p,i)=>{
   const a=where(i)
   if(a<46)removed.delete(i)
   const hide=removed.has(i)||i===grab||a<48||a>450
   if(p.hidden!==hide)p.hidden=hide
   if(!hide)p.style.transform='translate3d('+((a-40)*1.25)+'%,0,0)'
  })
 }
 function aim(){
  let best=24,id=-1
  for(let i=0;i<8;i++){
   const a=where(i),diff=Math.abs(x-a)
   if(!removed.has(i)&&a>=115&&a<=364&&diff<best){best=diff;id=i}
  }
  return id
 }
 function pose(px,y,angle,tilt=0){
  truck.setAttribute('transform','translate('+px+' 0)')
  head.setAttribute('transform','translate(0 '+y+') rotate('+tilt+')')
  cord.setAttribute('height',y-20)
  left.setAttribute('transform','rotate('+-angle+')')
  right.setAttribute('transform','rotate('+angle+')')
 }
 let aligned=null
 function ready(){
  pose(x,71,-20)
  guide.style.left=x/4+'%'
  const good=aim()>=0
  if(good!==aligned){aligned=good;guide.classList.toggle('aligned',good);drop.classList.toggle('lit',good)}
 }
 function lower(){
  if(paused||t>=0||popup.open)return
  unlock();ping(330);stop();notice.textContent='';t=0;from=x;grab=aim()
  guide.hidden=true;drop.disabled=true
  if(grab>=0)carry.innerHTML=toy(grab)
 }
 function motion(dt){
  const before=t;t+=dt
  const closing=ease((t-.53)/.22),lift=ease((t-.78)/.55),travel=ease((t-1.34)/.68),release=ease((t-2.04)/.16)
  const success=grab>=0
  let px=from+(success?(48-from)*travel:0),y=71+171*(ease(t/.55)-lift)
  let tilt=reduced?0:5*Math.sin(travel*2*Math.PI)
  pose(px,y,-20+(success?25:34)*closing-25*release,tilt)
  if(t>=.56&&before<.56)ping(success?650:180)
  if(success&&t>=.56){
   if(before<.56){prizes[grab].hidden=true;carry.hidden=false}
   const fall=Math.min(1,Math.max(0,(t-2.13)/.37))
   const cx=px+(where(grab)-from)*(1-closing)-tilt*.85
   const cy=y+47+229*fall*fall
   carry.style.transform='translate3d('+(cx-40)*1.25+'%,'+(cy-40)*1.25+'%,0) rotate('+tilt+'deg)'
  }
  if(t>=(success?2.54:1.42)){
   if(success){
    if(before<2.54){carry.hidden=true;removed.add(grab);award(grab)}
    pose(48+(210-48)*ease((t-2.54)/.38),71,-20)
    if(t<2.92)return
    x=210
   }else speak('¡Casi! Busca la guía verde.')
   t=-1;grab=-1;guide.hidden=false;drop.disabled=false;paintBelt();ready()
  }
 }
 function frame(now){
  if(epoch!==run||!game.isConnected)return
  const dt=last?Math.min(.06,(now-last)/1000):0;last=now
  if(!popup.open&&!paused&&!document.hidden){
   if(notice.textContent&&now>noticeUntil)notice.textContent=''
   if(t>=0)motion(dt)
   else{
    if(dir)x=clamp(x+dir*dt*225)
    shift=(shift+dt*speed)%672
    paintBelt();ready()
   }
  }
  requestAnimationFrame(frame)
 }
 function steer(e){x=clamp((e.clientX-drag.left)*400/drag.width);ready()}
 glass.onpointerdown=e=>{
  if(paused||t>=0)return
  unlock();dir=0;drag=glass.getBoundingClientRect();glass.setPointerCapture(e.pointerId);steer(e)
 }
 glass.onpointermove=e=>{if(drag&&glass.hasPointerCapture(e.pointerId))steer(e)}
 glass.onlostpointercapture=()=>drag=null
 for(const [id,d] of [['cLeft',-1],['cRight',1]]){
  const b=$(id)
  b.onpointerdown=e=>{if(t<0&&!paused){unlock();b.setPointerCapture(e.pointerId);x=clamp(x+d*5);dir=d;ready()}}
  b.onlostpointercapture=b.onpointercancel=b.onpointerup=()=>{if(dir===d)dir=0}
  b.onclick=e=>{if(!e.detail&&t<0&&!paused){x=clamp(x+d*10);ready()}}
 }
 drop.onpointerdown=e=>{if(e.button===0)lower()}
 drop.onclick=e=>{if(!e.detail)lower()}
 $('cExit').onclick=arcade
 $('cAlbum').onclick=album
 $('cSound').onclick=()=>{muted=!muted;save('clawQuiet',muted);soundLabel();unlock();ping(660)}
 $('cHelp').onclick=()=>{stop();pop('<h3>Cómo jugar</h3>Arrastra la garra por el cristal o usa las flechas. Cuando la guía se ponga verde, pulsa Bajar o la barra espaciadora.<p>Consigue los ocho peluches. Tienes todos los intentos que quieras.</p>'+btn('Volver','popup.close()'))}
 $('cPause').onclick=()=>{paused=!paused;stop();$('cPause').textContent=paused?'Seguir':'Pausa';drop.disabled=paused||t>=0;speak(paused?'En pausa':'')}
 game.tabIndex=-1;game.focus({preventScroll:true})
 game.onkeydown=e=>{
  if(popup.open)return
  if(['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(e.code)){e.preventDefault();if(!paused&&t<0)dir=['ArrowLeft','KeyA'].includes(e.code)?-1:1}
  if(e.code==='Space'){e.preventDefault();if(!e.repeat)lower()}
 }
 game.onkeyup=e=>{if(['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(e.code))dir=0}
 game.onfocusout=e=>{if(e.relatedTarget&&!game.contains(e.relatedTarget))stop()}
 soundLabel();shelf();paintBelt();ready();speak('Desliza la garra y pulsa Bajar',2700);requestAnimationFrame(frame)
}
if(location.hash==='#garra'){town();zone=7;garra()}
