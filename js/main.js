(()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
 if(toggle&&nav)toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
 const items=document.querySelectorAll('.reveal');
 if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});items.forEach(el=>io.observe(el));}else items.forEach(el=>el.classList.add('visible'));
 const glow=document.querySelector('.cursor-glow'),fine=matchMedia('(pointer:fine)').matches,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(glow&&fine&&!reduced)window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';},{passive:true});
 // Lightweight ambient canvas: floating pigment specks + a short cursor sparkle trail.
 if(!reduced){
  const canvas=document.createElement('canvas');canvas.className='art-canvas';canvas.setAttribute('aria-hidden','true');document.body.prepend(canvas);
  const ctx=canvas.getContext('2d');let w=0,h=0,dpr=1,raf=0;const colors=['rgba(105,151,218,','rgba(164,151,221,','rgba(210,174,126,'];
  const resize=()=>{dpr=Math.min(window.devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);};resize();window.addEventListener('resize',resize,{passive:true});
  const count=Math.min(34,Math.max(16,Math.round(w/42)));const particles=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,r:1+Math.random()*2.2,vx:(Math.random()-.5)*.18,vy:-.12-Math.random()*.25,a:.12+Math.random()*.2,c:colors[Math.floor(Math.random()*colors.length)]}));
  const trail=[];if(fine)window.addEventListener('pointermove',e=>{if(trail.length<28)trail.push({x:e.clientX,y:e.clientY,life:1,r:1.4+Math.random()*2,c:colors[Math.floor(Math.random()*colors.length)]});},{passive:true});
  const draw=()=>{ctx.clearRect(0,0,w,h);for(const p of particles){p.x+=p.vx;p.y+=p.vy;if(p.y<-8){p.y=h+8;p.x=Math.random()*w;}if(p.x<-8)p.x=w+8;if(p.x>w+8)p.x=-8;ctx.beginPath();ctx.fillStyle=p.c+p.a+')';ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}
   for(let i=trail.length-1;i>=0;i--){const p=trail[i];p.life-=.035;p.r*=.985;if(p.life<=0){trail.splice(i,1);continue;}ctx.beginPath();ctx.fillStyle=p.c+(p.life*.38)+')';ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}
   raf=requestAnimationFrame(draw);
  };draw();document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);}else if(!reduced)draw();});
 }
})();