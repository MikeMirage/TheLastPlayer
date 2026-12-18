'use strict'
const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
const byId=Object.fromEntries(obras.map(o=>[o.id,o]))
const svg=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const thumb=(id,lazy=true)=>'<img alt="" src="thumb/'+id+'.webp" '+(lazy?'loading="lazy"':'')+'>'
const picture=(id,lazy=true)=>'<img alt="'+byId[id].name+'" src="art/'+id+'.webp" '+(lazy?'loading="lazy"':'')+'>'
const featured=['m10','m11','m2','m15','m0']
let featuredNow=0
function feature(i){
 const id=featured[i]
 $('#scene').innerHTML=picture(id,false)
 $('#heroTitle').textContent=byId[id].name
 all('#slides button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
 featuredNow=i
}
$('#slides').innerHTML=featured.map(id=>'<button aria-label="'+byId[id].name+'">'+thumb(id,false)+'</button>').join('')
all('#slides button').forEach((b,n)=>b.onclick=()=>feature(n))
$('#scene').onclick=$('.see').onclick=()=>openArt(featured,featuredNow)
feature(0)
const picks=['m11','c0','m2','w1fire','m0','v2','m8','m7','m15','r2','v4','a0','w3','m10','m3','v11','miga','v13','c4','m6','r5','m14','m12','m1']
const ordered=[...new Set([...picks,...obras.filter(o=>!o.hidden).map(o=>o.id)])].map(id=>byId[id])
const filters=['Todo','Mundos','Criaturas','Arsenal','En juego','Proceso']
function choose(container,items,selected,callback){
 const buttons=$(container)
 buttons.innerHTML=items.map(x=>'<button>'+x+'</button>').join('')
 const set=n=>{
   Array.from(buttons.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
   callback(items[n])
 }
 Array.from(buttons.children).forEach((b,i)=>b.onclick=()=>set(i))
 set(selected)
}
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
let filter='Todo'
function render(){
 const s=plain($('#query').value.trim())
 const matches=ordered.filter(o=>{
   const group=filter==='Todo'||(filter==='En juego'?o.group==='Escenarios'||o.kind==='Captura en juego':filter==='Proceso'?o.group==='Archivo'||o.kind==='Estudio 3D':o.group===filter)
   return group&&(!s||plain([o.name,o.desc,o.group,o.kind].join(' ')).includes(s))
 })
 $('#works').innerHTML=matches.map(o=>'<button class="art"><span class="window '+(o.kind==='Estudio 3D'?'full':'')+'">'+thumb(o.id)+svg('expand')+'</span><span class="meta">'+o.kind+'</span><strong>'+o.name+'</strong></button>').join('')
 const list=matches.map(x=>x.id)
 all('#works button').forEach((b,n)=>b.onclick=()=>openArt(list,n))
 $('#result').textContent=matches.length+(matches.length===1?' obra':' obras')
 $('#empty').hidden=!!matches.length
}
choose('#filters',filters,0,x=>{filter=x;render()})
$('#query').oninput=render
function changeSearch(open){
 $('#searchBox').hidden=!open
 $('#openSearch').setAttribute('aria-expanded',open)
 if(open)$('#query').focus()
 else{$('#query').value='';render();$('#openSearch').focus()}
}
$('#openSearch').onclick=()=>changeSearch($('#searchBox').hidden)
$('#searchBox button').onclick=()=>changeSearch(false)
$('#empty button').onclick=()=>{changeSearch(false);$('#filters button').click()}
$('#query').onkeydown=e=>{if(e.key==='Escape')changeSearch(false)}
for(const size of ['small','large'])$('#'+size).onclick=()=>{
 $('#works').classList.toggle('large',size==='large')
 for(const other of ['small','large'])$('#'+other).setAttribute('aria-pressed',other===size)
}
const pairs={
 'Miga':[['oldmiga','miga','Un fantasma de cristal','Los ocho fragmentos y la boca animada dieron paso a un cubo más pequeño. Dos ojos de luz y una estela permiten seguir a Miga sin perder de vista el camino.']],
 'Entornos':[
 ['prev8','next8','Torneo','La feria compartía los edificios de Aurelia. El nuevo trazado gira alrededor de la arena y de las torres con campanas que anunciaban cada combate.'],
 ['prev9','next9','Abismo','La ciudad sumergida encuentra su silueta en una medusa que se enreda en las cúpulas. La cámara sigue en el mismo balcón.'],
 ['prev14','next14','Avenida','Las señales de la antigua emisora dan paso a una ciudad de antenas. Los carriles enlazan los tejados por encima de la calle.'],
 ['prev0','next0','El vertedero','La trituradora se eleva sobre la salida. El jugador puede localizar la fuente de la corrupción desde los dos lados de la plaza.'],
 ['prev15','next15','Hemisferio','El reloj de la ciudad y los dirigibles dejan paso al horizonte quebrado de un hábitat orbital.'],
 ['prev17','next17','El santuario','Un cauce de agua separa las rutas bajas de las cornisas. Los tejados dan una segunda lectura del mismo recorrido.'],
 ['prev10','next10','Las islas suspendidas','Las terrazas de la ciudad han dejado sitio a jardines suspendidos sobre raíces gigantes.'],
 ['prev12','next12','La central','La altura de los conductos insinúa la escala de la fábrica más allá de las pasarelas.'],
 ['prev16','next16','Las recreativas','El pavimento y las cornisas cambian para recuperar los colores de un salón de juegos.'],
 ['prev18','next18','La última sala','El Promedio ocupa el centro. Los laterales despejan la silueta del jefe y la salida.']
 ],
 'Criaturas':[[0,1,'Exactor'],[2,3,'Devorador'],[4,5,'Serafín ciego']].map(([a,b,title])=>['hist'+a,'hist'+b,title,byId['hist'+b].desc,1.54]),
 'Arsenal':[
 ['hist10','hist11','Coro','El prototipo de tres esferas ocultaba la dirección de la salva. Las carcasas de la nueva versión muestran el orden de salida con luz ámbar.'],
 ['hist6','hist7','Chispa','El primer cuerpo esmaltado se transforma en una turbina con un contador de tres cifras.'],
 ['early2','w2idle','Aguja',byId.w2idle.desc],
 ['early3','w3idle','Eclipse',byId.w3idle.desc]
 ],
 'Concepto y juego':[
 ['m15','v2','El crucero Nácar','El ventanal de la ilustración se convierte en una cubierta transitable. La vegetación ha atravesado las consolas.'],
 ['m8','v4','El pozo','Los bloques que en el concepto cerraban el horizonte se convierten en puntos de referencia para navegar en altura.'],
 ['m11','v17','El hemisferio roto','El arco invadido por la vegetación inspira el vacío que interrumpe el hábitat orbital.'],
 ['m2','v12','El circuito','El asfalto partido del estudio de carreras se transforma en un bucle incompleto sobre la pista.'],
 ['c0','r0','Exactor',byId.r0.desc,1.48],['c1','r1','Devorador',byId.r1.desc,1.48],['c2','r2','Serafín ciego',byId.r2.desc,1.48],
 ['c3','r3','Diezmero',byId.r3.desc,1.48],['c4','r4','Sibila',byId.r4.desc,1.48],['c5','r5','Partido',byId.r5.desc,1.48]
 ]
}
function compare(group){
 const labels=group==='Concepto y juego'?['Concepto','En el motor']:['Antes','Después']
 $('#compBody').innerHTML=pairs[group].map(([a,b,name,desc,ratio])=>'<figure class="pair"><div class="panes" style="--ratio:'+(ratio||'16/9')+';aspect-ratio:var(--ratio)">'+[a,b].map((id,i)=>'<div class="layer">'+picture(id)+'<b>'+labels[i]+'</b></div>').join('')+
 '<input aria-label="Comparar '+name+'" type="range" value="35" min="0" max="100"><span class="divider"></span></div><figcaption><h2>'+name+'</h2><p>'+desc+'</p></figcaption></figure>').join('')
 all('.panes input').forEach(el=>el.oninput=()=>el.parentElement.style.setProperty('--x',el.value+'%'))
}
let prepared=false
$('#mode').onclick=()=>{
 const side=$('#compBody').classList.toggle('side')
 $('#mode').setAttribute('aria-pressed',side)
 $('#mode span').textContent=side?'Deslizador':'Lado a lado'
}
const chapters=[
 ['El punto de partida','Una ciudad sobre las nubes','Antes de llamarse TheLastPlayer, el proyecto se titulaba Último Crédito. Las fichas, el latón y los relojes de aquella ciudad sobreviven en Aurelia. Bajo las pasarelas ya asomaba el fuego de la fundición.',['a0','a1','a2']],
 ['Dirección de arte','Los que se quedaron','Cada guardián conserva un gesto de su antiguo oficio. El cobrador abre la palma y el guardián pesado esconde una caja fuerte en el vientre. Las pruebas de escultura afinan el detalle que se ve a corta distancia.',['a3','a4','hist0','hist1','hist2','hist3','hist4','hist5']],
 ['Mundos','Después del último jugador','¿Qué pasa cuando un mundo se queda sin nadie que lo juegue? Las primeras exploraciones siguieron una misma regla. La vegetación puede invadirlo todo, pero debe quedar algo que permita reconocer cómo se jugaba allí.',['m0','m2','m11','m6','m8','m15']],
 ['Diseño de niveles','Leer el horizonte','Las salas compartían demasiadas siluetas. Con los nuevos trazados, una medusa, una pagoda o una curva sin salida identifican cada lugar a distancia. El flujo de píxeles revela adónde se lleva MUSA los recuerdos.',['prev8','next8','prev15','next15','v13','v12']],
 ['Arsenal','Las cuatro vidas de Coro','De los tubos de un órgano pasamos al estudio en cristal rojo y después a las tres esferas en el motor. En la versión actual, cada línea ámbar corresponde a un proyectil de la salva.',['hist8','hist9','hist10','hist11']],
 ['Movimiento','Lo que comunica un impacto','Chispa cuenta las cargas sobre la propia turbina. El prisma de Aguja atraviesa una fila de enemigos. Eclipse atrae los cuerpos hacia un punto de luz antes de que el núcleo colapse.',['w0fire','w2fire','w3charge','w3impact']],
 ['Prólogo','El despertar de Uno','Miga era un fragmento de una fila. Para que pudiera acompañarte sin tapar el camino, su rostro y las piezas de esmalte se redujeron a dos luces dentro de un cristal. Es lo primero que ve Uno al volver a la vida.',['oldmiga','miga']],
 ['La primera decisión','Detén la cinta','Una de las máquinas aún responde. Miga señala la trituradora y pide que cortes la corriente. Esa energía permite tender un puente y alcanzar a las primeras almas. Cuando la sala queda a salvo, el ojo vuelve a encenderse.',['intro1','intro2','intro3','mill6','mill9','intro4']]
]
function timeline(){
 $('#chapters').innerHTML=chapters.map(([k,t,p,ids])=>'<article class="chapter"><div><span class="meta">'+k+'</span><h2>'+t+'</h2><p>'+p+'</p></div><div class="album">'+ids.map(id=>'<button class="panelImage" aria-label="Ampliar '+byId[id].name+'">'+thumb(id)+svg('expand')+'</button>').join('')+'</div></article>').join('')
 all('.chapter').forEach((section,i)=>Array.from(section.querySelectorAll('button')).forEach((b,n)=>b.onclick=()=>openArt(chapters[i][3],n)))
}
const dialog=$('dialog')
let index=0,album=[],isVideo=false
function openArt(items,n){
 album=items;index=(n+items.length)%items.length;isVideo=false
 const o=byId[items[index]]
 $('#kind').textContent=o.kind+'   /   '+o.group
 $('#stage').classList.remove('zoom')
 $('#stage').innerHTML=picture(o.id,false)
 $('#stage img').onclick=()=>{
   $('#stage').classList.toggle('zoom')
   $('#stage').scrollLeft=($('#stage').scrollWidth-$('#stage').clientWidth)/2
 }
 $('#name').textContent=o.name;$('#note').textContent=o.desc
 $('#stepper').innerHTML='<button>Anterior</button><button>Siguiente</button>'
 all('#stepper button').forEach((b,i)=>b.onclick=()=>change(i?1:-1))
 if(!dialog.open)dialog.showModal()
}
function change(delta){
 if(!isVideo)openArt(album,index+delta)
}
function reel(n=0){
 isVideo=true
 $('#kind').textContent='TheLastPlayer   /   Vídeos'
 $('#stage').classList.remove('zoom')
 const movies=['Combate','Bestiario']
 $('#stage').innerHTML='<video controls autoplay playsinline src="'+movies[n]+'.mp4"></video>'
 $('#name').textContent=n?'El bestiario de Aurelia':'El arsenal en acción'
 $('#note').textContent=n?'Seis criaturas bajo la luz del taller de personajes.':'Cuatro encuentros preparados en el motor del juego. El vídeo incluye destellos y efectos de combate.'
 $('#stepper').innerHTML=movies.map((t,i)=>'<button aria-pressed="'+(i===n)+'">'+t+'</button>').join('')
 all('#stepper button').forEach((b,i)=>b.onclick=()=>reel(i))
 if(!dialog.open)dialog.showModal()
}
$('.reel').onclick=()=>reel(0)
$('#close').onclick=()=>dialog.close()
dialog.onclose=()=>{$('#stage').replaceChildren();isVideo=false}
dialog.onkeydown=e=>{
 if(isVideo)return
 if(e.key==='ArrowLeft')change(-1)
 if(e.key==='ArrowRight')change(1)
}
let swipe
dialog.addEventListener('touchstart',e=>{swipe=e.touches[0]},{passive:true})
dialog.addEventListener('touchend',e=>{
 const end=e.changedTouches[0]
 if(!swipe||isVideo||$('#stage').classList.contains('zoom'))return
 if(Math.abs(swipe.clientX-end.clientX)>65&&Math.abs(swipe.clientY-end.clientY)<52)change(swipe.clientX>end.clientX?1:-1)
},{passive:true})
function navigate(){
 const selected=location.hash==='#comparativas'?1:location.hash==='#evolucion'?2:0
 if(dialog.open)dialog.close()
 if(selected===1&&!prepared){choose('#pairs',Object.keys(pairs),0,compare);prepared=true}
 if(selected===2&&!$('#chapters').children.length)timeline()
 all('nav a').forEach((a,i)=>{
   if(i===selected)a.setAttribute('aria-current','page')
   else a.removeAttribute('aria-current')
 })
 ;['gallery','compare','story'].forEach((id,i)=>$('#'+id).hidden=i!==selected)
 window.scrollTo(0,0)
}
$('#backTop').onclick=e=>{e.preventDefault();window.scrollTo(0,0)}
window.addEventListener('hashchange',navigate)
for(const a of all('header .brand,footer .brand'))a.onclick=()=>{if(location.hash==='#galeria')window.scrollTo(0,0)}
navigate()
