/* Counts taps on Call and WhatsApp buttons in Google Analytics. No names or numbers are collected. */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="tel:"],a[href*="wa.me/91"]');if(!a||typeof gtag!=='function')return;
gtag('event',a.href.indexOf('tel:')===0?'call_click':'whatsapp_click',{button_place:a.closest('.cta')?'bottom bar':a.closest('.hero')?'top banner':'inside page',transport_type:'beacon'})},true);
(function(){if(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
/* The real numbers always stay on the page, so Google never reads a half-counted figure. */
document.querySelectorAll('.stats b').forEach(function(el,i){if(!el.animate||!window.IntersectionObserver)return;
var io=new IntersectionObserver(function(e){if(!e[0].isIntersecting)return;io.disconnect();el.animate([{transform:'translateY(14px) scale(.8)',opacity:.2},{transform:'translateY(-3px) scale(1.08)',opacity:1,offset:.7},{transform:'none',opacity:1}],{duration:800,delay:i*110,easing:'ease-out',fill:'backwards'})},{threshold:.6});io.observe(el)})})();
