/* Orden de cada caso: nombre + una línea de contexto → pieza principal → selección → proceso (desplegable).
   Se carga al final, después de casos.js. Para cambiar una línea de contexto, editá LEAD. */
(function(){
var LEAD={
  'portada-cd-enemies-to-lovers':'Arte de tapa y animación para un proyecto musical.',
  'loom-cherry-blur':'Packaging e identidad para una bebida: la lata en 360, la gráfica y los detalles de marca.',
  'valentino-pefume-personal-proyect':'Spot de perfume hecho en Cinema 4D: modelado, materiales e iluminación del frasco.',
  'carta-de-menu-velvet-wash':'Carta para un lugar ficticio que une lavandería y bar de cócteles: mientras se lava la ropa, se toma algo.',
  'revista-asiento001-proyecto-experimental':'Revista experimental sobre la silla como objeto de diseño.',
  'blur-heladeria':'Identidad, packaging y motion para una heladería de colores vibrantes.',
  'palabras-club-de-lectura':'Identidad para un club de lectura que convierte leer en un ritual compartido.',
  'redes-sociales':'Piezas para el feed de Instagram de T.S Active, una marca de indumentaria deportiva.',
  'branding-faustina':'Identidad visual para una panadería ficticia.'
};
var VIDEO_FIRST={'portada-cd-enemies-to-lovers':1,'valentino-pefume-personal-proyect':1};
var MAX_IMGS={'blur-heladeria':6};
var LOOM='loom-cherry-blur';

function proc(label){var d=document.createElement('details');d.className='ab-proc';
  d.innerHTML='<summary><span>'+label+'</span><i aria-hidden="true">+</i></summary><div class="ab-proc-in"></div>';
  d.addEventListener('toggle',function(){try{window.dispatchEvent(new Event('resize'));window.ScrollTrigger&&ScrollTrigger.refresh()}catch(e){}});
  return d}
window.abProc=proc;

/* ——— visor de proyectos ——— */
if(typeof openPortfolio==='function'&&typeof PORTFOLIO_PROJECTS!=='undefined'){
  var _op=openPortfolio;
  openPortfolio=window.openPortfolio=function(i){
    var r=_op.apply(this,arguments);
    try{tidy(PORTFOLIO_PROJECTS[i])}catch(e){}
    return r};
}
function tidy(p){
  var dlg=document.getElementById('project-dialog');if(!dlg||!p)return;
  dlg.querySelectorAll('.ab-proc,.ab-lead-media,.ab-more-imgs').forEach(function(x){x.remove()});
  dlg.classList.remove('ab-tidy');
  var imgs=dlg.querySelector('#project-dialog-images'),vid=dlg.querySelector('#project-dialog-video'),desc=dlg.querySelector('#project-dialog-description');
  if(imgs&&vid)imgs.after(vid);
  if(p.slug==='deshora')return;
  dlg.classList.add('ab-tidy');
  /* línea de contexto */
  var full=p.description||'';
  if(LEAD[p.slug]&&desc)desc.textContent=LEAD[p.slug];
  /* pieza principal: video antes que las imágenes */
  if(imgs&&vid){if(VIDEO_FIRST[p.slug]&&vid.children.length)imgs.before(vid);else imgs.after(vid)}
  /* LOOM: la lata en 360 abre el caso */
  if(p.slug===LOOM&&imgs){var f=document.createElement('figure');f.className='ab-lead-media';
    f.innerHTML='<video src="assets/loom-360.mp4" poster="assets/loom-360-poster.jpg" muted loop playsinline autoplay preload="auto" controls width="1762" height="1350" aria-label="La lata de LOOM girando 360 grados"></video><figcaption>La lata en 360 · video sin sonido</figcaption>';
    imgs.before(f);var v=f.querySelector('video');v.play&&v.play().catch(function(){})}
  /* selección: el resto de las aplicaciones, en un desplegable */
  var max=MAX_IMGS[p.slug];
  if(max&&imgs){var figs=[].slice.call(imgs.children);if(figs.length>max+1){var m=proc('Ver más aplicaciones ('+(figs.length-max)+')');m.classList.add('ab-more-imgs');
    var box=document.createElement('div');box.className='ab-more-grid';figs.slice(max).forEach(function(x){box.append(x)});m.querySelector('.ab-proc-in').append(box);imgs.after(m)}}
  /* proceso y concepto: después de las piezas */
  var cp=dlg.querySelector('.cp-dialog');
  if(cp){var d=proc('Ver proceso y concepto'),inner=d.querySelector('.ab-proc-in');
    if(LEAD[p.slug]&&full){var pp=document.createElement('p');pp.className='ab-proc-lead';pp.textContent=full;inner.append(pp)}
    inner.append(cp);
    var anchor=dlg.querySelector('.project-pager')||dlg.querySelector('#project-source');
    if(anchor)anchor.before(d);else (vid||imgs).after(d)}
}
document.addEventListener('DOMContentLoaded',function(){var dlg=document.getElementById('project-dialog');if(dlg)dlg.addEventListener('close',function(){dlg.querySelectorAll('.ab-lead-media video').forEach(function(v){try{v.pause()}catch(e){}})})});

/* ——— BioFeria: primero la campaña, la investigación al final ——— */
(function(){var s=document.getElementById('bioferia');if(!s)return;var cp=s.querySelector('.cp'),cm=document.getElementById('cm-bioferia');if(!cp||!cm)return;
  var d=proc('Ver proceso: reto, público, investigación e idea');d.querySelector('.ab-proc-in').append(cp);cm.after(d)})();

/* ——— La Bella Época: contenido y producto primero, identidad al final ——— */
(function(){var s=document.getElementById('la-bella-epoca');if(!s)return;
  var hero=s.querySelector('.bv-hero'),cm=s.querySelector('.bv-cm'),blocks=[].slice.call(s.querySelectorAll(':scope > .bv-block'));
  if(!hero||!cm)return;
  hero.after(cm);
  var web=blocks.filter(function(b){return b.querySelector('.bv-web-slot')})[0];
  var ident=blocks.filter(function(b){return b!==web});
  if(web)cm.after(web);
  /* historias: una selección visible (los teléfonos) y el resto en un desplegable */
  var ring=cm.querySelector('.ring');
  if(ring){var h=ring.previousElementSibling,dd=proc('Ver todas las historias');dd.classList.add('ab-proc-tight');
    if(h&&h.matches('h4'))dd.querySelector('summary span').textContent='Ver todas las historias';
    dd.querySelector('.ab-proc-in').append(ring);if(h&&h.matches('h4'))h.remove();
    var posts=cm.querySelector('.cmx-posts');(posts||cm.querySelector('#caso-bella')||cm).after(dd)}
  if(ident.length){var wrap=document.createElement('div');wrap.className='section bv-block ab-bv-ident';
    var di=proc('Ver la identidad: logotipo, paleta, tipografía y piezas');ident.forEach(function(b){di.querySelector('.ab-proc-in').append(b)});
    wrap.append(di);(web||cm).after(wrap)}
})();

/* ——— Volaré: piezas primero, sistema y concepto al final; menos repeticiones ——— */
(function(){var v=document.getElementById('volare');if(!v)return;
  var merch=document.getElementById('vl-merch'),end=v.querySelector('.vl-end');
  var sys=['vl-reto','vl-logo','vl-paleta'].map(function(id){return document.getElementById(id)}).filter(Boolean);
  if(merch&&sys.length){var d=proc('Ver proceso y concepto: contexto, logotipo y paleta');d.classList.add('ab-proc-vl');sys.forEach(function(x){d.querySelector('.ab-proc-in').append(x)});
    var w=document.createElement('section');w.className='vl-sec ab-vl-proc';w.append(d);(end||merch).before(w)}
  function more(items,keep,label,after){if(items.length<=keep)return;items.slice(keep).forEach(function(x){x.classList.add('ab-hide')});
    var b=document.createElement('button');b.type='button';b.className='ab-more-btn';b.textContent=label+' ('+(items.length-keep)+')';
    b.addEventListener('click',function(){items.forEach(function(x){x.classList.remove('ab-hide')});b.remove();try{window.dispatchEvent(new Event('resize'));window.ScrollTrigger&&ScrollTrigger.refresh()}catch(e){}});
    after(b)}
  var track=v.querySelector('#vl-papeleria .vl-hs-track');
  if(track){var it=[].slice.call(track.querySelectorAll('.vl-hs-item'));more(it,6,'Ver más papelería',function(b){b.classList.add('ab-more-hs');track.append(b)})}
  var mg=merch&&merch.querySelector('.mx-grid');
  if(mg){var tiles=[].slice.call(mg.children);more(tiles,8,'Ver más aplicaciones',function(b){mg.after(b);
    /* al filtrar se muestran todas las piezas de esa categoría */
    merch.querySelectorAll('.mx-filters button').forEach(function(f){f.addEventListener('click',function(){if(b.isConnected)b.click()})})})}
  setTimeout(function(){try{window.dispatchEvent(new Event('resize'));window.ScrollTrigger&&ScrollTrigger.refresh()}catch(e){}},300);
})();
})();
