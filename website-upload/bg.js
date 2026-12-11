/* Space background (dark theme: constellation, light theme: twinkling stars only): drifting twinkling stars joined by thin lines; reacts to the cursor. */
(()=>{const c=document.getElementById('stars'),x=c.getContext('2d'),m={x:-999,y:-999},reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;let W,H,P=[],dpr=Math.min(devicePixelRatio||1,2),T;
function size(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;c.style.width=W+'px';c.style.height=H+'px';x.setTransform(dpr,0,0,dpr,0,0);
 P=Array.from({length:Math.round(Math.min(140,W*H/10000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.2,vy:(Math.random()-.5)*.2,r:Math.random()*1.3+.4,t:Math.random()*6.28,s:.015+Math.random()*.025}))}
const col=()=>document.documentElement.dataset.theme==='light'?'8,145,178':'34,211,238',L=135,M=175;
function spark(px,py,s){x.beginPath();x.moveTo(px,py-s);x.quadraticCurveTo(px,py,px+s,py);x.quadraticCurveTo(px,py,px,py+s);x.quadraticCurveTo(px,py,px-s,py);x.quadraticCurveTo(px,py,px,py-s);x.fill()}
function draw(){requestAnimationFrame(draw);if(document.hidden)return;x.clearRect(0,0,W,H);const C=col(),light=document.documentElement.dataset.theme==='light';
 for(const p of P){if(!reduce){p.x+=p.vx;p.y+=p.vy;p.t+=p.s}if(p.x<0)p.x=W;else if(p.x>W)p.x=0;if(p.y<0)p.y=H;else if(p.y>H)p.y=0}
 x.lineWidth=.7;
 for(let i=0;i<P.length;i++){const a=P[i];
  for(let j=i+1;!light&&j<P.length;j++){const b=P[j],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;if(d<L*L){x.strokeStyle=`rgba(${C},${(1-Math.sqrt(d)/L)*.32})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
  const mx=a.x-m.x,my=a.y-m.y,md=mx*mx+my*my;if(!light&&md<M*M){x.strokeStyle=`rgba(${C},${(1-Math.sqrt(md)/M)*.6})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(m.x,m.y);x.stroke()}}
 for(const p of P){const tw=.5+.5*Math.sin(p.t);if(p.r>1.2){x.fillStyle=`rgba(${C},${.1*tw})`;x.beginPath();x.arc(p.x,p.y,p.r*4,0,6.283);x.fill()}
  x.fillStyle=`rgba(${C},${.4+.6*tw})`;if(light&&p.r>.9)spark(p.x,p.y,p.r*4.5*(.75+.25*tw));else{x.beginPath();x.arc(p.x,p.y,light?p.r*1.2:p.r,0,6.283);x.fill()}}}
addEventListener('pointermove',e=>{m.x=e.clientX;m.y=e.clientY});addEventListener('pointerleave',()=>{m.x=m.y=-999});
addEventListener('resize',()=>{clearTimeout(T);T=setTimeout(size,150)});size();draw();
})();
