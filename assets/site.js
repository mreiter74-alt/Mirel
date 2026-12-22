(function(){var b=document.querySelector('.to-top');if(b){
function u(){b.classList.toggle('show',window.scrollY>600)}window.addEventListener('scroll',u,{passive:true});u();
b.addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});history.replaceState(null,'',location.pathname+location.search);});}
var f=document.getElementById('quote-form');if(f){f.addEventListener('submit',function(e){e.preventDefault();var lines=[];
Array.prototype.forEach.call(f.querySelectorAll('[data-k]'),function(el){var v=(el.value||'').trim();if(v)lines.push(el.getAttribute('data-k')+': '+v);});
lines.push('','Page: '+location.href);
var s=f.getAttribute('data-subj')+' — '+f.querySelector('select').value;
location.href='mailto:info@mirelprosolutions.com?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(lines.join('\n'));});}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-service]');if(a){var sel=document.querySelector('#quote-form select');if(sel)sel.value=a.getAttribute('data-service');}
var w=e.target.closest&&e.target.closest('a[data-wa]');if(w){e.preventDefault();window.open('https://wa.me/'+w.getAttribute('data-wa').split('').reverse().join(''),'_blank','noopener');}});
})();
(function(){var b=document.querySelector('.menu-btn');if(!b)return;var hd=b.closest('header');
b.addEventListener('click',function(){var o=hd.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});
hd.querySelectorAll('.nav a').forEach(function(a){a.addEventListener('click',function(){hd.classList.remove('open');b.setAttribute('aria-expanded','false');});});})();
