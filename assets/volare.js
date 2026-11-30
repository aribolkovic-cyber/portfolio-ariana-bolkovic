/* VOLARÉ: página de identidad visual */
(function(){
document.querySelectorAll('.vl-cmi').forEach(function(box){var ps=[].slice.call(box.querySelectorAll('.vl-post')),bs=[].slice.call(box.querySelectorAll('.vl-cmi-bars b')),k=0,vis=false;
  function show(){ps.forEach(function(p,j){p.classList.toggle('on',j===k)});bs.forEach(function(b,j){b.className=j<k?'done':(j===k?'run':'')})}
  show();new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(box);
  setInterval(function(){if(!vis)return;k=(k+1)%ps.length;show()},2800)});
var view=document.getElementById('volare');if(!view)return;
var root=document.documentElement;
function off(){return matchMedia('(prefers-reduced-motion: reduce)').matches||root.classList.contains('motion-off')}

/* el proyecto VOLARE abre su página en vez del diálogo */
function goVolare(){var d=document.getElementById('project-dialog');try{if(d&&d.open)d.close()}catch(e){}
  var a=document.createElement('a');a.href='#volare';a.style.display='none';document.body.appendChild(a);a.click();a.remove()}
if(typeof openPortfolio==='function'&&typeof PORTFOLIO_PROJECTS!=='undefined'){var _op=openPortfolio;
  openPortfolio=function(i){var p=PORTFOLIO_PROJECTS[i];if(p&&p.slug==='branding-volare-1'){goVolare();return}return _op.apply(this,arguments)}}


/* papelería: el scroll vertical mueve las piezas en horizontal */
var hsNative=matchMedia('(pointer:coarse), (max-width:900px)').matches;
if(hsNative)view.querySelectorAll('.vl-hs').forEach(function(h){h.classList.add('vl-hs-native')});
view.querySelectorAll(hsNative?'.vl-none':'.vl-hs-wrap').forEach(function(wrap){var sticky=wrap.querySelector('.vl-hs-sticky'),track=wrap.querySelector('.vl-hs-track'),bar=wrap.querySelector('.vl-hs-bar i'),items=[].slice.call(track.querySelectorAll('.vl-hs-item')),dist=0,tick=false;
  function size(){dist=Math.max(0,track.scrollWidth-sticky.clientWidth);wrap.style.height=(dist+innerHeight)+'px';update()}
  function update(){tick=false;var r=wrap.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-innerHeight)));
    track.style.transform='translate3d('+(-p*dist)+'px,0,0)';bar.style.transform='scaleX('+p+')';
    if(off())return;var cx=innerWidth/2;items.forEach(function(it){var b=it.getBoundingClientRect(),d=(b.left+b.width/2-cx)/innerWidth;it.style.transform='rotate('+(d*-5).toFixed(2)+'deg) translateY('+(Math.abs(d)*40).toFixed(1)+'px)'})}
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(update)}},{passive:true});addEventListener('resize',size);
  track.querySelectorAll('img').forEach(function(im){im.loading='eager';im.addEventListener('load',size)});size();setTimeout(size,800)});

/* merch: filtros e inclinación con el mouse */
var mxT=[].slice.call(view.querySelectorAll('.mx-tile'));
view.querySelectorAll('.mx-filters button').forEach(function(b){b.addEventListener('click',function(){var f=b.dataset.f;
  view.querySelectorAll('.mx-filters button').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});
  mxT.forEach(function(t,i){var on=f==='all'||t.dataset.cat===f;t.classList.toggle('mx-hide',!on);if(on){t.classList.remove('vl-in');setTimeout(function(){t.classList.add('vl-in')},30+i%8*40)}})})});
mxT.forEach(function(t){var im=t.querySelector('.mx-img');t.addEventListener('pointermove',function(e){if(off()||e.pointerType!=='mouse')return;var r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;im.style.transform='rotateY('+(x*22)+'deg) rotateX('+(-y*22)+'deg) scale(1.06)'});
  t.addEventListener('pointerleave',function(){im.style.transform=''})});
/* aparición al hacer scroll */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vl-in');io.unobserve(e.target)}})},{threshold:.18,rootMargin:'0px 0px -6% 0px'});
view.querySelectorAll('.vl-panel,.vl-bento .vl-fig,.mx-tile').forEach(function(el,i){el.style.transitionDelay=(el.classList.contains('vl-panel')?0:(i%4)*70)+'ms';io.observe(el)});

/* tono de voz: los verbos se encienden de a uno */
var verbs=[].slice.call(view.querySelectorAll('.vl-verbs span')),k=0;
if(verbs.length)setInterval(function(){if(off()){verbs.forEach(function(v){v.classList.add('on')});return}verbs.forEach(function(v,j){v.classList.toggle('on',j===k)});k=(k+1)%verbs.length},1100);

/* logotipo: grilla y área de resguardo */
var stage=view.querySelector('.vl-logo-stage');
view.querySelectorAll('.vl-logo-tog button').forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));stage.classList.toggle('show-'+b.dataset.l,on)})});

/* paleta: copiar HEX */
view.querySelectorAll('.vl-sw').forEach(function(b){b.addEventListener('click',function(){var t=b.querySelector('.vl-sw-copy'),hx=b.dataset.hex;
  function done(){t.textContent='¡Copiado! '+hx;b.classList.add('copied');setTimeout(function(){t.textContent='Copiar HEX';b.classList.remove('copied')},1400)}
  if(navigator.clipboard)navigator.clipboard.writeText(hx).then(done,done);else done()})});

/* afiches: inclinación 3D con el mouse */
view.querySelectorAll('.vl-poster').forEach(function(p){
  p.addEventListener('pointermove',function(e){if(off()||e.pointerType==='touch')return;var r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;p.style.transform='rotateY('+(x*16)+'deg) rotateX('+(-y*16)+'deg) scale(1.04)'});
  p.addEventListener('pointerleave',function(){p.style.transform=''})});

/* el video del logo y los de la página solo corren cuando se ven */
var vids=[].slice.call(view.querySelectorAll('video[autoplay],video.auto-loop'));
var vio=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting&&!off()){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{threshold:.1});
vids.forEach(function(v){vio.observe(v)});
})();
