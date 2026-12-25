// 카드 안에서 해 보는 것들
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,rng=(v,a,b)=>cl((v-a)/(b-a)),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out=t=>1-Math.pow(1-t,3);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const I=n=>`<img class="cv" src="img/${n}.jpg" alt="" loading="lazy" decoding="async" draggable="false">`;
const EN=()=>document.documentElement.lang=='en';
// 손대기 전에는 저절로 움직이는 손가락
function finger(el,ax=.36,ay=.3){const p={x:el.clientWidth/2,y:el.clientHeight/2,h:0,used:0,t0:0};const mv=e=>{const r=el.getBoundingClientRect();p.x=e.clientX-r.left;p.y=e.clientY-r.top;p.h=performance.now()+2600;p.used=1};
  el.addEventListener('pointermove',mv);el.addEventListener('pointerdown',mv);
  p.go=t=>{if(p.h<performance.now()){if(!p.t0)p.t0=t;const w=el.clientWidth,h=el.clientHeight,u=calm||p.used?1:cl((t-p.t0)/3.6),k=Math.sin(u*Math.PI*2)*(1-u*.35)*(u<1?1:0);p.x+=(w/2+k*w*ax-p.x)*.08;p.y+=(h/2-k*h*ay*.5-p.y)*.08}return p};return p}

const TOY={
cut(b){
  // 저절로 나뉘는 격자: 사진 한 장 → 선 세 번 → 네 칸 → 영상 네 칸 → 다른 모양으로 반복
  const W=b.clientWidth,H=b.clientHeight,N=28,V=[['mount','coffee'],['bread','beach'],['hanok','cat'],['paint','cherry']];
  b.innerHTML=`<div class="ab gw">${V.map(v=>`<div class="ly"><div class="bx">${I(v[0])}<video class="cv" muted playsinline preload="none" poster="img/v-${v[1]}.jpg" src="img/v-${v[1]}.mp4"></video></div></div>`).join('')}<svg class="ab" width="100%" height="100%" aria-hidden="true">${'<path pathLength="1" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 2"/>'.repeat(3)}<circle r="11" fill="#fff" stroke="#294EF9" stroke-width="5"/></svg></div><div class="md" role="group" aria-label="격자 종류 Grid type"><i></i><button>${L('사진','Photo')}</button><button>${L('영상','Video')}</button></div>`;
  const gw=$('.gw',b),ly=$$('.ly',b),bx=$$('.bx',b),vd=$$('video',b),ln=$$('svg path',b),dot=$('circle',b),md=$('.md',b),mb=$$('button',md);vd.forEach(v=>{v.muted=true;v.defaultPlaybackRate=v.playbackRate=.8});
  const SH=[[u=>.5-.09*Math.sin(u*6.283),v=>.56+.1*(v-.25),v=>.4-.16*(v-.75),0],[u=>.44+.16*u,v=>.36+.12*v,v=>.66-.1*v,1]];
  const CUT=[[.9,1.8],[2.3,3],[3.5,4.2]],VID=6,END=12;let full,part,sh=0,T=0,st=0;
  const seq=(f,a,z)=>Array.from({length:N+1},(_,i)=>f(a+(z-a)*i/N)),box=p=>{const X=p.map(q=>q[0]),Y=p.map(q=>q[1]),x=Math.min(...X),y=Math.min(...Y);return[x,y,Math.max(...X)-x,Math.max(...Y)-y]};
  const put=(e,q)=>['left','top','width','height'].forEach((k,i)=>e.style[k]=q[i]+'px'),play=()=>vd.forEach(x=>x.play().catch(()=>{}));
  const shape=k=>{sh=k;const[f,g,h,t]=SH[k],P=(u,v)=>t?[v*W,u*H]:[u*W,v*H],hit=g=>{let u=.5;for(let i=0;i<30;i++)u=g(f(u));return u},a=hit(g),c=hit(h),F=u=>P(u,f(u));
    const C=seq(F,0,1),G=seq(v=>P(g(v),v),0,f(a)),K=seq(v=>P(h(v),v),f(c),1);
    const low=[...C,P(1,1),P(0,1)],tr=[...G,...seq(F,a,1),P(1,0)],br=[...seq(F,c,1),P(1,1),...[...K].reverse()],tl=[P(0,0),...G,...seq(F,0,a).reverse()],bl=[...seq(F,0,c),...K,P(0,1)];
    [0,low,tr,br].forEach((p,i)=>ly[i].style.clipPath=p?`polygon(${p.map(q=>q.map(n=>n.toFixed(1)+'px').join(' ')).join()})`:'none');
    full=[[0,0,W,H],box(low),box(tr),box(br)];part=[box(tl),box(bl),full[2],full[3]];[C,G,K].forEach((p,i)=>ln[i].setAttribute('d','M'+p.map(q=>q.map(n=>n.toFixed(1)).join(' ')).join('L')))};
  const show=t=>{const n=CUT.filter(c=>t>=c[1]).length,v=t>=VID?1:0;ly.forEach((e,i)=>e.style.opacity=i<=n?1:0);bx.forEach((e,i)=>put(e,n>i+1?part[i]:full[i]));
    dot.style.opacity=0;CUT.forEach((c,i)=>{const p=ease(rng(t,...c));ln[i].style.strokeDashoffset=1-p;ln[i].style.opacity=p>0?1:0;if(p>0&&p<1){const q=ln[i].getPointAtLength(ln[i].getTotalLength()*p);dot.setAttribute('cx',q.x);dot.setAttribute('cy',q.y);dot.style.opacity=1}});
    if(v!=st){st=v;if(v){vd.forEach(x=>x.currentTime=0);play()}else setTimeout(()=>st||vd.forEach(x=>x.pause()),500)}
    md.classList.toggle('v',!!v);mb.forEach((x,i)=>x.setAttribute('aria-pressed',i==v));vd.forEach((x,i)=>x.style.opacity=t>=VID+i*.14?1:0)};
  mb[0].onclick=()=>{T=calm?5:0;show(T)};mb[1].onclick=()=>{T=VID;show(calm?VID+1:T)};
  new IntersectionObserver(e=>{if(st)e[0].isIntersecting?play():vd.forEach(x=>x.pause())}).observe(b);
  shape(0);show(calm?5:0);
  return(t,dt)=>{if(calm)return;T+=dt;if(T>2&&vd[0].preload!='auto')vd.forEach(x=>{x.preload='auto';x.load()});if(T>END+.5){T=0;shape(1-sh)}gw.classList.toggle('nt',T>END+.4||T<.1);gw.style.opacity=T>END?1-rng(T,END,END+.4):rng(T,0,.35);show(T>END+.45?0:Math.min(T,END))}},
tilt(b){const w=Math.min(b.clientWidth*.56,b.clientHeight*.52,300);b.style.perspective='900px';b.style.background='light-dark(#e8ebff,#262b45)';b.innerHTML=`<div class="ph" style="width:${w}px;height:${w*2.05}px;left:calc(50% - ${w/2}px);top:${Math.max(20,(b.clientHeight-w*2.05)/2)}px;will-change:transform;box-shadow:0 26px 50px #1b2a7a40">${I('s-f')}</div>`;b.firstChild.style.cssText+=`;padding-top:${w*.085}px;background:${SB['s-f']}`;
  const f=finger(b),e=b.firstChild;let a=0,c=0;return t=>{const p=f.go(t);a=mix(a,(p.x/b.clientWidth-.5)*46,.15);c=mix(c,(.5-p.y/b.clientHeight)*30,.15);e.style.transform=`rotateY(${a}deg) rotateX(${c}deg)`}},
stamp(b){b.style.borderRadius='0';b.style.overflow='visible';b.innerHTML=`<div class="ab" style="display:grid;grid-template:1fr 1fr/1fr 1fr;gap:8px">${['bouquet','cup','cake','plants'].map(n=>`<div class="c" style="position:relative;border-radius:16px;overflow:hidden">${I(n)}</div>`).join('')}</div>`;const C=$$('.c',b);let used=0,nx=0,i=0;
  const put=(u,v)=>C.forEach((c,n)=>{const w=cl(c.clientWidth*.26,38,72),h=w*1.06,e=document.createElement('div');$$('.seal',c).slice(0,-1).forEach(z=>z.remove());$$('.seal',c).forEach(z=>z.animate([{opacity:1},{opacity:0}],{duration:200,fill:'forwards'}).onfinish=()=>z.remove());e.className='seal';e.textContent='낙관';e.style.cssText=`position:absolute;width:${w}px;height:${h}px;font-size:${w*.44}px;left:${cl(u*c.clientWidth-w/2,6,c.clientWidth-w-6)}px;top:${cl(v*c.clientHeight-h/2,6,c.clientHeight-h-6)}px`;c.append(e);e.animate([{transform:'scale(2.3)',opacity:0},{transform:'scale(.9)',opacity:1,offset:.6},{transform:'none',opacity:1}],{duration:calm?1:340,delay:calm?0:n*90,fill:'backwards',easing:'cubic-bezier(.5,0,.7,1)'})});
  C.forEach(c=>c.addEventListener('click',e=>{used=1;const r=c.getBoundingClientRect();put((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)}));C.forEach((c,n)=>{c.tabIndex=0;c.setAttribute('role','button');c.setAttribute('aria-label',`도장 찍기 Stamp ${n+1}`);c.addEventListener('keydown',e=>{if(e.key=='Enter'){used=1;put(.3+n*.17,.8)}})});if(calm)put(.8,.8);
  return t=>{if(used||calm||i)return;if(!nx)nx=t+.5;if(t>nx){i=1;put(.82,.82)}}},
hold(b){b.style.overflow='visible';const c=document.createElement('canvas'),d=Math.min(2,devicePixelRatio||1),w=b.clientWidth,h=b.clientHeight;c.width=w*d;c.height=h*d;c.style.cssText='position:absolute;inset:0;width:100%;height:100%';const g=c.getContext('2d');g.scale(d,d);b.innerHTML='<div class="v" style="position:absolute;left:0;top:0;font-weight:750;letter-spacing:-.045em;line-height:1.1"></div><button class="press" style="position:absolute;left:0;right:0;bottom:0;height:62px;border-radius:99px;background:#2f6bff;font-weight:700;font-size:18px;touch-action:pan-y"></button>';b.prepend(c);const pal=new Image;pal.src='img/i-p.jpg';const v=$('.v',b),B=$('button',b);B.innerHTML=L('꾹 누르기','Press and hold');
  let P=[0],on=0,y=0,lim=0,msg='',used=0,T=0,al=0;const go=()=>{P=[0];on=1;y=0;lim=1.4+Math.random()*2.4;msg=''},end=()=>{if(on){on=0;msg='win'}};
  B.addEventListener('pointerdown',e=>{B.setPointerCapture(e.pointerId);used=1;go();e.preventDefault()});for(const n of['pointerup','pointercancel','lostpointercapture'])B.addEventListener(n,end);B.addEventListener('contextmenu',e=>e.preventDefault());B.addEventListener('keydown',e=>{if(!e.repeat&&(e.key==' '||e.key=='Enter')){used=1;go();e.preventDefault()}});B.addEventListener('keyup',end);
  if(calm){for(let i=0;i<70;i++)P.push(i*.32+Math.sin(i*.3)*1.4);y=22.5}
  return(t,dt)=>{if(!used&&!calm){T+=dt;if(!on&&!al&&T>.7){go();al=.9+Math.random()*(lim-1);T=0}else if(on&&T>al){end();T=0}}
    if(on){lim-=dt;y+=dt*(9+y*.55);if(lim<0){on=0;msg='lose';y*=.25;for(let i=0;i<8;i++)P.push(mix(P[P.length-1],y,.35))}else P.push(y+Math.sin(t*22)*.9)}
    const m=Math.max(15,...P),H=h-84,top=Math.min(112,H*.4);g.clearRect(0,0,w,h);g.strokeStyle='#ffffff17';g.lineWidth=1;for(let i=0;i<5;i++){g.beginPath();g.moveTo(0,top+(H-top)*i/4);g.lineTo(w,top+(H-top)*i/4);g.stroke()}
    const X=i=>i*Math.min(2.6,(w-46)/P.length)+22,Y=q=>H-(q+2)/(m+2)*(H-top);if(P.length>1){g.lineWidth=5;g.lineJoin=g.lineCap='round';g.strokeStyle=msg=='lose'?'#5b8cff':'#ff4d61';g.beginPath();P.forEach((q,i)=>i?g.lineTo(X(i),Y(q)):g.moveTo(X(i),Y(q)));g.stroke()}const i=P.length-1;g.fillStyle='#fff';g.beginPath();g.arc(X(i),Y(P[i]),pal.complete&&pal.width?21:8,0,7);g.fill();if(pal.complete&&pal.width){g.save();g.beginPath();g.arc(X(i),Y(P[i]),18.5,0,7);g.clip();g.drawImage(pal,X(i)-22,Y(P[i])-20,44,44);g.restore()}
    const s=msg=='win'?(EN()?`Off at +${y.toFixed(1)}%`:`+${y.toFixed(1)}%에서 내렸습니다`):msg=='lose'?(EN()?'It dropped. Let go sooner.':'꺾였습니다. 조금 더 빨리'):`+${y.toFixed(1)}%`;if(v.textContent!=s){v.textContent=s;v.style.fontSize=msg?'clamp(22px,2.6vw,32px)':'clamp(38px,4.4vw,60px)'}}}
};
