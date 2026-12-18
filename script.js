/* JavaScript portofolio Zubair — file terpisah */
(() => {
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Loading intro
const loader=$("#loader"), bar=$("#loaderProgress"), pct=$("#loaderPercent");
let value=0;
const timer=setInterval(()=>{
 value=Math.min(100,value+Math.ceil(Math.random()*14));
 if(bar)bar.style.width=value+"%";
 if(pct)pct.textContent=value+"%";
 if(value>=100){clearInterval(timer);setTimeout(()=>loader?.classList.add("done"),250);}
},85);

// Typing text
const typing=$("#typingText"), phrases=["Web Development","HTML & CSS","JavaScript","Building Projects"];
let pi=0,ci=phrases[0].length,del=false;
function type(){
 if(!typing||reduce)return;
 const phrase=phrases[pi];ci+=del?-1:1;typing.textContent=phrase.substring(0,ci);
 let delay=del?45:85;
 if(!del&&ci>=phrase.length){del=true;delay=1300;}
 else if(del&&ci<=0){del=false;pi=(pi+1)%phrases.length;delay=350;}
 setTimeout(type,delay);
}
if(typing&&!reduce)setTimeout(type,1000);

// Year
const year=$("#currentYear");if(year)year.textContent=new Date().getFullYear();

// Mobile navigation
const toggle=$("#menuToggle"),menu=$("#navLinks");
if(toggle&&menu){
 toggle.addEventListener("click",()=>{
  const open=menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰";
 });
 $$(".nav-link").forEach(link=>link.addEventListener("click",()=>{
  menu.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰";
 }));
 document.addEventListener("click",e=>{
  if(!menu.contains(e.target)&&!toggle.contains(e.target)){
   menu.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰";
  }
 });
}

// Scroll progress and header
const progress=$("#scrollProgress"),header=$("#siteHeader");let ticking=false;
function updateScroll(){
 const max=document.documentElement.scrollHeight-innerHeight;
 if(progress)progress.style.transform="scaleX("+(max>0?scrollY/max:0)+")";
 header?.classList.toggle("scrolled",scrollY>25);ticking=false;
}
addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(updateScroll);ticking=true;}},{passive:true});updateScroll();

// Scroll reveal
const reveals=$$(".reveal");
if("IntersectionObserver"in window&&!reduce){
 reveals.forEach((el,i)=>el.style.setProperty("--delay",(i%4)*80+"ms"));
 const observer=new IntersectionObserver((entries,obs)=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");obs.unobserve(entry.target);}});
 },{threshold:.12,rootMargin:"0px 0px -30px 0px"});
 reveals.forEach(el=>observer.observe(el));
}else reveals.forEach(el=>el.classList.add("visible"));

// Active nav section
if("IntersectionObserver"in window){
 const sectionObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting)$$(".nav-link").forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+entry.target.id));});
 },{rootMargin:"-35% 0px -55% 0px"});
 $$("main section[id]").forEach(section=>sectionObserver.observe(section));
}

// Mouse glow and card light
const glow=$("#cursorGlow");
if(matchMedia("(hover:hover) and (pointer:fine)").matches){
 document.addEventListener("pointermove",e=>{
  if(glow){glow.style.opacity="1";glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px";}
  $$(".glass-card:hover").forEach(card=>{
   const r=card.getBoundingClientRect();card.style.setProperty("--mx",(e.clientX-r.left)+"px");card.style.setProperty("--my",(e.clientY-r.top)+"px");
  });
 },{passive:true});
 document.addEventListener("pointerleave",()=>{if(glow)glow.style.opacity="0";});
}

// 3D tilt on cards
if(!reduce&&matchMedia("(hover:hover) and (pointer:fine)").matches){
 $$(".skill-card,.project-card").forEach(card=>{
  card.addEventListener("pointermove",e=>{
   const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   card.style.transform="perspective(850px) rotateX("+((.5-y)*5)+"deg) rotateY("+((x-.5)*6)+"deg) translateY(-5px)";
  });
  card.addEventListener("pointerleave",()=>card.style.transform="");
 });
}

// Ripple click effect
$$(".btn").forEach(button=>button.addEventListener("click",e=>{
 const r=button.getBoundingClientRect(),size=Math.max(r.width,r.height),wave=document.createElement("span");
 wave.className="ripple";wave.style.width=wave.style.height=size+"px";
 wave.style.left=(e.clientX-r.left-size/2)+"px";wave.style.top=(e.clientY-r.top-size/2)+"px";
 button.appendChild(wave);setTimeout(()=>wave.remove(),700);
}));

// Animated particle network
const canvas=$("#ambientCanvas"),ctx=canvas?.getContext("2d");
if(canvas&&ctx&&!reduce){
 let w=0,h=0,particles=[],frame=0;const pointer={x:-1000,y:-1000};
 function resize(){
  const dpr=Math.min(devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;
  canvas.width=Math.floor(w*dpr);canvas.height=Math.floor(h*dpr);
  canvas.style.width=w+"px";canvas.style.height=h+"px";ctx.setTransform(dpr,0,0,dpr,0,0);
  const count=Math.min(62,Math.max(24,Math.floor(w/22)));
  particles=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:Math.random()*1.4+.5}));
 }
 function draw(){
  ctx.clearRect(0,0,w,h);
  for(let i=0;i<particles.length;i++){
   const p=particles[i];p.x+=p.vx;p.y+=p.vy;
   if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
   const dx=p.x-pointer.x,dy=p.y-pointer.y,d=Math.hypot(dx,dy);
   if(d<120&&d>0){p.x+=dx/d*.15;p.y+=dy/d*.15;}
   ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(157,184,255,.55)";ctx.fill();
   for(let j=i+1;j<particles.length;j++){
    const q=particles[j],gap=Math.hypot(p.x-q.x,p.y-q.y);
    if(gap<105){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle="rgba(126,157,235,"+((1-gap/105)*.13)+")";ctx.lineWidth=.7;ctx.stroke();}
   }
  }
  frame=requestAnimationFrame(draw);
 }
 addEventListener("resize",resize,{passive:true});
 addEventListener("pointermove",e=>{pointer.x=e.clientX;pointer.y=e.clientY;},{passive:true});
 resize();draw();addEventListener("pagehide",()=>cancelAnimationFrame(frame),{once:true});
}

// Subtle hero parallax
const hero=$(".hero-copy");
if(hero&&!reduce&&matchMedia("(hover:hover) and (pointer:fine)").matches){
 addEventListener("pointermove",e=>{
  const x=(e.clientX/innerWidth-.5)*4,y=(e.clientY/innerHeight-.5)*3;
  hero.style.transform="translate3d("+x+"px,"+y+"px,0)";
 },{passive:true});
}
})();
