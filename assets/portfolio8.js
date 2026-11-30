/* Portfolio: logotipos, stickers de Sobre mí, footer animado, cursor estrella y scroll en ventanas */
(function(){
var root=document.documentElement;
function off(){return matchMedia('(prefers-reduced-motion: reduce)').matches||root.classList.contains('motion-off')}

/* ---------- Selección de logotipos ---------- */
var LOGOS=[
 {src:'assets/media-115.webp',name:'Ariana Bolkovic',r:'Marca personal'},
 {src:'assets/lg-volare.webp',name:'VOLARÉ',r:'Agencia de diseño',href:'#volare'},
 {src:'assets/lg-bella.webp',name:'La Bella Época',r:'Marca de sweaters',href:'#la-bella-epoca'},
 {src:'assets/lg-blur.webp',name:'Blur',r:'Heladería',slug:'blur-heladeria'},
 {src:'assets/lg-palabras.webp',name:'Palabras',r:'Club de lectura',slug:'palabras-club-de-lectura'},
 {src:'assets/lg-loom.webp',name:'LOOM',r:'Bebida',slug:'loom-cherry-blur'},
 {src:'assets/media-116.webp',name:'Asiento001',r:'Revista de sillas',slug:'revista-asiento001-proyecto-experimental'},
 {src:'assets/media-113.webp',name:'Curry',r:'Marca de ropa'},
 {src:'assets/media-114.webp',name:'La Belle Époque',r:'Moda circular'},
 {src:'assets/lg-monograma.webp',name:'Monograma',r:'Versiones de color'}];
var dlg=document.createElement('dialog');dlg.id='logos-dialog';dlg.className='logos-dialog';dlg.setAttribute('aria-labelledby','lgd-title');dlg.setAttribute('data-lenis-prevent','');
dlg.innerHTML='<div class="lgd-top"><div><p class="eyebrow">DISEÑO GRÁFICO E IDENTIDAD</p><h2 id="lgd-title">Selección de logotipos</h2><p class="lgd-sub">Identidades desarrolladas entre 2024 y 2026 en el ámbito académico, personal y para clientes. Cada logo en su versión plana; si tiene caso completo, podés abrirlo.</p></div><button type="button" class="lgd-close" aria-label="Cerrar">×</button></div><div class="lgd-grid"></div>';
document.body.appendChild(dlg);
var g=dlg.querySelector('.lgd-grid');
LOGOS.forEach(function(L){var f=document.createElement('figure');f.className='lgd-item';
  f.innerHTML='<img src="'+L.src+'" alt="Logo de '+L.name+'" loading="lazy"><figcaption><b>'+L.name+'</b><span>'+L.r+'</span>'+((L.href||L.slug)?'<a href="'+(L.href||'#trabajos')+'" class="lgd-go">Ver caso <span class="ico ico-ne" aria-hidden="true"></span></a>':'')+'</figcaption>';
  var go=f.querySelector('.lgd-go');if(go)go.addEventListener('click',function(e){dlg.close();if(L.slug){e.preventDefault();var i=PORTFOLIO_PROJECTS.findIndex(function(p){return p.slug===L.slug});if(i>=0)setTimeout(function(){openPortfolio(i)},80)}},true);
  g.appendChild(f)});
dlg.querySelector('.lgd-close').onclick=function(){dlg.close()};
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
window.abOpenLogos=function(){var w=document.getElementById('logotipos');if(w){window.abTab&&abTab('diseno');w.scrollIntoView({behavior:'smooth',block:'start'})}else{dlg.showModal();dlg.scrollTop=0}};
var dp=document.querySelector('.rubro-panel[data-panel="diseno"]');
if(dp){var wall=document.createElement('div');wall.className='logo-wall';wall.id='logotipos';
  wall.innerHTML='<div class="lw-head"><p class="eyebrow">DISEÑO GRÁFICO · IDENTIDAD</p><h3 class="lw-title">Logofolio</h3><p class="lw-sub">Identidades que diseñé entre 2024 y 2026, en su versión plana. Las que tienen caso completo se abren con un clic.</p></div><div class="lw-grid"></div>';
  var lg=wall.querySelector('.lw-grid');
  LOGOS.forEach(function(L,i){var has=!!(L.href||L.slug),el=document.createElement(has?'a':'figure');el.className='lw-item'+(has?' has-case':'');el.style.setProperty('--i',i);
    if(has){el.href=L.href||'#trabajos';el.setAttribute('aria-label','Ver caso: '+L.name)}
    el.innerHTML='<div class="lw-img"><img src="'+L.src+'" alt="Logo de '+L.name+'" loading="lazy"></div><div class="lw-cap"><b>'+L.name+'</b><span>'+L.r+'</span>'+(has?'<i class="lw-go">Ver caso ↗</i>':'')+'</div>';
    if(L.slug)el.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var k=PORTFOLIO_PROJECTS.findIndex(function(p){return p.slug===L.slug});if(k>=0)openPortfolio(k)},true);
    lg.appendChild(el)});
  dp.appendChild(wall);
  var iol=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('lw-in');iol.unobserve(e.target)}})},{threshold:.15});
  [].forEach.call(lg.children,function(c){iol.observe(c)});
  lg.addEventListener('pointermove',function(e){var it=e.target.closest&&e.target.closest('.lw-item');if(!it||off())return;var r=it.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    it.style.setProperty('--rx',(-y*8)+'deg');it.style.setProperty('--ry',(x*10)+'deg');it.style.setProperty('--mx',(x+.5)*100+'%')});
  lg.addEventListener('pointerout',function(e){var it=e.target.closest&&e.target.closest('.lw-item');if(it&&!it.contains(e.relatedTarget)){it.style.removeProperty('--rx');it.style.removeProperty('--ry')}})}

/* ---------- Scroll garantizado dentro de cualquier ventana abierta ---------- */
function openDlg(){var o=[].slice.call(document.querySelectorAll('dialog[open]'));return o[o.length-1]||null}
function scroller(d){if(d.scrollHeight>d.clientHeight+2)return d;var c=[].slice.call(d.querySelectorAll('*')).find(function(x){var s=getComputedStyle(x);return /(auto|scroll)/.test(s.overflowY)&&x.scrollHeight>x.clientHeight+2});return c||d}
addEventListener('wheel',function(e){var d=openDlg();if(!d||e.ctrlKey)return;
  var t=e.target;while(t&&t!==d){var cs=t.nodeType===1&&getComputedStyle(t);if(cs&&/(auto|scroll)/.test(cs.overflowX)&&Math.abs(e.deltaX)>Math.abs(e.deltaY))return;t=t.parentNode}
  var sc=scroller(d),k=e.deltaMode===1?40:(e.deltaMode===2?sc.clientHeight:1);e.preventDefault();e.stopPropagation();sc.scrollTop+=e.deltaY*k},{capture:true,passive:false});
addEventListener('keydown',function(e){var d=openDlg();if(!d)return;var sc=scroller(d),m={ArrowDown:60,ArrowUp:-60,PageDown:sc.clientHeight*.9,PageUp:-sc.clientHeight*.9,' ':sc.clientHeight*.9,Home:-1e9,End:1e9}[e.key];
  if(m===undefined||/INPUT|TEXTAREA|VIDEO/.test((e.target||{}).tagName||''))return;e.preventDefault();sc.scrollBy({top:m,behavior:'smooth'})},true);
var DSTACK=[];window.__abDlgStack=DSTACK;var skipPop=0;
function onDlg(d){var i=DSTACK.indexOf(d);if(d.open){if(i<0){DSTACK.push(d);try{history.pushState({abDlg:DSTACK.length},'',location.href)}catch(_){}}}
  else if(i>=0){DSTACK.splice(i,1);if(d.__abByBack){d.__abByBack=false}else if(history.state&&history.state.abDlg){skipPop++;history.back()}}}
new MutationObserver(function(ms){ms.forEach(function(m){if(m.target.tagName==='DIALOG')onDlg(m.target)})}).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['open']});
document.querySelectorAll('dialog[open]').forEach(onDlg);
addEventListener('popstate',function(e){
  if(skipPop>0){skipPop--;e.stopImmediatePropagation();return}
  var d=DSTACK[DSTACK.length-1];if(d){e.stopImmediatePropagation();d.__abByBack=true;try{d.close()}catch(_){d.removeAttribute('open')}}},true);
document.addEventListener('close',function(){if(!openDlg()){root.classList.remove('portfolio-dialog-open');try{window.__lenis&&window.__lenis.start()}catch(_){}}},true);

/* ---------- Sobre mí: stickers que aparecen alrededor de la foto ---------- */
var wrap=document.querySelector('.me-photo-wrap');
if(wrap){var st=[].slice.call(wrap.querySelectorAll('.stk')),pops=st.filter(function(x){return !x.classList.contains('gem')}),tm=[];
  st.forEach(function(x){if(x.classList.contains('gem'))x.classList.add('pop')});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){wrap.classList.add('me-in');tm.forEach(clearTimeout);tm=pops.map(function(x,i){return setTimeout(function(){x.classList.add('pop')},off()?0:350+i*380)})}
    else if(e.intersectionRatio===0){tm.forEach(clearTimeout);pops.forEach(function(x){x.classList.remove('pop')})}})},{threshold:[0,.35]});io.observe(wrap);
  wrap.addEventListener('pointermove',function(e){if(off()||e.pointerType!=='mouse')return;var r=wrap.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    st.forEach(function(s,i){var k=(i%3+1)*7;s.style.translate=(x*k)+'px '+(y*k)+'px'})});
  wrap.addEventListener('pointerleave',function(){st.forEach(function(s){s.style.translate=''})})}

/* ---------- Footer: el nombre y los stickers se mueven ---------- */
var foot=document.querySelector('.big-foot .bf-name');
if(foot){var bd=[].slice.call(foot.querySelectorAll('.bf-badge'));
  var io2=new IntersectionObserver(function(es){if(es[0].isIntersecting){foot.classList.add('bf-in');io2.disconnect()}},{threshold:.25});io2.observe(foot);
  var zone=foot.closest('.big-foot')||foot,last=0,COLS=['#ff2fa0','#ffd6ec','#c9c9d2','#fff'];
  zone.addEventListener('pointermove',function(e){if(off()||e.pointerType!=='mouse')return;
    bd.forEach(function(b){var r=b.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=cx-e.clientX,dy=cy-e.clientY,d=Math.hypot(dx,dy)||1,R=260,f=Math.max(0,1-d/R);
      var push=f*f*70;b.style.translate=(dx/d*push).toFixed(1)+'px '+(dy/d*push).toFixed(1)+'px';b.style.rotate=(dx>0?1:-1)*f*18+'deg'});
    var now=performance.now();if(now-last>60){last=now;var p=document.createElement('i');p.className='bf-pop';p.textContent=Math.random()<.5?'✦':'✧';
      p.style.left=e.clientX+'px';p.style.top=e.clientY+'px';p.style.color=COLS[(Math.random()*COLS.length)|0];p.style.setProperty('--x',(Math.random()*60-30)+'px');p.style.setProperty('--y',(Math.random()*-50-10)+'px');
      document.body.appendChild(p);setTimeout(function(){p.remove()},950)}});
  zone.addEventListener('pointerleave',function(){bd.forEach(function(b){b.style.translate='';b.style.rotate=''})})}

/* ---------- Cursor estrella (solo con mouse) ---------- */
if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
root.classList.add('cur-on');
var STAR='<svg viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="cs-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#ff9fd3"/><stop offset="1" stop-color="#ff2fa0"/></linearGradient></defs><path d="M20 1 C21.6 12.6 27.4 18.4 39 20 C27.4 21.6 21.6 27.4 20 39 C18.4 27.4 12.6 21.6 1 20 C12.6 18.4 18.4 12.6 20 1Z" fill="url(#cs-g)" stroke="#0a0a0a" stroke-width="1.4"/></svg>';
var cur=document.createElement('div');cur.className='star-cur';cur.innerHTML=STAR;document.body.appendChild(cur);
var lab=document.createElement('div');lab.className='star-lab';lab.textContent='Ver';document.body.appendChild(lab);
var x=innerWidth/2,y=innerHeight/2,cx=x,cy=y,rot=0,last=0,big=false;
addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY;cur.style.opacity=1;var n=performance.now();if(!off()&&n-last>45){last=n;trail(x,y,false)}},{passive:true});
document.addEventListener('mouseleave',function(){cur.style.opacity=0;lab.classList.remove('on')});
function host(){for(var i=DSTACK.length-1;i>=0;i--){if(DSTACK[i].open)return DSTACK[i]}var ds=document.querySelectorAll('dialog[open]');return ds.length?ds[ds.length-1]:document.body}
var probe=document.createElement('i');probe.style.cssText='position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;visibility:hidden';
var hostEl=document.body,ox=0,oy=0;
var chk=0;
(function loop(){var h=host();if(h!==hostEl||cur.parentNode!==h){hostEl=h;h.appendChild(cur);h.appendChild(lab);h.appendChild(probe)}
  var pr=probe.getBoundingClientRect();ox=pr.left;oy=pr.top;
  // red de seguridad: si la estrella no quedó donde está el mouse, se muestra también el cursor normal
  if(++chk%30===0&&cur.style.opacity==='1'){var cr=cur.getBoundingClientRect(),ok=Math.abs(cr.left+cr.width/2-cx)<40&&Math.abs(cr.top+cr.height/2-cy)<40&&getComputedStyle(cur).visibility!=='hidden';root.classList.toggle('cur-native',!ok)}
  cx+=(x-cx)*.35;cy+=(y-cy)*.35;rot+=off()?0:1.2;cur.style.transform='translate('+(cx-ox)+'px,'+(cy-oy)+'px) rotate('+rot+'deg) scale('+(big?1.7:1)+')';lab.style.transform='translate('+(cx+20-ox)+'px,'+(cy+16-oy)+'px)';requestAnimationFrame(loop)})();
var MEDIA='.portfolio-card,.cmi-card,.mx-tile,.vl-zoom,.vl-poster,.grid-item,.lgd-item,[data-zoom],video';
document.addEventListener('mouseover',function(e){var t=e.target,m=t.closest&&t.closest(MEDIA),l=t.closest&&t.closest('a,button,[role=button],label,select,summary');
  big=!!(m||l);lab.classList.toggle('on',!!m);lab.textContent=m&&m.tagName==='VIDEO'?'Play':'Ver'});
function trail(px,py,burst){px-=ox;py-=oy;var s=document.createElement('span');s.className='star-trail';s.textContent=Math.random()<.5?'✦':'✧';
  s.style.color=['#ff3ea5','#f4f4f6','#ff9fd3','#c9c9cf'][Math.random()*4|0];s.style.fontSize=(burst?12+Math.random()*12:7+Math.random()*6)+'px';(hostEl||document.body).appendChild(s);
  var a=Math.random()*6.283,d=burst?40+Math.random()*55:8+Math.random()*10;
  s.animate([{transform:'translate('+px+'px,'+py+'px) translate(-50%,-50%) scale(.4) rotate(0deg)',opacity:1},{transform:'translate('+(px+Math.cos(a)*d)+'px,'+(py+Math.sin(a)*d+(burst?0:12))+'px) translate(-50%,-50%) scale(1) rotate('+(Math.random()*200)+'deg)',opacity:0}],{duration:burst?700+Math.random()*300:600,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=function(){s.remove()}}
addEventListener('mousedown',function(e){cur.classList.add('down');if(!off())for(var i=0;i<12;i++)trail(e.clientX,e.clientY,true)});
addEventListener('mouseup',function(){cur.classList.remove('down')});
})();
