{
const H=document.documentElement,M=$('#main');if(calm)H.classList.add('calm');
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const X='target="_blank" rel="noopener"';
// 스토어 버튼은 항상 두 개. data.js에 ios 번호나 play 이름을 넣으면 '준비 중'이 '받기'로 바뀝니다.
const IC={ios:'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701',play:'M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z'};
const sb=(k,name,url,n)=>{const c=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]}"/></svg><span><small>${url?L(n?`받기 · ${n}+`:'받기',n?`Get it · ${n}+`:k=='ios'?'Download on':'Get it on'):L('준비 중','Coming to')}</small>${name}</span>`;return url?`<a class="sb" ${X} href="${url}">${c}</a>`:`<div class="sb off">${c}</div>`};
const AND=/Android/i.test(navigator.userAgent);
const stores=a=>`<div class="stores${AND&&a.play?' pf':''}">${sb('ios','App Store',a.ios&&'https://apps.apple.com/app/id'+a.ios)}${sb('play','Google Play',a.play&&'https://play.google.com/store/apps/details?id='+a.play,a.dl)}</div>`;
const col=a=>`--btn:${a.btn||a.fg};--btx:${a.btn?'#fff':a.bg};--fg:${a.fg};--sbg:${a.bg};background:${a.bg};color:${a.fg}`;
const num=(v,cap,plus='')=>`<span class="nb"><span class="num"${plus?` data-n="${v}"`:''}>${plus?0:v}</span>${plus?`<span class="num pl">${plus}</span>`:''}<small>${cap}</small></span>`;
const tile=(a,c,name,n,sub)=>`<button class="press rv ${c}" data-app="${APPS.indexOf(a)}" style="${col(a)}">${c.includes('jg')?I('fab'):''}${c.includes('pk')?`<span class="shot peek" style="background:${SB[a.shot]}">${I(a.shot)}</span>`:''}<span class="hd"><img class="ico" src="img/${a.ic}.jpg" alt="">${n||''}</span><span><b>${name}</b>${sub||a.s}</span></button>`;
const NM=a=>a.n.match(/ko">(.*?)</)[1]+' '+a.id;
let ci=0;const split=s=>`<span class="ln">${[...s].map(c=>c==' '?' ':`<span class="ch" style="--i:${ci++}">${c}</span>`).join('')}</span>`;
const lines=s=>s.split('|').map(l=>`<span class="bl">${l.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ')}</span>`).join('');

M.innerHTML=`
<section class="hero" id="top"><div class="hpin"><div class="htx"><h1 aria-label="Built for the everyday." lang="en"><span aria-hidden="true">${split('Built for')}${split('the everyday.')}</span></h1><p>${L('일상의 불편에서 시작하는 앱 스튜디오','An app studio that starts with everyday annoyances')}</p><div class="pick"><div class="pi">${APPS.map(a=>`<a href="#${a.id}" class="press" aria-label="${NM(a)}"><img src="img/${a.ic}.jpg" alt=""></a>`).join('')}</div><p class="pw" aria-hidden="true"></p></div></div><canvas aria-hidden="true"></canvas>
<div class="blue"><p>${L(lines('찾아도 없던 기능, 쓰다가 불편했던 점.|거기서 앱 하나가 시작됩니다.'),lines('The feature nobody built.|The step that got in the way.|That is where each app begins.'))}</p></div></div><u class="sn"></u></section>
<section class="stack">${APPS.map((a,i)=>`<article class="app" id="${a.id}" style="--n:${i};${col(a)}"><div class="top"><img src="img/${a.ic}.jpg" alt="">${a.n}<small>${a.s}</small></div><h2>${a.t}</h2><p class="ds">${a.d[0]}</p>${stores(a)}<div class="toy" data-toy="${a.toy}"></div><p class="hint">${a.hint}</p></article><div class="gap"></div>`).join('')}${APPS.map(()=>'<u class="sn"></u>').join('')}</section>
<section class="side" id="side"><div class="spin"><h2>${L('실제 화면','Inside the apps')}</h2><div class="rw" tabindex="-1"><div class="row">${SHOTS.map(s=>`<figure style="margin:0"><div class="shot" style="background:${SB[s[0]]}">${I(s[0])}</div><figcaption class="cap">${L(s[1],s[2])}</figcaption></figure>`).join('')}</div></div></div></section>
<section class="sec st"><h2 class="rv"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC.ios}"/></svg>App Store</h2><p>${L(`아이폰·아이패드 앱 ${APPS.filter(a=>a.ios).length}개`,`${APPS.filter(a=>a.ios).length} apps for iPhone and iPad`)}</p></section>
<section class="bento">${APPS.filter(a=>a.ios).map((a,i)=>tile(a,i==0?'w2 jg':i%3==0?'w2 pk':'',a.n,a.rate&&num(a.rate[0],L(`별점 · 평가 ${a.rate[1]}개`,`stars · ${a.rate[1]} ratings`)))).join('')}</section>
<section class="sec st"><h2 class="rv"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC.play}"/></svg>Google Play</h2><p>${L(`안드로이드 앱 ${APPS.filter(a=>a.play).length}개, 준비 중 ${APPS.filter(a=>!a.play).length}개`,`${APPS.filter(a=>a.play).length} app for Android, ${APPS.filter(a=>!a.play).length} on the way`)}</p></section>
<section class="bento">${APPS.filter(a=>a.play).map(a=>tile(a,'w2 big',a.gn||a.n,a.dl&&num(a.dl,L('다운로드','downloads'),'+'),a.gs)).join('')}<div class="rv w2 big soon"><span class="ics">${APPS.filter(a=>!a.play).map(a=>`<img class="ico" src="img/${a.ic}.jpg" alt="">`).join('')}</span><span><b>${L('준비 중','On the way')}</b>${APPS.filter(a=>!a.play).map(a=>a.n).join(', ')}</span></div></section>
<section class="sec st"><h2 class="rv">${L('곧 나옵니다','Coming next')}</h2></section>
<section class="bento nx">${NEXT.map(a=>`<div class="rv" style="background:${a.bg};color:${a.fg}"><img src="img/${a.ic}.jpg" alt="" loading="lazy"><span><em>${a.st}</em><b>${a.n}</b>${a.s}</span></div>`).join('')}</section>
<section class="bento etc"><a class="press rv" target="_blank" rel="noopener" href="https://www.youtube.com/@melangelab"><svg width="58" height="42" viewBox="0 0 58 42" aria-hidden="true"><rect width="58" height="42" rx="12" fill="#f03"/><path d="M23 12l16 9-16 9Z" fill="#fff"/></svg><span><b>YouTube</b>${L('사용법과 새 소식','How-tos and news')}</span></a></section>
<section class="sec"><h2 class="rv">${L('자주 묻는 질문','Questions')}</h2></section>
<section class="faq">${FAQ.map((f,i)=>`<div class="q"><button aria-expanded="false" aria-controls="an${i}">${f[0]}<i></i></button><div class="an" id="an${i}"><div><p>${f[1]}</p></div></div></div>`).join('')}</section>
<section class="talk"><h2 class="rv">${L('있었으면 하는 앱,<br>알려 주세요','Wish there were<br>an app for it?')}</h2><a href="mailto:melange.labb@gmail.com">melange.labb@gmail.com</a>
<div class="goo"><svg viewBox="0 0 330 250" aria-hidden="true"><filter id="g" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceGraphic" stdDeviation="9"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -9"/></filter><g filter="url(#g)" fill="#294EF9"><circle r="44"/><circle r="44"/><circle r="44"/><circle r="56"/></g></svg>
<button data-g="mail">${L('메일 복사','Copy mail')}</button><a data-g="yt" target="_blank" rel="noopener" href="https://www.youtube.com/@melangelab">YouTube</a><button data-g="up">${L('맨 위로','To top')}</button><button class="m" aria-expanded="false">${L('열기','Open')}</button></div></section>
<footer><div class="play"><div class="vf" aria-hidden="true">${[...'melange.lab'].map((c,i)=>`<span${i==7?' style="color:#5b7bff"':''}>${c}</span>`).join('')}</div>${APPS.map(a=>`<div class="ic">${I(a.ic)}</div>`).join('')}</div>
<div class="ft">${APPS.map(a=>`<div><b>${a.n}</b><a href="${S+a.site}" target="_blank" rel="noopener" aria-label="${NM(a)} 지원 Support">${L('지원','Support')}</a><a href="${S+a.pv}" target="_blank" rel="noopener" aria-label="${NM(a)} 개인정보 Privacy">${L('개인정보','Privacy')}</a></div>`).join('')}<p>© 2026 Melange Lab</p></div></footer>`;
$('[data-wm]').setAttribute('d',WM);

// ── 언어
const lang=l=>{H.lang=l;store('ml-lang',l);const b=$(`.lang [data-l=${l}]`),i=$('.lang i');i.style.width=b.offsetWidth+'px';i.style.transform=`translateX(${b.offsetLeft}px)`;$$('.lang button').forEach(x=>x.setAttribute('aria-pressed',x==b));wn=-1;setTimeout(layout,0)};
$('.lang').onclick=e=>{const b=e.target.closest('button');b&&lang(b.dataset.l)};

// ── 보이는 것만 계산
const run=new Map(),vis=new Set(),io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target)),{rootMargin:'60px'});
const every=(el,f)=>{run.set(el,f);io.observe(el)};
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;ro.unobserve(e.target);e.target.classList.add('on');const n=$('.num[data-n]',e.target);if(n)count(n);setTimeout(()=>e.target.classList.remove('rv','on'),1500)}),{threshold:.18});
$$('.rv').forEach((e,i)=>{if(e.parentElement.matches('.bento'))e.style.setProperty('--d',[...e.parentElement.children].indexOf(e)%3*.08+'s');ro.observe(e)});
const count=n=>{const to=+n.dataset.n,dg=n.dataset.n.includes('.')?1:0,s=performance.now();if(calm)return n.textContent=n.dataset.n;const f=t=>{const p=cl((t-s)/1500);n.textContent=(to*out(p)).toFixed(dg);p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)};

// ── 첫 화면: 점으로 된 m, 점 속으로 들어가기
const hero=$('.hero'),pin=$('.hpin'),cv=$('canvas',pin),g=cv.getContext('2d'),blue=$('.blue'),htx=$('.htx');let dots=[],D={},vw,vh,ink='#111';const hp={x:-999,y:-999};
pin.addEventListener('pointermove',e=>{const r=pin.getBoundingClientRect();hp.x=e.clientX-r.left;hp.y=e.clientY-r.top;hp.h=performance.now()+1500});
function heroLayout(){vw=pin.clientWidth;vh=pin.clientHeight;const d=Math.min(2,devicePixelRatio||1);cv.width=vw*d;cv.height=vh*d;g.setTransform(d,0,0,d,0,0);ink=getComputedStyle(H).color;
  const see=innerHeight,wide=vw>=700&&vw>see*1.1,top=wide?70:htx.offsetTop+htx.offsetHeight+16,room=see-top-26,k=Math.max(.2,Math.min(wide?vw*.36/490:vw>600?vw*.62/490:(vw-44)/490,room/466*(wide?.86:1))),cx=wide?Math.min(vw*.75,vw/2+400):vw/2,base=wide?see/2+34+233*k:see-26;D={x:cx,y:base-(714-300)*k,r:50*k,k};
  const o=document.createElement('canvas');o.width=vw;o.height=vh;const x=o.getContext('2d',{willReadFrequently:true});x.translate(cx-512*k,base-714*k);x.scale(k,k);x.fill(new Path2D(MM));x.beginPath();x.arc(512,300,50,0,7);x.fill();const px=x.getImageData(0,0,o.width,o.height).data,st=Math.max(5,k*7.6),old=dots;dots=[];
  for(let j=0,y=base-714*k+240*k;y<base;y+=st*.87,j++)for(let i=cx-260*k+(j%2)*st/2;i<cx+260*k;i+=st)if(px[((y|0)*o.width+(i|0))*4+3]>128){const p=old[dots.length];dots.push({hx:i,hy:y,x:p?p.x:Math.random()*vw,y:p?p.y:see+Math.random()*120,vx:0,vy:0,b:y<D.y+D.r+2})}
  D.s=st*.36}
every(hero,(t,dt)=>{const p=calm?0:cl(-hero.getBoundingClientRect().top/(hero.offsetHeight-innerHeight)),a=1-rng(p,.06,.26);htx.style.opacity=1-rng(p,.03,.17);htx.style.transform=`translateY(${-rng(p,0,.2)*60}px)`;
  if(a>0){g.clearRect(0,0,vw,vh);let X=hp.x,Y=hp.y;if(calm||!(hp.h>performance.now()))X=-999;const R=70*Math.max(.8,D.k*1.3),R2=R*R,f=Math.min(2,dt*60);
    for(const col of[0,1]){g.fillStyle=col?'#294EF9':ink;g.globalAlpha=col?1:a;g.beginPath();for(const o of dots){if(+o.b!=col)continue;const dx=o.x-X,dy=o.y-Y,d=dx*dx+dy*dy;if(d<R2){const r=Math.sqrt(d)||1,q=(1-d/R2)*3.4*f;o.vx+=dx/r*q;o.vy+=dy/r*q}const hx=col?mix(o.hx,D.x,rng(p,0,.09)):o.hx,hy=col?mix(o.hy,D.y,rng(p,0,.09)):o.hy+p*240*((o.hx*7%13)/13);if(calm){o.x=hx;o.y=hy}else{o.vx=(o.vx+(hx-o.x)*.05*f)*Math.pow(.84,f);o.vy=(o.vy+(hy-o.y)*.05*f)*Math.pow(.84,f);o.x+=o.vx*f;o.y+=o.vy*f}g.moveTo(o.x+D.s,o.y);g.arc(o.x,o.y,D.s,0,7)}g.fill()}g.globalAlpha=1}
  if(!calm){const q=rng(p,.05,.46),R=Math.hypot(Math.max(D.x,vw-D.x),Math.max(D.y,vh-D.y))+10,r=q?D.r*rng(p,.05,.09)*Math.pow(R/D.r,ease(rng(p,.08,.46))):0;blue.style.clipPath=q>=1?'none':`circle(${r}px at ${D.x}px ${D.y}px)`;blue.style.visibility=r?'visible':'hidden';blue.firstChild.style.opacity=rng(q,.55,.85);
    const w=$$(EN()?'.en .w':'.ko .w',blue);w.forEach((e,i)=>e.style.opacity=mix(.38,1,rng(p,.5+i/w.length*.34,.5+(i+1.4)/w.length*.34)))}});

// ── 첫 화면 앱 고르기: 단어 바꾸기
const pw=$('.pw'),pi=$$('.pi a');let wn=-1;
every($('.pick'),t=>{const c=3.2,i=calm?0:Math.floor(t/c)%APPS.length,r=t%c;if(i!=wn){wn=i;pw.innerHTML=`<span>${APPS[i].w}</span><b>${APPS[i].n}</b>`;pi.forEach((e,n)=>e.classList.toggle('on',n==i))}if(!calm){const a=out(rng(r,0,.45)),b=rng(r,c-.2,c);pw.style.opacity=a-b;pw.style.transform=`translateY(${(1-a)*14}px)`}});
// 카드 i가 제자리에 섰을 때의 스크롤 위치
const cardY=i=>$('.stack').offsetTop+parseFloat(getComputedStyle($('.stack')).paddingTop)-80+i*($('.app').offsetHeight+26+$('.gap').offsetHeight-9);
const jump=e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href').slice(1),i=APPS.findIndex(x=>x.id==h);e.preventDefault();scrollTo({top:i<0?0:calm&&innerHeight<=560?$('#'+h).offsetTop:cardY(i),behavior:calm?'auto':'smooth'})};
document.addEventListener('click',jump);
const nv=$('.nv');nv.innerHTML='<i></i>'+APPS.map(a=>`<a href="#${a.id}" aria-label="${NM(a)}"><img src="img/${a.ic}.jpg" alt=""></a>`).join('');

// ── 앱 카드
const apps=$$('.app');let toys=[];
every($('.stack'),()=>{const r=apps.map(a=>a.getBoundingClientRect().top);let cur=-1;r.forEach((y,i)=>{if(y<innerHeight*.5)cur=i});if($('.stack').getBoundingClientRect().bottom<innerHeight*.4)cur=-1;const m=$('i',nv);m.style.opacity=cur<0?0:1;if(cur>=0)m.style.transform=`translateX(${$$('a',nv)[cur].offsetLeft}px)`;if(calm||innerHeight<=560)return;apps.forEach((a,i)=>{let n=0;for(let j=i+1;j<apps.length;j++)n+=1-rng(r[j],80+j*9,innerHeight*.9);a.style.transform=n?`scale(${(1-n*.028).toFixed(4)})`:''})});
function buildToys(){$$('.toy').forEach(o=>{const e=o.cloneNode(false);e.removeAttribute('style');o.replaceWith(e);io.unobserve(o);run.delete(o);vis.delete(o);const f=TOY[e.dataset.toy](e);let go=0;every(e,(t,dt)=>{if(!go){const r=e.getBoundingClientRect();if(r.top+r.height*.7>innerHeight||e.closest('.app').getBoundingClientRect().top>innerHeight*.34)return;go=1}f(t,dt)})})}

// ── 옆으로 흐르기
const side=$('.side'),row=$('.row');let far=0;every(side,()=>{if(!calm)row.style.transform=`translateX(${-cl(-side.getBoundingClientRect().top/(side.offsetHeight-innerHeight))*far}px)`});

// ── 상세: 누른 상자가 화면이 되기
const sh=$('#sheet');let from,busy;
const inset=b=>{const r=b.getBoundingClientRect();return`inset(${Math.max(0,r.top)}px ${innerWidth-r.right}px ${Math.max(0,innerHeight-r.bottom)}px ${r.left}px round 28px)`};
$('#main').addEventListener('click',e=>{const b=e.target.closest('[data-app]');if(!b||busy)return;const a=APPS[b.dataset.app];from=b;sh.style.cssText=col(a);sh.innerHTML=`<button class="cls press" aria-label="닫기 Close"><svg width="20" height="20" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M3 3l14 14M17 3L3 17"/></svg></button><div class="sin"><div style="display:grid;gap:20px"><img class="ico" src="img/${a.ic}.jpg" alt=""><h2>${a.t}</h2><ul>${a.d.map(x=>`<li>${x}</li>`).join('')}<li>${a.p}</li></ul>${stores(a)}${a.playn?`<p style="font-size:15px;opacity:.75">${a.playn}</p>`:''}<div class="lk"><a href="${S+a.site}" target="_blank" rel="noopener">${L('지원','Support')}</a><a href="${S+a.pv}" target="_blank" rel="noopener">${L('개인정보 처리방침','Privacy policy')}</a></div></div><div class="shot big" style="background:${SB[a.shot]}">${I(a.shot)}</div></div>`;
  sh.setAttribute('aria-label',NM(a));sh.hidden=false;sh.scrollTop=0;H.style.overflow='hidden';sh.animate([{clipPath:inset(b)},{clipPath:'inset(0px 0px 0px 0px round 0px)'}],{duration:calm?1:560,easing:'cubic-bezier(.2,.85,.2,1)'});$('.sin',sh).animate([{opacity:0,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:calm?1:500,delay:calm?0:120,fill:'backwards',easing:'ease-out'});$('.cls',sh).focus({preventScroll:true})});
const shut=()=>{if(sh.hidden||busy)return;busy=1;H.style.overflow='';sh.animate([{clipPath:'inset(0px 0px 0px 0px round 0px)'},{clipPath:inset(from)}],{duration:calm?1:420,easing:'cubic-bezier(.4,0,.2,1)'}).onfinish=()=>{sh.hidden=true;busy=0;from.focus({preventScroll:true})}};
sh.addEventListener('click',e=>e.target.closest('.cls')&&shut());addEventListener('keydown',e=>{if(e.key=='Escape')shut();if(e.key=='Tab'&&!sh.hidden){const f=$$('a,button',sh),a=document.activeElement;if(e.shiftKey&&a==f[0]){f.at(-1).focus();e.preventDefault()}else if(!e.shiftKey&&a==f.at(-1)){f[0].focus();e.preventDefault()}}});

// ── 질문
$('.faq').onclick=e=>{const b=e.target.closest('button');if(!b)return;const o=b.getAttribute('aria-expanded')!='true';$$('.faq button').forEach(x=>{const y=o&&x==b;x.setAttribute('aria-expanded',y);x.nextElementSibling.classList.toggle('on',y)})};

// ── 물방울 연락 버튼
const goo=$('.goo'),gc=$$('circle',goo),gb=$$('[data-g]',goo),gm=$('.m',goo),GP=[[52,92],[165,46],[278,92],[165,184]];let go=0,gt=0,gv=0,gs=0;
const gset=v=>{gt=v;gm.setAttribute('aria-expanded',!!v);gm.setAttribute('aria-label',v?'닫기 Close':'연락 Contact');gm.innerHTML=v?'<svg width="22" height="22" stroke="#fff" stroke-width="2.8" stroke-linecap="round" style="position:static;width:22px;height:22px"><path d="M3 3l16 16M19 3L3 19"/></svg>':L('연락하기','Contact');gb.forEach(b=>{b.style.pointerEvents=v?'':'none';b.tabIndex=v?0:-1})};gset(0);gm.onclick=()=>{gs=1;gset(gt?0:1)};
gb[0].onclick=async()=>{const a='melange.labb@gmail.com';let ok=1;try{await navigator.clipboard.writeText(a)}catch(e){const x=document.createElement('textarea');x.value=a;document.body.append(x);x.select();ok=document.execCommand('copy');x.remove()}const h=L('메일 복사','Copy mail');gb[0].innerHTML=ok?L('복사됨','Copied'):L('위 주소로','See above');setTimeout(()=>gb[0].innerHTML=h,1600)};gb[2].onclick=()=>scrollTo({top:0,behavior:calm?'auto':'smooth'});
every(goo,(t,dt)=>{if(!gs&&goo.getBoundingClientRect().top<innerHeight*.62){gs=1;gset(1)}if(calm)go=gt;else{gv+=((gt-go)*130-gv*13)*dt;go+=gv*dt}
  GP.forEach((p,i)=>{const x=mix(165,p[0],i==3?1:go),y=mix(i==3?p[1]:184,p[1],i==3?1:go);gc[i].setAttribute('cx',x);gc[i].setAttribute('cy',y);const b=i==3?gm:gb[i],r=i==3?56:44;b.style.transform=`translate(${x-r}px,${y-r}px)`;if(i<3)b.style.opacity=rng(go,.55,.95)})});

// ── 맨 아래: 굵기가 변하는 글자 + 던지는 아이콘
const pl=$('.play'),vf=$$('.vf span'),pf=finger(pl,.42,.1);let sz=76,vx=[];const O=$$('.ic').map((e,i)=>{const o={e,x:0,y:-120-i*70,vx:(i-1.5)*60,vy:0,a:0,g:0,i};let lx,ly,lt;
  e.addEventListener('pointerdown',v=>{e.setPointerCapture(v.pointerId);o.g=1;o.vx=o.vy=0;lx=v.clientX;ly=v.clientY;lt=performance.now();v.preventDefault()});
  e.addEventListener('pointermove',v=>{if(!o.g)return;const n=performance.now(),d=Math.max(8,n-lt)/1000;o.vx=mix(o.vx,(v.clientX-lx)/d,.5);o.vy=mix(o.vy,(v.clientY-ly)/d,.5);o.x+=v.clientX-lx;o.y+=v.clientY-ly;lx=v.clientX;ly=v.clientY;lt=n});
  for(const n of['pointerup','pointercancel'])e.addEventListener(n,()=>{o.g=0;o.vx=cl(o.vx,-2200,2200);o.vy=cl(o.vy,-2200,2200)});return o});
function footLayout(){sz=cl(pl.clientWidth*.17,68,150);O.forEach(o=>{o.e.style.width=o.e.style.height=sz+'px';if(!o.set){o.set=1;o.x=pl.clientWidth*(.1+o.i*.21)}});vf.forEach(e=>e.style.fontWeight='');vx=vf.map(e=>e.offsetLeft+e.offsetWidth/2)}
every(pl,(t,dt)=>{const p=pf.go(t),w=pl.clientWidth,on=p.h>performance.now();vf.forEach((e,i)=>{const d=Math.exp(-Math.pow((p.x-vx[i])/(w*.15),2)),n=calm?500:Math.round(mix(e._n||(i<7?600:300),on?140+d*700:i<7?600:300,.14));if(e._n!=n){e._n=n;e.style.fontWeight=n}});
  const W=w-sz,B=pl.clientHeight-sz;for(const o of O){if(calm){o.y=B;o.x=w*(.08+o.i*.22)}else if(!o.g){o.vy+=1900*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;if(o.y>B){o.y=B;o.vy=Math.abs(o.vy)<70?0:-o.vy*.56;o.vx*=.93}if(o.x<0){o.x=0;o.vx*=-.7}if(o.x>W){o.x=W;o.vx*=-.7}}o.a=mix(o.a,cl(o.vx*.04,-24,24),.16)}
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const a=O[i],b=O[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,m=sz*1.02;if(d<m){const q=(m-d)/2,ux=dx/d,uy=dy/d,rv=(b.vx-a.vx)*ux+(b.vy-a.vy)*uy;if(!a.g){a.x-=ux*q;a.y-=uy*q}if(!b.g){b.x+=ux*q;b.y+=uy*q}if(rv<0){if(!a.g){a.vx+=rv*ux*.8;a.vy+=rv*uy*.8}if(!b.g){b.vx-=rv*ux*.8;b.vy-=rv*uy*.8}}}}
  O.forEach(o=>o.e.style.transform=`translate(${o.x}px,${o.y}px) rotate(${o.a}deg)`)});

// ── 배치와 실행
let W0=0,H0=0;function layout(){heroLayout();far=Math.max(0,row.scrollWidth-row.parentElement.clientWidth);if(!calm)side.style.height=innerHeight+far*1.8+'px';footLayout();$$('.stack .sn').forEach((e,i)=>e.style.top=cardY(i)-$('.stack').offsetTop+'px');$('.hero>.sn').style.top=(hero.offsetHeight-innerHeight)*.92+'px';
  const i=$('.lang i'),b=$('.lang [aria-pressed=true]');if(b){i.style.width=b.offsetWidth+'px';i.style.transform=`translateX(${b.offsetLeft}px)`}}
lang(store('ml-lang')||(/^ko/i.test(navigator.language)?'ko':'en'));
const full=()=>{W0=innerWidth;H0=innerHeight;layout();buildToys()};full();
let rz;addEventListener('resize',()=>{if(innerWidth==W0&&Math.abs(innerHeight-H0)<130)return;clearTimeout(rz);rz=setTimeout(full,200)});
document.fonts&&document.fonts.ready.then(()=>layout());
const th=()=>{ink=getComputedStyle(H).color};new MutationObserver(()=>setTimeout(th,0)).observe(H,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',th);
// 첫 손짓 때 켬: 처음부터 켜면 배치가 바뀔 때 브라우저가 첫 화면을 건너뛴다
addEventListener('touchstart',()=>H.classList.add('snp'),{passive:true,once:true});
let ly=0;addEventListener('scroll',()=>{const y=scrollY,n=$('#nav');if(y<60)n.classList.remove('min');else if(y>ly+6)n.classList.add('min');else if(y<ly-14)n.classList.remove('min');ly=y},{passive:true});
$('#nav').addEventListener('transitionend',e=>{if(e.target.id=='nav')layoutLang()});const layoutLang=()=>{const i=$('.lang i'),b=$('.lang [aria-pressed=true]');i.style.width=b.offsetWidth+'px';i.style.transform=`translateX(${b.offsetLeft}px)`};
let last=0;const frame=n=>{const t=n/1000,dt=Math.min(.04,Math.max(.001,t-last));last=t;for(const e of vis){const f=run.get(e);if(f)try{f(t,dt)}catch(x){run.delete(e);console.error(x)}}requestAnimationFrame(frame)};requestAnimationFrame(frame);
}
