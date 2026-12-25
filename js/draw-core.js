/* Drawing toolkit: shared by draw-scale, draw-cut, draw-symbols and draw-eye. Each page's own script sets GRADE, third()
   and its rounds R.r1 to R.r3, then calls start(). Points are kept in this browser (localStorage "gleniff-draw-<page>"). */
const GAME=location.pathname.split('/').pop().replace(/\.html$/,'')||'draw';
const save=()=>{try{localStorage.setItem('gleniff-'+GAME,JSON.stringify({n:best(),s:S}))}catch(e){}};
const $=i=>document.getElementById(i),R2=Math.SQRT2,rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[ri(0,a.length-1)],shuf=a=>a.map(v=>[Math.random(),v]).sort((p,q)=>p[0]-q[0]).map(v=>v[1]),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),near=(v,s)=>Math.round(v/s)*s;
/* line weights and small drawing helpers; TS enlarges drawing text on phones */
const W={'2H':[.8,'var(--w2h)'],H:[1.05,'var(--wh)'],HB:[2.1,'var(--whb)'],'2B':[4.2,'var(--w2b)'],R:[1.8,'var(--cut)'],B:[1.6,'var(--engrave)']},TS=innerWidth<700?1.5:1;
const st=(w,f=1)=>`stroke="${W[w][1]}" stroke-width="${W[w][0]*f}" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
const P=(a,z)=>'M'+a.map(p=>(+p[0]).toFixed(1)+' '+(+p[1]).toFixed(1)).join('L')+(z?'Z':'');
const path=(d,w,f,x='')=>`<path d="${d}" ${st(w,f)} ${x}/>`,fill=(d,c='var(--paper)',x='')=>`<path d="${d}" fill="${c}" ${x}/>`,box=(x,y,w,h)=>`M${x} ${y}h${w}v${h}h${-w}z`;
const tx=(s,x,y,o={})=>`<text x="${x}" y="${y}" font-size="${(o.s||13)*(o.fix?1:TS)}" text-anchor="${o.a||'start'}" fill="${o.c||'var(--ink)'}" font-family="${o.d?'Archivo':"'IBM Plex Mono'"},sans-serif" font-weight="${o.b||500}" ${o.x||''}>${s}</text>`;
const svg=(w,h,s,l,x='',y0=0)=>`<svg viewBox="0 ${y0} ${w} ${h}" role="img" aria-label="${l}" ${x}>${s}</svg>`;
/* red dimension line with ticks */
const dim=(x0,x1,y,t,o={})=>path(`M${x0} ${y}H${x1}M${x0} ${y-5}v10M${x1} ${y-5}v10`,o.w||'R')+(t?tx(t,(x0+x1)/2,y+(o.up?-7:16*TS),{a:'middle',c:o.c||'var(--cut)',s:o.s||13}):'');

/* state, score, rounds */
let S={r1:[],r2:[],r3:[]};const R={},sum=a=>a.reduce((s,v)=>s+v,0),best=()=>sum(S.r1)+sum(S.r2)+sum(S.r3);
function score(){save();const n=best(),g=n>17?'2B':n>12?'HB':n>6?'H':'2H';$('pts').textContent=$('ptsTop').textContent=n+'/20';$('yl').style.height=1+n*.5+'px';$('gr').textContent=$('grade').textContent=g;$('sv').textContent=third();
 document.querySelectorAll('.stages a').forEach((a,i)=>{const r=R['r'+(i+1)];a.classList.toggle('done',!!r&&S['r'+(i+1)].length>=r.n)});
 $('gt').textContent=`${n} of 20 points. `+(n===0?'Every line starts at 2H. Play a round and watch the rule under the header thicken.':n>17?GRADE:n>12?`Firm and readable. ${18-n} more and you reach 2B.`:n>6?'Getting darker. Play a round again to beat your first score.':'Still a light line. There are points left in every round.')}
const head=(id,a,b)=>{$(id+'h').textContent=a;if(b!==undefined)$(id+'w').textContent=b};
const tray=(id,h)=>{$(id+'t').innerHTML=h};
function play(id){const r=R[id],n=S[id].length;if(n<r.n)r.q(n);else{const s=sum(S[id]);head(id,'All done',r.rest?r.rest():undefined);tray(id,`<span class="lbl">Your marks</span><h3>${s} of ${r.max}</h3><p>${r.say(s)}</p><button class="btn alt" id="${id}x">Play again</button>`);$(id+'x').onclick=()=>{S[id]=[];if(r.reset)r.reset();score();play(id);up(id)}}}
const up=id=>{const b=$(id+'b').getBoundingClientRect();if(innerWidth<=900&&b.top<50)$(id+'b').scrollIntoView({block:'start'})};
/* record points, say why, move on */
function mark(id,p,max,msg){S[id].push(p);score();$(id+'f').innerHTML=`<p class="${p===max?'good':'tip'}"><b>${p===max?'Right.':p?'Half right.':'Not quite.'}</b> ${msg}</p><button class="btn" id="${id}n">${S[id].length>=R[id].n?'See my marks':'Next'}</button>`;const b=$(id+'n');b.onclick=()=>{play(id);up(id)};b.focus({preventScroll:true});if(innerWidth<=900){const q=b.getBoundingClientRect();if(q.bottom>innerHeight)b.scrollIntoView({block:'nearest'})}}
/* option buttons: calls fn(index) once and marks the right one */
const opts=(id,a)=>`<div class="opts" id="${id}o">${a.map((o,j)=>`<button data-j="${j}">${o}</button>`).join('')}</div>`;
const wire=(id,right,fn)=>{$(id+'o').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const j=+b.dataset.j;$(id+'o').querySelectorAll('button').forEach((x,n)=>{x.disabled=true;if(n===right)x.classList.add('yes');else if(n===j)x.classList.add('no')});fn(j,j===right)}};
/* drag inside a container that holds one svg; fn gets svg units */
function drag(el,fn,ta='pan-y'){el.style.touchAction=ta;const g=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(el.querySelector('svg').getScreenCTM().inverse());fn(q.x,q.y,e.type==='pointerdown')};el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);g(e)};el.onpointermove=e=>{if(e.buttons)g(e)}}
const undrag=el=>{el.onpointerdown=el.onpointermove=null;el.style.touchAction=''};
const m2=(v,d=1)=>v.toFixed(d)+' m';

/* last line of every page's script */
function start(title){
 const all=()=>{score();for(const id of ['r1','r2','r3'])play(id)};
 $('copy').onclick=async()=>{const t=`${title}: ${$('grade').textContent}, ${best()} of 20.`;try{await navigator.clipboard.writeText(t);$('cm').textContent='Copied: '+t}catch{$('cm').textContent='Select and copy this: '+t}};
 $('again').onclick=()=>{S={r1:[],r2:[],r3:[]};for(const k in R)if(R[k].reset)R[k].reset();$('cm').textContent='';all();scrollTo(0,0)};
 try{const d=JSON.parse(localStorage.getItem('gleniff-'+GAME)).s;if(['r1','r2','r3'].every(k=>Array.isArray(d[k])))S=d}catch(e){}
 all()}
