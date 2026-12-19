(function(){
var d=document,m=matchMedia('(max-width:760px)'),g=d.querySelectorAll('.group');
function fold(){g.forEach(function(e,i){e.open=!m.matches||i===0})}fold();m.addEventListener('change',fold);
if(!('IntersectionObserver' in window))return;
d.documentElement.classList.add('js');
var o=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}})},{threshold:.1});
d.querySelectorAll('.rv,.bolt').forEach(function(e){o.observe(e)});
var bar=d.querySelector('.bar'),top=d.querySelector('.hero .btns');
new IntersectionObserver(function(l){var e=l[0];bar.classList.toggle('show',!e.isIntersecting&&e.boundingClientRect.top<0)}).observe(top);
})()
;(function(){
var b=document.querySelector('.burger'),n=document.getElementById('menu'),h=document.querySelector('header');
function set(o){b.setAttribute('aria-expanded',o);n.classList.toggle('open',o)}
document.documentElement.classList.add('js');
b.addEventListener('click',function(){set(!n.classList.contains('open'))});
n.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
document.addEventListener('click',function(e){if(!h.contains(e.target))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
matchMedia('(min-width:761px)').addEventListener('change',function(){set(false)});
})();
