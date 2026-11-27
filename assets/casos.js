/* Casos de estudio como bloques numerados a pantalla completa, con la paleta de cada proyecto */
(function(){
var LAB=window.AB_LABELS||{},PALS=window.AB_PALS||{};
var ORDER=['reto','objetivo','publico','investigacion','insight','idea','trabajo','decisiones'];
function rgb(h){h=h.replace('#','');return [0,2,4].map(function(i){return parseInt(h.substr(i,2),16)/255})}
function L(h){var c=rgb(h).map(function(v){return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function CR(a,b){var x=L(a),y=L(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function build(c,slug,sticky){
  var pal=(PALS[slug]&&PALS[slug].length)?PALS[slug]:['#DE378C','#111018','#E9E4F0'];
  var w=document.createElement('div');w.className='cp'+(sticky?' cp-sticky':'');
  if(c.motto){var mq=document.createElement('div');mq.className='cp-motto';mq.style.setProperty('--bg',pal[0]);mq.style.setProperty('--fg',L(pal[0])>.4?'#121018':'#fff');
    var t=c.motto.concat(c.motto).map(function(x){return '<span>'+x+'</span>'}).join('<b>✦</b>');mq.innerHTML='<div class="cp-motto-track">'+t+'<b>✦</b>'+t+'</div>';w.append(mq)}
  var n=0;ORDER.forEach(function(k){if(!c[k])return;var bg=pal[n%pal.length],fg=L(bg)>.4?'#121018':'#ffffff',ac=fg,best=0;
    pal.forEach(function(p){if(p===bg)return;var r=CR(p,bg);if(r>best){best=r;ac=p}});if(best<2.4)ac=fg;n++;
    var a=document.createElement('article');a.className='cp-panel cp-'+k;a.style.cssText='--bg:'+bg+';--fg:'+fg+';--ac:'+ac;
    var big=(k==='insight'||k==='idea'||c[k].length<=150);
    a.innerHTML='<div class="cp-in"><div class="cp-num"><span>'+(n<10?'0':'')+n+'</span><b></b></div><div class="cp-txt"><p class="'+(big?'big':'')+'"></p></div></div>';
    a.querySelector('b').textContent=LAB[k]||k;a.querySelector('p').textContent=(k==='insight'?'«'+c[k]+'»':c[k]);w.append(a)});
  return w}
window.abCasePanels=build;
/* páginas propias (BioFeria) */
document.querySelectorAll('.cp-mount').forEach(function(m){var k=m.dataset.case,c=(window.AB_PAGE_CASES||{})[k];if(c)m.replaceWith(build(c,k,true))});
/* diálogo de cada proyecto */
if(typeof openPortfolio==='function'&&typeof PORTFOLIO_PROJECTS!=='undefined'){var _op=openPortfolio;
  openPortfolio=function(i){var r=_op.apply(this,arguments);try{var p=PORTFOLIO_PROJECTS[i],dlg=document.getElementById('project-dialog');if(!dlg||!p)return r;
    dlg.querySelectorAll('.project-dialog-copy .case,.cp').forEach(function(x){x.remove()});
    var c=(window.AB_CASES||{})[p.slug];if(!c)return r;var w=build(c,p.slug,true);w.classList.add('cp-dialog');
    var cp=dlg.querySelector('.project-dialog-copy');cp.after(w)}catch(e){}return r}}
})();
(function(){if(!('IntersectionObserver' in window))return;var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('cp-on')}})},{threshold:.15});
function scan(){document.querySelectorAll('.cp-panel:not(.cp-seen)').forEach(function(p){p.classList.add('cp-seen');io.observe(p)})}
scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true})})();
