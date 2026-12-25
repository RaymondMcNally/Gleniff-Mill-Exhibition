/* Cut it open (draw-cut.html). Needs js/draw-core.js. */
const GRADE='You can take a building apart and put it back together.';
const third=()=>`${sum(S.r1)}/6`;
/* buildings, in metres. x runs east, y runs north. s and n are the long walls. */
const M=[{L:10,W:6,parts:[{a:0,b:6,t:'gable',h:3,r:5},{a:6,b:10,t:'flat',h:2.6}],cross:[{x:0,o:[[2,4,.9,2.4]]},{x:6,o:[[1,1.9,0,2.1]]},{x:10,o:[[1.5,3,.9,2.1]]}],
  side:[['s',1,2.6,.9,2.1],['s',3.6,4.5,0,2.1],['s',7.2,8.6,.9,2.1],['n',1.8,4.6,.3,2.4],['n',8,9.1,1.5,2.1]],box:[['bench',1.3,3.1,4.9,5.5,.45],['table',7,8.4,3.4,4.5,.75]]},
 {L:11,W:5,parts:[{a:0,b:7,t:'mono',h:2.6,r:4.3},{a:7,b:11,t:'flat',h:5}],cross:[{x:0,o:[[1,2.4,.9,2.1]]},{x:7,o:[[3,3.9,0,2.1]]},{x:11,o:[[1,4,3,4.4]]}],
  side:[['s',.8,2.2,.9,2.1],['s',3.4,4.3,0,2.1],['s',5.2,6.3,.9,2.1],['s',8,10,2.8,4.4],['n',1.6,4.8,2.4,3.6],['n',8.4,9.3,0,2.1]],box:[['platform',2.6,4.8,3.4,4.7,.5],['counter',9.4,10.5,.9,1.6,.9]]},
 {L:12,W:5,parts:[{a:0,b:3.5,t:'flat',h:2.6},{a:3.5,b:8.5,t:'gable',h:3,r:4.8},{a:8.5,b:12,t:'flat',h:2.6}],cross:[{x:0,o:[[1.6,3.2,.9,2.1]]},{x:3.5,o:[[3,3.9,0,2.1]]},{x:8.5,o:[[1.2,2.1,0,2.1]]},{x:12,o:[[2,4,.3,2.1]]}],
  side:[['s',.9,2.5,1.2,2.1],['s',4.3,5.5,.3,2.4],['s',6.7,7.6,0,2.1],['s',9.4,11.2,.9,2.1],['n',5,7.2,.9,2.4],['n',1.1,1.9,1.5,2.1]],box:[['table',4.8,6.4,1.6,2.6,.75],['bench',9.2,11,4.1,4.6,.45]]}];
const TK=.3,RF=.25,topOf=(m,p,y)=>p.t==='flat'?p.h:p.t==='mono'?p.h+(p.r-p.h)*y/m.W:p.h+(p.r-p.h)*(1-Math.abs(y-m.W/2)/(m.W/2)),brk=(m,p)=>p.t==='gable'?[0,m.W/2,m.W]:[0,m.W],prof=(m,p)=>brk(m,p).map(y=>[y,topOf(m,p,y)+RF]);
const partAt=(m,c)=>m.parts.find(p=>c>=p.a&&c<p.b)||m.parts[m.parts.length-1];
/* a section: polygons in (y,z), listed back to front */
function cutAt(m,c,d){const p=partAt(m,c),o=[],W_=m.W,at=m.cross.find(k=>Math.abs(k.x-c)<.15),bk=d>0?m.cross.find(k=>k.x>c+.15):[...m.cross].reverse().find(k=>k.x<c-.15);
 for(const q of m.parts)if(q!==p&&(d>0?q.a>c:q.b<=c)&&Math.max(...prof(m,q).map(v=>v[1]))>Math.min(...prof(m,p).map(v=>v[1]))+.3)o.push(['edge',[[0,0],...prof(m,q),[W_,0]]]);
 o.push(['void',[[TK,0],...brk(m,p).map(y=>[clamp(y,TK,W_-TK),topOf(m,p,clamp(y,TK,W_-TK))]),[W_-TK,0]]]);
 if(bk&&!at)for(const [a,b,z0,z1] of bk.o)o.push(['edge',[[a,z0],[a,z1],[b,z1],[b,z0]]]);
 if(!at)m.box.filter(b=>d>0?b[1]>=c&&b[1]<(bk?bk.x:99):b[2]<=c&&b[2]>(bk?bk.x:-9)).sort((a,b)=>d>0?b[1]-a[1]:a[2]-b[2]).forEach(b=>o.push(['edge',[[b[3],0],[b[3],b[5]],[b[4],b[5]],[b[4],0]]]));
 if(at){let w=[[0,0],...brk(m,p).map(y=>[y,topOf(m,p,y)]),[W_,0]];o.push(['cut',w]);for(const [a,b,z0,z1] of at.o)o.push(['hole',[[a,z0],[a,z1],[b,z1],[b,z0]]])}
 else{m.box.filter(b=>c>b[1]&&c<b[2]).forEach(b=>o.push(['obj',[[b[3],0],[b[3],b[5]],[b[4],b[5]],[b[4],0]]]));
  for(const s of ['s','n']){const y0=s==='s'?0:W_-TK,y1=y0+TK,op=m.side.filter(v=>v[0]===s&&c>v[1]&&c<v[2]).sort((a,b)=>a[3]-b[3]);let z=0;
   for(const v of op){if(v[3]>z)o.push(['cut',[[y0,z],[y0,v[3]],[y1,v[3]],[y1,z]]]);o.push(['edge',[[y0,v[3]],[y0,v[4]],[y1,v[4]],[y1,v[3]]]]);if(v[3]>0)o.push(['glass',[[y0+TK/2,v[3]],[y0+TK/2,v[4]]]]);z=v[4]}
   o.push(['cut',[[y0,z],[y0,topOf(m,p,y0)],[y1,topOf(m,p,y1)],[y1,z]]])}}
 o.push(['cut',[...brk(m,p).map(y=>[y,topOf(m,p,y)]),...prof(m,p).reverse()]],['cut',[[0,-.25],[0,0],[W_,0],[W_,-.25]]]);return o}
const paint=([t,p],f,A)=>{const q=p.map(v=>A(...v));return t==='cut'?`<path d="${P(q,1)}" fill="var(--w2b)" stroke="var(--w2b)" stroke-width=".6"/>`:t==='void'||t==='hole'?fill(P(q,1)):t==='glass'?path(P(q),'HB',.6*f):t==='obj'?fill(P(q,1),'color-mix(in srgb,var(--board) 35%,var(--paper))')+path(P(q,1),'2B',.55*f):fill(P(q,1))+path(P(q,1),'HB',.6*f)};
function sec(m,c,d,ox,oy,k,f=1,g=1){const A=(y,z)=>[ox+(d>0?m.W-y:y)*k,oy-z*k];return cutAt(m,c,d).map(v=>paint(v,f,A)).join('')+(g?path(`M${ox-1.1*k} ${oy+.12*k}H${ox}M${ox+m.W*k} ${oy+.12*k}h${1.1*k}`,'2B',.6*f):'')}
const sig=(m,c,d)=>JSON.stringify(cutAt(m,c,d));
/* an elevation of a long side */
function elev(m,s,ox,oy,k,f=1,o={}){const X=x=>ox+((s==='s')!==!!o.flip?x:m.L-x)*k,Z=z=>oy-z*k,rc=(a,b,z0,z1)=>P([[X(a),Z(z0)],[X(a),Z(z1)],[X(b),Z(z1)],[X(b),Z(z0)]],1);let h='';
 for(const p of m.parts){const e=(p.t==='mono'&&s==='n'?p.r:p.h)+RF,t=p.t==='flat'||(p.t==='mono'&&s==='n')?e:p.r+RF;h+=fill(rc(p.a,p.b,0,t))+path(rc(p.a,p.b,0,t),'HB',.7*f)+(t>e?path(`M${X(p.a)} ${Z(e)}H${X(p.b)}`,'HB',.6*f):'')}
 for(const v of m.side)if(v[0]===s&&!(o.skip&&o.skip(v)))h+=op(rc,v,X,Z,f);
 return h+path(`M${ox-.8*k} ${oy}h${(m.L+1.6)*k}`,'2B',.7*f)}
const op=(rc,v,X,Z,f,w='HB')=>path(rc(v[1],v[2],v[3],v[4]),w,.8*f)+(v[3]>0?path(`M${X((v[1]+v[2])/2)} ${Z(v[3])}V${Z(v[4])}`,w,.4*f):path(rc(v[1]+.12,v[2]-.12,.15,v[4]-.15),w,.35*f));
/* the plan, cut 1.2 m up */
function planOf(m,ox,oy,k,f=1,hot){const X=x=>ox+x*k,Y=y=>oy-y*k,rc=(a,b,c,d)=>P([[X(a),Y(c)],[X(b),Y(c)],[X(b),Y(d)],[X(a),Y(d)]],1);let w=rc(0,m.L,0,TK)+rc(0,m.L,m.W-TK,m.W),h='';
 for(const c of m.cross){const x=clamp(c.x-TK/2,0,m.L-TK);w+=rc(x,x+TK,0,m.W)}h+=`<path d="${w}" fill="var(--w2b)"/>`;
 const hole=(a,b,c,d,door,hz,z0,sg)=>{h+=fill(rc(a,b,c,d));if(door){if(hz){const r=(b-a)*k,y=sg>0?d:c;h+=path(`M${X(a)} ${Y(y)}V${Y(y)-sg*r}`,'HB',.6*f)+path(`M${X(a)} ${Y(y)-sg*r}A${r} ${r} 0 0 ${sg>0?1:0} ${X(b)} ${Y(y)}`,'H',.7*f)}else{const r=(d-c)*k;h+=path(`M${X(b)} ${Y(c)}H${X(b)+r}`,'HB',.6*f)+path(`M${X(b)+r} ${Y(c)}A${r} ${r} 0 0 0 ${X(b)} ${Y(d)}`,'H',.7*f)}}
  else{const da=z0>1.2?'stroke-dasharray="4 3"':'';h+=hz?path(`M${X(a)} ${Y(c)}H${X(b)}M${X(a)} ${Y(d)}H${X(b)}M${X(a)} ${Y((c+d)/2)}H${X(b)}`,'HB',.5*f,da):path(`M${X(a)} ${Y(c)}V${Y(d)}M${X(b)} ${Y(c)}V${Y(d)}M${X((a+b)/2)} ${Y(c)}V${Y(d)}`,'HB',.5*f,da)}};
 for(const v of m.side){const s=v[0]==='s';hole(v[1],v[2],s?0:m.W-TK,s?TK:m.W,v[3]===0,1,v[3],s?1:-1)}
 for(const c of m.cross){const x=clamp(c.x-TK/2,0,m.L-TK);for(const [a,b,z0] of c.o)hole(x,x+TK,a,b,z0===0,0,z0)}
 for(const b of m.box)h+=path(rc(b[1],b[2],b[3],b[4]),'HB',.6*f);
 if(hot)h+=path(rc(hot[1],hot[2],0,TK),'R',1.3*f);return h}
const cutLine=(m,c,d,ox,oy,k,f=1)=>{const x=ox+c*k,a=oy+.75*k,b=oy-(m.W+.75)*k,t=d*.7*k,r=.16*k;return path(`M${x} ${a}V${b}`,'R',f,'stroke-dasharray="9 4 2 4"')+[a,b].map(y=>path(`M${x} ${y}h${t}`,'R',1.3*f)+`<path d="M${x+t} ${y-r*1.3}l${d*r*2} ${r*1.3}l${-d*r*2} ${r*1.3}z" fill="var(--cut)"/>`).join('')};
/* words for a cut */
const an=v=>v?v[3]===0?'a door':v[4]-v[3]>1.3?'a tall window':v[3]>1.4?'a high window':'a window':'solid wall';
function say(m,c){const at=m.cross.find(k=>Math.abs(k.x-c)<.15);if(at)return 'This cut runs along a wall, so most of the section is solid black. Move it: a section should cut through space.';
 const g=s=>an(m.side.find(v=>v[0]===s&&c>v[1]&&c<v[2])),b=m.box.find(b=>c>b[1]&&c<b[2]),p=partAt(m,c);const u=g('s'),v=g('n');return `The cut goes through ${u===v?u+' on both sides':u+' on the south side and '+v+' on the north'}, under ${{gable:'the pitched roof',mono:'the sloping roof',flat:p.h>4?'the tall flat roof':'the low flat roof'}[p.t]}${b?`, and through the ${b[0]}`:''}.`}

/* overview: slice the building */
function axo(m,c,k,ox,oy,f){const A=(x,y,z=0)=>[ox+(x-y)/R2*k,oy-((x+y)/R2+z)*k],pg=(a,w='HB',u=.6)=>fill(P(a.map(q=>A(...q)),1))+path(P(a.map(q=>A(...q)),1),w,u*f),W_=m.W;let h='';
 const gh=(...a)=>path(P(a.map(q=>A(...q))),'2H',f);
 for(const p of m.parts)if(p.a<c){const b=Math.min(p.b,c),pr=prof(m,p);h+=gh([p.a,0],[p.a,W_])+gh([p.a,W_,0],[b,W_,0])+pr.map(([y,z])=>gh([p.a,y,z],[b,y,z])).join('')+gh([p.a,0,0],...pr.map(([y,z])=>[p.a,y,z]),[p.a,W_,0])}
 for(const p of [...m.parts].reverse()){if(p.b<=c)continue;const a=Math.max(p.a,c),pr=prof(m,p),e=pr[0][1];
  if(p.a>c)h+=pg([[a,0,0],...pr.map(([y,z])=>[a,y,z]),[a,W_,0]]);
  h+=pg([[a,0,0],[p.b,0,0],[p.b,0,e],[a,0,e]]);
  for(let i=pr.length-1;i>0;i--)h+=pg([[a,...pr[i-1]],[p.b,...pr[i-1]],[p.b,...pr[i]],[a,...pr[i]]]);
  for(const v of m.side)if(v[0]==='s'&&v[2]>a&&v[1]<p.b&&v[1]>=p.a){const x=Math.max(v[1],a);h+=path(P([[x,0,v[3]],[v[2],0,v[3]],[v[2],0,v[4]],[x,0,v[4]]].map(q=>A(...q)),1),'HB',.6*f)}}
 const p=partAt(m,c),ct=cutAt(m,c,1),B=(y,z)=>A(c,y,z),vd=ct.find(v=>v[0]==='void')[1],bk=m.cross.find(q=>q.x>c+.15),X=bk?bk.x:m.L;
 let n=pg([[c,TK,0],[X,TK,0],[X,W_-TK,0],[c,W_-TK,0]],'H',.6);
 if(bk){n+=pg([[X,TK,0],...brk(m,p).map(y=>[X,clamp(y,TK,W_-TK),topOf(m,p,clamp(y,TK,W_-TK))]),[X,W_-TK,0]]);for(const [a,b,z0,z1] of bk.o)n+=pg([[X,a,z0],[X,b,z0],[X,b,z1],[X,a,z1]])}
 n+=pg([[c,W_-TK,0],[X,W_-TK,0],[X,W_-TK,topOf(m,p,W_-TK)],[c,W_-TK,topOf(m,p,W_-TK)]]);
 for(const v of m.side)if(v[0]==='n'&&v[2]>c&&v[1]<X&&v[1]>=p.a){const x=Math.max(v[1],c);n+=pg([[x,W_-TK,v[3]],[v[2],W_-TK,v[3]],[v[2],W_-TK,v[4]],[x,W_-TK,v[4]]])}
 for(const [,x0,x1,y0,y1,z] of m.box)if(x1>c&&x0<X&&x0>=p.a){const x=Math.max(x0,c);n+=pg([[x,y0,0],[x1,y0,0],[x1,y0,z],[x,y0,z]])+pg([[x,y0,0],[x,y1,0],[x,y1,z],[x,y0,z]])+pg([[x,y0,z],[x1,y0,z],[x1,y1,z],[x,y1,z]])}
 if(m.cross.some(q=>Math.abs(q.x-c)<.15))n='';
 h+=fill(P(vd.map(v=>B(...v)),1))+`<clipPath id="vd"><path d="${P(vd.map(v=>B(...v)),1)}"/></clipPath><g clip-path="url(#vd)">${n}</g>`+ct.filter(v=>v[0]!=='void'&&(v[0]!=='edge'||v[1][0][0]===0||v[1][0][0]===W_-TK)&&!(v[0]==='edge'&&v[1].length>4)).map(v=>paint(v,f,B)).join('');
 return h}
const F=TS>1?1.5:1.15;
function showO(c){const m=M[0];$('oa').innerHTML=svg(330,402,axo(m,c,25,120,386,F),'The building sliced open');
 $('os2').innerHTML=svg(330,402,sec(m,c,1,64,184,33,F)+tx('N',46,206,{a:'middle',s:12,c:'var(--muted)'})+tx('S',280,206,{a:'middle',s:12,c:'var(--muted)'})+planOf(m,45,378,24,F)+cutLine(m,c,1,45,378,24,F),'Section above, plan with the cut line below');$('oy').textContent=say(m,c)}
$('or').oninput=e=>showO(+e.target.value);showO(1.9);

/* round 1: place the cut */
const zones=m=>{const z=[];for(let c=.4;c<m.L-.35;c=Math.round((c+.1)*100)/100){if(m.cross.some(k=>Math.abs(k.x-c)<.35))continue;const g=sig(m,c,1),l=z[z.length-1];l&&l.g===g?l.c.push(c):z.push({g,c:[c]})}return z.filter(v=>v.c.length>4)};
let Q1;const mk1=()=>{const a=M.map(m=>shuf(zones(m)).filter((v,i,l)=>l.findIndex(u=>u.g===v.g)===i));Q1=[0,1,2,0,1,2].map((j,i)=>({m:M[j],z:a[j][i<3?0:1]}))};mk1();
let c1=5;R.r1={n:6,max:6,reset:mk1,rest(){$('r1s').innerHTML=duo(M[0],2,2);$('r1c').innerHTML='';undrag($('r1s'));return ''},say:s=>s>4?'You can read a section back to its plan. Now do it the other way round on your own building.':'Start with the roof: it tells you which part of the building you are in. Then look for what is missing from each wall.',
 q(i){const {m,z}=Q1[i],t=z.c[z.c.length>>1];head('r1',`Section ${i+1} of 6`,'Looking east');c1=near(m.L/2+.3,.05);
 const set=c=>{c1=clamp(near(c,.05),.3,m.L-.3);$('r1s').innerHTML=duo(m,t,c1);$('i1').value=c1};
 $('r1c').innerHTML=`<div class="ctl"><button id="ma" aria-label="Move the cut west">◀</button><input type="range" id="i1" min=".3" max="${m.L-.3}" step=".05" aria-label="Position of the cut"><button id="pa" aria-label="Move the cut east">▶</button></div>`;
 tray('r1',`<span class="lbl">Your cut</span><p class="ask">Slide the red line to where this section was taken.</p><p>The arrows show which way you are looking. Looking east, north is on your left.</p><button class="btn" id="c1">Cut here</button><div class="fb" id="r1f"></div>`);
 $('i1').oninput=e=>set(+e.target.value);$('ma').onclick=()=>set(c1-.1);$('pa').onclick=()=>set(c1+.1);drag($('r1s'),(x,y)=>{const k=290/(m.L+1.6);if(TS>1?y>205:x>330)set((x-(TS>1?0:330)-20-.8*k)/k)});set(c1);
 $('c1').onclick=()=>{const y=sig(m,c1,1)===z.g;$('c1').remove();$('r1c').querySelectorAll('button,input').forEach(b=>b.disabled=true);undrag($('r1s'));
  mark('r1',+y,1,(y?say(m,t):`${say(m,t)} Yours looks like this:<span class="sheet" style="display:block;margin-top:10px">${svg(300,200,sec(m,c1,1,150-m.W*15,178,30,1.3),'The section your cut gives')}</span>`))}}};
/* target section and plan side by side, stacked on a phone */
function duo(m,t,c){const k=290/(m.L+1.6),px=20+.8*k,v=TS>1,ks=Math.min(34,250/(m.W+2.2)),a=sec(m,t,1,165-m.W*ks/2,186,ks,F)+tx('N',165-m.W*ks/2-14,180,{a:'end',s:12,c:'var(--muted)'})+tx('S',165+m.W*ks/2+14,180,{s:12,c:'var(--muted)'}),oy=(v?205:0)+(v?100:110)+m.W*k/2,b=planOf(m,px+(v?0:330),oy,k,F)+cutLine(m,c,1,px+(v?0:330),oy,k,F);
 return svg(v?330:660,v?412:215,a+b+(v?path('M20 208H310','2H'):path('M330 16V199','2H')),'The section to match, and the plan with your cut line')}

/* round 2: which drawing belongs */
let Q2;const mk2=()=>{Q2=[0,1,2,3,4,5].map(i=>{const m=M[(i>>1)+0];if(i%2){const s=pick(['s','n']),n=s==='s'?'n':'s';return{m,s,o:shuf([{e:[s,0],ok:1},{e:[s,1],w:'flip'},{e:[n,Math.random()<.5?0:1],w:'other'}])}}
  const d=pick([1,-1]),z=shuf(zones(m)).find(v=>sig(m,v.c[2],1)!==sig(m,v.c[2],-1)),c=z.c[z.c.length>>1],g=[sig(m,c,d)],o=[{c,d,ok:1}],im=(c,d)=>sec(m,c,d,0,0,10,1,0);
  if(im(c,d)!==im(c,-d))o.push({c,d:-d,w:'dir'});for(const v of shuf(zones(m))){const e=v.c[v.c.length>>1];if(o.length<3&&!o.some(u=>im(u.c,u.d)===im(e,d)))o.push({c:e,d,w:'pos'})}return{m,c,d,o:shuf(o)}})};mk2();
const view=(q,u)=>{const m=q.m;if(q.s){const k=280/(m.L+1.8);return svg(300,170,elev(m,u.e[0],150-m.L*k/2,152,k,1.3,{flip:u.e[1]}),'Elevation')}return svg(300,200,sec(m,u.c,u.d,150-m.W*15,178,30,1.3),'Section')};
R.r2={n:6,max:6,reset:mk2,rest(){$('r2s').innerHTML=big2({m:M[0],s:'s'});$('r2c').innerHTML='';return ''},say:s=>s>4?'Plan, section and elevation now read as one building.':'Two checks sort most of these. Which way am I facing, so what is on my left? And what does the roof do at this point?',
 q(i){const q=Q2[i],ok=q.o.findIndex(u=>u.ok);head('r2',`Drawing ${i+1} of 6`,q.s?'Elevation':'Section');$('r2s').innerHTML=big2(q);
 $('r2c').innerHTML=`<p class="q">${q.s?`You are standing where the red figure is, looking ${q.s==='s'?'north':'south'}. Which elevation do you see?`:`The building is cut on the red line and you look ${q.d>0?'east':'west'}, the way the arrows point. Which section is it?`}</p><div class="picks" id="r2o">${q.o.map((u,j)=>`<button data-j="${j}" aria-label="Drawing ${'ABC'[j]}"><b>${'ABC'[j]}</b>${view(q,u)}</button>`).join('')}</div>`;
 tray('r2',`<span class="lbl">Which one belongs?</span><p>Tap A, B or C under the plan. Before you look at the drawings, say to yourself what should be on the left.</p><div class="fb" id="r2f"></div>`);
 wire('r2',ok,(j,y)=>{const u=q.o[j],k='ABC'[ok];mark('r2',+y,1,q.s?(y?'Left in the plan stays left in the elevation'+(q.s==='n'?' only when you look north. Looking south, it swaps.':'.'):u.w==='flip'?`${'ABC'[j]} is a mirror image. Facing ${q.s==='s'?'north, west is on your left':'south, east is on your left'}, so it is ${k}.`:`${'ABC'[j]} shows the openings from the other side of the building. It is ${k}.`):(y?say(q.m,q.c):u.w==='dir'?`Right place, wrong way round. ${'ABC'[j]} looks ${q.d>0?'west':'east'}. Follow the arrows: it is ${k}.`:`${'ABC'[j]} is cut somewhere else. ${say(q.m,q.c)} That is ${k}.`))})}};
function big2(q){const m=q.m,k=Math.min(560/(m.L+3),34),ox=320-m.L*k/2,oy=30+(m.W+1)*k,fx=320,y=q.s==='s'?oy+1.2*k:oy-(m.W+1.2)*k,u=q.s==='s'?-1:1,r=k*.22;let h=planOf(m,ox,oy,k,F);
 h+=q.s?`<circle cx="${fx}" cy="${y}" r="${r*1.3}" fill="var(--cut)"/>`+path(`M${fx} ${y}L${fx-k*.8} ${y+u*k*.75}M${fx} ${y}L${fx+k*.8} ${y+u*k*.75}`,'R',F):cutLine(m,q.c,q.d,ox,oy,k,F);
 h+=`<g transform="translate(598 50)">${path('M0 22V-18M-7 -8L0 -20L7 -8','HB',F*.8)}</g>`+tx('N',598,24,{a:'middle',s:13});return svg(640,Math.round(oy+1.7*k),h,'Plan')}

/* round 3: line them up */
const m3=M[2],O3=m3.side.filter(v=>v[0]==='s'),K=30,EX=26,EY=166,PY=348,SX=436;let g3={x:0,z:0};
function sheet3(i,show){const v=O3[i],w=v[2]-v[1],h_=v[4]-v[3],c=(v[1]+v[2])/2,X=x=>EX+x*K,Z=z=>EY-z*K,rc=(a,b,z0,z1)=>P([[X(a),Z(z0)],[X(a),Z(z1)],[X(b),Z(z1)],[X(b),Z(z0)]],1),x=g3.x,z=g3.z;
 let h=elev(m3,'s',EX,EY,K,F,{skip:u=>O3.indexOf(u)>=i})+planOf(m3,EX,PY,K,F,v)+cutLine(m3,c,-1,EX,PY,K,F)+sec(m3,c,-1,SX,EY,K,F);
 h+=`<g opacity=".95">${path(`M${X(x)} ${Z(z)}V${PY-2}M${X(x+w)} ${Z(z)}V${PY-2}M${X(x+w)} ${Z(z)}H${SX+TK*K}M${X(x+w)} ${Z(z+h_)}H${SX+TK*K}`,'R',.8,'stroke-dasharray="5 4"')}<path d="${rc(x,x+w,z,z+h_)}" fill="var(--cut)" fill-opacity=".16"/>${op(rc,['s',x,x+w,z,z+h_],X,Z,F,'R')}</g>`;
 if(show)h+=path(rc(v[1],v[2],v[3],v[4]),'B',1.6);
 return svg(616,378,h,'Elevation above plan, with the section beside it')}
R.r3={n:4,max:8,rest(){$('r3s').innerHTML=svg(616,378,elev(m3,'s',EX,EY,K,F)+planOf(m3,EX,PY,K,F)+sec(m3,6,-1,SX,EY,K,F),'Finished elevation, plan and section');$('r3c').innerHTML='';undrag($('r3s'));return ''},say:s=>s>6?'That is orthographic projection. Widths come up from the plan and heights come across from the section, with no measuring twice.':'Trust the dashed lines. When all four meet the edges of the opening, the window is in the right place.',
 q(i){const v=O3[i],w=v[2]-v[1],h_=v[4]-v[3];head('r3',`Opening ${i+1} of 4`,'South elevation');g3={x:near(clamp(v[1]+pick([-1,1])*rnd(1.2,2.6),.2,m3.L-w-.2),.1),z:near(clamp(v[3]+pick([-1,1])*rnd(.5,.9),0,3-h_),.1)};if(Math.abs(g3.z-v[3])<.3)g3.z=near(v[3]>.4?v[3]-.4:v[3]+.4,.1);
 const set=(x,z)=>{g3={x:clamp(near(x,.1),0,m3.L-w),z:clamp(near(z,.1),0,4)};$('r3s').innerHTML=sheet3(i)};
 $('r3c').innerHTML='<div class="ctl row"><button data-d="-.1,0" aria-label="Left">◀</button><button data-d=".1,0" aria-label="Right">▶</button><button data-d="0,-.1" aria-label="Down">▼</button><button data-d="0,.1" aria-label="Up">▲</button></div>';
 $('r3c').onclick=e=>{const b=e.target.closest('button');if(b){const [a,c]=b.dataset.d.split(',').map(Number);set(g3.x+a,g3.z+c)}};
 tray('r3',`<span class="lbl">Place it</span><p class="ask">Drag the red ${v[3]===0?'door':'window'} to where it belongs on the elevation.</p><p>Take its sides from the opening marked red in the plan. Take its sill and head from the section, which is cut through the middle of it.</p><button class="btn" id="c3">Draw it in</button><div class="fb" id="r3f"></div>`);
 let of=null;drag($('r3s'),(x,y,dn)=>{const px=(x-EX)/K,pz=(EY-y)/K;if(dn)of=px>g3.x-.4&&px<g3.x+w+.4&&pz>g3.z-.5&&pz<g3.z+h_+.5?[px-g3.x,pz-g3.z]:y<EY+8&&x<EX+m3.L*K?[w/2,h_/2]:null;if(of)set(px-of[0],pz-of[1])},'none');set(g3.x,g3.z);
 $('c3').onclick=()=>{const a=Math.abs(g3.x-v[1])<.06,b=Math.abs(g3.z-v[3])<.06;$('c3').remove();$('r3c').innerHTML='';undrag($('r3s'));$('r3s').innerHTML=sheet3(i,!(a&&b));mark('r3',+a+ +b,2,a&&b?`Sides from the plan, ${v[3]===0?'head':'sill and head'} from the section. Nothing was measured twice.`:`${a?'The sides line up, but the height is out.':b?'The height is right, but the sides are out.':'Both the sides and the height are out.'} The blue outline shows where it goes.`)}}};
start("Cut it open");
