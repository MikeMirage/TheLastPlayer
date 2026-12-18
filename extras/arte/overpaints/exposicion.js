// The archive is also opened directly from disk. The only data dependency
// is the preceding classic script worlds.js, with no server or module loader.
;(()=>{
'use strict'
const files={cielo:'Cielos/00.webp',paris:'Paris/01.webp',calle:'Paris/Motor.webp',jugable:'Paris/Juego.webp',horda:'Horda.webp',combate:'Combate/00.webp',concepto:'Conceptos/00.webp',motor:'Motor/00.webp',antes:'Bases/00.webp',teatro:'Teatro.webp',hitos:'Hitos.webp',uno:'Uno.webp',estudio:'Estudios/00.webp',chispa:'Uno-Chispa.webp',distorsion:'Distorsion-Apoderado.webp',corredor:'Corredor.webp',sereno:'Sereno.webp',rutas:'Rutas.webp'}
function file(key,id){return files[key].replace('00.',id+'.')}
const modes={combate:'Combate',concepto:'Concepto',cielo:'Cielo',...(engine?{motor:'Motor'}:{}),antes:'Antes'}
const special={teatro:'Teatro',hitos:'Tripo',uno:'Uno',chispa:'Chispa',distorsion:'Distorsión',corredor:'Corredor',sereno:'Sereno',rutas:'Rutas'}
const parisViews={paris:'Concepto',calle:'Calle',jugable:'En juego',horda:'Horda'}
const studies={
 paris:{
  group:'Recreativas · Dirección de arte',title:'París en llamas',
  lede:'Al cerrar el salón, Uno pensó que se había dejado una máquina encendida. La encontró al salir, siete pisos por encima de la acera de enfrente.',
  facts:[
   ['El encargo','Bulevar al anochecer. Una máquina gigantesca ha partido un edificio de viviendas. El asfalto se hunde bajo la palanca y una horda emerge del metro.'],
   ['Origen','Nano Banana 3 en Magnific, a partir de texto. Se dibujó la calle desde cero, sin usar capturas ni objetos del juego.'],
   ['Del dibujo al motor','En Calle puedes deslizar la división para ver qué se conserva del encuadre y qué cambió al construir el escenario.']
  ],links:[['calle','Ver la calle en 3D'],['teatro','Descubrir el Teatro del Reloj']]
 },
 calle:{
  group:'Recreativas · Plano del motor',title:'La calle de Uno',
  lede:'La cresta de Distorsión asoma entre las mesas del café. El Corredor ya ha cruzado media calle.',
  facts:[
   ['La fractura','La parte alta de la torre se separa del resto. A su izquierda, las últimas plantas de un edificio siguen la misma corriente que las cenizas.'],
   ['En escena','Captura de la versión WebGL con ocho infectados colocados para la toma. Se han ocultado los indicadores, Miga y el arma en primera persona.'],
   ['A ras de calle','Los bajos de los cafés enmarcan el acceso a la palanca. La carcasa de Le Météore se abre sobre la calzada y deja paso por debajo del panel.']
  ],links:[['jugable','Pasar a primera persona'],['horda','Ver el reparto en 3D']]
 },
 jugable:{
  group:'Recreativas · Primera persona',title:'El salón se desborda',
  lede:'El jugador llega al bulevar. Al bajar la primera palanca despierta a los cuatro infectados.',
  facts:[
   ['Primer encuentro','Distorsión ocupa un lado de la calle. El Corredor intenta cruzar la distancia antes de que puedas aislarlo del grupo.'],
   ['Captura','Escena de prueba en el motor con el arma y la cámara del jugador, ocho enemigos dispuestos para la toma y la interfaz oculta.']
  ],links:[['horda','Ver los cuatro infectados'],['01-motor','Ver el escenario desde otra altura']]
 },
 horda:{
  group:'Enemigos · Modelos animados',title:'La última ronda',
  lede:'De izquierda a derecha, Apoderado, Distorsión, Corredor y Sereno. Estos son los modelos que aparecen en la calle.',
  facts:[
   ['Del dibujo al esqueleto','Cada diseño pasó por una pose en T y un modelo de Tripo H3.1. Una segunda malla más ligera conserva la silueta a distancia.'],
   ['Movimiento','Hombros vencidos, pasos pesados, zancadas de velocista y la lengua del Sereno. Cada uno tiene su propia manera de acortar distancias.'],
   ['Luz de estudio','Los cuatro modelos de juego se han fotografiado en el motor bajo una luz común.']
  ],links:[['calle','Verlos en el bulevar'],['distorsion','Ver el diseño de Distorsión y Apoderado'],['sereno','Ver el diseño del Sereno']]
 },
 chispa:{
  group:'Personajes · Protagonista',title:'Uno con Chispa',
  lede:'El salón lleva años cerrado. Uno sacó de allí la última máquina antes de que MUSA llegara a la puerta.',
  facts:[
   ['La recreativa','El marcador mecánico de Chispa repite los números de una recreativa. En la muñeca de Uno siguen los pulsadores de colores del salón.'],
   ['Luz','El naranja de Chispa se refleja en las gafas. El resplandor turquesa de Miga recorta la melena de Uno contra la puerta del salón.'],
   ['Vestuario','El reloj alado aparece bordado en el pecho. A la altura de la cintura, entre los cartuchos viejos, cuelgan las llaves del local.']
  ],links:[['uno','Ver el retrato de Uno'],['01-combate','Entrar en Recreativas']]
 },
 distorsion:{
  group:'Personajes · Enemigos',title:'Distorsión y Apoderado',
  lede:'Dos almas del mismo vertedero. Una conserva la cresta de su último concierto. La otra todavía ficha al entrar.',
  facts:[
   ['Distorsión','Una masa de hongos invade el hombro izquierdo. La cresta fucsia permite seguir su movimiento incluso entre la multitud.'],
   ['Apoderado','Los hombros caen bajo una chaqueta demasiado grande. Sigue llevando una tarjeta de empleado y la corbata roja del último turno.'],
   ['Siluetas','Distorsión ocupa todo el ancho de la puerta. Apoderado asoma la cabeza torcida por encima del resto.']
  ],links:[['corredor','Conocer al Corredor'],['01-combate','Ver el combate de Recreativas']]
 },
 corredor:{
  group:'Personajes · Enemigos',title:'El Corredor',
  lede:'El cronómetro que lleva al cuello ya no avanza. Él sigue esprintando.',
  facts:[
   ['Movimiento','Una mano se adelanta casi hasta tocar la cámara. Detrás, el pie de apoyo levanta agua y polvo al despegar del suelo.'],
   ['Silueta','Las franjas claras del chándal recorren el cuerpo en diagonal. La tela rota descubre la infección del hombro.'],
   ['Mirada','Un solo ojo encendido basta para localizarlo cuando el resto de la figura se pierde en la sombra.']
  ],links:[['sereno','Conocer al Sereno'],['distorsion','Ver Distorsión y Apoderado'],['01-combate','Ver el combate de Recreativas']]
 },
 sereno:{
  group:'Personajes · Enemigos',title:'El Sereno',
  lede:'Conserva las llaves de todas las puertas del salón. Al cerrar cada noche, cuenta una más.',
  facts:[
   ['La ronda','Arrastra una hoja manchada por el suelo. A cada paso, el tintineo de las llaves interrumpe el roce del metal.'],
   ['El uniforme','La camiseta blanca está manchada. Los pantalones azules conservan tres franjas blancas y apenas se sostienen en las rodillas.'],
   ['Postura','Inclina la cabeza hacia un hombro. De la sonrisa le cuelga una lengua que se retuerce al andar.']
  ],links:[['distorsion','Ver Distorsión y Apoderado'],['corredor','Conocer al Corredor'],['01-combate','Entrar en Recreativas']]
 },
 rutas:{
  group:'Capturas del juego · Arquitectura',title:'Dos rutas por Aurelia',
  lede:'Ocho paradas a pie por las islas de Plataformas y la escuela de los cuatro vientos de Torneo.',
  facts:[
   ['Plataformas · 04 / 18 / 25 / 26','Sal de Mercado y sube a Terrazas. Al oeste se abre el acueducto. Cruza el arco y sigue las escaleras hasta Naciente para ver la ruta de vuelta.'],
   ['Torneo · 18 / 19 / 26 / 22','Entra al dojo desde Dársena. Para descubrir el corredor cubierto, toma el puente oriental de Mercado. El gancho te lleva hasta la plataforma secreta sobre la sala.'],
   ['Fotogramas','Capturas en Chrome a 1920 × 1080 desde superficies transitables, con los enemigos, Miga y los indicadores ocultos. Los números corresponden a las paradas del mapa.']
  ],links:[['02-concepto','Visitar Plataformas'],['05-concepto','Visitar Torneo']]
 }
}
const captions={cielo:'Panorámica pintada para el motor',paris:'Concepto original · Nano Banana 3',calle:'Encuentro preparado en el motor',jugable:'Cámara del jugador · Escena preparada',horda:'Modelos de juego · Estudio de luz',
 combate:'Ilustración de combate',concepto:'Arte conceptual',motor:'Captura actual del juego',
 antes:'Fotograma original',teatro:'Concepto de arquitectura',hitos:'Estudio de volúmenes · Tripo',
 uno:'Diseño del protagonista',estudio:'Primer estudio de combate',chispa:'Concepto de personaje',
 distorsion:'Estudio de siluetas',corredor:'Estudio de movimiento',sereno:'Diseño de personaje',rutas:'Ocho fotogramas del juego'
}
const $=selector=>document.querySelector(selector)
const dialog=$('#folio'),grid=$('#grid'),reel=$('#reel'),switches=$('#switches')
const compare=$('#compare'),wipe=$('#wipe'),slider=$('#range'),picture=$('#picture'),under=$('#underlay')
const copy=$('#copy'),prompt=$('#prompt'),zoom=$('#zoom'),textSource=$('#textSource')
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const pad=n=>String(n).padStart(2,'0')
let current=0,mode='combate',split=false,enlarged=false,copyTimer=0,origin=null
const priorTitle=document.title
const cards=[],frames=[]
$('#poster').src=file('paris')
$('#portrait').src=file('uno')
document.querySelectorAll('[data-props]').forEach(a=>a.hidden=!props)
for(const [i,w] of worlds.entries()){
 const b=document.createElement('button'),thumb=document.createElement('button')
 const url=file('combate',w.id)
 b.className='entry';b.type='button'
 b.innerHTML=`<span class="mount"><img src="${url}" alt="" decoding="async">
  <span class="index">${esc(w.id)}</span></span>
  <h3>${esc(w.name)}${icon('out')}</h3>
  <span class="boss"><small>VS.</small>${esc(w.boss)}</span>
  <span class="inspiration">Inspirado en ${esc(w.ref)}</span>`
 b.addEventListener('click',()=>show(i,'combate'))
 grid.append(b);cards.push(b)
 thumb.setAttribute('aria-label',w.id+' · '+w.name)
 thumb.title=w.id+' · '+w.name
 thumb.innerHTML='<img src="'+url+'" alt="">'
 thumb.addEventListener('click',()=>show(i))
 frames.push(thumb);reel.append(thumb)
}
const isSpecial=()=>current===-1
const views=()=>isSpecial()?(Object.hasOwn(parisViews,mode)?parisViews:special):active().draftWeb?{...modes,estudio:'Estudio'}:modes
const active=()=>worlds[isSpecial()?0:current]
const term=(label,value)=>value?`<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`:''
function link(href,text,external=false){
 if(!href)return ''
 const target=external?' target="_blank" rel="noreferrer noopener"':''
 return `<a href="${esc(href)}"${target}>${esc(text)}${icon('out')}</a>`
}
function caption(top,heading,lede,notes){
 $('#notes').innerHTML=`<p class="micro">${esc(top)}</p><h2 id="heading">${esc(heading)}</h2><p class="lede">${esc(lede)}</p><dl>${notes}</dl>`
}
function describe(){
 const w=active(),specialView=isSpecial(),action=mode==='combate'
 let links=''
 if(studies[mode]){
  const s=studies[mode]
  caption(s.group,s.title,s.lede,s.facts.map(([k,v])=>term(k,v)).join(''))

  if(mode==='horda')for(const name of ['Apoderado','Distorsion','Corredor','Sereno'])
   links+=link('TPose/'+name+'.webp','T · '+(name==='Distorsion'?'Distorsión':name),true)
  links+=s.links.map(([target,label])=>link('#'+target,label)).join('')
 }else if(mode==='uno'){
  caption('Personajes · Protagonista','Uno, el último dependiente',
   'Cuando bajó la persiana del salón, Uno se guardó una ficha para el camino. En Aurelia, esa ficha le da otra vida.',
   term('Retrato','Melena gris, gafas sujetas con celo y la chapa de empleado prendida al pecho. La camiseta conserva el reloj alado del teatro.')+
   term('La ficha','En una cara lleva grabada la silueta de una recreativa. Uno la sujeta como si fuera la llave del local.')+
   term('Miga','Un pequeño cubo de luz cian lo acompaña entre los juegos desechados. Desde el hombro de Uno, Miga alcanza a ver lo que él deja atrás.'))
  links+=link('#chispa','Ver a Uno con Chispa')+link('#01-combate','Entrar en Recreativas')+link('#teatro','Visitar el Teatro del Reloj')
 }else if(specialView){
  const theatre=mode==='teatro'
  caption('01 · Recreativas',
   theatre?'El Teatro del Reloj':'Tres edificios de feria',
   theatre?'En el anfiteatro de Aurelia, un péndulo de rubí marca el tiempo que le queda al último jugador.':'Estas cuatro vistas de cada prototipo permiten comparar la escala de las fachadas y la silueta desde los costados.',
   theatre?
    term('Arquitectura','Dos graderíos suspendidos enmarcan la esfera. Por encima se abren las alas de hierro y vidrio turquesa. Entre los palcos, una cinta roja se deshace con el viento.')+
    term('Recorrido','La línea dorada del patio conduce al hueco que deja el péndulo. Una corona de raíles enlaza los extremos de la sala.')+
    term('Materiales','Latón de relojero, cristal emplomado, piedra caliza y telones de terciopelo.'):
    term('I · Reloj suspendido','Los soportes arqueados dejan el centro abierto para atravesar la plaza.')+
    term('II · Taquilla de cambio','La cúpula de teja roja y las cristaleras curvas permiten reconocerla desde ambos lados.')+
    term('III · Ojo de MUSA','Una boca de fundición engulle los juegos descartados. El iris ilumina el metal desde dentro.')+
    term('Proceso','Prototipos 3D de Recreativas generados con Tripo.'))
  links+=link('#01-combate','Entrar en Recreativas')
 }else if(mode==='cielo'){
  caption(w.id+' · '+w.name,'Más allá del mapa',
   'Esta pintura rodea el horizonte de '+w.name+'. El motor proyecta la parte central sobre la dirección de avance y la funde con las nubes laterales.',
   term('Montaje','La pintura está detrás de la geometría del nivel. Al desplazarte, las construcciones cercanas cruzan el encuadre más deprisa que el fondo.')+
   term('Iluminación','El cielo se procesa junto a la escena antes de ajustar la exposición final.')+
   term('Producción','Ilustración original generada con el modelo de imágenes de OpenAI. La pestaña Motor muestra el resultado en el navegador.'))
  links+=link('#'+w.id+'-motor','Ver la captura del juego')
  if(current===0)links+=link('#calle','A pie de calle en París')
 }else{
  const draft=mode==='estudio'
  const heroes=Array.isArray(w.heroes)?w.heroes.join(' · '):w.heroes
  caption(w.id+' · '+w.name,draft?'Primer estudio':action?w.boss:w.title,draft?
   'Primera propuesta para «'+w.boss+'», antes de acentuar el horror del encuentro.':action?w.action:w.lore,
   (draft?term('Encuentro',w.action)+term(w.title,w.lore):action?term(w.title,w.lore):term('Jefe',w.boss))+
   term('Inspiración',[w.ref,w.secondary].filter(Boolean).join(' · '))+
   term('Dirección artística',w.art)+term('Hitos',heroes)+term('Objetos',w.props))

  if(current===0)links+=link('#paris','París en llamas')+link('#teatro','Visitar el Teatro del Reloj')
  if(w.id==='02'||w.id==='05')links+=link('#rutas','Ver las rutas jugables')
 }
 if(props&&w.id==='01'&&!['rutas','corredor','distorsion','sereno'].includes(mode))links+=link('Props/index.html','Objetos 3D del Salón de Leo')
 links+=link(file(mode,w.id),'Abrir imagen',true)
 $('#links').innerHTML=links
 textSource.hidden=true
 textSource.open=false
 prompt.textContent=textSource.hidden?'':mode==='paris'?parisSource.prompt:mode==='cielo'?w.skyPrompt:action?w.actionPrompt:mode==='estudio'?w.draftPrompt:w.prompt
 clearTimeout(copyTimer)
 $('#copy span').textContent='Copiar prompt'
}
function setSplit(value){
 const city=mode==='calle'||mode==='jugable'
 compare.hidden=(isSpecial()&&!city)||mode==='antes'||mode==='cielo'
 split=Boolean(value)&&!compare.hidden
 wipe.hidden=!split
 compare.setAttribute('aria-pressed',String(split))
 if(split){
  const w=active()
  under.src=file(city?'paris':'antes',w.id)
  $('.before').textContent=city?'Concepto':'Antes'
  under.alt=city?'Concepto de París':'Fotograma original de '+w.name
  $('.after').textContent=views()[mode]
  updateSplit()
 }
}
function updateSplit(){
 wipe.style.setProperty('--left',slider.value+'%')
 slider.setAttribute('aria-valuetext',slider.value+(isSpecial()?' % del concepto de París':' % del fotograma original'))
}
slider.addEventListener('input',updateSplit)
compare.addEventListener('click',()=>setSplit(!split))
function selectMode(key){
 const tabs=views()
 mode=Object.hasOwn(tabs,key)?key:Object.keys(tabs)[0]
 const w=active()
 const layout=Object.keys(tabs).join('-')
 if(switches.dataset.kind!==layout){
  switches.dataset.kind=layout
  switches.replaceChildren()
  for(const [i,[key,label]] of Object.entries(tabs).entries()){
   const b=document.createElement('button')
   b.dataset.mode=key;b.textContent=label;b.title=label+' ('+(i+1)+')'
   b.addEventListener('click',()=>selectMode(key));switches.append(b)
  }
 }
 for(const b of switches.children)b.setAttribute('aria-pressed',String(b.dataset.mode===mode))
 const title=studies[mode]?.title??(mode==='uno'?'Uno, el último dependiente':isSpecial()?'El Teatro del Reloj':w.name)
 picture.alt=title+' · '+captions[mode]
 picture.src=file(mode,w.id)
 $('#projection').style.setProperty('--aspect',mode==='cielo'?'2':mode==='hitos'?'1.333333':(mode==='corredor'||mode==='sereno')?'.8':mode==='rutas'?'.755':'1.777778')
 $('#caption').textContent=captions[mode]
 setSplit(split)
 describe()
 document.title=title+' · '+tabs[mode]+' · The Last Player'
 $('#captionPanel').scrollTop=0
 $('.spread').scrollTop=0
 const fragment=isSpecial()?mode:w.id+'-'+mode
 if(location.hash!=='#'+fragment)history.replaceState(null,'','#'+fragment)
}
picture.addEventListener('load',()=>{
 if(picture.naturalHeight)$('#projection').style.setProperty('--aspect',String(picture.naturalWidth/picture.naturalHeight))
})
function show(i,key){
 if(!dialog.open){
  origin=document.activeElement
  split=false;slider.value='46'
 }
 current=i
 if(isSpecial()&&key)mode=key
 dialog.classList.toggle('special',isSpecial())
 selectMode(key??mode)
 const theater=isSpecial()
 $('#counter').textContent=theater?'01':active().id+' / '+pad(worlds.length)
 reel.hidden=theater
 $('.navigation').hidden=theater
 frames.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===current)))
 if(!dialog.open)dialog.showModal()
 if(!theater)reel.scrollLeft=frames[i].offsetLeft-reel.offsetLeft-(reel.clientWidth-frames[i].offsetWidth)/2
}
function turn(step){
 if(isSpecial()){
  const keys=Object.keys(views())
  selectMode(keys[(keys.indexOf(mode)+step+keys.length)%keys.length])
  return
 }
 show((current+step+worlds.length)%worlds.length)
}
function size(on){
 enlarged=on
 dialog.classList.toggle('enlarged',on)
 const label=on?'Salir de pantalla completa':'Pantalla completa'
 zoom.setAttribute('aria-pressed',String(on));zoom.setAttribute('aria-label',label);zoom.title=label+' (F)'
 $('#zoom span').textContent=label
 $('#zoom use').setAttribute('href',on?'#contract':'#expand')
}
async function enlarge(on){
 size(on)
 try{
  if(on&&document.fullscreenEnabled&&!document.fullscreenElement)await $('#reader').requestFullscreen()
  if(!on&&document.fullscreenElement)await document.exitFullscreen()
 }catch{
  // Local file previews and embedded browsers may deny fullscreen.
  // Expanded mode remains fully usable within the available viewport.
 }
}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&enlarged)size(false)})
function close(clear=true){
 if(!dialog.open)return
 if(enlarged)enlarge(false)
 dialog.close()
 if(clear)history.replaceState(null,'',location.href.split('#')[0])
 document.title=priorTitle
 if(origin instanceof HTMLElement&&origin!==document.body)origin.focus({preventScroll:true})
}
dialog.addEventListener('cancel',e=>{e.preventDefault();if(enlarged)enlarge(false);else close()})
$('#dismiss').addEventListener('click',()=>close())
$('#prev').addEventListener('click',()=>turn(-1))
$('#next').addEventListener('click',()=>turn(1))
$('#uno').addEventListener('click',()=>show(-1,'uno'))
$('#boulevard').addEventListener('click',()=>show(-1,'paris'))
for(const node of [zoom,picture])node.addEventListener('click',()=>enlarge(!enlarged))
copy.addEventListener('click',async()=>{
 let ok=false
 const source=prompt.textContent
 try{
  await navigator.clipboard.writeText(source);ok=true
 }catch{
  const selection=window.getSelection(),selectionRange=document.createRange()
  selectionRange.selectNodeContents(prompt)
  selection.removeAllRanges();selection.addRange(selectionRange)
  try{ok=document.execCommand('copy')}catch{}
  if(ok)selection.removeAllRanges()
 }
 if(prompt.textContent!==source)return
 $('#copy span').textContent=ok?'Copiado':'Texto seleccionado · Ctrl/Cmd + C'
 clearTimeout(copyTimer)
 copyTimer=setTimeout(()=>$('#copy span').textContent='Copiar prompt',2800)
})
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return
 const key=e.key.toLowerCase()
 if(!dialog.open){
  const pos=cards.indexOf(document.activeElement)
  if(pos<0)return
  const columns=getComputedStyle(grid).gridTemplateColumns.split(' ').length
  const offset={arrowleft:-1,arrowright:1,arrowup:-columns,arrowdown:columns}[key]
  if(offset){e.preventDefault();cards[pos+offset]?.focus()}
  return
 }
 if(key==='f'){e.preventDefault();enlarge(!enlarged);return}
 if(key==='c'&&!compare.hidden){e.preventDefault();setSplit(!split);return}
 if(key==='arrowright'||key==='arrowleft'){
  if(e.target===slider&&split)return
  e.preventDefault();turn(key==='arrowright'?1:-1);return
 }
 if(/^[1-8]$/.test(key)){
  const target=Object.keys(views())[Number(key)-1]
  if(target){e.preventDefault();selectMode(target)}
 }
})
function openFragment(){
 const hash=location.hash.slice(1)
 if(Object.hasOwn(special,hash)||Object.hasOwn(parisViews,hash)){show(-1,hash);return}
 const [id,tab]=hash.split('-')
 const i=worlds.findIndex(w=>w.id===id)
 if(i>=0)show(i,tab??'combate')
 else if(dialog.open)close(false)
}
window.addEventListener('hashchange',openFragment)
openFragment()
})()
