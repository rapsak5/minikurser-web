// Faner: role=tablist med knapper, der peger paa paneler via aria-controls
document.querySelectorAll('[role=tablist]').forEach(function(l){
  var t=[].slice.call(l.querySelectorAll('[role=tab]'));
  function v(k,f){t.forEach(function(b,i){var p=document.getElementById(b.getAttribute('aria-controls'));b.setAttribute('aria-selected',i===k);b.tabIndex=i===k?0:-1;p.hidden=i!==k;});if(f)t[k].focus();}
  t.forEach(function(b,i){b.addEventListener('click',function(){v(i);});b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();v((i+d+t.length)%t.length,true);}});});
  v(0);
});
function kopier(tekst,ud,ok){
  function faerdig(b){ud.textContent=b?ok:'Det kunne ikke kopieres. Markér teksten, og kopiér den selv.';}
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(tekst).then(function(){faerdig(true);},function(){faerdig(false);});else faerdig(false);
}
function brev(emne,tekst){return 'mailto:kasper@ai-workshop.dk?subject='+encodeURIComponent(emne)+'&body='+encodeURIComponent(tekst.replace(/\n/g,'\r\n'));}

// Videoen hentes først, når man trykker
function spilfilm(f,t){f.innerHTML='<iframe title="Pitch til Advodan" allow="autoplay;fullscreen;picture-in-picture;encrypted-media" allowfullscreen></iframe>';f.firstChild.src=f.dataset.film+(t?'&t='+t+'s':'');}
document.querySelectorAll('[data-film]').forEach(function(f){f.querySelector('button').addEventListener('click',function(){spilfilm(f,0);});});
// Fold ud: Kort eller Det hele
var fd=[].slice.call(document.querySelectorAll('details.fold')),fk=document.querySelectorAll('[data-fold-alle]');
function fstat(){var a=fd.filter(function(d){return d.open;}).length;fk.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.foldAlle==='1'?a===fd.length:a===0);});}
fk.forEach(function(b){b.addEventListener('click',function(){fd.forEach(function(d){d.open=b.dataset.foldAlle==='1';});fstat();});});
fd.forEach(function(d){d.addEventListener('toggle',fstat);});fstat();
window.addEventListener('beforeprint',function(){document.querySelectorAll('details').forEach(function(d){d.open=true;});});
// Tal, der tæller op, og prikker, der kommer frem, når de er på skærmen
document.documentElement.classList.add('js');
var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function taelop(e){if(rm)return;var m=+e.dataset.tael,t0=null;function s(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/900),v=Math.round(m*(1-Math.pow(1-p,3)));e.textContent=String(v).replace(/\B(?=(\d{3})+$)/g,'.');if(p<1)requestAnimationFrame(s);}e.textContent='0';requestAnimationFrame(s);}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(x){x.forEach(function(q){if(!q.isIntersecting)return;io.unobserve(q.target);if(q.target.hasAttribute('data-tael'))taelop(q.target);else q.target.classList.add('set');});},{threshold:.25});document.querySelectorAll('[data-tael],[data-set]').forEach(function(e){io.observe(e);});}
else document.querySelectorAll('[data-set]').forEach(function(e){e.classList.add('set');});
