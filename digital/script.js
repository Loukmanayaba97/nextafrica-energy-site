document.addEventListener('DOMContentLoaded',()=>{
  const header=document.getElementById('site-header'),button=document.getElementById('menu-toggle'),nav=document.getElementById('mobile-nav');
  const update=()=>header.classList.toggle('scrolled',window.scrollY>24); update(); window.addEventListener('scroll',update,{passive:true});
  button.addEventListener('click',()=>{const open=nav.classList.toggle('open');button.setAttribute('aria-expanded',String(open));});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');button.setAttribute('aria-expanded','false');}));
  document.querySelectorAll('.reveal').forEach(el=>{if(!('IntersectionObserver' in window)){el.classList.add('in');return}const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});io.observe(el)});
  document.getElementById('year').textContent=new Date().getFullYear();
});
