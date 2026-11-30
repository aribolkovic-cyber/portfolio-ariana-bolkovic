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
 'afiches':[[D],'Afiches · Experimentación'],
 'logotipos':[[D],'Logotipos'],
 'infografia-futurista':[[D],'Infografía'],
 'infografia-emocianal':[[D],'Infografía'],
 'carta-de-menu-velvet-wash':[[D],'Editorial']};
var ORDER=['branding-volare-1','bioferia','la-bella-epoca','portada-cd-enemies-to-lovers','revista-asiento001-proyecto-experimental','blur-heladeria',
  'palabras-club-de-lectura','redes-sociales','loom-cherry-blur','valentino-pefume-personal-proyect','afiches','infografia-futurista','infografia-emocianal','carta-de-menu-velvet-wash'];
var LINKS={'bioferia':{href:'#bioferia',title:'BioFeria Red Viva',cover:'assets/cover-bioferia.webp'},
  'la-bella-epoca':{href:'#la-bella-epoca',title:'La Bella Época',cover:'assets/cover-bella.webp'},
  'logotipos':{href:'#logotipos',title:'Selección de logotipos',cover:'assets/media-115.webp',open:'logos'}};
var INITIAL=6,showAll=false,current=D;
var grid=document.getElementById('portfolio-grid'),filters=document.querySelector('.portfolio-filters'),more=document.querySelector('.pf-more'),cnt=document.querySelector('.projects-live-count');
function card(slug){var w=W[slug];
  if(LINKS[slug]){var L=LINKS[slug],a=document.createElement(L.open?'button':'a');if(L.open)a.type='button';else a.href=L.href;a.className='portfolio-card';
    a.innerHTML='<div class="portfolio-cover"><img loading="lazy" alt="'+L.title+'" src="'+L.cover+'"><span class="cover-arrow" aria-hidden="true"><span class="ico ico-ne" aria-hidden="true"></span></span></div><div class="portfolio-card-line"><h3>'+L.title+'</h3></div><p>'+w[1]+'</p>';
    if(L.open==='logos')a.addEventListener('click',function(){window.abOpenLogos&&window.abOpenLogos()});
    return a}
  var i=PORTFOLIO_PROJECTS.findIndex(function(p){return p.slug===slug});if(i<0)return null;var p=PORTFOLIO_PROJECTS[i];
  var v=slug==='branding-volare-1'?'assets/volare-teaser.mp4':p.coverVideo,cp=slug==='branding-volare-1'?'assets/volare-teaser.jpg':p.cover;
  if(slug==='portada-cd-enemies-to-lovers'){v='assets/enemies-cover.mp4';cp='assets/enemies-cover.jpg'}
  var b=document.createElement('button');b.type='button';b.className='portfolio-card'+(slug==='branding-volare-1'?' pf-hero':'');b.setAttribute('aria-label','Ver proyecto: '+p.title);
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

/* pestañas de rubros (las mismas secciones del menú de tres barritas) */
var tabs=[].slice.call(document.querySelectorAll('.rubro-tabs [data-rubro]')),panels=[].slice.call(document.querySelectorAll('.rubro-panel'));
function tab(k,focusTop){tabs.forEach(function(t){var on=t.dataset.rubro===k;t.classList.toggle('on',on);t.setAttribute('aria-selected',String(on))});
  panels.forEach(function(p){var on=p.dataset.panel===k;p.classList.toggle('on',on);
    p.querySelectorAll('video').forEach(function(v){if(!on){try{v.pause()}catch(e){}}else if(v.classList.contains('auto-loop')||v.autoplay){v.play&&v.play().catch(function(){})}})});
  try{window.dispatchEvent(new Event('resize'));window.ScrollTrigger&&ScrollTrigger.refresh()}catch(e){}
  if(focusTop){var bar=document.querySelector('.rubro-tabs');var y=bar.getBoundingClientRect().top+scrollY-90;if(Math.abs(bar.getBoundingClientRect().top-90)>40)window.scrollTo({top:y,behavior:'smooth'})}}
window.abTab=function(k){tab(k,false)};
tabs.forEach(function(t){t.addEventListener('click',function(){tab(t.dataset.rubro,true);var h={cm:'#community-manager',motion:'#motion-graphics',video:'#edicion-de-video',diseno:'#trabajos'}[t.dataset.rubro];try{history.replaceState(null,'',h)}catch(e){}})});
})();
