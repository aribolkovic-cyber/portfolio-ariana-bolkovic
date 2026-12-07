/* Trabajos seleccionados: una sola grilla, tres especialidades, seis proyectos al inicio */
(function(){
if(typeof PORTFOLIO_PROJECTS==='undefined')return;
var CATS=['Todos','Diseño gráfico e identidad','Contenido y community management','Motion y edición de video'];
var D=CATS[1],C=CATS[2],M=CATS[3];
// proyecto nuevo: afiches y experimentación gráfica
if(!PORTFOLIO_PROJECTS.some(function(p){return p.slug==='afiches'})){
  PORTFOLIO_PROJECTS.push({slug:'afiches',title:'Afiches y experimentación gráfica',category:'Diseño gráfico',cover:'assets/poster-and-death-never-found-me.webp',
    description:'Afiches y piezas experimentales: tipografía pixelada y cromada, collage digital, tramas de semitono, fotografía intervenida y caligrafía.',
    images:[{src:'assets/poster-and-death-never-found-me.webp',alt:'Afiche «And Death Never Found Me»'},{src:'assets/poster-under-construction.webp',alt:'Afiche «Under Construction»'},{src:'assets/senalador-reading-is-cool.webp',alt:'Señalador «Reading Is Cool»'}],embeds:[]});
}
var W={ // especialidades (para filtrar) y técnicas (etiqueta visible)
 'deshora':[[D,C,M],'Identidad visual · Packaging · Video con IA'],
 'dorth':[[D,M],'Identidad de artista · Álbum · Merch'],
 'branding-volare-1':[[D,M],'Identidad visual · Motion · Video'],
 'bioferia':[[D,C,M],'Campaña · Contenido para redes · Motion'],
 'la-bella-epoca':[[C,D],'Branding · Community management · Web'],
 'portada-cd-enemies-to-lovers':[[D,M],'Editorial · Motion'],
 'revista-asiento001-proyecto-experimental':[[D],'Editorial'],
 'blur-heladeria':[[D,M],'Identidad · Packaging · Motion'],
 'palabras-club-de-lectura':[[D],'Branding · Piezas'],
 'redes-sociales':[[C],'Contenido para redes'],
 'loom-cherry-blur':[[D],'Packaging · Identidad'],
 'valentino-pefume-personal-proyect':[[D,M],'3D · Motion'],
 'afiches':[[D],'Pósters · Infografías · Piezas sueltas'],
 'logotipos':[[D],'Identidades · Acceso a cada caso'],
 'infografia-futurista':[[D],'Infografía'],
 'infografia-emocianal':[[D],'Infografía'],
 'carta-de-menu-velvet-wash':[[D],'Editorial']};
/* principales primero; Asiento001, Valentino y Velvet Wash quedan al final */
var ORDER=['deshora','branding-volare-1','la-bella-epoca','portada-cd-enemies-to-lovers','blur-heladeria','palabras-club-de-lectura','loom-cherry-blur',
  'dorth','bioferia','redes-sociales','revista-asiento001-proyecto-experimental','valentino-pefume-personal-proyect','carta-de-menu-velvet-wash'];
var LINKS={'dorth':{href:'#dorth',title:'Dorth · Passage',cover:'assets/dr-cover.webp',video:'assets/dr-tv-preview.mp4',poster:'assets/dr-tv-preview.jpg'},
  'bioferia':{href:'#bioferia',title:'BioFeria Red Viva',cover:'assets/cover-bioferia-2.webp'},
  'la-bella-epoca':{href:'#la-bella-epoca',title:'La Bella Época',cover:'assets/cover-bella-2.webp'},
  'logotipos':{href:'#logotipos',title:'Selección de logotipos',cover:'assets/media-115.webp',open:'logos'},
  'afiches':{href:'#afiches',title:'Afiches y experimentación',cover:'assets/poster-under-construction.webp',open:'afiches'}};
var INITIAL=10,showAll=false,current=D;
var grid=document.getElementById('portfolio-grid'),filters=document.querySelector('.portfolio-filters'),more=document.querySelector('.pf-more'),cnt=document.querySelector('.projects-live-count');
// portadas que anticipan el contenido: vistas previas cortas, sin sonido, con imagen de respaldo
var PREVIEW={'loom-cherry-blur':['assets/loom-360-preview.mp4','assets/loom-360-poster.jpg']};
function card(slug,plain){var w=W[slug];
  if(LINKS[slug]){var L=LINKS[slug],a=document.createElement(L.open?'button':'a');if(L.open)a.type='button';else a.href=L.href;a.className='portfolio-card';
    a.innerHTML='<div class="portfolio-cover">'+(L.video?'<video class="cover-video" src="'+L.video+'" poster="'+L.poster+'" muted loop playsinline autoplay preload="metadata" aria-hidden="true"></video>':'<img loading="lazy" alt="'+L.title+'" src="'+(plain&&L.featCover||L.cover)+'">')+'<span class="cover-arrow" aria-hidden="true"><span class="ico ico-ne" aria-hidden="true"></span></span></div><div class="portfolio-card-line"><h3>'+L.title+'</h3></div><p>'+w[1]+'</p>';
    a.addEventListener('click',function(){if(!L.open)return;var f=L.open==='logos'?window.abOpenLogos:window.abOpenAfiches;f&&f()});
    return a}
  var i=PORTFOLIO_PROJECTS.findIndex(function(p){return p.slug===slug});if(i<0)return null;var p=PORTFOLIO_PROJECTS[i];
  var v=slug==='branding-volare-1'?'assets/volare-teaser.mp4':p.coverVideo,cp=slug==='branding-volare-1'?'assets/volare-teaser.jpg':p.cover;
  if(slug==='portada-cd-enemies-to-lovers'){v='assets/enemies-cover.mp4';cp='assets/enemies-cover.jpg'}
  if(PREVIEW[slug]){v=PREVIEW[slug][0];cp=PREVIEW[slug][1]}
  var b=document.createElement('button');b.type='button';b.className='portfolio-card'+(slug==='branding-volare-1'&&!plain?' pf-hero':'');b.setAttribute('aria-label','Ver proyecto: '+p.title);
  b.innerHTML='<div class="portfolio-cover">'+(v?'<video class="cover-video" src="'+v+'" poster="'+cp+'" muted loop playsinline autoplay preload="metadata"></video>':'<img loading="lazy" alt="'+p.title+'" src="'+cp+'">')+'<span class="cover-arrow" aria-hidden="true"><span class="ico ico-ne" aria-hidden="true"></span></span></div><div class="portfolio-card-line"><h3>'+p.title+'</h3></div><p>'+w[1]+'</p>';
  b.onclick=function(){openPortfolio(i)};return b}
function render(cat){current=cat||current;grid.replaceChildren();
  var list=ORDER.filter(function(s){return W[s][0].indexOf(D)>=0});
  var lim=!showAll?INITIAL:list.length;
  list.slice(0,lim).forEach(function(s){var c=card(s);if(c)grid.append(c)});
  if(cnt)cnt.textContent=list.length+(list.length===1?' proyecto':' proyectos')+(current==='Todos'?'':' · '+current);
  if(more){more.parentNode.style.display=(!showAll&&list.length>INITIAL)?'':'none';more.textContent='Ver todos los proyectos ('+list.length+')'}
  try{window.dispatchEvent(new Event('ab-grid'))}catch(e){}}
window.renderPortfolio=renderPortfolio=function(){render()};
if(filters)filters.style.display='none';if(cnt)cnt.style.display='none';
if(more)more.addEventListener('click',function(){showAll=true;render()});
render();

/* Destacados: vista inicial que mezcla diseño, contenido y video */
var FEAT=['deshora','palabras-club-de-lectura','dorth','branding-volare-1','portada-cd-enemies-to-lovers','loom-cherry-blur'];
var fg=document.getElementById('featured-grid');
if(fg){FEAT.forEach(function(s){var c=card(s,true);if(c)fg.append(c)})}

/* pestañas de rubros (las mismas secciones del menú de tres barritas) */
var tabs=[].slice.call(document.querySelectorAll('.rubro-tabs [data-rubro]')),panels=[].slice.call(document.querySelectorAll('.rubro-panel'));
function tab(k,focusTop){tabs.forEach(function(t){var on=t.dataset.rubro===k;t.classList.toggle('on',on);t.setAttribute('aria-selected',String(on))});
  panels.forEach(function(p){var on=p.dataset.panel===k;p.classList.toggle('on',on);
    p.querySelectorAll('video').forEach(function(v){if(!on){try{v.pause()}catch(e){}}else if(v.classList.contains('auto-loop')||v.autoplay){v.play&&v.play().catch(function(){})}})});
  try{window.dispatchEvent(new Event('resize'));window.ScrollTrigger&&ScrollTrigger.refresh()}catch(e){}
  if(focusTop){var bar=document.querySelector('.rubro-tabs');var y=bar.getBoundingClientRect().top+scrollY-90;if(Math.abs(bar.getBoundingClientRect().top-90)>40)window.scrollTo({top:y,behavior:'smooth'})}}
window.abTab=function(k){tab(k,false)};
tabs.forEach(function(t){t.addEventListener('click',function(){tab(t.dataset.rubro,true);var h={dest:'#trabajos',cm:'#community-manager',mv:'#motion-y-video',diseno:'#diseno-grafico'}[t.dataset.rubro];try{history.replaceState(null,'',h)}catch(e){}})});

/* Contenido y community: sumar T.S Active (redes sociales) */
var cg=document.querySelector('#community-manager .cmi-grid'),ti=PORTFOLIO_PROJECTS.findIndex(function(p){return p.slug==='redes-sociales'});
if(cg&&ti>=0&&!cg.querySelector('.cmi-ts')){var tc=document.createElement('button');tc.type='button';tc.className='cmi-card cmi-ts';
  tc.innerHTML='<div class="cmi-media"><img src="assets/cover-tsactive.webp" alt="" loading="lazy"></div><div class="cmi-body"><p class="cmx-tag">CONTENIDO PARA REDES</p><h3>'+PORTFOLIO_PROJECTS[ti].title+'</h3><p>Piezas para el feed de Instagram de la marca.</p><span class="cmi-go">Ver el proyecto <span class="ico ico-right" aria-hidden="true"></span></span></div>';
  tc.onclick=function(){openPortfolio(ti)};cg.appendChild(tc)}
/* Motion y video: etiquetas Animación / Edición */
var chips=[].slice.call(document.querySelectorAll('.mv-chips button')),groups=[].slice.call(document.querySelectorAll('.mv-group'));
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.classList.toggle('on',x===c)});
  groups.forEach(function(g){var on=c.dataset.f==='all'||g.dataset.cat===c.dataset.f;g.style.display=on?'':'none';if(!on)g.querySelectorAll('video').forEach(function(v){try{v.pause()}catch(e){}})})})});
/* ventanas: serie de BioFeria y afiches */
function opener(id){return function(){var d=document.getElementById(id);if(!d)return;d.showModal();d.scrollTop=0;try{window.dispatchEvent(new Event('resize'))}catch(e){}
  d.querySelectorAll('video.auto-loop').forEach(function(v){v.play&&v.play().catch(function(){})})}}
window.abOpenSeries=opener('series-dialog');
window.abOpenAfiches=function(){window.abTab&&abTab('diseno');var el=document.getElementById('posters');if(el)setTimeout(function(){var y=el.getBoundingClientRect().top+scrollY-150,l=window.__lenis;if(l&&l.scrollTo){try{l.scrollTo(y,{duration:1});return}catch(_){}}window.scrollTo({top:y,behavior:'smooth'})},180)};
['series-dialog','afiches-dialog'].forEach(function(id){var d=document.getElementById(id);if(!d)return;
  d.addEventListener('click',function(e){if(e.target===d)d.close()});d.addEventListener('close',function(){d.querySelectorAll('video').forEach(function(v){try{v.pause()}catch(e){}})})});
})();
