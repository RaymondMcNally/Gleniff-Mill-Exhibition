/* Weigh the line (draw-weight.html). Stands alone: its rounds differ from the other drawing games. */
{
const $=i=>document.getElementById(i),R2=Math.SQRT2,rnd=(a,b)=>a+Math.random()*(b-a),shuf=a=>a.map(v=>[Math.random(),v]).sort((p,q)=>p[0]-q[0]).map(v=>v[1]);
const W={'2H':[.8,'var(--w2h)'],H:[1.05,'var(--wh)'],HB:[2.2,'var(--whb)'],'2B':[4.6,'var(--w2b)'],flat:[1.4,'var(--wflat)']};
const st=w=>`stroke="${W[w][1]}" stroke-width="${W[w][0]}" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
const pt=p=>p[0].toFixed(1)+' '+p[1].toFixed(1),pl=(a,z)=>'M'+a.map(pt).join('L')+(z?'Z':'');
const proj=(ox,oy,k)=>(x,y,z=0)=>[ox+(x-y)/R2*k,oy-((x+y)/R2+z)*k];

/* the sliced chapel: painter's order, white faces hide what is behind */
function slab(o={}){
 const w=Object.assign({cut:'2B',edge:'HB',tex:'H',con:'2H'},o),A=proj(223,526,52),c=1.3,s=.9,L=6,B=4,T=.3,H=2.8;let h='';
 const F=(...p)=>h+=`<path d="${pl(p.map(q=>A(...q)),1)}" fill="var(--paper)"/>`,ln=(g,...p)=>h+=`<path d="${pl(p.map(q=>A(...q)))}" ${st(w[g])}/>`;
 ln('con',[-.5,0],[7.1,0]);ln('con',[0,-.5],[0,5.1]);ln('con',[L,-.4],[L,4.6]);ln('con',[-.4,B],[6.6,B]);
 F([0,0],[L,0],[L,B],[0,B]);
 for(let x=.9;x<5.7;x+=.6)ln('tex',[x,T],[x,3.7]);for(let y=.9;y<3.7;y+=.6)ln('tex',[T,y],[5.7,y]);
 F([T,3.7],[5.7,3.7],[5.7,3.7,c],[T,3.7,c]);F([5.7,T],[5.7,3.7],[5.7,3.7,c],[5.7,T,c]);
 ln('edge',[T,3.7],[5.7,3.7],[5.7,T]);ln('edge',[5.7,3.7],[5.7,3.7,c]);
 const b=.45;F([1.4,2.6],[4.4,2.6],[4.4,2.6,b],[1.4,2.6,b]);F([1.4,2.6],[1.4,3.1],[1.4,3.1,b],[1.4,2.6,b]);F([1.4,2.6,b],[4.4,2.6,b],[4.4,3.1,b],[1.4,3.1,b]);
 ln('edge',[1.4,3.1],[1.4,2.6],[4.4,2.6],[4.4,2.6,b],[4.4,3.1,b],[1.4,3.1,b],[1.4,3.1]);ln('edge',[1.4,3.1,b],[1.4,2.6,b],[4.4,2.6,b]);ln('edge',[1.4,2.6],[1.4,2.6,b]);
 F([0,3,s],[T,3,s],[T,3,c],[0,3,c]);ln('edge',[T,3,s],[T,3,c]);
 F([4.8,0],[4.8,T],[4.8,T,c],[4.8,0,c]);ln('edge',[4.8,0],[4.8,T],[4.8,T,c]);
 const wall=(x0,x1)=>{F([x0,0],[x1,0],[x1,0,c],[x0,0,c]);for(let x=x0+.3;x<x1-.05;x+=.3)ln('tex',[x,0],[x,0,c]);ln('edge',[x0,0,c],[x0,0],[x1,0],[x1,0,c])};
 wall(4.8,L);wall(0,3.6);
 F([0,1,s],[0,3,s],[T,3,s],[T,1,s]);
 F([0,0],[0,B],[0,B,s],[0,0,s]);F([0,0,s],[0,1,s],[0,1,c],[0,0,c]);F([0,3,s],[0,B,s],[0,B,c],[0,3,c]);
 for(let y=.3;y<3.9;y+=.3)ln('tex',[0,y],[0,y,y>.95&&y<3.05?s:c]);
 ln('edge',[0,1,c],[0,1,s],[0,3,s],[0,3,c]);ln('edge',[T,1,s],[T,3,s],[0,3,s]);ln('edge',[0,0,c],[0,0],[0,B],[0,B,c]);
 for(const p of [[[4.8,0],[L,0],[L,B],[0,B],[0,3],[T,3],[T,3.7],[5.7,3.7],[5.7,T],[4.8,T]],[[3.6,0],[0,0],[0,1],[T,1],[T,T],[3.6,T]]])h+=`<path d="${pl(p.map(q=>A(q[0],q[1],c)),1)}" ${st(w.cut).replace('none','var(--paper)')}/>`;
 for(const [x,y] of [[0,0],[L,0],[0,B],[L,B]])ln('con',[x,y,c],[x,y,H+.15]);
 ln('con',[-.2,0,H],[L+.2,0,H]);ln('con',[L,-.2,H],[L,B+.2,H]);ln('con',[L+.2,B,H],[-.2,B,H]);ln('con',[0,B+.2,H],[0,-.2,H]);
 return h}
const FLAT={cut:'flat',edge:'flat',tex:'flat',con:'flat'};
const slabSvg=(o,l)=>`<svg viewBox="0 0 520 540" role="img" aria-label="${l}">${slab(o)}</svg>`;

/* hero compare */
$('ca').innerHTML=slabSvg(FLAT,'Sliced chapel drawn in one line weight');$('cb').innerHTML=slabSvg({},'The same chapel drawn in four line weights');
const cmp=v=>{v=Math.max(0,Math.min(100,v));$('cb').style.clipPath=`inset(0 0 0 ${v}%)`;$('cd').style.left=v+'%';$('cr').value=v};
$('cr').oninput=e=>cmp(+e.target.value);cmp(52);
const drag=e=>{const r=$('cmp').getBoundingClientRect();cmp((e.clientX-r.left)/r.width*100)};
$('cmp').onpointerdown=e=>{$('cmp').setPointerCapture(e.pointerId);drag(e)};$('cmp').onpointermove=e=>{if(e.buttons)drag(e)};


/* the key */
const PENS=[['2B','Cut','"The knife went through here." A plan is a slice through the building, so the walls you sliced get the heaviest line.'],['HB','Visible edges','"You can see this from where you are standing." Corners, sills, benches, door frames.'],['H','Surface','"This is what it is made of." Boards, joints and paving. Too heavy, and texture drowns the shape it sits on.'],['2H','Construction','"This is how I set it out." Base lines, axes and hidden edges. People should look through them, not at them.']];
$('pens').innerHTML=PENS.map(([g,n,t])=>`<li><svg viewBox="0 0 250 26" aria-hidden="true"><rect y="5" width="6" height="16" fill="var(--ink)"/><rect x="6" y="5" width="60" height="16" fill="var(--cut)"/><path d="M66 5L88 11.5V14.5L66 21Z" fill="var(--board)"/><path d="M82 9.700L92 13L82 16.300Z" fill="var(--ink)"/><path d="M100 13H246" ${st(g)}/></svg><b>${g} <span>${n}</span></b><p>${t}</p></li>`).join('');

/* state and score */
let S={r1:[],pt:{},ok:{},r3:shuf([0,1,2,3,4]),a:[]};
const best=()=>S.r1.filter(x=>x.first).length+Object.values(S.ok).filter(Boolean).length+S.a.filter((x,i)=>x===S.r3[i]).length;
const avg=f=>{const a=S.r1.filter(x=>x.flat===f);return a.length?a.reduce((s,x)=>s+x.t,0)/a.length:0};
const done=[()=>S.r1.length===6,()=>PARTS.every(p=>S.ok[p[0]]),()=>S.a.length===5];
function score(){save();const n=best(),g=n>17?'2B':n>12?'HB':n>6?'H':'2H';$('pts').textContent=n+'/20';$('ptsTop').textContent=n+'/20';$('yl').style.height=1+n*.5+'px';$('gr').textContent=g;$('grade').textContent=g;
 const d=avg(true)-avg(false);$('sv').textContent=S.r1.length===6?(d>0?d.toFixed(1)+' s':'0 s'):'–';
 document.querySelectorAll('.stages a').forEach((a,i)=>a.classList.toggle('done',!!done[i]&&done[i]()));
 $('gt').textContent=`${n} of 20 points. `+(n===0?'Every line starts at 2H. Play a round and watch the rule under the header thicken.':n>17?'A line nobody could miss.':n>12?`Firm and readable. ${18-n} more and you reach 2B.`:n>6?'Getting darker. Repairs in round 2 count in full, so go back and fix the red ones.':'Still a light line. There are points left in every round.')}

/* round 1 */
function plan(){
 const x=rnd(95,150),y=rnd(62,92),w=rnd(350,430),h=rnd(210,250),t=15,sd=shuf(['n','e','s','w']),g={cut:'',edge:'',tex:'',con:''},ho=s=>s==='n'||s==='s';
 const off=rnd(0,23);for(let a=off;a<640;a+=23)g.tex+=`M${a} 0V400`;for(let a=off;a<400;a+=23)g.tex+=`M0 ${a}H640`;
 const gap={n:[],e:[],s:[],w:[]},mk=(s,l,d)=>{const len=ho(s)?w:h,p=rnd(t+22,len-t-22-l);gap[s].push([p,p+l,d])};
 mk(sd[0],42,1);mk(sd[1],rnd(52,78),0);mk(sd[2],rnd(52,78),0);mk(sd[3],rnd(52,78),0);
 let door;
 for(const s of sd){const H=ho(s),len=H?w:h,o=s==='n'?y:s==='s'?y+h:s==='w'?x:x+w,i=(s==='n'||s==='w')?o+t:o-t,b=H?x:y,sg=(v,a,z)=>H?`M${b+a} ${v}H${b+z}`:`M${v} ${b+a}V${b+z}`,cr=a=>H?`M${b+a} ${o}V${i}`:`M${o} ${b+a}H${i}`;
  let a=0;for(const [p,q,d] of gap[s]){g.cut+=sg(o,0,p)+sg(i,t,p)+cr(p)+cr(q)+sg(o,q,len)+sg(i,q,len-t);if(d){const m=Math.min(o,i);door=H?[b+p,m,q-p,t]:[m,b+p,t,q-p]}else g.edge+=sg((o+i)/2,p,q)+sg(o,p,q)+sg(i,p,q)}
  g.con+=H?`M0 ${o}H640`:`M${o} 0V400`}
 g.con+=`M${x+w/2} 0V400M0 ${y+h/2}H640M${x} ${y}L${x+w} ${y+h}`;
 const fx=rnd(x+50,x+w-150),fy=rnd(y+45,y+h-95);g.edge+=`M${fx} ${fy}h86v36h-86zM${fx+10} ${fy+44}h20v16h-20zM${fx+52} ${fy+44}h20v16h-20z`;
 return{g,door}}
const psvg=(p,flat,x='')=>`<svg viewBox="0 0 640 400" role="img" aria-label="Plan drawn in ${flat?'one line weight':'four line weights'}">`+[['tex','H'],['con','2H'],['edge','HB'],['cut','2B']].map(([k,v])=>`<path d="${p.g[k]}" ${st(flat?'flat':v)}/>`).join('')+x+'</svg>';
let race=null,tick;
const ring=d=>`<rect x="${d[0]-13}" y="${d[1]-13}" width="${d[2]+26}" height="${d[3]+26}" fill="var(--cut)" fill-opacity=".18" stroke="var(--cut)" stroke-width="4"/>`;
function side1(){
 clearInterval(tick);$('rs').className='';
 if(S.r1.length<6){$('rs').innerHTML=psvg(plan(),true);$('rh').textContent='Example';$('rw').textContent='one weight';$('rside').innerHTML='<span class="lbl">Clock</span><p>It starts when you press the button. Wrong taps do not stop it.</p><button id="st1" class="btn">Start the clock</button>'}
 else{const a=avg(true),b=avg(false),m=Math.max(a,b),d=a-b;
  $('rside').innerHTML=`<span class="lbl">Your result</span><h3>${d>.3?`Weight saved you ${d.toFixed(1)} seconds a drawing`:'No real difference this time'}</h3><div class="bars"><div>One weight: ${a.toFixed(1)} s<div style="width:${a/m*100}%"></div></div><div class="w">Four weights: ${b.toFixed(1)} s<div style="width:${b/m*100}%"></div></div></div><p>${d>.3?'Same information, less work for the reader. Now imagine a full set of drawings on a windy site.':'Try it on someone who has not seen these plans, or run it again.'}</p><button id="st1" class="btn alt">Race again</button>`;
  if(!$('rs').firstChild)$('rs').innerHTML=psvg(plan(),false);$('rh').textContent='All six done';$('rw').textContent=''}
 $('st1').onclick=()=>{S.r1=[];score();const f=Math.random()<.5;race={o:[0,1,2,3,4,5].map(i=>i%2?f:!f),i:0};next1()}}
function next1(){
 const flat=race.o[race.i],p=plan();race.p=p;race.miss=0;race.t0=performance.now();race.live=true;
 $('rs').className='on';$('rs').innerHTML=psvg(p,flat);
 $('rh').textContent=`Plan ${race.i+1} of 6`;$('rw').textContent=flat?'one weight':'four weights';$('rside').innerHTML=`<span class="lbl">Seconds</span><div id="clock">0.0</div><p id="m1" aria-live="polite">Tap the doorway.</p><button id="giv" class="btn alt">Show me</button>`;
 $('giv').onclick=()=>end1(false);
 clearInterval(tick);tick=setInterval(()=>{const t=(performance.now()-race.t0)/1000;if(t>=20)end1(false);else $('clock').textContent=t.toFixed(1)},100);
 $('rs').firstChild.onpointerdown=e=>{if(!race.live)return;const s=e.currentTarget,q=new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse()),d=p.door,m=Math.max(15,16*640/s.getBoundingClientRect().width);
  if(q.x>d[0]-m&&q.x<d[0]+d[2]+m&&q.y>d[1]-m&&q.y<d[1]+d[3]+m)end1(true);
  else{race.miss++;$('m1').textContent='Not a doorway. Keep looking.';s.insertAdjacentHTML('beforeend',`<path d="M${q.x-7} ${q.y-7}l14 14m0-14l-14 14" stroke="var(--cut)" stroke-width="4"/>`)}}}
function end1(found){
 race.live=false;clearInterval(tick);const flat=race.o[race.i],t=found?(performance.now()-race.t0)/1000:20;
 S.r1.push({flat,t,first:found&&!race.miss});score();$('clock').textContent=t.toFixed(1);$('giv').disabled=true;
 $('m1').textContent=found?(race.miss?'Found it. First-tap finds score.':'Found on the first tap. One point.'):'Here it is. Counted as 20 seconds.';
 $('rs').firstChild.insertAdjacentHTML('beforeend',ring(race.p.door));
 setTimeout(()=>{race.i++;race.i<6?next1():side1()},found?1100:2200)}

/* round 2 */
const PARTS=[['walls','Walls in the plan','2B','The plan slices through them, so they are cut. That is 2B.'],['sill','Window sill in the plan','HB','The knife passes above the sill. You look down on it, so it is a visible edge: HB.'],['bench','Bench in the plan','HB','You can see it below the slice, but it is not cut: HB.'],['pave','Floor paving','H','Joints in a surface are material, not edges of the building: H.'],['edges','Edges of the axonometric','HB','Nothing is cut here. These are edges you can see: HB.'],['open','Door and window outlines','HB','Openings are visible edges, the same family as the corners: HB.'],['board','Boards on the walls','H','Cladding is texture. Keep it below the edges that contain it: H.'],['hid','Hidden back edges','2H','You cannot see them from here. Any darker and the chapel turns into a wire cage: 2H.'],['base','Base line and 45° axes','2H','They set the drawing out and are not part of the chapel: 2H.']];
function sheet2(){
 const k=33,P=proj(138,392,k),A=proj(438,392,k),g={},add=(n,...p)=>g[n]=(g[n]||'')+pl(p),C=q=>A(...q),D=q=>P(...q),WALL=[[[4.8,0],[6,0],[6,4],[0,4],[0,3],[.3,3],[.3,3.7],[5.7,3.7],[5.7,.3],[4.8,.3]],[[3.6,0],[0,0],[0,1],[.3,1],[.3,.3],[3.6,.3]]];
 WALL.forEach(w=>g.walls=(g.walls||'')+pl(w.map(D),1));add('sill',P(0,1),P(0,3));add('sill',P(.3,1),P(.3,3));
 add('bench',P(1.2,2.9),P(3.9,2.9),P(3.9,3.35),P(1.2,3.35),P(1.2,2.9));
 for(let x=.9;x<5.6;x+=.6)x>1.2&&x<3.9?(add('pave',P(x,.3),P(x,2.9)),add('pave',P(x,3.35),P(x,3.7))):add('pave',P(x,.3),P(x,3.7));
 for(let y=.9;y<3.6;y+=.6)y>2.9&&y<3.35?(add('pave',P(.3,y),P(1.2,y)),add('pave',P(3.9,y),P(5.7,y))):add('pave',P(.3,y),P(5.7,y));
 [[[0,0,0],[0,0,4]],[[6,0,0],[6,0,4]],[[0,4,0],[0,4,4]],[[6,0,0],[0,0,0],[0,4,0]],[[0,0,4],[6,0,4],[6,4,4],[0,4,4],[0,0,4]]].forEach(l=>add('edges',...l.map(C)));
 add('open',...[[3.6,0,0],[3.6,0,2.4],[4.8,0,2.4],[4.8,0,0]].map(C));add('open',...[[0,1,.9],[0,3,.9],[0,3,2.1],[0,1,2.1],[0,1,.9]].map(C));
 for(let x=.4;x<5.9;x+=.4)add('board',A(x,0,x>3.65&&x<4.75?2.4:0),A(x,0,4));
 for(let y=.4;y<3.9;y+=.4)y>1.05&&y<2.95?(add('board',A(0,y,0),A(0,y,.9)),add('board',A(0,y,2.1),A(0,y,4))):add('board',A(0,y,0),A(0,y,4));
 [[[6,4,0],[6,4,4]],[[6,0,0],[6,4,0],[0,4,0]]].forEach(l=>add('hid',...l.map(C)));
 add('base',[18,392],[622,392]);for(const Q of [P,A]){add('base',Q(6,0),Q(6.9,0));add('base',Q(0,4),Q(0,4.9));add('base',Q(6,4),Q(6,4.6));add('base',Q(6,4),Q(6.6,4));add('base',Q(6,0),Q(6,-.5));add('base',Q(0,4),Q(-.5,4))}
 return g}
const G2=sheet2(),Z=['pave','board','base','hid','bench','sill','open','edges','walls'];let pen='2B';
function draw2(){
 $('s2').innerHTML=`<svg viewBox="0 0 640 420" role="group" aria-label="Plan and axonometric of a small chapel">${Z.map(z=>`<path d="${G2[z]}" ${st(S.pt[z]||'flat')}/>`).join('')}${Z.map(z=>`<path class="hit" data-z="${z}" d="${G2[z]}"/>`).join('')}</svg>`;
 $('pick').innerHTML=['2H','H','HB','2B'].map(w=>`<button data-w="${w}" aria-pressed="${w===pen}">${w}<svg viewBox="0 0 44 12" aria-hidden="true"><path d="M4 6H40" ${st(w)}/></svg></button>`).join('');
 $('parts').innerHTML=PARTS.map(([z,n,,why])=>`<li><button data-z="${z}">${n}<svg viewBox="0 0 44 12" aria-hidden="true"><path d="M4 6H40" ${st(S.pt[z]||'flat')}/></svg><small class="${S.ok[z]?'ok':S.ok[z]===false?'bad':''}">${S.ok[z]?'✓ '+S.pt[z]:S.pt[z]||'flat'}</small></button>${S.ok[z]===false?`<p>${why}</p>`:''}</li>`).join('')}
const hot=(z,on)=>document.querySelectorAll(`#r2 [data-z="${z}"]`).forEach(e=>e.classList.toggle('hot',on));
for(const id of ['s2','parts']){const el=$(id);
 el.addEventListener('click',e=>{const z=e.target.closest('[data-z]')?.dataset.z;if(!z)return;S.pt[z]=pen;delete S.ok[z];score();draw2();$('m2').textContent='';if(id==='parts')el.querySelector(`[data-z="${z}"]`).focus()});
 for(const [ev,on] of [['pointerover',true],['pointerout',false]])el.addEventListener(ev,e=>{const z=e.target.closest('[data-z]')?.dataset.z;if(z&&e.pointerType!=='touch')hot(z,on)})}
$('pick').addEventListener('click',e=>{const b=e.target.closest('button');if(b){pen=b.dataset.w;draw2();$('pick').querySelector(`[data-w="${pen}"]`).focus()}});
$('chk').onclick=()=>{let r=0,f=0;for(const [z,,w] of PARTS){if(!S.pt[z]){f++;continue}S.ok[z]=S.pt[z]===w;r+=S.ok[z]}
 score();draw2();$('m2').textContent=r===9?'Nine out of nine. Look at the sheet: the plan now reads as a slice and the axonometric as a solid.':f===9?'Every line is still flat. Pick a pencil and tap a line.':`${r} of 9 right.${f?` ${f} still flat.`:''} Fix the red ones and check again. Repairs count in full.`};

/* round 3 */
const OPT=['The cut walls are too light','The edges are as heavy as the cuts','The texture is too heavy','The construction lines are too dark','Nothing is wrong with it'];
const BAD=[{cut:'H'},{edge:'2B'},{tex:'HB'},{con:'HB'},{}];
const WHY=['With no heavy line, nothing says this is a slice. The walls could be a pattern on the floor.','When everything is 2B, 2B means nothing. The slice only stands out if the edges below it are lighter.','Boards and paving are fighting the corners, so the shape breaks up. Texture belongs in H.','The ghost of the missing upper walls now looks built. Setting-out lines go back to 2H.','Cut, edge, surface and construction each have their own weight. Leave it alone and say why it works.'];
function draw3(){const i=S.a.length;
 if(i>4){const n=S.a.filter((x,j)=>x===S.r3[j]).length;$('s3').innerHTML=slabSvg({},'Sliced chapel in four line weights');$('h3').textContent='All five marked';$('q3').innerHTML=`<span class="lbl">Your marks</span><h3>${n} of 5 diagnosed</h3><p>Take the same red pencil to your own sheet before anyone else does.</p><button id="fr" class="btn alt">Mark five more</button>`;$('fr').onclick=()=>{S.a=[];S.r3=shuf([0,1,2,3,4]);score();draw3()};return}
 const f=S.r3[i];$('h3').textContent=`Sheet ${i+1} of 5`;$('s3').innerHTML=slabSvg(BAD[f],'Sliced chapel to be marked, sheet '+(i+1));
 $('q3').innerHTML=`<span class="lbl">What is wrong with it?</span><div id="opts">${OPT.map((o,j)=>`<button data-j="${j}">${o}</button>`).join('')}</div><div id="w3"></div>`;
 $('opts').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const j=+b.dataset.j;S.a.push(j);score();
  $('opts').querySelectorAll('button').forEach((x,n)=>{x.disabled=true;if(n===f)x.className='yes';else if(n===j)x.className='no'});
  $('s3').innerHTML=slabSvg({},'The sheet corrected');
  $('w3').innerHTML=`<p class="${j===f?'good':'tip'}"><b>${j===f?'Right.':'Not that one.'}</b> ${WHY[f]}${f<4?' The sheet now shows the correction.':''}</p><button id="n3" class="btn">${i<4?'Next sheet':'See my marks'}</button>`;$('n3').onclick=draw3;$('n3').focus({preventScroll:true})}}

/* finish */
$('copy').onclick=async()=>{const t=`Weigh the line: ${$('grade').textContent}, ${best()} of 20.`+(S.r1.length===6?` Found the door in ${avg(true).toFixed(1)} s with one weight and ${avg(false).toFixed(1)} s with four.`:'');try{await navigator.clipboard.writeText(t);$('cm').textContent='Copied: '+t}catch{$('cm').textContent='Select and copy this: '+t}};
$('again').onclick=()=>{clearInterval(tick);S={r1:[],pt:{},ok:{},r3:shuf([0,1,2,3,4]),a:[]};all();$('cm').textContent='';$('m2').textContent='';scrollTo(0,0)};
function all(){score();side1();draw2();draw3()}
/* points are kept in this browser */
const save=()=>{try{localStorage.setItem('gleniff-draw-weight',JSON.stringify({n:best(),s:S}))}catch(e){}};
try{const d=JSON.parse(localStorage.getItem('gleniff-draw-weight')).s;if(Array.isArray(d.r3)&&d.pt&&d.ok&&Array.isArray(d.a)&&Array.isArray(d.r1)){S=d;if(S.r1.length<6)S.r1=[]}}catch(e){}
all();
}
