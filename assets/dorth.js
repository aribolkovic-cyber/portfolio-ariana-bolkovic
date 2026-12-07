/* DORTH · Passage */
(function(){
  /* franja de merch: se duplica la fila para que el recorrido sea continuo.
     Las copias no entran en la vista ampliada; al tocarlas abren la prenda original. */
  var track=document.querySelector('#dorth .dr-reel-track');
  if(track&&!track.dataset.ready){track.dataset.ready='1';
    [].slice.call(track.children).forEach(function(orig){
      var c=orig.cloneNode(true);c.removeAttribute('data-zoom');c.removeAttribute('data-cap');
      c.setAttribute('aria-hidden','true');c.tabIndex=-1;
      c.addEventListener('click',function(){orig.click()});track.appendChild(c)})}

  /* portada: la animación arranca cada vez que se entra a la página de Dorth */
  var hero=document.querySelector('#dorth .dr-hero'),root=document.documentElement,on=false;
  if(!hero)return;
  function check(){var now=root.getAttribute('data-view')==='dorth';
    if(now&&!on){hero.classList.remove('dr-play');void hero.offsetWidth;hero.classList.add('dr-play')}
    on=now}
  check();
  new MutationObserver(check).observe(root,{attributes:true,attributeFilter:['data-view']});
})();
