(function(){
var root=document.documentElement,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function off(){return reduced||root.classList.contains('motion-off')}

/* ---------- Menú de tres barritas ---------- */
var header=document.querySelector('.ab-header'),btn=header.querySelector('.menu-btn'),menu=document.getElementById('site-menu');
function setMenu(open){header.classList.toggle('menu-open',open);btn.setAttribute('aria-expanded',String(open));btn.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');if(open)setTimeout(function(){menu.querySelector('a').focus()},60)}
btn.addEventListener('click',function(){setMenu(!header.classList.contains('menu-open'))});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&header.classList.contains('menu-open')){setMenu(false);btn.focus()}});
document.addEventListener('click',function(e){if(header.classList.contains('menu-open')&&!header.contains(e.target))setMenu(false)});

/* ---------- Secciones: cada ítem del menú muestra su parte del sitio ---------- */
var VIEW={'inicio':'home','archivo':'home','trabajos':'home','posters':'home','cd':'home','logos':'home','community-manager':'cm','community-management':'cm','caso-bella':'bella','cm-bioferia':'bioferia','bioferia':'bioferia','motion-graphics':'motion','edicion-de-video':'video','la-bella-epoca':'bella','sobre-mi':'about','contacto':'about','volare':'volare','vl-redes':'volare'};
var TOPS={'community-manager':1,'community-management':1,'motion-graphics':1,'edicion-de-video':1,'la-bella-epoca':1,'bioferia':1,'sobre-mi':1,'inicio':1,'volare':1};
function refresh(){setTimeout(function(){try{window.ScrollTrigger&&ScrollTrigger.refresh();window.__lenis&&window.__lenis.resize&&window.__lenis.resize()}catch(e){}},60)}
function scrollToY(y,instant){var l=window.__lenis;if(l&&!off()){try{l.scrollTo(y,{immediate:!!instant,offset:0});return}catch(e){}}window.scrollTo({top:y,behavior:instant?'auto':'smooth'})}
function go(hash,instant){
  var id=(hash||'').replace('#','')||'inicio',v=VIEW[id]||'home',changed=root.dataset.view!==v;
  root.dataset.view=v;setMenu(false);
  menu.querySelectorAll('a[href^="#"]').forEach(function(a){var t=a.getAttribute('href').slice(1);a.classList.toggle('current',VIEW[t]===v&&(v!=='home'||t==='trabajos'))});
  if(changed){refresh();scrollToY(0,true)}
  var el=document.getElementById(id);
  if(TOPS[id]){if(!changed)scrollToY(0,instant);return}
  if(el)setTimeout(function(){var y=el.getBoundingClientRect().top+window.scrollY-80;scrollToY(Math.max(0,y),changed||instant)},changed?120:0);
}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var h=a.getAttribute('href');if(h.length<2||!(h.slice(1) in VIEW))return;
  e.preventDefault();e.stopPropagation();if(location.hash!==h)history.pushState(null,'',h);go(h)},true);
addEventListener('popstate',function(){go(location.hash,true)});
if(location.hash)addEventListener('load',function(){go(location.hash,true)});

/* ---------- Trabajos: portadas prolijas + animación al filtrar ---------- */
var COVERS={'portada-cd-enemies-to-lovers':'assets/cover-enemies.webp','redes-sociales':'assets/cover-tsactive.webp','diseno-uxui':'assets/cover-futbol.webp','valentino-pefume-personal-proyect':'assets/cover-valentino.webp','infografia-futurista':'assets/cover-futurista.webp','branding-volare-1':'assets/cover-volare-card.jpg','infografia-emocianal':'assets/cover-emocional.webp','bella-epoca-web':'assets/cover-bella-web.webp'};
if(window.PORTFOLIO_PROJECTS||typeof PORTFOLIO_PROJECTS!=='undefined'){var TAGS={'portada-cd-enemies-to-lovers':['Video y motion'],'branding-volare-1':['Video y motion'],'blur-heladeria':['Video y motion']};PORTFOLIO_PROJECTS.forEach(function(p){if(COVERS[p.slug])p.cover=COVERS[p.slug];if(TAGS[p.slug])p.tags=TAGS[p.slug];if(p.slug==='branding-volare-1')p.title='VOLARE'});}
var grid=document.getElementById('portfolio-grid');
function stagger(){if(!grid)return;[].forEach.call(grid.children,function(c,i){c.style.setProperty('--i',i);c.style.setProperty('--r',(i%2?1.5:-1.5)+'deg');
  var h=c.querySelector('h3');if(false){var im=c.querySelector('.portfolio-cover img');if(im){var v=document.createElement('video');v.className='pf-cover-video auto-cover';v.src='assets/volare-logo-animado.mp4';v.poster='assets/volare-logo-animado.jpg';v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('aria-hidden','true');v.preload='metadata';if(!off()){v.autoplay=true}im.replaceWith(v)}}})}
if(grid){new MutationObserver(stagger).observe(grid,{childList:true});try{renderPortfolio('Todos')}catch(e){}stagger()}
document.querySelectorAll('.portfolio-filters button').forEach(function(b){b.addEventListener('click',function(){b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')})});

/* contador del botón «Ver los N proyectos» */
var cnt=document.querySelector('[data-count-projects]');if(cnt&&grid){cnt.firstChild.nodeValue='Ver los '+grid.children.length+' proyectos '}
/* ---------- Teléfono con secuencia de historias ---------- */
document.querySelectorAll('.phone-s').forEach(function(ph){var imgs=[].slice.call(ph.querySelectorAll('.phone-x-screen>img')),bars=[].slice.call(ph.querySelectorAll('.phone-x-bars b')),k=0,t=0,vis=false,last=performance.now(),DUR=3500;
  function show(i){k=(i+imgs.length)%imgs.length;t=0;imgs.forEach(function(im,j){im.classList.toggle('on',j===k);if(j===k&&im.loading==='lazy')im.loading='eager'});bars.forEach(function(b,j){b.style.width=j<k?'100%':'0'})}
  function tick(now){var dt=now-last;last=now;if(vis&&!off()){t+=dt;bars[k].style.width=Math.min(100,t/DUR*100)+'%';if(t>=DUR)show(k+1)}requestAnimationFrame(tick)}
  ph.querySelector('.prev').onclick=function(){show(k-1)};ph.querySelector('.next').onclick=function(){show(k+1)};
  new IntersectionObserver(function(es){vis=es[0].isIntersecting},{threshold:.4}).observe(ph);show(0);requestAnimationFrame(tick)});
/* ---------- Lightbox ---------- */
var lb=document.getElementById('ab-lightbox'),list=[],idx=0,back=null;
function show(i){idx=(i+list.length)%list.length;var it=list[idx],im=lb.querySelector('img');im.src=it.src;im.alt=it.cap;lb.querySelector('p').textContent=it.cap+'  ·  '+(idx+1)+'/'+list.length}
function openLb(items,i){back=document.activeElement;list=items;show(i);if(!lb.open)lb.showModal()}
lb.querySelector('.lb-close').onclick=function(){lb.close()};lb.querySelector('.lb-prev').onclick=function(){show(idx-1)};lb.querySelector('.lb-next').onclick=function(){show(idx+1)};
lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});lb.addEventListener('close',function(){back&&back.focus&&back.focus()});
lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});
function bindZoom(container){var bs=[].slice.call(container.querySelectorAll('[data-zoom]')),items=bs.map(function(b){return {src:b.dataset.zoom,cap:b.dataset.cap}});
  bs.forEach(function(b,i){b.addEventListener('click',function(e){if(b.dataset.dragged==='1'){e.preventDefault();return}openLb(items,i)})})}
document.querySelectorAll('.ring,.cmx-grid-items,.vl-zgroup').forEach(bindZoom);

/* ---------- Anillo 3D de historias ---------- */
document.querySelectorAll('.ring').forEach(function(ring){
  var view=ring.querySelector('.ring-view'),track=ring.querySelector('.ring-track'),items=[].slice.call(ring.querySelectorAll('.ring-item')),n=items.length,step=360/n,angle=0,target=null,R=0,vel=0,drag=null,visible=false,last=performance.now();
  function layout(){var w=items[0].offsetWidth;R=Math.round((w/2)/Math.tan(Math.PI/n)*1.12);items.forEach(function(it,i){it.style.transform='rotateY('+(i*step)+'deg) translateZ('+R+'px)'})}
  function paint(){track.style.transform='translateZ('+(-R)+'px) rotateY('+angle+'deg)'}
  function tick(now){var dt=Math.min(64,now-last);last=now;
    if(visible&&!drag){if(target!==null){var d=target-angle;angle+=d*.12;if(Math.abs(d)<.05){angle=target;target=null}}else if(Math.abs(vel)>.01){angle+=vel;vel*=.94}else if(!off()){angle-=dt*.012}paint()}
    requestAnimationFrame(tick)}
  view.addEventListener('pointerdown',function(e){drag={x:e.clientX,a:angle,moved:false};target=null;vel=0;view.setPointerCapture(e.pointerId)});
  view.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x;if(Math.abs(dx)>6)drag.moved=true;var na=drag.a+dx*.25;vel=na-angle;angle=na;paint()});
  function end(e){if(!drag)return;var moved=drag.moved;items.forEach(function(it){it.dataset.dragged=moved?'1':''});setTimeout(function(){items.forEach(function(it){it.dataset.dragged=''})},60);drag=null}
  view.addEventListener('pointerup',end);view.addEventListener('pointercancel',end);
  function snap(dir){var base=target===null?angle:target;target=Math.round(base/step)*step+dir*step}
  ring.querySelector('.ring-prev').onclick=function(){snap(1)};ring.querySelector('.ring-next').onclick=function(){snap(-1)};
  ring.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){snap(1);e.preventDefault()}if(e.key==='ArrowRight'){snap(-1);e.preventDefault()}});
  new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible){layout();paint()}},{threshold:0}).observe(ring);
  addEventListener('resize',function(){layout();paint()});layout();paint();requestAnimationFrame(tick);
});

/* ---------- Teléfono con reels ---------- */
document.querySelectorAll('.phone-x:not(.phone-s)').forEach(function(ph){
  var vids=[].slice.call(ph.querySelectorAll('video')),bars=[].slice.call(ph.querySelectorAll('.phone-x-bars b')),k=0,visible=false,sound=ph.querySelector('.phone-x-sound'),muted=true;
  function setSound(){sound.innerHTML=muted?'Activar sonido':'Silenciar';sound.setAttribute('aria-label',muted?'Activar sonido':'Silenciar');vids.forEach(function(v){v.muted=muted})}
  function activate(i,play){vids.forEach(function(v,j){v.classList.toggle('on',j===i);if(j!==i){v.pause();try{v.currentTime=0}catch(e){}}});bars.forEach(function(b,j){b.style.width=j<i?'100%':'0'});k=i;if(play)run()}
  function run(){var v=vids[k];if(v.preload==='none')v.preload='auto';v.play().catch(function(){})}
  vids.forEach(function(v,j){v.addEventListener('timeupdate',function(){if(j===k&&v.duration)bars[j].style.width=(v.currentTime/v.duration*100)+'%'});v.addEventListener('ended',function(){activate((j+1)%vids.length,true)})});
  ph.querySelector('.phone-x-hit.prev').onclick=function(){activate((k-1+vids.length)%vids.length,true)};
  ph.querySelector('.phone-x-hit.next').onclick=function(){activate((k+1)%vids.length,true)};
  sound.onclick=function(){muted=!muted;setSound();if(!muted)run()};
  new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible&&(!off()||!muted))run();else vids[k].pause()},{threshold:.4}).observe(ph);
  setSound();activate(0,false);
});

/* ---------- Videos de presentación en loop (solo cuando se ven) ---------- */
var loops=[].slice.call(document.querySelectorAll('video.auto-loop'));
function syncLoop(v){if(v._vis&&!off()){if(v.preload==='none')v.preload='auto';v.play().catch(function(){})}else v.pause();v.controls=off()}
var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target._vis=e.isIntersecting;syncLoop(e.target)})},{threshold:.3});
loops.forEach(function(v){io.observe(v);v.addEventListener('click',function(){v.paused?v.play().catch(function(){}):v.pause()})});
new MutationObserver(function(){loops.forEach(syncLoop)}).observe(root,{attributes:true,attributeFilter:['class']});

/* ---------- Un solo video con sonido a la vez ---------- */
document.addEventListener('play',function(e){var v=e.target;if(!(v instanceof HTMLVideoElement)||v.muted)return;document.querySelectorAll('video').forEach(function(o){if(o!==v&&!o.muted&&!o.paused)o.pause()})},true);

/* ---------- La Bella Época: la tienda web vive en su página de branding ---------- */
var slot=document.querySelector('.bv-web-slot'),ws=document.querySelector('.legacy-case .web-section');if(slot&&ws){slot.appendChild(ws)}
var lbB=document.getElementById('logo-bella');if(lbB)lbB.onclick=function(){history.pushState(null,'','#la-bella-epoca');go('#la-bella-epoca')};
new MutationObserver(function(){if(root.dataset.view==='bella')setTimeout(function(){dispatchEvent(new Event('resize'))},80)}).observe(root,{attributes:true,attributeFilter:['data-view']});
/* ---------- Casos de estudio en el visor de cada proyecto ---------- */
if(window.AB_CASES&&typeof openPortfolio==='function'){var _op=openPortfolio;openPortfolio=function(i){_op(i);try{var p=PORTFOLIO_PROJECTS[i],c=AB_CASES[p.slug],box=document.querySelector('.project-dialog-copy'),old=box.querySelector('.case');if(old)old.remove();if(!c)return;
  var d=document.createElement('div');d.className='case case-dialog';Object.keys(AB_LABELS).forEach(function(k){if(!c[k])return;var it=document.createElement('div');it.className='case-item';var h=document.createElement('h4');h.textContent=AB_LABELS[k];var t=document.createElement('p');t.textContent=c[k];it.append(h,t);d.append(it)});
  if(c.motto){var mq=document.createElement('div');mq.className='case-motto';var tr=document.createElement('div');tr.className='case-motto-track';var txt=c.motto.concat(c.motto).map(function(w){return '<span>'+w+'</span>'}).join('<b>✦</b>');tr.innerHTML=txt+'<b>✦</b>'+txt;mq.append(tr);d.prepend(mq)}
  box.append(d)}catch(e){}}}
/* ---------- Botones que abren un proyecto ---------- */
document.querySelectorAll('[data-open-project]').forEach(function(b){b.addEventListener('click',function(){var i=PORTFOLIO_PROJECTS.findIndex(function(p){return p.slug===b.dataset.openProject});if(i>-1)openPortfolio(i)})});
})();

/* ---------- Cursor animado: sigue al mouse, crece sobre lo clickeable y suelta chispas al tocar ---------- */
(function(){
if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
var root=document.documentElement;root.classList.add('cur-on');
function mk(c,t){var e=document.createElement('div');e.className=c;if(t)e.textContent=t;document.body.appendChild(e);return e}
var dot=mk('cur-dot'),ring=mk('cur-ring'),label=mk('cur-label');
var COLS=['#ff3ea5','#f4f4f6','#ff8fd0','#c9c9cf'];
var mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my,last=0,shown=true;
addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;dot.style.transform='translate('+mx+'px,'+my+'px)';
  if(!shown){shown=true;dot.style.opacity=ring.style.opacity=1}
  var now=performance.now();if(!reduced&&!root.classList.contains('motion-off')&&now-last>28){last=now;trail(mx,my)}},{passive:true});
document.addEventListener('mouseleave',function(){shown=false;dot.style.opacity=ring.style.opacity=0});
(function loop(){rx+=(mx-rx)*.18;ry+=(my-ry)*.18;ring.style.transform='translate('+rx+'px,'+ry+'px)';label.style.transform='translate('+rx+'px,'+ry+'px)';requestAnimationFrame(loop)})();
function trail(x,y){var t=document.createElement('div');t.className='cur-trail';t.style.background=COLS[Math.random()*2|0];document.body.appendChild(t);
  t.animate([{transform:'translate('+x+'px,'+y+'px) scale(1)',opacity:.7},{transform:'translate('+(x+(Math.random()-.5)*14)+'px,'+(y+10)+'px) scale(0)',opacity:0}],{duration:520,easing:'ease-out'}).onfinish=function(){t.remove()}}
var MEDIA='.portfolio-card,.fx-card,.cmi-card,.mx-tile,.vl-zoom,.vl-poster,.vl-acid-card,.grid-item,.interactive-logo,[data-zoom],.case-card,video';
var LINK='a,button,[role=button],label,select,summary';
document.addEventListener('mouseover',function(e){var t=e.target;
  var m=t.closest&&t.closest(MEDIA),l=t.closest&&t.closest(LINK);
  ring.classList.toggle('is-media',!!m);ring.classList.toggle('is-link',!m&&!!l);
  label.classList.toggle('on',!!m);label.textContent=m&&m.tagName==='VIDEO'?'Play':'Ver'});
addEventListener('mousedown',function(e){ring.classList.add('is-down');if(reduced||root.classList.contains('motion-off'))return;burst(e.clientX,e.clientY)});
addEventListener('mouseup',function(){ring.classList.remove('is-down')});
function burst(x,y){var G=['✦','✧','●','✦','★'];
  for(var i=0;i<10;i++){var s=document.createElement('span');s.className='cur-spark';s.textContent=G[i%G.length];s.style.color=COLS[i%COLS.length];s.style.fontSize=(10+Math.random()*12)+'px';document.body.appendChild(s);
    var a=Math.PI*2*i/10+Math.random()*.4,d=40+Math.random()*50;
    s.animate([{transform:'translate('+x+'px,'+y+'px) translate(-50%,-50%) scale(.3) rotate(0deg)',opacity:1},{transform:'translate('+(x+Math.cos(a)*d)+'px,'+(y+Math.sin(a)*d)+'px) translate(-50%,-50%) scale(1) rotate('+(Math.random()*180)+'deg)',opacity:0}],{duration:650+Math.random()*250,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=function(){this.effect.target.remove()}}
  var r=document.createElement('div');r.className='cur-trail';r.style.cssText+='width:10px;height:10px;margin:-5px 0 0 -5px;border:2px solid #ff3ea5;background:transparent';document.body.appendChild(r);
  r.animate([{transform:'translate('+x+'px,'+y+'px) scale(1)',opacity:1},{transform:'translate('+x+'px,'+y+'px) scale(7)',opacity:0}],{duration:600,easing:'ease-out'}).onfinish=function(){r.remove()}}
})();

/* ---------- Rubros: las fotos de cada rubro van pasando y Diseño gráfico abre Trabajos filtrado ---------- */
(function(){
var cards=[].slice.call(document.querySelectorAll('.rb-card'));if(!cards.length)return;
cards.forEach(function(c,ci){var ims=[].slice.call(c.querySelectorAll('.rb-media img'));if(ims.length<2)return;var k=0;
  setInterval(function(){if(document.documentElement.classList.contains('motion-off'))return;var r=c.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
    ims[k].classList.remove('on');k=(k+1)%ims.length;ims[k].classList.add('on')},2200+ci*250)});
window.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-filter-go]');if(!a)return;(function(){var f=a.dataset.filterGo;
  setTimeout(function(){var b=[].slice.call(document.querySelectorAll('.portfolio-filters button')).find(function(x){return x.textContent.trim()===f});if(b)b.click()},250)})()},true);
})();
