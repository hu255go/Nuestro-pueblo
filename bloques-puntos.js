function encajamos(reset=false){
 const story=C.eventos.slice().sort((a,b)=>a.fecha.localeCompare(b.fecha)).map(event=>{
   const cover={baku:0,cine:4,flores:8,'pizza-conseguida':12,sevilla:21,gym:24,antilla:27,macarena:31}[event.clave]
   const f=C.fotos.find(photo=>photo.src==='photos/oct'+cover+'.webp')
   return {event,f:f||(event.video?{src:event.video+'.webp',mini:event.video+'.webp',titulo:event.titulo}:null)}
 }).filter(a=>a.f)
 const cells=Array.from({length:64},(_,i)=>i)
 const lines=Array.from({length:16},(_,i)=>cells.slice(0,8).map(j=>i<8?i*8+j:i-8+8*j))
 const shapes=['0','01','012','0123','01234','08','08g','08go','08gow','0189','0189gh','01289a','01289aghi','018','019','089','189','0129','089a','018g','189a','019a','08gh','08ghi','012ai','0128g','2aghi','09','18','012a']
 const tile=n=>'url(bb/'+(n===1?'red':'blue')+'.png)'
 const masks=shapes.map(s=>Array.from(s,v=>parseInt(v,36)))
 const offsets=p=>masks[p[0]]
 let g=(!reset&&S.blast)||{board:cells.map(()=>0),rack:null,round:0,score:0,combo:0,moves:0,multi:1}
 g.multi=Math.max(1,g.multi||1)
 const fits=(p,i)=>p&&i>=0&&offsets(p).every(k=>i%8+k%8<8&&i+k<64&&!g.board[i+k])
 const can=p=>p&&cells.some(i=>fits(p,i))
 // Precompute the footprints once. Only the dealer uses the simulation.
 const footprints=masks.map(mask=>{
  const w=1+Math.max(...mask.map(k=>k%8)),h=1+Math.floor(Math.max(...mask)/8)
  const options=[]
  for(let y=0;y<=8-h;y++)for(let x=0;x<=8-w;x++){
   const tiles=mask.map(k=>k+8*y+x)
   const touched=[...new Set(tiles.flatMap(j=>[j>>3,8+j%8]))]
   options.push({tiles,touched})
  }
  return {w,h,options,solid:w*h===mask.length}
 })
 const pick=list=>list[Math.floor(Math.random()*list.length)]
 function weighted(list){
  let r=Math.random()*list.reduce((sum,o)=>sum+o.weight,0)
  return list.find(o=>(r-=o.weight)<=0)||list[list.length-1]
 }
 // On an empty board, find three rectangles that tile a complete strip.
 function strip(){
  const vertical=Math.random()<.5
  const parts=footprints.map(({w,h,solid},id)=>({id,solid,len:vertical?h:w,depth:vertical?w:h})).filter(o=>o.solid)
  const depth=Math.random()<.76?1:pick([2,3])
  const pool=parts.filter(o=>o.depth===depth)
  const sets=[]
  for(const a of pool)for(const b of pool)for(const c of pool)
   if(a.len+b.len+c.len===8)sets.push([a.id,b.id,c.id])
  return pick(sets)
 }
 function deal(){
  g.round++
  const progress=Math.min(1,g.score/200000)
  const hard=progress*progress*(3-2*progress)
  const sim=g.board.slice()
  const previous=g.lastDeal||[]
  let ids=[]
  if(!sim.some(Boolean)&&(!g.score||Math.random()<.48*(1-hard))){
   ids=strip()
   for(let n=0;n<6&&ids.every(id=>previous.includes(id));n++)ids=strip()
  }
  // Build a playable sequence, including simultaneous row and column clears.
  // Shuffle only after all three placements have been validated.
  let initial
  while(ids.length<3){
   const counts=lines.map(line=>line.reduce((n,j)=>n+Number(!!sim[j]),0))
   const choices=[]
   for(let id=0;id<footprints.length;id++){
    const {options,solid}=footprints[id]
    let best=-1,n=0,move=null,ties=0
    for(const option of options){
     const {tiles,touched}=option
     let valid=true
     for(const j of tiles)if(sim[j]){valid=false;break}
     if(!valid)continue
     n++
     let clears=0,contact=0
     for(const j of tiles){
      if(++counts[j>>3]===8)clears++
      if(++counts[8+j%8]===8)clears++
     }
     for(const l of touched)contact+=counts[l]*counts[l]
     for(const j of tiles){counts[j>>3]--;counts[8+j%8]--}
     const merit=clears*1000+contact/touched.length
     if(merit>best){best=merit;move=option;ties=1}
     else if(merit===best&&Math.random()<1/++ties)move=option
    }
    if(!n)continue
    const size=masks[id].length,clear=Math.floor(best/1000)
    const simple=solid?1:.19
    const easy=simple*(1+Math.min(n,18)/15)*(1+clear*13)*(size===1 ? .4:size<=4?1:.72)
    const tight=1+6/(n+1)
    const tricky=(solid ? .85:1.55)*(size<=2 ? .1:size>=5?2.3:1)*tight
    const newFit=initial&&!initial.has(id)
    const order=newFit ? .015+hard*hard*36:1
    const repeat=ids.includes(id) ? .045:previous.includes(id) ? .35:1
    const weight=repeat*order*((1-hard)*easy+hard*tricky)
    choices.push({id,move,weight,clear})
   }
   if(!initial)initial=new Set(choices.map(c=>c.id))
   // At high scores a clear can unlock a piece that did not fit at first.
   const opening=choices.filter(c=>c.clear&&masks[c.id].length>1)
   const pool=!ids.length&&opening.length&&Math.random()<.78*hard?opening:choices
   const {id,move}=weighted(pool)
   ids.push(id)
   for(const j of move.tiles)sim[j]=1
   const full=move.touched.filter(l=>lines[l].every(j=>sim[j]))
   for(const l of full)for(const j of lines[l])sim[j]=0
  }
  for(let i=2;i>0;i--){
   const j=Math.floor(Math.random()*(i+1)),tmp=ids[i];ids[i]=ids[j];ids[j]=tmp
  }
  g.lastDeal=ids
  return ids.map(id=>[id,Math.random()<.55?1:2])
 }
 if(!g.rack)g.rack=deal()
 let selected=0,held=null,clock,token=0
 view('Block Blast',`<div id="duo" aria-label="Block Blast"><div class="hud"><div id="best"><img src="bb/crown.png" alt="Récord"><span id="recordBB"></span></div><button id="portrait" aria-label="Recuerdos"><img src="bb/album.png" alt=""></button><button id="resetD" aria-label="Opciones"><img src="bb/settings.png" alt=""></button><div id="points"></div><span class="mini lola"></span><span class="mini hugo"></span><div id="clearbar"></div></div><div id="field"><div id="tiles"></div><div id="hint" role="status"></div></div><div id="rack"></div><div id="floatPiece"></div></div>`)
 const board=$('tiles'),rack=$('rack'),hint=$('hint'),floating=$('floatPiece'),duo=$('duo')
 const pretty=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.')

 function showPhoto(n){
  const {event,f}=story[n%story.length]
  const date=new Date(event.fecha+'T12:00').toLocaleDateString('es-ES',{dateStyle:'long'})
  pop('<div class="bb-story"><small>♥ &nbsp; NUESTRA HISTORIA &nbsp; ♥</small><h3>'+esc(event.titulo)+'</h3><time>'+date+'</time><img src="'+f.src+'" alt="'+esc(f.titulo)+'">'+(f.album?'<small>Foto del álbum · Rojo Ferrari</small>':'')+'<p>'+esc(event.texto)+'</p>'+btn('Seguir jugando','popup.close()')+'</div>')
 }
 window.duoPhoto=showPhoto
 $('portrait').onclick=()=>{
  const n=S.bbPhotos||0
  pop('<h3>Nuestra historia</h3>'+(n?story.slice(0,n).map(({event,f},i)=>'<button class="bb-entry" onclick="duoPhoto('+i+')"><img alt="" src="'+f.mini+'">'+esc(event.titulo)+'</button>').join(''):'<p>Los recuerdos que descubras jugando se guardarán aquí.</p>')+'<p>'+btn('Volver','popup.close()')+'</p>')
 }
 // Build legal drop targets once per selection. Pointer moves only swap changed cells.
 let targets=[],active=null
 function preview(i=-1){
  const next=targets[i]||null
  if(active===next)return
  if(active){
   for(const j of active.tiles)if(!next?.tiles.includes(j))board.children[j].className=''
   for(const j of active.lit)if(!next?.lit.includes(j))board.children[j].classList.remove('shine')
  }
  if(next){
   for(const j of next.tiles)if(!active?.tiles.includes(j)){
    const el=board.children[j]
    el.style.setProperty('--tile',next.color)
    el.className='gem ghost'
   }
   for(const j of next.lit)board.children[j].classList.add('shine')
  }
  active=next
 }
 function prepare(){
  preview()
  const p=g.rack[selected]
  targets=cells.map(i=>{
   if(!fits(p,i))return null
   const tiles=offsets(p).map(k=>i+k)
   const lit=lines.filter(line=>line.every(j=>g.board[j]||tiles.includes(j))).flat()
   return {tiles,lit,color:tile(p[1])}
  })
 }
 function paint(){
  active=null
  cells.forEach(j=>{
   const el=board.children[j],color=g.board[j]
   el.className=color?'gem':''
   if(color)el.style.setProperty('--tile',tile(color))
   el.setAttribute('aria-label','Fila '+(1+Math.floor(j/8))+', columna '+(1+j%8)+(color?', ocupada':''))
  })
  prepare()
 }
 function shape(p,size){
  const a=offsets(p),w=Math.max(...a.map(k=>k%8))+1,h=1+Math.floor(Math.max(...a)/8)
  return '<span class="shape" style="--tile:'+tile(p[1])+';grid-template-columns:repeat('+w+','+size+'cqw);grid-template-rows:repeat('+h+','+size+'cqw)">'+a.map(k=>'<i style="grid-area:'+(1+Math.floor(k/8))+'/'+(1+k%8)+'"></i>').join('')+'</span>'
 }
 function render(previous=g.score){
  $('recordBB').textContent=Math.max(S.duoBest||0,S.bbBest||0)
  $('clearbar').innerHTML=many(3,i=>'<b class="'+(g.combo&&i<3-g.moves?'lit':'')+'"></b>')
  const points=$('points'),end=g.score
  points.style.fontSize=end>=1000000?'9cqw':end>=100000?'11cqw':'13cqw'
  points.className=g.multi>1?'hot':''
  points.style.color=end?['#fa25f4','#ff8632','#ffde00','#27f959','#00f8fc','#29aef8'][g.turn%6]:'white'
  cancelAnimationFrame(clock)
  const t=performance.now()
  function countUp(){let f=Math.min(1,(performance.now()-t)/540);points.textContent=Math.round(previous+(end-previous)*f);if(f<1&&previous!==end)clock=requestAnimationFrame(countUp)}
  countUp()
  if(!can(g.rack[selected]))selected=g.rack.findIndex(can)
  paint()
  rack.innerHTML=g.rack.map((p,j)=>!p?'<button disabled></button>':'<button aria-label="Pieza '+(j+1)+'" class="'+(j===selected?'picked':'')+'" '+(can(p)?'':'disabled')+'>'+shape(p,4.92)+'</button>').join('')
  hint.className='';hint.innerHTML=''
  if(selected<0){hint.className='end';hint.innerHTML='Sin huecos · '+pretty(end)+' puntos<br><button id="again" onclick="encajamos(true)">Otra partida</button>'}
 }
 function place(i){
  const p=g.rack[selected]
  if(!fits(p,i)){preview();return}
  const before=g.score,serial=++token
  g.turn=g.turn==null?0:g.turn+1
  offsets(p).forEach(k=>g.board[i+k]=p[1])
  g.rack[selected]=null
  const full=lines.filter(l=>l.every(k=>g.board[k])),m=full.length
  const cleared=[...new Set(full.flat())].map(k=>[k,g.board[k]])
  cleared.forEach(([k])=>g.board[k]=0)
  const empty=!g.board.some(Boolean)
  let bonus=0
  if(m){
   g.combo=m>1?m:g.combo+1;g.moves=0
   bonus=Math.round((m===1?28.5:100*m*m)*(1+Math.min(10,g.combo-1)*.25))
   if(empty){
    g.multi++
    bonus+=300
   }
  }else if(++g.moves>=3){g.combo=g.multi>=4&&g.combo>=5?2:0;g.moves=0}
  // A full clear boosts this move and every subsequent move in this game.
  const earned=(offsets(p).length+bonus)*g.multi
  g.score+=earned
  if(!g.rack.some(Boolean))g.rack=deal()
  save('blast',g);save('bbBest',Math.max(S.bbBest||0,g.score))
  render(before)
  if(m){

   if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
    const frame=board.parentNode
    frame.className='bigClear'
    setTimeout(()=>frame.className='',810)
    for(let j=0;j<Math.min(48,cleared.length*2);j++){
     const [k]=cleared[j%cleared.length],spark=document.createElement('i')
     spark.className='spark'
     spark.style.cssText='left:'+(7.9+k%8*11.03)+'cqw;top:'+(7.9+Math.floor(k/8)*11.03)+'cqw;--dx:'+(Math.random()*32-16)+'cqw;--dy:'+(Math.random()*35-24)+'cqw;background:'+['#ff4a88','#75fffa','#ffd54d','#b075ff','#fff'][j%5]
     frame.append(spark);setTimeout(()=>spark.remove(),720)
    }
   }
   for(const [k,c] of cleared){
    const fx=document.createElement('i')
    fx.className='gem bbflash'
    fx.style.cssText='position:absolute;--tile:'+tile(c)+';width:11.03cqw;height:11.03cqw;left:'+(2.73+k%8*11.03)+'cqw;top:'+(2.73+Math.floor(k/8)*11.03)+'cqw'
    board.parentNode.append(fx);setTimeout(()=>fx.remove(),460)
   }
   if(selected>=0){
    if(empty){
     hint.innerHTML='<div class="pair"><span class="mini lola"></span><div>×'+g.multi+'<small style="display:block;font:800 5cqw Arial;letter-spacing:0;color:white;-webkit-text-stroke:0">+'+pretty(earned)+'</small></div><span class="mini hugo"></span></div>'
    }else{
     hint.innerHTML='<div class="combo">'+(g.combo>1?'Combo <strong>'+g.combo+'</strong><br>':'')+'+'+pretty(earned)+'</div>'
    }
    setTimeout(()=>{if(serial===token)hint.innerHTML=''},empty?1550:1000)
   }
  }
  if(Math.floor(before/100000)<Math.floor(g.score/100000)){
   const n=S.bbPhotos||0
   save('bbPhotos',n+1);save('game5');showPhoto(n);burst()
  }
 }
 cells.forEach(i=>{
  const b=document.createElement('button')
  b.onclick=()=>{if(held===null)place(i)}
  b.onpointerenter=e=>{if(held===null&&e.pointerType==='mouse')preview(i)}
  board.append(b)
 })
 board.onpointerleave=()=>{if(held===null)preview()}
 function choose(b){
  const n=[...rack.children].indexOf(b)
  preview()
  if(n<0||selected===n)return
  selected=n
  for(const el of rack.children)el.classList.toggle('picked',el===b)
  prepare()
 }
 rack.onclick=e=>{const b=e.target.closest('button');if(held===null&&b&&!b.disabled)choose(b)}
 let drag=null,returning=null
 const motion=!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 const transform=(x,y,k=1)=>'translate3d('+x+'px,'+y+'px,0) scale('+k+')'
 floating.hidden=true
 rack.onpointerdown=e=>{
  const b=e.target.closest('button')
  if(!b||b.disabled||held!==null||e.button!==0)return
  const rect=board.getBoundingClientRect(),box=duo.getBoundingClientRect()
  const home=b.getBoundingClientRect()
  if(!rect.width)return
  if(returning){returning.cancel();returning=null}
  floating.hidden=true
  choose(b)
  held=e.pointerId
  rack.setPointerCapture(held)
  const p=g.rack[selected],a=offsets(p),step=rect.width/8
  const w=1+Math.max(...a.map(k=>k%8)),h=1+Math.floor(Math.max(...a)/8)
  drag={b,rect,step,left:rect.left-box.left,top:rect.top-box.top,w,h,
   lift:e.pointerType==='touch'?h/2+.72:0,moved:false,sx:e.clientX,sy:e.clientY,
   home:transform(home.left-box.left+(home.width-w*step)/2,home.top-box.top+(home.height-h*step)/2,4.92/11.03)}
  floating.innerHTML=shape(p,11.036)
  floating.className=''
 }
 function target(e){
  const {rect,step,left,top,w,h,lift}=drag
  const cx=(e.clientX-rect.left)/step,cy=(e.clientY-rect.top)/step-lift
  // Continuous coordinates for the lifted piece, integer coordinates only for the shadow.
  const x=cx-w/2,y=cy-h/2
  const col=Math.max(0,Math.min(8-w,Math.round(x)))
  const row=Math.max(0,Math.min(8-h,Math.round(y)))
  const inside=cx>=0&&cx<8&&cy>=0&&cy<8&&cy+lift<9.12
  const i=inside&&targets[row*8+col]?row*8+col:-1
  const px=Math.max(-.36,Math.min(8-w+.36,x))
  const py=Math.max(-.36,y)
  drag.dx=(px-col)*step
  drag.dy=(py-row)*step
  drag.at=transform(left+px*step,top+py*step)
  floating.style.transform=drag.at
  const state=!inside?'':i<0?'blocked':'fits'
  if(floating.className!==state)floating.className=state
  preview(i)
  return i
 }
 rack.onpointermove=e=>{
  if(held!==e.pointerId)return
  if(!drag.moved){
   if(Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<3)return
   drag.moved=true
   drag.b.classList.add('lifting')
   floating.hidden=false
   if(motion)floating.firstElementChild.animate?.([{transform:transform(0,drag.lift*drag.step,.46)},{transform:'scale(1)'}],{duration:100,easing:'ease-out'})
  }
  target(e)
 }
 function finish(i=-1){
  const d=drag
  held=null;drag=null
  d.b.classList.remove('lifting')
  preview()
  if(i<0){
   if(motion&&d.moved&&floating.animate){
    returning=floating.animate([{transform:d.at,opacity:.76},{transform:d.home,opacity:.12}],{duration:145,easing:'ease-out'})
    returning.onfinish=ev=>{if(returning===ev.target){floating.hidden=true;returning=null}}
   }else floating.hidden=true
   return
  }
  floating.hidden=true
  const tiles=targets[i].tiles
  place(i)
  if(motion)for(const j of tiles){
   if(!g.board[j])continue
   board.children[j].animate?.([
    {transform:transform(d.dx,d.dy),filter:'brightness(1.25)'},
    {transform:transform(0,0),filter:'brightness(1.5)',offset:.55},
    {transform:'none',filter:'brightness(1)'}
   ],{duration:150,easing:'ease-out'})
  }
 }
 rack.onpointerup=e=>{
  if(held===e.pointerId)finish(drag.moved?target(e):-1)
 }
 rack.onlostpointercapture=rack.onpointercancel=e=>{if(held===e.pointerId)finish()}
 $('resetD').onclick=()=>pop('<h3>Block Blast</h3><p>Arrastra una pieza o tócala y marca su esquina superior izquierda en el tablero. Completa filas o columnas. Mantén el combo limpiando al menos una línea cada tres jugadas.</p><p>Récord '+pretty(Math.max(S.duoBest||0,S.bbBest||0))+'</p>'+btn('Seguir','popup.close()')+' '+btn('Nueva partida','popup.close();encajamos(true)')+'<p>'+btn('‹ Recreativos','popup.close();arcade()')+' '+btn('Salir','popup.close();modal.close()')+'</p>')
 save('blast',g);render()
}
if(['#encajamos','#blockblast'].includes(location.hash)){town();zone=7;encajamos()}
