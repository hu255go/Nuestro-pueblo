const symbols=Array.from('🎄🧸🎁🧣🛷🌙🍪🔔🎀⭐🦌⛄🕯🍫💌'),N=C.fotos.length||15
function pic(i,small=false){let f=C.fotos[i];return f?`<img loading="lazy" src="${esc(small&&f.mini?f.mini:f.src)}" alt="${esc(f.titulo||'Foto '+(i+1))}">`:`<span class="pic">${symbols[i%15]}${small?'':'<small>Foto '+(i+1)+' · por añadir</small>'}</span>`}
function info(i){const date=C.fotos[i]?.fecha;return date?'<time class="memoryDate">'+esc(date)+'</time>':''}
let group='',photos=[]
const swipe=(el,cb)=>{let x;el.ontouchstart=e=>x=e.touches[0].clientX;el.ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>55)cb(dx<0?1:-1)}}
let festive=true
function zoom(i,e=-1){
 const list=e>=0?events[e].fotos:photos.includes(i)?photos:Array.from({length:N},(_,j)=>j)
 const pos=list.indexOf(i)
 const next=d=>list[(pos+list.length+d)%list.length]
 const move=d=>'zoom('+next(d)+','+e+')'
 save('photo'+i)
 const f=C.fotos[i],url=festive||!f.normal?f.src:f.normal
 pop('<div class="viewer"><img src="'+esc(url)+'" alt="'+esc(f.titulo)+'">'+info(i)+'<small>'+(pos+1)+' / '+list.length+'</small><div class="row">'+(f.normal?btn(festive?'Ver sin adornos':'Ver versión navideña','festive=!festive;zoom('+i+')'):'')+'<a href="'+esc(url)+'" download="Hugo-Lola-'+(f.id||i)+(festive&&f.normal?'-Navidad':'')+'.webp">Guardar foto</a></div><div class="row">'+btn('Anterior',move(-1))+(e>=0?btn('Volver','detail(events['+e+'])'):'')+btn('Siguiente',move(1))+'</div></div>')
 swipe(note,d=>zoom(next(d),e))
}

function gallery(g=''){group=g;photos=Array.from({length:N},(_,j)=>j).filter(i=>!g||C.fotos[i].grupo===g);view(places[0],`<div class="row">${btn('Polaroids','wall()')}${btn('Álbum','book(0)')}<select onchange="gallery(this.value)"><option value="">Todas</option>${[...new Set(C.fotos.map(f=>f.grupo).filter(Boolean))].map(s=>'<option '+(s===g?'selected':'')+'>'+esc(s)+'</option>').join('')}</select></div><div style="columns:145px;column-gap:12px">${photos.map(i=>btn(pic(i,true)+info(i),'zoom('+i+')','bare tile')).join('')}</div>`)}
function wall(){view('Nuestro mural',`Arrastra una foto para moverla. Toca para ampliarla.<div id="wall" style="position:relative;height:${Math.ceil(N/(innerWidth<600?2:4))*228}px">${many(N,i=>`<div class="pola" id="p${i}"><div onclick="zoom(${i})">${pic(i,true)}</div>${info(i)}</div>`)}</div>`,true)
let w=$('wall'),cols=innerWidth<600?2:4
for(let i=0;i<N;i++){let p=$('p'+i),[x,y]=S['pos'+i]||[(i%cols+.5)/cols,Math.floor(i/cols)*228+22];p.style.cssText=`left:${x*100}%;top:${y}px;rotate:${i%2?4:-4}deg`;p.onpointerdown=e=>{if(e.target.closest('button'))return;let a=e.clientX,b=e.clientY,l=p.offsetLeft,t=p.offsetTop;p.style.zIndex=Date.now()%1000000;p.onpointermove=m=>{if(!m.buttons||Math.hypot(m.clientX-a,m.clientY-b)<6)return;p.setPointerCapture(m.pointerId);x=Math.max(p.offsetWidth/2,Math.min(w.clientWidth-p.offsetWidth/2,l+m.clientX-a))/w.clientWidth;y=Math.max(0,Math.min(w.clientHeight-195,t+m.clientY-b));p.style.left=x*100+'%';p.style.top=y+'px'};p.onpointerup=()=>{p.onpointermove=null;save('pos'+i,[x,y])}}}}

function book(i){i=Math.min(N-1,Math.max(0,i));view('Álbum de invierno','<div id="leaf" class="paper">'+pic(i)+info(i)+'</div><div class="row">'+(i>0?btn('Anterior','book('+(i-1)+')'):'')+(i<N-1?btn('Siguiente','book('+(i+1)+')'):'')+'</div>',true);save('photo'+i);swipe($('leaf'),d=>{if(i+d>=0&&i+d<N)book(i+d)})}
function tree(){openFir()}
const today=()=>new Date(),fmt=d=>d.toLocaleDateString('es-ES'),events=C.eventos.slice().sort((a,b)=>a.fecha.localeCompare(b.fecha)),dateOf=s=>new Date(s+'T12:00')
const fechaBonita=s=>dateOf(s).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'})
const dias=(a,b)=>Math.round((Date.UTC(a.getFullYear(),a.getMonth(),a.getDate())-Date.UTC(b.getFullYear(),b.getMonth(),b.getDate()))/86400000)
function detail(f){
 const e=events.indexOf(f)
 const strip=f.fotos?.length?'<div class="tira">'+f.fotos.map(i=>btn(pic(i,true),'zoom('+i+','+e+')','bare')).join('')+'</div>':''
 const video=f.video?'<video playsinline controls preload="metadata" poster="'+f.video+'.webp" src="'+f.video+'.mp4" aria-label="'+esc(f.titulo)+'"></video>':''
 const age=dias(today(),dateOf(f.fecha))
 pop('<h3>'+f.icono+' '+esc(f.titulo)+'</h3><em>'+fechaBonita(f.fecha)+'</em><p>'+esc(f.texto)+'</p>'+strip+video+'<small>'+ (age===0?'Hoy':age===1?'Ayer':'Hace '+age+' días')+'</small>'+(f.lugar!=null?'<p>'+placeLink(C.lugares[f.lugar])+'</p>':''))
}
const placeLink=f=>'<a style="color:#78263c" href="'+esc(f.url)+'" target="_blank" rel="noopener noreferrer">Ver '+esc(f.titulo)+' en Google Maps</a>'
function destination(i){
 let f=C.lugares[i]
 pop('<h3>♥ '+esc(f.titulo)+'</h3>'+events.filter(a=>a.lugar===i).map(a=>'<p><b>'+fechaBonita(a.fecha)+'</b><br>'+esc(a.texto)+'</p>'+(a.fotos?.length?btn('Ver las '+a.fotos.length+' fotos','detail(events['+events.indexOf(a)+'])'):'')).join('')+placeLink(f))
}
function elapsedParts(now=today()){
 const seconds=Math.max(0,Math.floor((now-Date.parse(C.inicio))/1000))
 const days=Math.floor(seconds/86400)
 const clock=[Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':')
 return [days+(days===1?' día':' días'),clock]
}
function monthsTogether(now){
 const fmt=new Intl.DateTimeFormat('es-ES',{timeZone:'Europe/Madrid',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',hourCycle:'h23'})
 const parts=d=>Object.fromEntries(fmt.formatToParts(d).map(p=>[p.type,+p.value]))
 const a=parts(new Date(C.inicio)),b=parts(now)
 const m=(b.year-a.year)*12+b.month-a.month-Number(b.day<a.day||b.day===a.day&&b.hour<a.hour)
 return m>0?'<small>'+m+(m===1?' mes cumplido':' meses cumplidos')+'</small><br>':''
}
function timeTogether(now=today()){
 const [days,clock]=elapsedParts(now)
 return monthsTogether(now)+days+' juntos<br>'+clock+' ♥'
}
function historyRoom(){
 let mes=''
 const rows=events.map((f,i)=>{
 const next=dateOf(f.fecha).toLocaleDateString('es-ES',{month:'long',year:'numeric'})
 const label=mes===next?'':'<h3>'+next+'</h3>';mes=next
 return label+btn('<span>'+f.icono+'</span><small>'+f.fecha.slice(-2)+'</small><strong>'+esc(f.titulo)+'</strong>','detail(events['+i+'])','momento')
 }).join('')
 view(places[2],'<div class="paper pareja"><em>Desde el Día de Baku</em><div id="clock">'+timeTogether()+'</div><small>2 de octubre de 2026 · sobre las 04:00 en Sevilla</small></div><div class="row">'+btn('Calendario','calendar()')+btn('La Antilla','visit(3)')+'</div><div class="camino">'+rows+'</div>')
}
function updateTogether(){
 const now=today(),[days,clock]=elapsedParts(now)
 $('elapsed').textContent=days+' juntos · '+clock
 const el=$('clock')
 if(el)el.innerHTML=timeTogether(now)
}
updateTogether()
setInterval(updateTogether,1000)
document.addEventListener('visibilitychange',updateTogether)
function calendar(y=today().getFullYear(),m=today().getMonth()){
 const d=new Date(y,m,1);y=d.getFullYear();m=d.getMonth()
 const match=k=>events.filter(f=>{let a=dateOf(f.fecha);return (a.getFullYear()===y||f.anual&&a.getFullYear()<y)&&a.getMonth()===m&&a.getDate()===k})
 const n=today(),ann=new Date(n.getFullYear(),9,2)
 if(dias(ann,n)<0)ann.setFullYear(n.getFullYear()+1)
 const left=dias(ann,n)
 const jump=[9,10,11].map(k=>btn(['Oct','Nov','Dic'][k-9]+' 2026','calendar(2026,'+k+')',m===k&&y===2026?'active':'')).join('')
 view('Calendario','<div class="row">'+jump+'</div><h3>'+d.toLocaleString('es',{month:'long',year:'numeric'})+'</h3><div class="row">'+btn('Anterior','calendar('+y+','+(m-1)+')')+btn('Siguiente','calendar('+y+','+(m+1)+')')+'</div><div class="cal">'+Array.from('LMXJVSD',x=>'<b>'+x+'</b>').join('')+many((d.getDay()+6)%7,()=>'<i></i>')+many(new Date(y,m+1,0).getDate(),i=>match(i+1).length?btn((i+1)+'♥','showDay('+(i+1)+')','done'):'<span>'+(i+1)+'</span>')+'</div><p>'+(left?'Quedan '+left+' días para el Día de Baku':'¡Feliz Día de Baku!')+'</p>',true)
 window.showDay=k=>{const a=match(k);if(a.length===1)return detail(a[0]);pop('<h3>'+fechaBonita(a[0].fecha)+'</h3><div class="row">'+a.map(f=>btn(esc(f.titulo),'detail(events['+events.indexOf(f)+'])')).join('')+'</div>')}
}
function mapRoom(){view(places[3],'<div id="map"></div><div class="row">'+btn('＋','magnify(1)')+btn('−','magnify(-1)')+'</div>'+(C.lugares.length?'': 'Los corazones aparecerán al añadir nuestros destinos.')+C.lugares.map((f,i)=>btn('♥ '+esc(f.titulo),'destination('+i+')')).join('')+'<p><a style="color:white" href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a></p>')
let w=$('map'),z=15,a=C.lugares[0]||{lat:38,lon:-4},X=f=>(180+f.lon)/360,Y=f=>(1-Math.asinh(Math.tan(f.lat*Math.PI/180))/Math.PI)/2,x=X(a),y=Y(a),s=0
function draw(){s=256*2**z;let l=x*s-w.clientWidth/2,t=y*s-175;w.innerHTML=many(18,i=>{let u=Math.floor(l/256)+i%6,v=Math.floor(t/256)+Math.floor(i/6);return v<0||v>=2**z?'':`<img draggable="false" style="position:absolute;width:256px;height:256px;max-height:none;left:${256*u-l}px;top:${256*v-t}px" src="https://tile.openstreetmap.org/${z}/${(u+2**z)%2**z}/${v}.png">`})+C.lugares.map((f,i)=>`<button class="bare heart" aria-label="La Antilla" style="position:absolute;left:${X(f)*s-l-12}px;top:${Y(f)*s-t-20}px" onclick="destination(${i})">♥</button>`).join('')}
window.magnify=d=>{z=Math.max(2,Math.min(18,z+d));draw()};w.onpointerdown=e=>{if(e.target.closest('button'))return;w.setPointerCapture(e.pointerId);w.onpointermove=f=>{if(f.buttons){x-=(f.clientX-e.clientX)/s;y-=(f.clientY-e.clientY)/s;e=f;draw()}}};draw()}
function library(){view(places[4],btn('100 razones por las que te quiero','reasons()','primary')+'<h3 style="margin-top:30px">Abre esto cuando…</h3><div class="grid">'+C.cartas.map(([t],i)=>btn('💌<br>'+esc(t),'letter('+i+')')).join('')+'</div>')}
function letter(i){let [t,msg,f,a]=C.cartas[i];pop('<h3>Cuando '+esc(t)+'</h3>'+esc(msg)+(f!=null?pic(f):'')+(a?'<audio style="width:100%" controls src="'+esc(a)+'"></audio>':'')+'<p>♥ '+C.el+'</p>');burst()}
function reasons(){view('100 razones',count('reason')+' de 100 descubiertas · '+btn('Al azar','reason(Math.floor(Math.random()*100))')+'<div class="grid reasons">'+many(100,i=>btn('♥ '+(i+1),'reason('+i+')',S['reason'+i]?'done':''))+'</div>',true)}
function reason(i){let fresh=!S['reason'+i];save('reason'+i);reasons();pop('<h3>♥ '+(i+1)+'</h3>'+esc(C.razones[i]||ejemplos[i])+'<div class="row">'+btn('Anterior','reason('+(i+99)%100+')')+btn('Siguiente','reason('+(i+1)%100+')')+'</div>');if(fresh&&count('reason')===100){note.innerHTML+='Y aún me quedan mil más.';burst()}}
function sky(){let pts=Array.from({length:14},(_,i)=>{let t=i*Math.PI/7;return [50+40*Math.sin(t)**3,44-2.4*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))]});view('Nuestro cielo',`<div style="overflow:auto"><div class="scene sky"><svg viewBox="0 0 100 100">${count('star')===14?'<polygon points="'+pts.join(' ')+'" fill="#ff637629" stroke="#ffd476" stroke-width=".5"/><text x="50" y="52" text-anchor="middle" fill="white" font-size="6">'+names+'</text>':''}</svg>${pts.map(([x,y],i)=>`<button class="bare" style="position:absolute;top:${y}%;left:${x}%;translate:-50% -50%;width:40px;height:40px;color:${S['star'+i]?'gold':'white'};font-size:26px" onclick="star(${i})">✦</button>`).join('')}</div></div>${count('star')} de 14 estrellas encendidas`)}
function star(i){save('star'+i);sky();let f=C.estrellas[i];pop(pic(f?.foto??i%N)+esc(f?.texto||C.mensajes[i]));burst()}
function plans(){let a=S.plans||C.planes,n=a.length;view(places[6],`<div class="row">${btn('Cupones','tickets()')}${btn('Editar planes','editPlans()')}</div>▼<div id="wheel" class="scene" style="border-radius:100%;border:5px solid #efcb83;background:conic-gradient(${a.map((_,i)=>['#ac3048','#246556','#694469','#24517d'][i%4]+' '+i*360/n+'deg '+(i+1)*360/n+'deg').join(',')})">${a.map((t,i)=>`<span style="transform:rotate(${(i+.5)*360/n-90}deg)">${esc(t)}</span>`).join('')}</div><p>${btn('Girar','spin(this)','primary')}</p>`)}
function editPlans(){pop('<h3>Un plan por línea</h3><textarea rows="12" style="width:100%;font-size:16px" id="opts">'+esc((S.plans||C.planes).join('\n'))+'</textarea>'+btn('Guardar','setPlans()'))}
function setPlans(){let a=$('opts').value.split('\n').map(s=>s.trim()).filter(Boolean);if(a.length<2)return;save('plans',a);popup.close();plans()}
function spin(b){let a=S.plans||C.planes,i=Math.floor(Math.random()*a.length),e=epoch,w=$('wheel');b.disabled=true;w.style.transform='rotate('+(+w.dataset.turn||0)+'deg)';let end=(+w.dataset.round||0)+2160;w.dataset.round=end;w.dataset.turn=end-360*(i+.5)/a.length;w.style.transform='rotate('+w.dataset.turn+'deg)';setTimeout(()=>{if(e!==epoch)return;b.disabled=false;pop('<h3>Nuestra próxima cita</h3>'+esc(a[i]));burst()},document.body.classList.contains('still')?10:3900)}
function tickets(){view('Vales para dos','<div class="grid">'+C.cupones.map((t,i)=>btn('♡ H&L · '+(101+i)+'<h3>'+esc(t)+'</h3>'+(S['ticket'+i]?'Canjeado':'Canjear'),'redeem('+i+')','ticket')).join('')+'</div>',true)}
function redeem(i){if(S['ticket'+i])return pop('Ya lo canjeaste el '+S['ticket'+i]);pop('<h3>¿Canjear ahora?</h3>Vale por '+esc(C.cupones[i])+'<p>'+btn('Confirmar','save(\'ticket'+i+'\',fmt(today()));popup.close();tickets();burst()')+'</p>')}
function gifts(){view(places[8],'<div class="grid">'+C.regalos.map((_,i)=>btn('<span style="font-size:60px">'+(S['gift'+i]?'💝':'🎁')+'</span><br>'+(S['gift'+i]?'Ver de nuevo':'Abrir regalo'),'gift('+i+')')).join('')+'</div>')}
function gift(i){save('gift'+i);if(zone===8&&modal.open)gifts();pop('<h2 class="unwrap">🎁</h2><h3>'+esc(C.regalos[i])+'</h3>');burst()}
function secret(){view(places[9],`<div style="font-size:96px">🚪</div><form onsubmit="unlock();return false"><input type="password" id="key" placeholder="Palabra secreta" required><p>${btn('Abrir la puerta','void 0','primary')}</p></form><details><summary>Pista</summary>${esc(C.pista)}</details>`)}
function unlock(){if($('key').value.trim().toLowerCase()!==C.clave.toLowerCase())return pop('La puerta sigue dormida. Prueba otra vez ♥');view('Solo para ti','<div class="room">🕯️ ♥ 🕯️<div class="row">'+[0,1].map(i=>btn(pic(i,true),'zoom('+i+')','portrait')).join('')+'</div>'+btn('🎁','writeLetter()','bare')+'<p>Abre el último regalo</p></div>');burst()}
function writeLetter(){let s=C.ella+',\n\n'+C.final+'\n\n'+C.el+' ♥',i=0,paused=false;pop('<div class="script" id="words"></div>'+btn('Pausar','pauseText(this)')+' '+btn('Leer entera','allText()'));burst();let w=$('words');window.pauseText=b=>{paused=!paused;b.textContent=paused?'Continuar':'Pausar'};window.allText=()=>{i=s.length;w.textContent=s};if(document.body.classList.contains('still'))allText();let timer=setInterval(()=>{if(!w.isConnected||!popup.open||i>=s.length)return clearInterval(timer);if(!paused)w.textContent=s.slice(0,++i)},43)}
if(location.hash==='#viajes'){town();visit(3)}
popup.addEventListener('close',()=>note.querySelector('video')?.pause())
function abrirRecuerdo(){
 const f=events.find(a=>a.clave&&'#'+a.clave===location.hash)
 if(f){if(!modal.open){town();visit(2)}detail(f)}
}
window.addEventListener('hashchange',abrirRecuerdo)
window.addEventListener("DOMContentLoaded",()=>{const i={"#recuerdos":0,"#historia":2,"#viajes":3}[location.hash];if(i!=null){town();visit(i)}else abrirRecuerdo()},{once:true})
