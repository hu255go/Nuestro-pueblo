function corazones(){
const svg=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'
view(titles[3],`<div id="hearts"><canvas id="hcanvas" aria-label="Mueve a Lola con el dedo, el ratón o las flechas"></canvas>
<div class="htop"><button id="hexit" aria-label="Volver a Recreativos">${svg('M14 5l-7 7 7 7')}</button><div id="hbest"></div><span><button id="hsound"></button><button id="hpause" hidden aria-label="Pausa">${svg('M8 5v14M16 5v14')}</button></span></div>
<div id="hhud" hidden><div><small>Tiempo</small><span id="hclock"></span></div><div id="hscore"></div><div><small>Racha</small><span id="hstreak"></span></div></div>
<div id="hpanel"><div id="htitle"></div><div id="hcard"><div id="hdesc"></div><div id="hpowers"></div><button id="hgo" class="hgo" disabled>Cargando…</button><button id="hrestart" hidden>Reiniciar</button></div></div></div>`)
const e=epoch,root=$('hearts'),cv=$('hcanvas'),g=cv.getContext('2d'),panel=$('hpanel'),powers=$('hpowers'),go=$('hgo'),pause=$('hpause'),hud=$('hhud'),sound=$('hsound'),hero=new Image(),quiet=document.body.classList.contains('still')
const names=['Imán','Escudo','Doble ×2'],colors=['#ff88cf','#6af5ff','#ffdb52','#ff4378','#ffcb2d','#ff664b']
const icons=colors.map((color,i)=>{
 const c=document.createElement('canvas');c.width=c.height=128
 const a=c.getContext('2d');a.translate(64,64);a.lineCap='round';a.lineJoin='round'
 function path(d,fill,stroke,w=4){const p=new Path2D(d);if(fill){a.fillStyle=fill;a.fill(p)}if(stroke){a.strokeStyle=stroke;a.lineWidth=w;a.stroke(p)}}
 function gem(light,dark){let b=a.createRadialGradient(-13,-20,1,0,1,53);b.addColorStop(0,light);b.addColorStop(.55,color);b.addColorStop(1,dark);return b}
 a.shadowColor=i<3?color:'#140f56';a.shadowBlur=i<3?12:5;a.shadowOffsetY=3
 const ball='M-47 0a47 47 0 1 0 94 0a47 47 0 1 0 -94 0'
 if(i<3){path(ball,gem('#ffffff',['#a32fbd','#0665cc','#e77c00'][i]),'#fff',5);a.shadowBlur=0;a.shadowOffsetY=0}
 if(!i){a.rotate(.4);path('M-20 -20V7a20 20 0 0 0 40 0V-20',null,'#732363',21);path('M-20 -20V7a20 20 0 0 0 40 0V-20',null,'#ff315b',14);path('M-20 -21v7M20 -21v7',null,'white',14)}
 if(i===1){path('M0 -34Q10 -23 28 -21Q30 19 0 34Q-30 19 -28 -21Q-10 -23 0 -34','#1353ce','white',5);path('M0 -26L20 -16Q21 12 0 25Z','#4be9ff')}
 if(i===2){a.font='1000 52px system-ui';a.textAlign='center';a.fillStyle='#893804';a.fillText('×2',0,17)}
 if(i===3||i===4){path('M0 46C-91 -5 -34 -71 0 -32C34 -71 91 -5 0 46Z',gem('#fff6de',i===3?'#ae0051':'#ef6200'),'#ffede8',4);a.shadowBlur=0;path('M-36 -14Q-33 -29 -19 -30',null,'white',7)}
 if(i===5){path('M0 -23Q1 -56 25 -45',null,'#ffc460',8);path('M27 -62l5 11 13 -4 -8 11 9 10 -14 -3 -7 10 -1 -13 -12 -6 13 -4','#ffdc5d');a.translate(0,9);a.scale(.86,.86);path(ball,'#241737','#ff865e',5);path('M-14 -12L14 16M14 -12L-14 16',null,'#ff755c',10)}
 return c
})
powers.innerHTML=names.map((n,i)=>'<div style="--tone:'+colors[i]+'"><img alt="" src="'+icons[i].toDataURL()+'">'+n+'<i></i></div>').join('')
let state='intro',x=200,target=x,score=0,combo=0,best=0,t=0,next=0,powerAt=3,order=[],drops=[],fx=[],active=[0,0,0],keys={},last=0,clock=0,pose=0,hurt=0,face=1,run=0,audio,muted=!!S.hMuted
let H,floor,size,top,short,left,scale
function resize(){
 const r=cv.getBoundingClientRect();if(!r.width)return
 left=r.left;scale=r.width/400;short=r.height<=540
 const ratio=Math.min(2,devicePixelRatio||1)
 cv.width=Math.round(r.width*ratio);cv.height=Math.round(r.height*ratio);H=r.height/scale
 g.setTransform(cv.width/400,0,0,cv.height/H,0,0)
 const css=getComputedStyle(root)
 top=(parseFloat(css.paddingTop)||0)+(hud.getBoundingClientRect().bottom-r.top)/scale
 floor=H-(powers.getBoundingClientRect().height+parseFloat(getComputedStyle(powers).bottom||0)+5)/scale
 if(!Number.isFinite(floor))floor=H*.88
 size=Math.min(122,H*.185)
}
const watch=new ResizeObserver(resize);watch.observe(root)
function bestLabel(){$('hbest').textContent='★ Récord '+(S.high||0)}
function menu(mode,title,desc,action){
 state=mode;keys={};target=x;panel.hidden=false;hud.hidden=pause.hidden=true
 $('htitle').innerHTML=title;$('hdesc').innerHTML=desc;go.textContent=action
 $('hrestart').hidden=mode!=='pause';go.before(powers);powers.hidden=mode!=='intro';bestLabel();resize()
}
menu('intro','Atrapa <b>corazones</b>','Desliza para mover a Lola. Tienes 60 s para atrapar corazones y poderes. ¡Esquiva las bombas!','Jugar')
hero.onload=()=>{go.disabled=false;go.focus({preventScroll:true})};hero.src='lola-play.webp'
function soundIcon(){sound.innerHTML=svg('M3 9h4l5 -5v16l-5 -5H3z '+(muted?'M16 9l6 6m0 -6l-6 6':'M16 8q4 4 0 8M19 4q8 8 0 16'));sound.setAttribute('aria-label',muted?'Activar sonido':'Silenciar')}
soundIcon()
function enable(){if(muted)return;const AC=window.AudioContext||window.webkitAudioContext;if(AC){audio??=new AC();audio.resume()}}
function bell(f,len=.14){
 if(!audio||muted)return
 const o=audio.createOscillator(),v=audio.createGain(),now=audio.currentTime
 o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(f*(f<200?.4:1.35),now+len)
 v.gain.value=.055;v.gain.exponentialRampToValueAtTime(.0001,now+len)
 o.connect(v).connect(audio.destination);o.start();o.stop(now+len)
}
sound.onclick=()=>{muted=!muted;save('hMuted',muted);soundIcon();enable();bell(600)}
function stats(){
 $('hscore').textContent=score;$('hstreak').textContent=combo;$('hclock').textContent=Math.ceil(60-t)+' s'
 hud.classList.toggle('rush',t>=50)
}
function start(reset){
 enable()
 if(reset){x=target=200;combo=best=t=next=score=pose=hurt=run=0;powerAt=3;order=[];drops=[];fx=[];active.fill(0)}
 state='play';panel.hidden=true;hud.hidden=pause.hidden=powers.hidden=false;root.append(powers);stats();resize();last=performance.now();bell(480);cv.tabIndex=0;cv.focus({preventScroll:true})
}
go.onclick=()=>start(state!=='pause');$('hrestart').onclick=()=>start(true)
pause.onclick=()=>{if(state==='play')menu('pause','En <b>pausa</b>',score+' puntos · '+Math.ceil(60-t)+' s restantes','Continuar')}
const ctrl=new AbortController()
function cleanup(){ctrl.abort();watch.disconnect();if(audio&&audio.state!=='closed')audio.close();if(location.hash==='#corazones')history.replaceState(null,'',location.pathname+location.search)}
$('hexit').onclick=()=>{cleanup();arcade()}
function listen(el,k,f){el.addEventListener(k,f,{signal:ctrl.signal})}
listen(modal,'close',cleanup)
listen(document,'visibilitychange',()=>{if(document.hidden)pause.click()})
listen(window,'blur',()=>pause.click())
listen(window,'keydown',ev=>{
 if(epoch!==e)return
 if(ev.code==='KeyP'){if(state==='pause')go.click();else pause.click()}
 if(state==='play'&&['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(ev.code)){ev.preventDefault();keys[ev.code]=true}
})
listen(window,'keyup',ev=>keys[ev.code]=false)
const clamp=v=>Math.min(370,Math.max(30,v))
cv.onpointerdown=ev=>{if(state==='play'){cv.setPointerCapture(ev.pointerId);target=clamp((ev.clientX-left)/scale)}}
cv.onpointermove=ev=>{if(state==='play'&&cv.hasPointerCapture(ev.pointerId))target=clamp((ev.clientX-left)/scale)}
function glitter(px,py,k,label){
 fx.push({x:px,y:py,vx:0,vy:-48,k,label,age:0})
 if(!quiet)for(let i=0;i<11;i++){let a=i*2.4;fx.push({x:px,y:py,vx:Math.cos(a)*110,vy:Math.sin(a)*110-48,k,age:0})}
}
function catchIt(d){
 const k=d.k
 let label
 if(k<3){active[k]=9;label=names[k];bell(990,.32)}
 else if(k===5){
  if(active[1]>0){label='¡A salvo!';bell(370)}
  else{score=Math.max(0,score-20);combo=0;hurt=.42;label='−20';bell(120,.35)}
 }else{
  best=Math.max(best,++combo)
  const pts=(k===4?25:10)*Math.min(4,1+Math.floor(combo/5))*(active[2]>0?2:1)
  score+=pts;label='+'+pts+(combo%5===0?'  ¡Racha '+combo+'!':'');bell(490+Math.min(combo,15)*24)
 }
 pose=.24;glitter(x,floor-size,k,label);stats()
}
function step(dt){
 const dir=+(keys.ArrowRight||keys.KeyD||false)-+(keys.ArrowLeft||keys.KeyA||false)
 if(dir)target=clamp(x+dir*dt*510)
 const dx=target-x
 x+=dx*Math.min(1,dt*44)
 run=Math.abs(dx)>.35;if(run)face=Math.sign(dx)
 pose-=dt;hurt-=dt
 const old=t;t=Math.min(60,t+dt)
 if(Math.floor(t)!==Math.floor(old))stats()
 if(old<50&&t>=50){glitter(200,H*.45,4,'¡Lluvia dorada!');bell(850,.5)}
 active.forEach((v,i)=>{
  active[i]=Math.max(0,v-dt)
  const el=powers.children[i];el.classList.toggle('lit',active[i]>0);el.lastElementChild.style.transform='scaleX('+active[i]/9+')'
 })
 if(t>=next&&t<58.7){
  let k=Math.random()<.14+t*.0015?5:Math.random()<(t>=50?.68:.16)?4:3
  if(t>=powerAt){
   if(!order.length){order=[0,1,2];for(let i=2;i;i--){let j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}}
   k=order.pop();powerAt=t+6.25
  }
  let px=33+334*Math.random()
  const prev=drops.at(-1)
  if(prev&&prev.k!==5&&k===5&&Math.abs(prev.x-px)<105)px=prev.x>200?62:338
  drops.push({x:px,y:top-18,k,phase:t*3,speed:(k<3?.84:1)*(1+Math.random()*.09)/(2.55-t*.019)})
  next=t+(t>=50?.245:.57-t*.005)
 }
 const line=floor-size*.58
 drops=drops.filter(d=>{
  d.y+=dt*Math.max(95,line-top+18)*d.speed
  if(active[0]>0&&(d.k===3||d.k===4)&&d.y>line-(line-top)*.65)d.x+=(x-d.x)*Math.min(1,dt*9)
  if(d.y>line-size*.23&&d.y<floor-4&&Math.abs(d.x-x)<(d.k===5?29:44)){catchIt(d);return false}
  if(d.y>=floor-4){if(d.k===3||d.k===4){combo=0;stats()}return false}
  return true
 })
 fx=fx.filter(p=>{p.age+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(!p.label)p.vy+=250*dt;return p.age<(p.label?.76:.46)})
 if(t>=60){
  const record=score>(S.high||0)
  save('high',Math.max(score,S.high||0));save('game3');bell(record?1100:580,.55)
  menu('over',record?'¡Nuevo <b>récord!</b>':'¡Bien, <b>Lola!</b>',score+' puntos · Mejor racha de '+best+' corazones','Otra partida')
 }
}
function circle(px,py,r,c){g.fillStyle=c;g.beginPath();g.arc(px,py,r,0,Math.PI*2);g.fill()}
function draw(){
 g.clearRect(0,0,400,H)
 const playing=state==='play',wave=quiet?0:Math.sin(clock*4)
 if(!quiet)for(let i=0;i<55;i++)circle((i*129+12*Math.sin(clock+i)+400)%400,(i*107+clock*(12+i%20))%H,1+i%3*.42,'#fff9')
 const px=playing?x:short?69:200,sz=playing?size:Math.min(short?122:215,H*.265),py=playing?floor:short?H*.83:H*(state==='intro'?.565:.625)
 if(playing){
  g.save();g.beginPath();g.rect(0,top,400,H-top);g.clip()
  for(const d of drops){
   const w=d.k<3?58:45
   g.save();g.translate(d.x,d.y);g.rotate(quiet?0:Math.sin(clock*4+d.phase)*.15)
   if(d.k===4||d.k<3)for(let j=1;j<=4;j++)circle(Math.sin(j+clock*5)*7,-12-j*6,4-j*.7,colors[d.k]+'aa')
   g.drawImage(icons[d.k],-w/2,-w/2,w,w);g.restore()
  }
  g.restore()
 }else{
  for(let j=0;j<4;j++){const w=sz*(j<2?.33:.21);g.drawImage(icons[j===1?4:3],px+(j%2?1:-1)*sz*(j<2?.52:.41)-w/2,py-sz*(j<2?.69:.96)+wave*(j%2?5:-5),w,w)}
 }
 g.save();g.translate(px,py);g.scale(1,.22);circle(0,-2,sz*.34,'#301e6666');g.restore()
 if(playing)for(let i=0;i<2;i++)if(active[i]>0){
  g.strokeStyle=colors[i];g.lineWidth=3;g.beginPath();g.arc(px,py-sz*.5,sz*(i?.54:.64)+wave*2,0,Math.PI*2)
  if(!i){g.setLineDash([6,10]);g.lineDashOffset=-clock*50}else{g.fillStyle='#6af5ff33';g.fill()}
  g.stroke();g.setLineDash([])
 }
 const frame=playing?(hurt>0?3:pose>0?2:run?1:0):state==='over'?2:0
 if(hero.naturalWidth){
  g.save();g.translate(px,py-(quiet?0:frame===2&&playing?Math.sin(pose/.24*Math.PI)*13:playing&&run?Math.abs(Math.sin(clock*18))*6:wave*2))
  g.scale(playing?face:1,1);if(frame===3&&!quiet)g.rotate(Math.sin(clock*50)*.08)
  const s=hero.naturalWidth/2
  g.drawImage(hero,(frame%2)*s,(frame>>1)*s,s,s,-sz*(frame===1?.59:.5),-sz,sz,sz);g.restore()
 }
 if(playing)for(const p of fx){
  g.globalAlpha=Math.min(1,((p.label?.76:.46)-p.age)*5)
  if(p.label){
   g.font='900 20px system-ui';g.textAlign='center';g.lineJoin='round';g.lineWidth=5;g.strokeStyle='#151553';g.fillStyle=p.k===4?'#ffe582':'#fff'
   const edge=g.measureText(p.label).width/2+6,cx=Math.max(edge,Math.min(400-edge,p.x))
   g.strokeText(p.label,cx,p.y);g.fillText(p.label,cx,p.y)
  }else circle(p.x,p.y,3,colors[p.k])
  g.globalAlpha=1
 }
}
function loop(now){
 if(epoch!==e||!root.isConnected){cleanup();return}
 const dt=Math.max(0,Math.min(.06,(now-last)/1000));last=now
 if(state!=='pause')clock+=dt
 if(state==='play')step(dt)
 draw();requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
}
if(location.hash==='#corazones'){town();zone=7;corazones()}

