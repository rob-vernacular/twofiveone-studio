/* Studio 2355 site, Altimeter. The page is a climb: 2355 m at the top, the summit at the end. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const K={kin:!RM,snd:false,subs:[]};
const DPR=Math.min(2,devicePixelRatio||1);
const pad=(n,l=2)=>String(n).padStart(l,'0');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* sound: a dry click, off until asked */
let AC;
const click=(f=1600,d=.025,v=.05)=>{if(!K.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.01)}catch(e){}};

/* controls */
const ctl=document.createElement('div');ctl.className='ctl';
ctl.innerHTML=`<button type="button" id="kin" aria-pressed="${K.kin}">Motion: ${K.kin?'on':'off'}</button><button type="button" id="snd" aria-pressed="false">Sound: off</button>`;
document.body.appendChild(ctl);
$('#kin').addEventListener('click',e=>{K.kin=!K.kin;e.currentTarget.setAttribute('aria-pressed',K.kin);e.currentTarget.textContent=`Motion: ${K.kin?'on':'off'}`;K.subs.forEach(f=>f(K.kin));click(900)});
$('#snd').addEventListener('click',e=>{K.snd=!K.snd;e.currentTarget.setAttribute('aria-pressed',K.snd);e.currentTarget.textContent=`Sound: ${K.snd?'on':'off'}`;click(2200)});

/* ticker, faster with scroll velocity */
const tk=$('#tk'),SEG='GLOBAL STANDARD. ZERO RED TAPE. // BY INTRODUCTION ONLY // MADE IN ADDIS. BUILT FOR ANYWHERE. // NO PITCHES. NO MIDDLE LAYERS. // DAYS, NOT QUARTERS. // THIN AIR ISSUE 01 OUT NOW // ';
tk.textContent=SEG.repeat(4);{let tx=0,vel=0,ly=scrollY;const loop=()=>{const y=scrollY;vel=vel*.9+Math.abs(y-ly)*.12;ly=y;if(K.kin)tx-=1.2+Math.min(vel,16);const w=tk.scrollWidth/4;if(-tx>w)tx+=w;tk.style.transform=`translateX(${tx}px)`;requestAnimationFrame(loop)};requestAnimationFrame(loop)}

/* hero: eight hard cuts on load, then one frame every 2.4 s */
const cuts=$$('.hero .cut'),names=[['City at night','Photo Abenezer Shewaga // Unsplash'],['Above the cloud','Render // Studio 2355'],['Towers at night','Photo Yared Mersha // Unsplash'],['The line, in light','Render // Studio 2355'],['Above the city','Photo Gift Habeshaw // Unsplash'],['Plaster survey','Render // Studio 2355'],['Highland road','Photo Clay Knight // Unsplash'],['Moon over the city','Photo Sintayehu Arega // Unsplash']];
const show=i=>{cuts.forEach((c,k)=>c.classList.toggle('on',k===i));$('#fr').innerHTML=`Frame ${pad(i+1)} / 08 // ${names[i][0]}<br><span class="dim">${names[i][1]}</span>`;click(300+i*120,.02,.04)};
cuts.forEach(c=>{c.loading='eager'});
let hn=0,hi=0;const intro=setInterval(()=>{if(!K.kin){clearInterval(intro);hn=17;show(0);return}show(hn%8);hn++;if(hn>=17){clearInterval(intro);show(0)}},90);
setInterval(()=>{if(!K.kin||hn<17||scrollY>innerHeight)return;hi=(hi+1)%8;show(hi)},2400);
const SUBS=['Made in Addis. Built for anywhere.','Built at 2,355 metres.','Brand, digital, social, leadership.','No pitches. No middle layers.'];
{let si=0;setInterval(()=>{if(!K.kin)return;si=(si+1)%SUBS.length;$('#sub').textContent=SUBS[si]},4200)}

/* ---------- the altimeter ---------- */
const TOP=Math.round(Ground.zmax),BASE=2355,body=document.body,rail=$('#rail'),tape=$('#tape'),readN=$('#readN'),meter=$('#meter');
const secs=$$('[data-alt]').map(el=>({el,alt:+el.dataset.alt,name:el.dataset.stn,id:el.id}));
let tops=[],docEnd=1;
const measure=()=>{tops=secs.map(s=>s.el.getBoundingClientRect().top+scrollY);tops[0]=innerHeight*.2355;docEnd=document.documentElement.scrollHeight};
const altAt=y=>{ // y = page position of the datum line
 for(let i=secs.length-1;i>=0;i--)if(y>=tops[i]){const a0=secs[i].alt,a1=i+1<secs.length?secs[i+1].alt:TOP,y1=i+1<secs.length?tops[i+1]:docEnd-innerHeight*(1-.2355);return{a:a0+(a1-a0)*Math.min(1,Math.max(0,(y-tops[i])/Math.max(1,y1-tops[i]))),i}}
 return{a:BASE,i:0}};
/* the tape: 20 m contours, 100 m index, stations ride on it. The needle is the datum, fixed at 23.55% */
const PPM=1.15;
const buildTape=()=>{
 const h=(TOP-BASE)*PPM;let s=`<svg width="${132}" height="${h+40}" viewBox="0 -20 132 ${h+40}" aria-hidden="true">`;
 for(let a=Math.ceil(BASE/20)*20;a<=TOP;a+=20){const y=(TOP-a)*PPM,ix=a%100===0;s+=`<line x1="${ix?96:110}" x2="132" y1="${y}" y2="${y}" stroke="#F1EFE8" stroke-width="${ix?2:1}" opacity="${ix?1:.5}"/>`;if(ix)s+=`<text x="92" y="${y+4}" text-anchor="end" fill="#F1EFE8" opacity=".55" font-family="IBM Plex Mono" font-size="10">${a}</text>`}
 s+=`<line x1="131" x2="131" y1="0" y2="${h}" stroke="#F1EFE8" stroke-width="2"/></svg>`;
 tape.innerHTML=s+secs.map((st,i)=>`<button type="button" class="stn" data-i="${i}" style="top:${(TOP-st.alt)*PPM}px"><span>${esc(st.name)}<small>${st.alt} m</small></span></button>`).join('');
 tape.style.cssText=`position:absolute;left:0;right:0;top:0;height:${h}px;will-change:transform`;
 $('#stations').innerHTML=secs.map((st,i)=>`<button type="button" class="stn" data-i="${i}"><span>${esc(st.name)}<small>${st.alt} m</small></span></button>`).join('');
};
buildTape();
const go=i=>{const t=tops[i]-(i===0?0:innerHeight*.2355-6);scrollTo({top:Math.max(0,t),behavior:'instant'});rail.classList.remove('open');$('#read').setAttribute('aria-expanded','false');click(2000,.04,.06)};
rail.addEventListener('click',e=>{const b=e.target.closest('.stn');if(b)go(+b.dataset.i)});
$('#read').addEventListener('click',()=>{if(innerWidth>=900){go(0);return}const o=rail.classList.toggle('open');$('#read').setAttribute('aria-expanded',o)});
const scaleBox=$('.scale',rail);
let la=-1,compact=false,cur=-1;
const tick=()=>{
 const y=scrollY+innerHeight*.2355,{a,i}=altAt(y),A=Math.round(a);
 if(A!==la){if(la>0&&Math.floor(A/20)!==Math.floor(la/20))click(1800,.012,.03);la=A;readN.textContent=A;meter.firstChild.nodeValue=A}
 const sr=scaleBox.getBoundingClientRect(),needle=innerHeight*.2355-sr.top;tape.style.transform=`translateY(${needle-(TOP-a)*PPM}px)`;
 if(i!==cur){cur=i;$$('.stn',rail).forEach(b=>b.setAttribute('aria-current',+b.dataset.i===i?'true':'false'))}
 const c=scrollY>innerHeight*.42;if(c!==compact){compact=c;body.classList.toggle('compact',c);body.classList.toggle('expand',!c&&scrollY>0);click(c?2600:900,.05,.07)}
};
addEventListener('scroll',tick,{passive:true});
addEventListener('resize',()=>{measure();tick()});
addEventListener('load',()=>{measure();tick()});
measure();tick();
document.addEventListener('ground:ready',()=>{measure();tick()});

/* ---------- the climb: same brief, two routes, on the real ground ---------- */
const mapEl=$('#map'),cvM=$('#mapC'),svM=$('#mapS');
const G=Ground,KM=.1105; // one grid cell is about 110 m on the ground
const S0=G.geo(9.0105,38.7613); // Meskel Square, the city floor
let P0=S0,best=0;for(let v=4;v<S0[1]-20;v++)for(let u=Math.max(0,Math.round(S0[0]-40));u<Math.min(G.W,S0[0]+40);u++){const e=G.at(u,v);if(e>best){best=e;P0=[u,v]}}
const SUMMIT=Math.round(G.at(P0[0],P0[1]));
const dx=P0[0]-S0[0],dy=P0[1]-S0[1],L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L;
const pt=(t,o=0)=>[S0[0]+dx*t+nx*o,S0[1]+dy*t+ny*o];
/* ours: the fall line */
const OURS=[];for(let k=0;k<=120;k++)OURS.push(pt(k/120));
/* theirs: switchbacks, a status call loop, a revision round that gives height back, a sign-off queue */
const THEIRS=[],STOPS=[];const amp=Math.min(16,L*.2);
const zig=(t0,t1,n,o0)=>{for(let k=1;k<=n;k++){const t=t0+(t1-t0)*k/n;THEIRS.push(pt(t,amp*Math.sin(k/n*Math.PI*Math.max(1,Math.round(Math.abs(t1-t0)*14)))))}};
THEIRS.push(pt(0));zig(0,.24,40);
{const c=THEIRS[THEIRS.length-1];STOPS.push({p:c,label:'Status call',at:THEIRS.length-1});for(let k=1;k<=36;k++){const a=k/36*Math.PI*2*2;THEIRS.push([c[0]+Math.sin(a)*4.2,c[1]-(1-Math.cos(a))*4.2])}}
zig(.24,.52,46);
STOPS.push({p:THEIRS[THEIRS.length-1],label:'Revision round',at:THEIRS.length-1});
zig(.52,.36,28);STOPS.push({p:THEIRS[THEIRS.length-1],label:'Back down',at:THEIRS.length-1,sub:true});
zig(.36,.8,60);
const QAT=THEIRS.length-1;STOPS.push({p:THEIRS[QAT],label:'Sign-off queue',at:QAT,wait:true});
zig(.8,1,30);
const lens=path=>{const d=[0];for(let k=1;k<path.length;k++)d.push(d[k-1]+Math.hypot(path[k][0]-path[k-1][0],path[k][1]-path[k-1][1]));return d};
const DO=lens(OURS),DT=lens(THEIRS);
let mapR=null;
let OFF=null;
const drawMap=()=>{
 const r=mapEl.getBoundingClientRect(),rot=r.width>r.height*1.05,iw=rot?r.height:r.width,ih=rot?r.width:r.height;
 if(!OFF){OFF=document.createElement('canvas');OFF.setAttribute('aria-hidden','true');OFF.style.cssText='position:absolute;left:-99999px;top:0';document.body.appendChild(OFF)}
 OFF.style.width=iw+'px';OFF.style.height=ih+'px';
 const xs=THEIRS.map(p=>p[0]).concat(OURS.map(p=>p[0])),ys=THEIRS.map(p=>p[1]).concat(OURS.map(p=>p[1]));
 const bx0=Math.min(...xs),bx1=Math.max(...xs),by0=Math.min(...ys),by1=Math.max(...ys);
 let k=Math.max((bx1-bx0)/(iw*DPR*.8),(by1-by0)/(ih*DPR*.84));k=Math.min(k,(G.W-3)/(iw*DPR),(G.H-3)/(ih*DPR));
 const hu=iw*DPR*k/2,hv=ih*DPR*k/2,cl=(a,lo,hi)=>Math.max(lo,Math.min(hi,a));let cu=cl((bx0+bx1)/2,hu+1,G.W-2-hu),cvv=cl((by0+by1)/2,hv+1,G.H-2-hv);
 const base=G.lines(OFF,{dark:true,cu,cv:cvv,span:k*iw*DPR,hl:'none',bg:'#121212',thin:'#2e2e2e',idx:'#5c5c5c'});
 cvM.width=Math.round(r.width*DPR);cvM.height=Math.round(r.height*DPR);const c=cvM.getContext('2d');c.fillStyle='#121212';c.fillRect(0,0,cvM.width,cvM.height);
 const IH=OFF.height;
 if(rot){c.save();c.translate(cvM.width,0);c.rotate(Math.PI/2);c.drawImage(OFF,0,0);c.restore()}else c.drawImage(OFF,0,0);
 /* rotate a quarter turn clockwise, so the climb runs left to right: south left, summit right */
 mapR={map:(u,v)=>{const q=base.map(u,v);return rot?[IH-q[1],q[0]]:q}};
 svM.setAttribute('viewBox',`0 0 ${cvM.width} ${cvM.height}`);
};
const pth=(path,n)=>{let s='';for(let k=0;k<=n&&k<path.length;k++){const q=mapR.map(path[k][0],path[k][1]);s+=(k?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)}return s};
const M={ou:0,th:0,wait:0,us:0,ts:0,run:true,lastU:0,lastT:0};
const fs=13*DPR;
const lab=(p,txt,dy=-14,anchor='start',col='#F1EFE8')=>{const q=mapR.map(p[0],p[1]);return `<text x="${q[0]+(anchor==='start'?12*DPR:anchor==='end'?-12*DPR:0)}" y="${q[1]+dy*DPR}" text-anchor="${anchor}" fill="${col}" font-family="IBM Plex Mono" font-size="${fs}" font-weight="500" letter-spacing=".04em" stroke="#121212" stroke-width="${5*DPR}" paint-order="stroke">${txt}</text>`};
const sq=(p,s,col)=>{const q=mapR.map(p[0],p[1]);return `<rect x="${q[0]-s*DPR/2}" y="${q[1]-s*DPR/2}" width="${s*DPR}" height="${s*DPR}" fill="${col}"/>`};
const renderClimb=()=>{
 if(!mapR)return;const ou=Math.floor(M.ou),th=Math.floor(M.th);
 let s=`<path d="${pth(THEIRS,THEIRS.length)}" fill="none" stroke="#F1EFE8" stroke-opacity=".16" stroke-width="${1.5*DPR}" stroke-dasharray="${4*DPR} ${5*DPR}"/>`;
 s+=`<path d="${pth(THEIRS,th)}" fill="none" stroke="#F1EFE8" stroke-width="${2.5*DPR}" stroke-dasharray="${7*DPR} ${6*DPR}"/>`;
 s+=`<path d="${pth(OURS,OURS.length)}" fill="none" stroke="#FF5A1F" stroke-opacity=".25" stroke-width="${2*DPR}"/>`;
 s+=`<path d="${pth(OURS,ou)}" fill="none" stroke="#FF5A1F" stroke-width="${5*DPR}"/>`;
 STOPS.forEach(st=>{s+=sq(st.p,st.sub?6:10,'#F1EFE8')+lab(st.p,(st.sub?'':'')+st.label.toUpperCase(),st.sub?18:-14,'start',st.sub?'#8A8F98':'#F1EFE8')});
 s+=sq(S0,14,'#F1EFE8')+lab(S0,`BRIEF // CITY ${Math.round(G.at(S0[0],S0[1]))} M`,26,'middle');
 s+=sq(P0,16,'#FF5A1F')+lab(P0,`SUMMIT // SHIPPED // ${SUMMIT} M`,-18,'middle','#FF5A1F');
 if(th<THEIRS.length)s+=sq(THEIRS[th],14,'#F1EFE8');
 if(ou<OURS.length)s+=sq(OURS[ou],16,'#FF5A1F');
 if(M.wait>0)s+=lab(THEIRS[QAT],`WAITING ${pad(Math.ceil(M.wait/1000))} DAYS`,32,'start','#8A8F98');
 svM.innerHTML=s;
 const ua=Math.round(G.at(...OURS[Math.min(ou,OURS.length-1)])),ta=Math.round(G.at(...THEIRS[Math.min(th,THEIRS.length-1)]));
 $('#uA').textContent=ua;$('#tA').textContent=ta;
 $('#uD').textContent=((M.us*DO[DO.length-1]+DO[Math.min(ou,DO.length-1)])*KM).toFixed(1);
 $('#tD').textContent=((M.ts*DT[DT.length-1]+DT[Math.min(th,DT.length-1)])*KM).toFixed(1);
 $('#uS').textContent=pad(M.us);$('#tS').textContent=pad(M.ts);
};
/* 24 frames a second, hard steps, no easing */
let visM=false;new IntersectionObserver(es=>es.forEach(e=>visM=e.isIntersecting),{rootMargin:'80px'}).observe(mapEl);
setInterval(()=>{
 if(!mapR||!visM||!M.run||!K.kin)return;
 M.ou+=1.25;if(M.ou>=OURS.length){M.us++;M.ou=0;click(2600,.06,.08)}
 if(M.wait>0){M.wait-=1000/24;if(M.wait<=0)M.wait=0}
 else{M.th+=1.05;if(Math.floor(M.th)===QAT&&M.lastT<QAT){M.wait=6000}M.lastT=Math.floor(M.th);if(M.th>=THEIRS.length){M.ts++;M.th=0;M.lastT=0;click(500,.08,.06)}}
 renderClimb();
},1000/24);
$('#mNew').addEventListener('click',()=>{Object.assign(M,{ou:0,th:0,wait:0,lastT:0});if(!K.kin){M.ou=OURS.length-1;M.th=THEIRS.length-1}renderClimb();click(2000)});
$('#mPause').addEventListener('click',e=>{M.run=!M.run;e.currentTarget.setAttribute('aria-pressed',!M.run);e.currentTarget.textContent=M.run?'[ Pause ]':'[ Run ]';click(900)});
const staticClimb=()=>{if(!K.kin){M.ou=OURS.length-1;M.th=THEIRS.length-1;M.us=1;renderClimb()}};
K.subs.push(staticClimb);

/* ---------- work, in layers ---------- */
const WORK=[
 ['Brand.','Brand architecture and identity systems','Category-defining verbal and visual identity for Ethiopian enterprises, pan-African scale-ups and international institutions. Built to hold authority in Addis and clear boardrooms in Dubai or London.',['Positioning and verbal architecture','Modular wordmark and visual guidelines','Packaging and physical collateral','Executive deck and board templates'],'/img/g05-photogravure.jpg','Shaded relief of a highland plateau','Render // Studio 2355'],
 ['Digital.','Digital products, platforms and engineering','Flagship websites, apps and digital products, from first prototype to production, with 24fps motion systems on top. Engineering is led from Addis and scales through the bench when a build needs more hands.',['Web design and front-end build','iOS, Android and cross-platform apps','Product design, prototypes and MVPs','Kinetic motion and design systems'],'/img/r04-roundabout.jpg','A lit roundabout in Addis Ababa from above at night','Photo Gift Habeshaw // Unsplash'],
 ['Social.','Social and cultural execution','Cultural fluency on the ground in Addis, paired with AI-native production speed. High-voltage campaigns, art-directed local shoots and sharp editorial in place of a generic content calendar.',['Go-to-market and campaign architecture','Art-directed Addis photography and film','High-frequency social content engines','Editorial zines and cultural drops'],'/img/r05-dusk-traffic.jpg','Evening traffic under street lights, hills behind','Photo Diana Yohannes // Unsplash'],
 ['Coaching.','Workshops, training and executive coaching','Senior thinking, handed over. Hands-on workshops for in-house teams, training that builds creative and AI-native capability, and one to one coaching for founders and marketing leads. When a team needs the seat filled for a while, fractional CMO or ECD.',['Brand and creative workshops for in-house teams','AI-native production training','Founder and CMO coaching','Fractional CMO and ECD, by need'],'/img/m05-beam.jpg','One orange beam across a dark terrain model','Render // Studio 2355']];
$('#work').innerHTML=WORK.map(([w,t,p,l,im,alt,cr],i)=>`<article class="layer" aria-labelledby="w${i}"><img src="${im}" alt="${alt}" loading="lazy"><span class="credit mono">${cr}</span><span class="num mono">Layer ${pad(i+1)} / 04</span><div class="cap"><h2 class="x8" id="w${i}">${w}</h2><span class="mono">${esc(t)}</span></div><div class="det"><p>${esc(p)}</p><ul class="mono">${l.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></article>`).join('');

/* ---------- who: the rope team ---------- */
const LEADS=[['DXB','Dubai','25.20 N // 55.27 E','5','Asia/Dubai','Lead operator, social and digital','Campaign architecture, platforms and performance across the Gulf and beyond.'],
 ['ADD','Addis Ababa','9.03 N // 38.74 E','2355','Africa/Addis_Ababa','Lead operator, web and engineering','Flagship builds, front end, motion systems and the stack behind them.'],
 ['HAM','Hamburg','53.55 N // 9.99 E','6','Europe/Berlin','Lead operator, creative and design','Identity, art direction and the craft that holds a system together.']];
$('#leads').innerHTML=LEADS.map(([c,n,ll,a,tz,r,d],i)=>`<div class="lead"><div class="row1 mono"><span>Lead ${pad(i+1)}</span><span class="clock" data-tz="${tz}">--:--</span></div><div class="city" aria-label="${n}">${c}</div><div class="row1 mono dim"><span>${ll}</span><span>Alt ${a} m</span></div><h4>${r}</h4><p>${d}</p></div>`).join('');
const clocks=()=>$$('.clock').forEach(el=>{try{el.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:el.dataset.tz}).format(new Date())}catch(e){}});
clocks();setInterval(clocks,15000);
const BENCH=['Film and photography','Motion and 3D','Naming and copy','Strategy and research','Product and UX','Front-end engineering','Back end and data','Sound and music','Illustration','Type design','Print and production','Objects and packaging','Textile and fashion','Spatial and retail','PR and culture','Amharic and localisation','Performance media','CRM and lifecycle','Editorial and content','AI pipelines','Events and activation','Interiors','Board and investor decks','Executive search'];
$('#bench').innerHTML=BENCH.map(b=>`<div><b>${b}</b><span class="mono dim">On call</span></div>`).join('');
$('#benchN').textContent=`${BENCH.length-4}+`;
{const cells=$$('#bench div');let on=[];setInterval(()=>{if(!K.kin)return;const r=Math.floor(Math.random()*cells.length);on.push(r);if(on.length>4){const o=on.shift();cells[o].classList.remove('on');cells[o].lastChild.textContent='On call'}cells[r].classList.add('on');cells[r].lastChild.textContent='On a brief';click(1400,.015,.025)},700)}

/* ---------- objects: drop 01 ---------- */
const OBJ=[
 ['01-relief','01','Walnut relief','Home','The city in CNC-milled American walnut, 21 terraces at 50 m, the datum inlaid in orange lacquer. On a travertine plinth.','live',true],
 ['02-book','02','Field book','Desk','A5, chalk linen, the contour map blind-debossed. One orange band on the fore-edge at 23.55%.','live'],
 ['03-cups','03','Buna cups','Table','Hand-thrown stoneware, carbon or chalk glaze, one fired orange line below the rim. The 2355 contour etched in the foot.','live'],
 ['06-candle','04','Entoto candle','Home','Eucalyptus, cedar and a little smoke, in unglazed carbon stoneware pressed with the relief.','live'],
 ['07-pencils','05','Three heights','Desk','Carbon pencils stamped 2176 M, 2355 M and 3196 M. The 2355 pencil is dipped in Signal.','live'],
 ['04-tote','06','Canvas tote','Carry','Unbleached cotton canvas, one orange line chain-stitched at 23.55%. Nothing printed.','live'],
 ['05-towels','07','Terry towels','Home','Heavy chalk terry, a woven carbon border carrying the section from Entoto to Bole.','sampling'],
 ['09-robe','08','Waffle robe','Wear','Chalk waffle cotton, orange piping, 2355 embroidered small on the chest.','sampling'],
 ['10-key','09','Brass key fob','Carry','Solid brass, the map engraved, the 2355 contour in orange enamel. Given to partners who hold a key.','partners'],
 ['08-box','10','Ridge box','Home','Every object ships in it. The lid is die-cut to the city\'s section, orange tissue above the ground like sky.','ships',true]];
const STATUS={live:'Request to buy',sampling:'In sampling',partners:'Partners only',ships:'Ships with every object'};
const CATS=['All','Home','Table','Desk','Carry','Wear'];
$('#og').innerHTML=OBJ.map(([f,c,n,cat,m,st,big])=>`<figure class="oc${big?' big':''}" data-cat="${cat}"><div class="im"><img src="/img/${f}.jpg" alt="${n}, a Studio 2355 object" loading="lazy" width="1400" height="1751"><span class="st mono${st==='live'?' live':''}">${st==='live'?'Drop 01':STATUS[st]}</span><span class="ln"></span></div><figcaption><h3>${n}</h3><span class="mono dim">Obj ${c}</span><p class="mat">${m}</p>${st==='live'||st==='sampling'?`<button type="button" data-open="obj" data-obj="${n}"><span>${st==='live'?'Request to buy':'Register interest'}</span><span>+</span></button>`:''}</figcaption></figure>`).join('');
$('#filters').innerHTML=CATS.map((c,i)=>`<button type="button" aria-pressed="${i===0}" data-cat="${c}">${c}</button>`).join('');
const setCount=()=>{const v=$$('#og .oc:not([hidden])').length;$('#count').textContent=`${pad(v)} objects // Drop 01 // updated Dec 2026`};
$('#filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));const c=b.dataset.cat;$$('#og .oc').forEach(o=>o.hidden=!(c==='All'||o.dataset.cat===c));setCount();click(1500)});
setCount();
/* drop 02 teasers, drawn from the same ground, different crops */
const TZ=[['Basalt coasters','Cut stone, 2355 polished',[110,70,34]],['Survey blanket','Merino, 20 m contours woven',[88,96,60]],['Altitude glass','Etched at the datum',[128,52,26]]];
$('#tz').innerHTML=TZ.map(([n,d])=>`<div><canvas aria-hidden="true"></canvas><span class="mono">${n}</span><span class="mono dim" style="margin-top:2px">${d}</span></div>`).join('');
const drawTZ=()=>$$('#tz canvas').forEach((cv,i)=>{const [u,v,sp]=TZ[i][2];G.lines(cv,{dark:true,cu:u,cv:v,span:sp,bg:'#121212',thin:'#3a3a3a',idx:'#8a8a8a'})});

/* ---------- request dialog: objects or an introduction ---------- */
const dlg=$('#rq'),form=$('#rqF');
const HEIGHTS=[];for(let h=2180;h<=3180;h+=20)HEIGHTS.push(h);
$('#height').innerHTML=`<option value="Studio's choice">Studio's choice</option>`+HEIGHTS.filter(h=>h!==2355).map(h=>`<option>${h} m</option>`).join('');
$('#picks').innerHTML=OBJ.filter(o=>o[5]==='live'||o[5]==='sampling').map(o=>`<label class="pick"><input type="checkbox" name="obj" value="${o[2]}"><span>${o[2]}${o[5]==='sampling'?' <span class="mono dim">In sampling</span>':''}</span><input type="number" name="q_${o[1]}" min="1" max="51" value="1" aria-label="Quantity, ${o[2]}"></label>`).join('');
const openRq=(mode,obj,next)=>{
 dlg.dataset.mode=mode;dlg.classList.remove('sent');$('#rqErr').textContent='';
 $('#rqT').textContent=mode==='intro'?'Request an introduction.':'Request to buy.';$('#rqK').textContent=mode==='intro'?'Introduction // one to one':'Objects // Drop 01';
 $$('#picks input[type=checkbox]').forEach(c=>c.checked=!!obj&&c.value===obj);$('#drop2').checked=!!next;
 $$('.only-obj input,.only-obj select').forEach(x=>x.disabled=mode==='intro');$$('.only-intro input').forEach(x=>x.disabled=mode!=='intro');
 dlg.showModal();click(2200,.04,.06);setTimeout(()=>{(form.querySelector(mode==='intro'?'[name=name]':(obj?'[name=name]':'#picks input')))?.focus()},30)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(!b)return;e.preventDefault();openRq(b.dataset.open,b.dataset.obj,b.dataset.next)});
$('#rqX').addEventListener('click',()=>dlg.close());$('#rqDone').addEventListener('click',()=>dlg.close());
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
form.addEventListener('submit',e=>{
 e.preventDefault();const f=new FormData(form),mode=dlg.dataset.mode,name=(f.get('name')||'').trim(),email=(f.get('email')||'').trim();
 const objs=mode==='obj'?$$('#picks input[type=checkbox]:checked').map(c=>{const q=c.parentNode.querySelector('input[type=number]').value||1;return `${c.value} x ${q}`}):[];
 if(!name||!/^\S+@\S+\.\S+$/.test(email)){$('#rqErr').textContent='Add your name and a valid email.';return}
 if(mode==='obj'&&!objs.length&&!f.get('drop2')){$('#rqErr').textContent='Pick at least one object, or ask to hear about Drop 02.';return}
 const lines=mode==='obj'?[`Request to buy // Studio 2355 objects`,``,...(objs.length?[`Objects:`,...objs.map(o=>`  ${o}`)]:[]),`Height: ${f.get('height')}`,`For: ${f.get('for')}`,`Drop 02: ${f.get('drop2')?'yes, tell me':'no'}`]:[`Request an introduction // Studio 2355`,``,`Company: ${f.get('company')||'-'}`,`Introduced by: ${f.get('via')||'-'}`];
 lines.push(`Name: ${name}`,`Email: ${email}`,`City: ${f.get('city')||'-'}`,``,(f.get('note')||'').trim());
 const txt=lines.join('\n').trim();$('#rqOut').textContent=txt;dlg.classList.add('sent');
 const subj=mode==='obj'?`Request to buy: ${objs.length?objs.map(o=>o.split(' x ')[0]).join(', '):'Drop 02'}`:`Introduction: ${name}`;
 location.href=`mailto:hello@studio2355.com?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(txt)}`;click(2600,.06,.08)});
$('#rqCopy').addEventListener('click',()=>{navigator.clipboard&&navigator.clipboard.writeText($('#rqOut').textContent);$('#rqCopy').textContent='[ Copied ]'});

/* ground engine pieces that need the page laid out first */
const lay=()=>{drawMap();renderClimb();drawTZ();staticClimb();measure();tick()};
let rz,w0=innerWidth;addEventListener('resize',()=>{if(Math.abs(innerWidth-w0)<2)return;w0=innerWidth;clearTimeout(rz);rz=setTimeout(lay,200)});
(document.fonts?document.fonts.ready:Promise.resolve()).then(lay);
})();
