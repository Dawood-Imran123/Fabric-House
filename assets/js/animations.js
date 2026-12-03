/* Progressive enhancement: all content remains visible when GSAP is unavailable. */
window.addEventListener('DOMContentLoaded',()=>{
 if(!window.gsap||!window.ScrollTrigger||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 gsap.registerPlugin(ScrollTrigger);
 gsap.from('.hero-main > *',{y:22,opacity:0,duration:.65,stagger:.09,ease:'power3.out',clearProps:'all'});
 gsap.utils.toArray('.reveal').forEach(el=>gsap.from(el,{y:22,opacity:0,duration:.65,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 94%',once:true},clearProps:'all'}));
 gsap.utils.toArray('.editorial-photo img,.linen-photo img').forEach(el=>gsap.fromTo(el,{scale:1.04},{scale:1.12,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:.65}}));
});
