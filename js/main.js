(function(){
document.documentElement.classList.add('js');
var nav=document.getElementById('nav'),mb=document.getElementById('menu');
mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
document.getElementById('theme').addEventListener('click',function(){var r=document.documentElement;r.setAttribute('data-theme',r.getAttribute('data-theme')==='light'?'dark':'light')});
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.08});els.forEach(function(el){io.observe(el)})}else{els.forEach(function(el){el.classList.add('in')})}
var f=document.getElementById('cf');
f.addEventListener('submit',function(ev){ev.preventDefault();
var v={n:f.n.value.trim(),e:f.e.value.trim(),s:f.s.value.trim(),m:f.m.value.trim()},bad=false;
function chk(k,ok,msg){document.getElementById('e'+k).textContent=ok?'':msg;if(!ok)bad=true}
chk('n',v.n.length>1,'Please enter your name.');
chk('e',/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.e),'Please enter a valid email address.');
chk('s',v.s.length>1,'Please add a subject.');
chk('m',v.m.length>9,'Please write a message of at least 10 characters.');
if(bad)return;
var body='From: '+v.n+' ('+v.e+')\n\n'+v.m;
window.location.href='mailto:Eewereoke@gmail.com?subject='+encodeURIComponent(v.s)+'&body='+encodeURIComponent(body);
document.getElementById('st').innerHTML='<span class="ok">Your email app should open with the message ready to send.</span>';
});
})();
