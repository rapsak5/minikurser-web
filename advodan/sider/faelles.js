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
