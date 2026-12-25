(function(){if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
/* The real numbers always stay on the page, so Google never reads a half-counted figure. */
document.querySelectorAll('.stats b').forEach(function(el,i){if(!el.animate||!window.IntersectionObserver)return;
var io=new IntersectionObserver(function(e){if(!e[0].isIntersecting)return;io.disconnect();el.animate([{transform:'translateY(14px) scale(.8)',opacity:.2},{transform:'translateY(-3px) scale(1.08)',opacity:1,offset:.7},{transform:'none',opacity:1}],{duration:800,delay:i*110,easing:'ease-out',fill:'backwards'})},{threshold:.6});io.observe(el)})})();
