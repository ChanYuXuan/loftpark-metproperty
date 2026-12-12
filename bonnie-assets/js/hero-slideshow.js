document.querySelector('.floating-wa').setAttribute('aria-label',t('ctaBrochure'));
window.addEventListener('scroll',updateFloatingWhatsApp,{passive:true});
window.addEventListener('resize',updateFloatingWhatsApp);
new ResizeObserver(updateFloatingWhatsApp).observe(document.querySelector('.mobilebar'));
(()=>{const art=document.getElementById('heroSlides');const slides=Array.from(art.querySelectorAll('.hero-slide'));const caption=art.querySelector('.hero-caption small');let index=0; if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;setInterval(()=>{if(document.hidden)return;index=(index+1)%slides.length;slides.forEach((slide,i)=>slide.classList.toggle('is-active',i===index));if(caption)caption.textContent=index===1?'Location overview':'Artist’s impression';},6000);})();
