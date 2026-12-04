/* DESHORA · caso de proyecto.
   Se suma a PORTFOLIO_PROJECTS y usa el mismo visor (#project-dialog) que el resto de los proyectos.
   Para editar textos, cambiá el HTML de CASE más abajo. */
(function(){
if(typeof PORTFOLIO_PROJECTS==='undefined')return;
var SLUG='deshora',A='assets/';

if(!PORTFOLIO_PROJECTS.some(function(p){return p.slug===SLUG})){
  PORTFOLIO_PROJECTS.push({slug:SLUG,title:'DESHORA',category:'Identidad visual · Packaging · Video con IA',source:'',
    description:'El bajón no tiene horario.',
    cover:A+'deshora-cover.webp',
    images:[{src:A+'deshora-caja.webp',alt:'Caja de cereales DESHORA'}],embeds:[]});
}

function img(name,alt,w,h,cls){
  return '<img src="'+A+name+'.webp" srcset="'+A+name+'-800.webp 800w, '+A+name+'.webp 1600w" sizes="(max-width: 700px) 92vw, 540px" width="'+w+'" height="'+h+'" alt="'+alt+'" loading="lazy" decoding="async"'+(cls?' class="'+cls+'"':'')+'>';
}
function player(src,poster,label,ratio,w,h){
  return '<div class="dsh-player" style="aspect-ratio:'+ratio+'">'+
    '<video controls playsinline preload="none" poster="'+A+poster+'" width="'+w+'" height="'+h+'" aria-label="'+label+'"><source src="'+A+src+'" type="video/mp4"></video>'+
    '<button type="button" class="dsh-play" aria-label="Reproducir: '+label+'"><span class="dsh-play-ico" aria-hidden="true">▶</span><span class="dsh-play-txt">'+label+'</span></button></div>';
}

var CASE=''+
'<div class="dsh">'+

/* 1 + 2 · Video principal e introducción */
'<section class="dsh-open">'+
  '<figure class="dsh-main">'+player('deshora-armado.mp4','deshora-armado-poster.jpg','Armado y apertura de la caja','9 / 16',1080,1920)+
  '<figcaption>Armado y apertura · 10 s · con sonido</figcaption></figure>'+
  '<div class="dsh-intro">'+
    '<p class="dsh-kicker">01 · El proyecto</p>'+
    '<h3 class="dsh-h"><span class="x-top">Cereales para</span> <span class="x-script">cualquier hora</span></h3>'+
    '<dl class="dsh-facts">'+
      '<div><dt>Concepto</dt><dd>DESHORA es una marca conceptual de cereales de maíz sabor miel para el hambre que aparece fuera de horario. Todo parte de una frase: <b>el bajón no tiene horario</b>.</dd></div>'+
      '<div><dt>Público</dt><dd>Gente joven que come cuando pinta: en la previa, a las 4 de la mañana frente a la heladera o en un desayuno que llega tarde.</dd></div>'+
      '<div><dt>Mi rol</dt><dd>Desarrollé la identidad visual, diseñé el packaging y planteé la campaña. Produje imágenes y videos con IA a partir de ese diseño y controlé cada resultado para que respete logo, textos, colores y proporciones.</dd></div>'+
    '</dl>'+
    '<ul class="dsh-chips" aria-label="Recursos de la identidad"><li>Logotipo D3SHORA</li><li>La hora como titular</li><li>Verde ácido, amarillo y fucsia</li><li>Astronauta y cereales estrella</li></ul>'+
  '</div>'+
'</section>'+

/* 3 · Packaging */
'<section class="dsh-sec">'+
  '<div class="dsh-head"><p class="dsh-kicker">02 · Packaging</p><h3 class="dsh-h"><span class="x-top">Una caja</span> <span class="x-script">para mirar</span></h3>'+
  '<p>Caja de 210 g. El frente presenta la marca y el horario 04:20; un lateral explica el ritual —servir, disfrutar, repetir—; el dorso propone un laberinto de 03:47 a 06:17, y el otro lateral reúne la información nutricional, ficticia y señalada como tal.</p></div>'+
  '<div class="dsh-pack">'+
    '<figure class="dsh-card">'+img('deshora-caja','Caja de DESHORA armada y abierta, con cereales estrella saliendo hacia arriba',1600,2000)+'<figcaption><b>Caja armada</b> Frente y lateral de información.</figcaption></figure>'+
    '<figure class="dsh-card">'+img('deshora-desplegado','Desplegado completo de la caja DESHORA: frente, laterales, dorso y solapas',1600,2000)+'<figcaption><b>Desplegado</b> Frente, laterales, dorso, solapas y código de barras. <a href="'+A+'deshora-desplegado.webp" target="_blank" rel="noopener">Ver en alta resolución</a></figcaption></figure>'+
    '<figure class="dsh-card dsh-face"><img src="'+A+'deshora-frente.webp" width="1100" height="1519" alt="Frente de la caja: logotipo D3SHORA, astronauta y horario 04:20" loading="lazy" decoding="async"><figcaption><b>Frente</b> Detalle del desplegado.</figcaption></figure>'+
    '<figure class="dsh-card dsh-face"><img src="'+A+'deshora-dorso.webp" width="1100" height="1541" alt="Dorso de la caja: laberinto entre las 03:47 y las 06:17 con una nave espacial" loading="lazy" decoding="async"><figcaption><b>Dorso</b> Laberinto «el bajón no tiene horario».</figcaption></figure>'+
  '</div>'+
'</section>'+

/* 4 · Video 360 */
'<section class="dsh-sec dsh-spin">'+
  '<figure class="dsh-spin-media">'+player('deshora-360.mp4','deshora-360-poster.jpg','Giro 360 de la caja','4 / 5',1080,1350)+'<figcaption>Giro 360 · 7 s · con sonido</figcaption></figure>'+
  '<div class="dsh-spin-copy"><p class="dsh-kicker">03 · Video 360</p><h3 class="dsh-h"><span class="x-top">Todas</span> <span class="x-script">sus caras</span></h3>'+
  '<p>La caja gira completa para mostrar que el diseño se sostiene en cada cara: frente, lateral del ritual, dorso con el laberinto y lateral de información.</p></div>'+
'</section>'+

/* 5 · Campaña visual */
'<section class="dsh-sec">'+
  '<div class="dsh-head"><p class="dsh-kicker">04 · Campaña visual</p><h3 class="dsh-h"><span class="x-top">Tres escenas,</span> <span class="x-script">tres horarios</span></h3>'+
  '<p>Cada publicación ubica el producto en un momento distinto del bajón y repite los mismos recursos de la caja: el logotipo, la hora como titular y la paleta.</p></div>'+
  '<div class="dsh-posts" tabindex="0" aria-label="Publicaciones de la campaña. En el celular, deslizá para ver más.">'+
    '<figure class="dsh-card">'+img('deshora-post-4am','Publicación «4 AM · Bajón»: una chica come cereales DESHORA directo de la caja frente a la heladera abierta',1600,2000)+'<figcaption><b>4 AM · Bajón</b> La heladera abierta de madrugada.</figcaption></figure>'+
    '<figure class="dsh-card">'+img('deshora-post-mesa','Publicación con la caja DESHORA en una mesa con cartas, copas y un bowl de cereales, con stickers de 04:20 y del astronauta',1600,2000)+'<figcaption><b>04:20 · La previa</b> Cartas, copas y stickers de la marca.</figcaption></figure>'+
    '<figure class="dsh-card">'+img('deshora-post-buen-dia','Publicación «Buen día, creo · 9:50 AM»: alguien resuelve el laberinto del dorso de la caja durante el desayuno',1600,2000)+'<figcaption><b>Buen día, creo · 9:50 AM</b> El dorso de la caja en uso.</figcaption></figure>'+
  '</div>'+
'</section>'+

/* 6 · Proceso con IA */
'<section class="dsh-sec">'+
  '<div class="dsh-head"><p class="dsh-kicker">05 · Proceso con IA</p><h3 class="dsh-h"><span class="x-top">Diseño primero,</span> <span class="x-script">IA después</span></h3></div>'+
  '<ol class="dsh-steps">'+
    '<li><b>Diseño</b><p>Logotipo, paleta, sistema de horarios y diseño de cada cara del desplegado. Es la base que después tiene que respetar todo lo demás.</p></li>'+
    '<li><b>Producción con IA</b><p>A partir del packaging, imágenes de campaña con la caja en contexto y videos de armado, apertura y giro.</p></li>'+
    '<li><b>Control y edición</b><p>Comparación de cada resultado con el diseño original, textos de campaña sobre las imágenes y exportación en 4:5 y 9:16.</p></li>'+
  '</ol>'+
  '<div class="dsh-who">'+
    '<div><h4>Diseñado por mí</h4><p>Identidad visual, logotipo D3SHORA, paleta, sistema de horarios, packaging y desplegado, concepto y textos de campaña.</p></div>'+
    '<div><h4>Producido con IA</h4><p>Escenas de la campaña, la caja en contexto y los videos de armado, apertura y giro 360.</p></div>'+
    '<div><h4>Edición final</h4><p>Selección de resultados, textos sobre las imágenes y exportación de las piezas para redes.</p></div>'+
  '</div>'+
  '<div class="dsh-fix">'+
    '<div class="dsh-fix-copy"><h4>Una corrección entre versiones</h4><p>Del armado hay una versión previa y una final. En la previa, los cereales quedan dispersos por toda la escena; en la final salen desde la caja abierta, el fondo es más oscuro y la caja queda en el centro del cierre. El giro 360 también se reexportó: pasó de 9:16 a 4:5, el formato de las publicaciones.</p></div>'+
    '<figure><img src="'+A+'deshora-version-previa.jpg" width="540" height="960" alt="Cierre de la versión previa del video: cereales dispersos sobre un fondo azul" loading="lazy" decoding="async"><figcaption>Versión previa</figcaption></figure>'+
    '<figure><img src="'+A+'deshora-version-final.jpg" width="540" height="960" alt="Cierre de la versión final: la caja abierta y los cereales saliendo hacia arriba" loading="lazy" decoding="async"><figcaption>Versión final</figcaption></figure>'+
  '</div>'+
'</section>'+
'</div>';

function pauseAll(root,except){root.querySelectorAll('video').forEach(function(v){if(v!==except){try{v.pause()}catch(e){}}})}

function mount(){
  var dlg=document.getElementById('project-dialog'),box=document.getElementById('project-dialog-images');
  if(!dlg||!box)return;
  dlg.classList.add('is-deshora');
  var ctx=dlg.querySelector('.project-context');if(ctx)ctx.textContent='Proyecto conceptual · Marca ficticia';
  box.innerHTML=CASE;
  box.querySelectorAll('.dsh-player').forEach(function(pl){
    var v=pl.querySelector('video'),b=pl.querySelector('.dsh-play');
    b.addEventListener('click',function(){pl.classList.add('is-on');v.play().catch(function(){})});
    v.addEventListener('play',function(){pl.classList.add('is-on');pauseAll(dlg,v)});
  });
}

if(typeof openPortfolio==='function'){
  var _op=openPortfolio;
  openPortfolio=window.openPortfolio=function(i){
    var dlg=document.getElementById('project-dialog');
    if(dlg){pauseAll(dlg);dlg.classList.remove('is-deshora')}
    var r=_op.apply(this,arguments);
    var p=PORTFOLIO_PROJECTS[i];
    if(p&&p.slug===SLUG)mount();
    return r};
}

document.addEventListener('DOMContentLoaded',function(){
  var dlg=document.getElementById('project-dialog');
  if(dlg)dlg.addEventListener('close',function(){pauseAll(dlg);dlg.classList.remove('is-deshora')});
});

/* Enlace directo: …/#deshora abre el caso */
window.abOpenDeshora=function(){var i=PORTFOLIO_PROJECTS.findIndex(function(p){return p.slug===SLUG});if(i>=0)window.openPortfolio(i)};
function fromHash(){if(location.hash==='#deshora')setTimeout(window.abOpenDeshora,300)}
window.addEventListener('load',fromHash);
window.addEventListener('hashchange',fromHash);
})();
