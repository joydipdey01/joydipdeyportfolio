(function(){
var v=document.querySelector('.bg-video'),nav=document.getElementById('nav'),links=document.getElementById('links'),menu=document.getElementById('menu'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Video starts on its own; retry on first interaction if a browser delays autoplay (never shown as a control)
v.muted=true;if(reduce){v.removeAttribute('autoplay');v.pause()}else{var p=v.play();if(p&&p.catch)p.catch(function(){['touchstart','click','scroll'].forEach(function(e){addEventListener(e,function f(){v.play();removeEventListener(e,f)},{once:true,passive:true})})})}
document.addEventListener('visibilitychange',function(){if(!document.hidden&&!reduce)v.play().catch(function(){})});
// nav state + dim video after hero
function sc(){var y=scrollY,h=innerHeight;nav.classList.toggle('solid',y>40);document.body.classList.toggle('past',y>h*.7);tilt()}
// scroll-driven 3D tilt on project frames (no pointer tracking)
var P=[].slice.call(document.querySelectorAll('[data-3d]')).map(function(el){return{el:el,f:el.querySelector('.frame'),s:el.classList.contains('flip')?1:-1,last:null}});
function tilt(){if(reduce)return;var h=innerHeight;
var R=P.map(function(p){var r=p.el.getBoundingClientRect();return r.bottom<-100||r.top>h+100?null:r});
P.forEach(function(p,i){var r=R[i];if(!r)return;var c=Math.max(-1,Math.min(1,(r.top+r.height/2-h/2)/(h/2))),k=c.toFixed(3);if(k===p.last)return;p.last=k;
p.f.style.setProperty('--rx',(k*10)+'deg');p.f.style.setProperty('--ry',(k*8*p.s)+'deg')})}
var tk=false;addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){sc();tk=false})}},{passive:true});addEventListener('resize',sc);sc();
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
// mobile menu
function setMenu(o){links.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);menu.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':''}
menu.addEventListener('click',function(){setMenu(!links.classList.contains('open'))});
links.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',function(e){if(e.key==='Escape')setMenu(false)});
// copy email
var cp=document.getElementById('copy');cp.addEventListener('click',function(){var t=cp.querySelector('span'),o=t.textContent,m='joydipdey047@gmail.com';
function done(){t.textContent='Copied';setTimeout(function(){t.textContent=o},1800)}
function fb(){var a=document.createElement('textarea');a.value=m;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();done()}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(m).then(done,fb)}else fb()});
// hire popup: once per visit, after 60% of the page
var hire=document.getElementById('hire'),seen=false;
try{seen=!!sessionStorage.getItem('hireSeen')}catch(e){}
function maybeHire(){var max=document.documentElement.scrollHeight-innerHeight;
if(seen||!hire.showModal||max<=0||scrollY/max<.6||links.classList.contains('open'))return;
seen=true;try{sessionStorage.setItem('hireSeen','1')}catch(e){}hire.showModal();removeEventListener('scroll',maybeHire)}
addEventListener('scroll',maybeHire,{passive:true});
hire.addEventListener('click',function(e){if(e.target===hire||e.target.closest('[data-close],a'))hire.close()});
})();
