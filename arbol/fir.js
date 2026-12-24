function openFir(){
 const icon=(id,label,d,word='')=>`<button id="f${id}" aria-label="${label}" title="${label}"><svg viewBox="0 0 24 24"><path d="${d}"/></svg>${word}</button>`
 const prev='M15 5l-7 7 7 7'
 view(places[1],`<div id="abeto" aria-label="Árbol de Navidad"><div id="fBackdrop"></div><div id="fRoom"></div><div id="fStage"></div><div id="fCards"></div><button id="fStar" aria-label="El secreto de la estrella"></button>
 <div id="fHeading">Nuestro árbol</div><div id="fTop">${icon('Exit','Pueblo',prev,'Pueblo')}${icon('Light','Luces','M9 18h6M10 21h4M9 15C9 12 5 12 5 8a7 7 0 0 1 14 0c0 4-4 4-4 7Z')}${icon('Gift','Regalo','M3 8h18v4H3ZM5 12v9h14v-9M12 8v13M12 8C0 8 6 -4 12 8C24 8 18 -4 12 8')}${icon('Heart','Mensaje','M12 21 3 12C-2 5 7 0 12 6C17 0 26 5 21 12Z')}</div>
 <div id="fHint" aria-live="polite"></div><div id="fFoot">${icon('Prev','Anterior',prev)}<button id="fAction"></button>${icon('Next','Siguiente','M9 5l7 7-7 7')}</div>
 <div id="fZoom">${icon('Minus','Alejar','M5 12h14')}${icon('Plus','Acercar','M5 12h14M12 5v14')}</div></div>`)
 const root=$('abeto'),room=$('fRoom'),star=$('fStar'),action=$('fAction'),e=epoch,ctrl=new AbortController(),still=document.body.classList.contains('still')
 const tau=Math.PI*2,D=1.35,width=.071,clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n)),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
 const list=C.fotos.map((f,i)=>({f,i})).sort((a,b)=>Number(!a.f.fecha)-Number(!b.f.fecha))
 let n=0
 ;[5,9,14,18,list.length-46].forEach((count,row)=>{
 for(let j=0;j<count;j++){
  const item=list[n++],{f,i}=item,el=document.createElement('button')
  el.className='fPrint';el.hidden=true;el.dataset.index=n-1
  el.innerHTML=`<span class="fFilm"><img alt="${esc(f.titulo)}" draggable="false" src="${esc(f.mini||f.src)}"></span><span class="fInk">${esc(f.fecha||'')}</span>`
  $('fCards').append(el)
  Object.assign(item,{el,a:tau*(j+(row%2?.5:0))/count,y:.5-(.217+row*.126+.009*Math.sin(i*15)),r:.078+row*.061,tilt:.144*Math.sin(5.2*i+.4)})
 }})
 let W,H,L,baseY,zoomMax,world,dead=false,dim=false,sel=-1,lastIndex=0,flight,dirty=true
 let v={angle:0,x:0,y:0,k:1,b:0}
 function resize(){
  W=root.clientWidth;H=root.clientHeight;if(!W||!H)return
  L=Math.min(H*(W<H?.84:.96),W/.69)

  baseY=(W<H?10:-12)/L
  zoomMax=Math.min(.82*W,.66*H*360/424)/(width*L)
  if(sel>=0){v.k=zoomMax;v.y=list[sel].y;v.angle=-list[sel].a;v.b=1;v.x=0;flight=null}
  else if(v.k===1)v.y=baseY
  world?.resize(W,H,L);dirty=true
 }
 const observer=new ResizeObserver(resize);observer.observe(root);resize()
 function hud(){
  action.textContent=sel>=0||v.k>1.01?'Ver el árbol':'Ver recuerdos'
  $('fHint').textContent=sel<0?'Toca una foto · Arrastra para explorar':(sel+1)+' / '+list.length
  $('fZoom').hidden=sel>=0
 }
 hud()
 function fly(to,duration=1300,arc=0){
  to.angle=v.angle+wrap(to.angle-v.angle)
  flight={from:{...v},to,start:performance.now(),duration:still?1:duration,arc};dirty=true
 }
 function focus(index){
  const before=sel;sel=lastIndex=(index+list.length)%list.length
  const p=list[sel];save('photo'+p.i)
  list.forEach(({el,f},i)=>{
   const film=el.firstChild,dist=Math.min(Math.abs(i-sel),list.length-Math.abs(i-sel))
   el.classList.toggle('focus',sel===i)
   if(dist>1){film.children[1]?.remove();return}
   if(!film.children[1]){const im=new Image();im.alt='';im.draggable=false;im.onload=()=>im.style.opacity=1;im.src=f.normal||f.src;film.append(im)}
  })
  fly({x:0,y:p.y,k:zoomMax,angle:-p.a,b:1},before<0?1300:980,before<0?0:Math.min(.83,.23+Math.abs(p.y-v.y)))
  hud()
 }
 function back(){
  sel=-1;list.forEach(p=>p.el.classList.remove('focus'))
  fly({x:0,y:baseY,k:1,angle:v.angle,b:0});hud();action.textContent='Ver recuerdos'
 }
 function change(d){if(sel>=0)focus(sel+d);else fly({...v,angle:v.angle-d*.67},650)}
 $('fPrev').onclick=()=>change(-1);$('fNext').onclick=()=>change(1)
 action.onclick=()=>sel>=0||v.k>1.01?back():focus(lastIndex)
 $('fExit').onclick=()=>modal.close()
 $('fLight').onclick=()=>{dim=root.classList.toggle('dim');dirty=true}
 $('fGift').onclick=()=>gift(1);$('fHeart').onclick=()=>love(12);star.onclick=()=>love(11)
 function magnify(r,x=W/2,y=H/2){
  if(sel>=0)return
  flight=null
  const k=clamp(v.k*r,1,zoomMax),s=(1/v.k-1/k)/L
  v.x=k===1?0:clamp(v.x+(x-W/2)*s,-.32,.32)
  v.y=k===1?baseY:clamp(v.y-(y-H/2)*s,-.38,.42)
  v.k=k;dirty=true;hud()
 }
 $('fPlus').onclick=()=>magnify(1.42);$('fMinus').onclick=()=>magnify(1/1.42)
 root.onwheel=ev=>{ev.preventDefault();magnify(Math.exp(-ev.deltaY*.002),ev.clientX,ev.clientY)}
 const fingers=new Map(),dist=()=>{let [a,b]=fingers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
 let start,drag,pinch
 root.onpointerdown=ev=>{
  if(ev.target.closest('button:not(.fPrint)'))return
  const p={x:ev.clientX,y:ev.clientY}
  fingers.set(ev.pointerId,p);root.setPointerCapture(ev.pointerId)
  if(fingers.size===1){start={...p,el:ev.target.closest('.fPrint')};drag=false}
  else drag=pinch=true
 }
 root.onpointermove=ev=>{
  const p=fingers.get(ev.pointerId);if(!p)return
  const x=ev.clientX,y=ev.clientY,dx=x-p.x,dy=y-p.y,old=fingers.size===2?dist():0
  p.x=x;p.y=y
  if(old){let [a,b]=fingers.values();magnify(dist()/old,(a.x+b.x)/2,(a.y+b.y)/2);return}
  if(Math.hypot(x-start.x,y-start.y)>6)drag=true
  if(!drag||sel>=0)return
  flight=null;dirty=true;v.b=0
  if(v.k<=1.01)v.angle+=dx*4/L
  else {v.x=clamp(v.x-dx/L/v.k,-.32,.32);v.y=clamp(v.y+dy/L/v.k,-.4,.42)}
 }
 root.onpointerup=ev=>{
  if(!fingers.delete(ev.pointerId)||fingers.size)return
  let dx=ev.clientX-start.x
  if(!pinch&&sel>=0&&Math.abs(dx)>40)change(dx<0?1:-1)
  else if(!drag){if(sel>=0)back();else if(start.el)focus(+start.el.dataset.index)}
  pinch=false
 }
 root.onpointercancel=()=>{fingers.clear();pinch=false}
 root.onclick=ev=>{if(ev.detail===0&&ev.target.closest('.fPrint'))focus(+ev.target.closest('.fPrint').dataset.index)}
 modal.addEventListener('cancel',ev=>{if(sel>=0||v.k>1.01){ev.preventDefault();back()}},{signal:ctrl.signal})
 window.addEventListener('keydown',ev=>{if(popup.open)return;if(ev.key==='ArrowRight')change(1);if(ev.key==='ArrowLeft')change(-1)},{signal:ctrl.signal})
 function dispose(){if(dead)return;dead=true;world?.dispose();observer.disconnect();ctrl.abort();if(location.hash==='#arbol')history.replaceState(null,'',location.pathname+location.search)}
 modal.addEventListener('close',dispose,{signal:ctrl.signal})
 import('./escena.js').then(m=>{if(!dead){world=m.make($('fStage'),list,D,()=>dirty=true);world.resize(W,H,L);dirty=true}}).catch(()=>root.classList.add('simple'))
 let last=0
 function frame(now){
  if(e!==epoch||!root.isConnected||dead){dispose();return}
  requestAnimationFrame(frame)
  if(!dirty&&!flight&&(still||now-last<15))return
  last=now;dirty=false
  if(flight){
   const {from,to,start,duration,arc}=flight,u=clamp((now-start)/duration),t=u*u*(3-2*u)
   for(let p in to)v[p]=from[p]+(to[p]-from[p])*t
   v.k=from.k*Math.pow(to.k/from.k,t)*(1-arc*Math.sin(Math.PI*t))
   if(u===1)flight=null
  }
  const time=still?0:now/1000,F=L*D,cz=D/v.k
  const scale=F/(cz+.135),sx=W/2-v.x*scale,sy=H/2+v.y*scale,unit=scale*(D+.135)/D
  room.style.transform='translate3d('+(sx-unit*.8885)+'px,'+(sy-unit*.5)+'px,0) scale('+(unit*1.777/W)+','+(unit/H)+')'
  $("fHeading").hidden=H-L<214||v.k>1.025;star.hidden=v.k>1.1;star.style.cssText='left:'+sx+'px;top:'+(sy-unit*.45)+'px;width:'+unit*.088+'px;height:'+unit*.09+'px'
  world?.render(v,time,dim)
  for(const [idx,p] of list.entries()){
   const a=p.a+v.angle,c=Math.cos(a),z=p.r*(c-1)*.52,s=F/(cz-z),x=W/2+(Math.sin(a)*p.r-v.x)*s,y=H/2+(v.y-p.y)*s,w=width*s,chosen=sel===idx
   const hidden=c<.64||x< -w||x>W+w||y< -w||y>H+w
   if(p.el.hidden!==hidden)p.el.hidden=hidden
   if(hidden)continue
   const tilt=(p.tilt+.024*Math.sin(time*1.6+p.i))*(1-v.b*.93)
   p.el.style.transform='translate3d('+x+'px,'+y+'px,0) rotate('+tilt+'rad) scale('+w/360*(.15+.85*c)+','+w/360+') translate(-50%,-50%)'
   p.el.style.zIndex=chosen?120:Math.round(100*c)
   p.el.style.opacity=clamp((c-.64)*11)*(chosen?1:1-v.b)
  }
 }
 requestAnimationFrame(frame)
}
if(location.hash==='#arbol'){town();zone=1;tree()}
