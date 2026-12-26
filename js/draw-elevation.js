/* Face it square (draw-elevation.html). Needs js/draw-core.js, js/draw-boxes.js. */
const GRADE='You can make a flat drawing look deep.';
const third=()=>`${sum(S.r1)}/6`;
const F=TS>1?1.5:1.15;

/* overview: step back until perspective disappears */
const VO=[['hall',0,5,1.6,8,0,4.4],['entrance',5,8.2,0,6,0,3],['tower',8.2,10.2,2.6,5,0,6.2],['canopy',5.5,7.7,-1.3,0,2.35,2.5],['post',5.55,5.7,-1.25,-1.1,0,2.35],['post',7.5,7.65,-1.25,-1.1,0,2.35],['glass',.8,4.2,1.58,1.6,.9,2.5],['glass',2.45,2.55,1.57,1.6,.9,2.5],['glass',6.1,7.1,-.02,0,0,2.1],['glass',8.8,9.6,2.58,2.6,4.2,5.3]];
const rank=v=>{const d=uq(v.g.flat().filter(c=>c&&c.n!=='glass').map(c=>c.d));return c=>c?d.findIndex(x=>x>=c.d-.05):99};
const deep=(v,X,Y,f,ws)=>{const rk=rank(v),e=edges(v,(a,b)=>same(a,b)?0:(a&&a.n==='glass')||(b&&b.n==='glass')?'g':'w'+Math.min(rk(a)<0?99:rk(a),rk(b)<0?99:rk(b)),X,Y);let h='';for(const k in e)h+=path(e[k],'HB',(k==='g'?.45:ws[Math.min(+k.slice(1),ws.length-1)])*f);return h};
function showO(u){const k=44,ox=96,gy=322,last=u>.985,d=5/(1-u*.965);let h;
 if(last){const v=see(VO,'n');h=deep(v,x=>ox+x*k,z=>gy-z*k,F,[1.9,1.5,1,.65,.45])+path('M10 322H630','2B',F)}
 else{const g=1.6*k*(1);h=path(`M10 ${gy-g+0}H630`,'2H',.9*F)+eyeDraw(VO,[5.1,-1.3-d,1.6],0,k*(d+1.3),ox+5.1*k,gy-1.6*k,F)}
 $('os').innerHTML=svg(640,346,h,last?'The elevation':'The building in perspective');$('ow').textContent=last?'Elevation':`${Math.round(d)} m back`;
 $('oy').textContent=last?'So far back that nothing shrinks. Every height and width is true, so you can measure from it. Now only the weight of the line says what is near and what is far.':d<9?'Close up, the canopy looks huge, the tower looks small and you see the sides of things. This is what your eye sees, and you cannot measure any of it.':d<30?'Walk back. The sides close up and the tower grows towards its real height beside the hall.':'Further still. The sides are nearly gone, and near and far are almost the same size.'}
$('or').oninput=e=>showO(+e.target.value);showO(0);

/* round 1: name the face */
const NM=['north','east','south','west'],H1=[...wall('w','x',0,7,0,.35,2.8,[[1.2,3,.9,2.1],[4.4,5.4,0,2.1,'open']]),...wall('w','x',0,4,4.65,5,2.8,[[1,3,.9,2.1]]),...wall('w','y',.35,4.65,0,.35,2.8,[[1.6,3.2,.9,2.1]]),...wall('w','y',.35,3,6.65,7,2.8,[[1,2.2,.9,2.1]]),...wall('w','y',2.65,4.65,3.65,4,2.8),...wall('w','x',4,7,2.65,3,2.8,[[4.8,6.2,.9,2.1]])];
let Q1;const mk1=()=>{const f=shuf([0,1,2,3,ri(0,3),ri(0,3)]);Q1=f.map(a=>({a,r:pick([0,90,180,270])+pick([-24,-15,0,15,24])}))};mk1();
/* a: side of the page the face is on (0 top, 1 right, 2 bottom, 3 left). r: way north points, clockwise from the top of the page */
const face=q=>NM[((Math.round((q.a*90-q.r)/90)%4)+4)%4];
function sheet1(q,show){const k=30,ox=215,oy=232,X=x=>ox+x*k,Y=y=>oy-y*k,cx=X(3.5),cy=Y(2.5),t=q.a*Math.PI/180*90,dx=Math.sin(t),dy=-Math.cos(t),L=q.a%2?165:128,px=cx+dx*L,py=cy+dy*L,s=.62,bx=-dx,by=-dy,sp=(g,l)=>[px+(bx*Math.cos(g)-by*Math.sin(g))*l,py+(bx*Math.sin(g)+by*Math.cos(g))*l];
 let h=planBox(H1,1.2,X,Y,F);const e=q.a===0?[0,4.98,7,4.98]:q.a===1?[7,0,7,5]:q.a===2?[0,0,7,0]:[0,0,0,5];h+=path(q.a===0?`M${X(0)} ${Y(5)}H${X(4)}M${X(4)} ${Y(3)}H${X(7)}`:q.a===1?`M${X(7)} ${Y(0)}V${Y(3)}M${X(4)} ${Y(3)}V${Y(5)}`:`M${X(e[0])} ${Y(e[1])}L${X(e[2])} ${Y(e[3])}`,'R',3*F);
 h+=`<path d="${P([[px,py],sp(-s,58),sp(s,58)],1)}" fill="var(--cut)" fill-opacity=".2"/><g transform="rotate(${q.a%2?90:0} ${px} ${py})">${top_(px,py,64)}</g>`;
 const r=q.r*Math.PI/180,nx=560,ny=78,ux=Math.sin(r),uy=-Math.cos(r);h+=`<g transform="translate(${nx} ${ny}) rotate(${q.r})"><circle r="24" fill="none" stroke="var(--whb)" stroke-width="${1.2*F}"/><path d="M0 -34L10 24L0 15L-10 24Z" fill="var(--w2b)"/></g>`+tx('N',nx+ux*50,ny+uy*50+5,{a:'middle',b:800,d:1,s:16});
 if(show)h+=path(`M${cx+dx*(q.a%2?112:82)} ${cy+dy*(q.a%2?112:82)}l${dx*34} ${dy*34}`,'B',2*F)+`<path transform="translate(${cx+dx*(q.a%2?158:128)} ${cy+dy*(q.a%2?158:128)}) rotate(${q.a*90})" d="M0 0L7 13H-7Z" fill="var(--engrave)"/>`;
 return svg(640,316,h,'Plan of a building with a north point and a person looking at one side')}
R.r1={n:6,max:6,reset:mk1,rest(){return ''},say:s=>s>4?'You will never label a sheet back to front.':'Do not ask which way you are looking. Ask which way the wall is looking.',
 q(i){const q=Q1[i],f=face(q),ok=NM.indexOf(f);head('r1',`Face ${i+1} of 6`,'Plan');$('r1s').innerHTML=sheet1(q);tray('r1',`<span class="lbl">Name that face</span><p class="ask">The red person is about to draw the red side of the building. What is that drawing called?</p>${opts('r1',NM.map(n=>`${n[0].toUpperCase()+n.slice(1)} elevation`))}<div class="fb" id="r1f"></div>`);
  wire('r1',ok,(j,y)=>{$('r1s').innerHTML=sheet1(q,1);mark('r1',+y,1,`${y?'':j===(ok+2)%4?'That is the way you are looking, not the way the wall faces. ':''}The wall looks out to the ${f}${q.r%90?', or near enough':''}, so it is the ${f} elevation. You stand to the ${f} of it to draw it.`)})}};

/* round 2: nearest first */
let Q2;const mk2=()=>Q2=[0,1,2].map(()=>{const f=shuf([1.5,2.6,3.7,4.6]).slice(0,3),w=shuf([3,3.6,2.8]),ht=shuf([3,4.6,6]);let x=0;const B=f.map((y,i)=>{const b=['b'+i,x,x+w[i],y,6,0,ht[i]];x+=w[i];return b}),h=B[pick([0,1,2])],a=clamp(h[1]+rnd(-1,1.2),0,9.4-2.6);B.push(['b3',+a.toFixed(1),+(a+2.5).toFixed(1),0,1,0,1.9]);return{B,v:see(B,'n'),t:[...B].sort((p,q)=>p[3]-q[3]).map(b=>b[0]),o:[]}});mk2();
function sheet2(q,show){const k=30,ox=175,X=x=>ox+x*k,Z=z=>204-z*k,Y=y=>(228+6*k)-y*k;let h='';const v=q.v;
 if(show)h+=q.t.map((n,i)=>`<path d="${area(v,c=>c.n===n,X,Z)}" fill="var(--board)" fill-opacity="${[0,.1,.2,.32][i]}"/>`).join('')+deep(v,X,Z,F,[2.6,1.5,.8,.4]);else{const e=edges(v,(a,b)=>same(a,b)?0:'HB',X,Z);h+=path(e.HB,'HB',.8*F)}
 h+=path(`M60 204H580`,'2B',.9*F);for(const b of [...q.B].reverse())h+=ff(P([[X(b[1]),Y(b[3])],[X(b[2]),Y(b[3])],[X(b[2]),Y(b[4])],[X(b[1]),Y(b[4])]],1));
 h+=tx('Elevation',60,24,{s:12,c:'var(--muted)'})+tx('Plan',60,236,{s:12,c:'var(--muted)'})+top_(X(4.7),Y(-1.4),46)+path(`M${X(4.7)} ${Y(-1.4)-12}v-13m-5 6l5 -7l5 7`,'R',F);
 for(const b of q.B){const n=q.o.indexOf(b[0]);let s=null;for(let i=0;i<v.U.length-1;i++)for(let j=0;j<v.V.length-1;j++){const c=v.g[i][j];if(c&&c.n===b[0]){const A=(v.U[i+1]-v.U[i])*Math.min(v.V[j+1]-v.V[j],2.5);if(!s||A>s[0])s=[A,(v.U[i]+v.U[i+1])/2,(v.V[j]+v.V[j+1])/2]}}
  if(n>=0&&s){const ok=!show||q.t[n]===b[0];h+=`<circle cx="${X(s[1])}" cy="${Z(s[2])}" r="${TS>1?15:12}" fill="var(--${ok?'cut':'muted'})"/>`+tx(show?q.t.indexOf(b[0])+1:n+1,X(s[1]),Z(s[2])+5,{a:'middle',d:1,b:800,s:TS>1?11:14,c:'var(--paper)'})}
  h+=`<path class="hit" data-n="${b[0]}" d="${area(v,c=>c.n===b[0],X,Z)}" fill="transparent"/><path class="hit" data-n="${b[0]}" d="${box(X(b[1]),Y(b[4]),(b[2]-b[1])*k,(b[4]-b[3])*k)}" fill="transparent"/>`}
 return svg(640,Math.round(Y(-1.4)+14),h,'An elevation of four blocks with the plan under it')}
const ff=d=>fill(d)+path(d,'HB',.6*F);
R.r2={n:3,max:6,reset:mk2,rest(){$('r2s').onclick=null;return ''},say:s=>s>4?'Heaviest in front, lightest at the back. Now the flat drawing has depth.':'Lay a ruler along the bottom of the plan and slide it up. The first block it meets is the nearest.',
 q(i){const q=Q2[i];q.o=[];head('r2',`Building ${i+1} of 3`,'Elevation and plan');const show=()=>{$('r2s').innerHTML=sheet2(q);$('c2').disabled=q.o.length<4};
 tray('r2',`<span class="lbl">Nearest first</span><p class="ask">Tap the four blocks in order, from the nearest to you to the furthest away.</p><p>The elevation is flat, so it cannot tell you. The plan under it can. You are the red figure at the bottom.</p><div class="row"><button class="btn" id="c2" disabled>Check the order</button><button id="z2">Undo</button></div><div class="fb" id="r2f"></div>`);show();
 $('r2s').onclick=e=>{const n=e.target.dataset&&e.target.dataset.n;if(n&&!q.o.includes(n)&&q.o.length<4){q.o.push(n);show()}};$('z2').onclick=()=>{q.o.pop();show()};
 $('c2').onclick=()=>{const a=q.o.every((n,j)=>n===q.t[j]),b=q.o[0]===q.t[0]&&q.o[3]===q.t[3];$('r2s').onclick=null;$('c2').parentNode.remove();$('r2s').innerHTML=sheet2(q,1);
  mark('r2',a?2:b?1:0,2,a?'Look at what the line weights do now. The nearest block has the heaviest outline and each step back gets lighter.':`${b?'Nearest and furthest are right, but the two in the middle are swapped. ':''}The numbers now show the true order. The heaviest outline goes on the nearest block.`)}}};

/* round 3: cast the shadow */
const KD=['canopy','window','pier','recess'];let Q3,g3;
const mk3=()=>Q3=shuf(KD).map(t=>{const p=near(rnd(.6,1.25),.05),x=near(rnd(1.4,2.6),.1),b=t==='canopy'?[x,x+2.4,2.35,2.55]:t==='window'?[x,x+1.9,1.3,2.6]:t==='pier'?[x+.6,x+1.3,0,2.7]:[x,x+2.6,0,2.6];return{t,p:t==='recess'?near(rnd(.5,1),.05):p,b}});mk3();
const K3=62,OX3=110,G3=214,X3=x=>OX3+x*K3,Z3=z=>G3-z*K3,base3=q=>q.t==='recess'?[q.b[0],q.b[3]]:q.t==='pier'?[q.b[1],q.b[3]]:[q.b[1],q.b[2]];
function shade(q,dx,dz){const [x0,x1,z0,z1]=q.b,p=(a)=>P(a.map(([x,z])=>[X3(x),Z3(Math.max(0,z))]),1);if(q.t==='recess')return p([[x0,0],[x0,z1],[x1,z1],[x1,Math.max(z1-dz,0)],[Math.min(x0+dx,x1),Math.max(z1-dz,0)],[Math.min(x0+dx,x1),0]]);
 return q.t==='pier'?p([[x1,0],[x1,z1],[x1+dx,z1-dz],[x1+dx,0]]):p([[x0,z0],[x0+dx,z0-dz],[x1+dx,z0-dz],[x1+dx,z1-dz],[x1,z1],[x1,z0]])}
function sheet3(q,show){const [x0,x1,z0,z1]=q.b,W0=6.8,py=272,Y=y=>py+y*K3,b=base3(q),rc=(a,c,d,e)=>box(X3(a),Z3(e),(c-a)*K3,(e-d)*K3);let h=ff(rc(0,W0,0,3.1));
 if(q.t!=='recess')h+=`<path d="${shade(q,g3[0],g3[1])}" fill="var(--ink)" fill-opacity=".3"/>`;
 if(q.t==='canopy')h+=path(rc((x0+x1)/2-.45,(x0+x1)/2+.45,0,2.1),'HB',.6*F);h+=q.t==='recess'?path(rc(x0,x1,0,z1),'HB',1.3*F)+path(rc(x0+.9,x0+1.8,0,2.1),'HB',.6*F)+`<path d="${shade(q,g3[0],g3[1])}" fill="var(--ink)" fill-opacity=".3"/>`:ff(rc(x0,x1,z0,z1))+path(rc(x0,x1,z0,z1),'HB',1.3*F)+(q.t==='window'?path(`M${X3((x0+x1)/2)} ${Z3(z1)}V${Z3(z0)}`,'HB',.6*F):'');
 h+=path(`M${X3(-.9)} ${G3}H${X3(W0+.9)}`,'2B',.9*F);
 /* plan of the wall face, nearest thing at the bottom */
 const wl=q.t==='recess'?box(X3(0),Y(-.35),x0*K3,.35*K3)+box(X3(x1),Y(-.35),(W0-x1)*K3,.35*K3)+box(X3(x0-.15),Y(-q.p-.15),(x1-x0+.3)*K3,.15*K3)+box(X3(x0-.15),Y(-q.p),.15*K3,q.p*K3)+box(X3(x1),Y(-q.p),.15*K3,q.p*K3):box(X3(0),Y(-.35),W0*K3,.35*K3);
 const dy=q.t==='recess'?q.p*K3*.55:0;h+=`<g transform="translate(0 ${dy+18})"><path d="${wl}" fill="var(--w2b)"/>`+(q.t==='recess'?'':q.t==='canopy'?path(box(X3(x0),Y(0),(x1-x0)*K3,q.p*K3),'HB',.9*F,'stroke-dasharray="6 4"'):`<path d="${box(X3(x0),Y(0),(x1-x0)*K3,q.p*K3)}" fill="var(--w2b)"/>`);
 const s=q.t==='recess'?[x0,0,x0+q.p,-q.p]:[x1,q.p,x1+q.p,0];h+=path(`M${X3(s[0])} ${Y(s[1])}L${X3(s[2])} ${Y(s[3])}`,'R',1.3*F)+`<circle cx="${X3(s[2])}" cy="${Y(s[3])}" r="4" fill="var(--cut)"/></g>`;
 h+=tx('Elevation',X3(0),14,{s:12,c:'var(--muted)'})+tx('Plan',X3(0)-12,py+22,{s:12,c:'var(--muted)',a:'end'});
 if(show)h+=path(shade(q,q.p,q.p),'B',1.5*F,'stroke-dasharray="6 4"')+path(`M${X3(b[0])} ${Z3(b[1])}l${q.p*K3} ${q.p*K3}`,'B',1.3*F);
 h+=path(`M40 34l26 26m0 -11v11h-11`,'R',1.3*F)+`<circle cx="${X3(b[0]+g3[0])}" cy="${Z3(b[1]-g3[1])}" r="${TS>1?13:10}" fill="var(--cut)"/>`;
 return svg(640,372,h,'Elevation above plan, with a shadow to place')}
const WHAT={canopy:'the canopy',window:'the window box',pier:'the pier',recess:'the edge of the recess'};
R.r3={n:4,max:8,reset:mk3,rest(){$('r3c').innerHTML='';undrag($('r3s'));return ''},say:s=>s>6?'One set square, one pencil, and the wall has depth.':'As far across as it is deep, and the same again down. That is all there is to it.',
 q(i){const q=Q3[i],b=base3(q),bad=()=>{let v;do v=rnd(.15,1.7);while(Math.abs(v-q.p)<.28);return v};head('r3',`Shadow ${i+1} of 4`,'Light at 45°');g3=[bad(),bad()];
 const set=(x,z)=>{g3=[clamp(x,0,2.2),clamp(z,0,2.3)];$('r3s').innerHTML=sheet3(q)};
 $('r3c').innerHTML='<div class="ctl row"><button data-d="-.05,0" aria-label="Left">◀</button><button data-d=".05,0" aria-label="Right">▶</button><button data-d="0,-.05" aria-label="Up">▲</button><button data-d="0,.05" aria-label="Down">▼</button></div>';
 $('r3c').onclick=e=>{const t=e.target.closest('button');if(t){const [a,c]=t.dataset.d.split(',').map(Number);set(g3[0]+a,g3[1]+c)}};
 tray('r3',`<span class="lbl">Cast the shadow</span><p class="ask">Drag the red dot to where ${WHAT[q.t]} throws the corner of its shadow.</p><p>${q.t==='recess'?'The wall is in front here, so the shadow falls inside the opening. ':''}The light comes over your left shoulder. The red line in the plan gives you how far across. How far down is for you to work out.</p><button class="btn" id="c3">Shade it in</button><div class="fb" id="r3f"></div>`);
 let of=null;drag($('r3s'),(x,y,dn)=>{const u=(x-OX3)/K3-b[0],w=b[1]-(G3-y)/K3;if(dn)of=Math.hypot(u-g3[0],w-g3[1])<.55?[u-g3[0],w-g3[1]]:null;if(of)set(u-of[0],w-of[1])},'none');set(...g3);
 $('c3').onclick=()=>{const a=Math.abs(g3[0]-q.p)<=.12,d=Math.abs(g3[1]-q.p)<=.12;$('c3').remove();$('r3c').innerHTML='';undrag($('r3s'));$('r3s').innerHTML=sheet3(q,1);
  mark('r3',+a+ +d,2,`${a&&d?'Across and down are both right.':a?'Across is right. Down is out.':d?'Down is right. Across is out.':'Across and down are both out.'} The plan shows a depth of ${q.p.toFixed(2)} m, so the shadow goes ${q.p.toFixed(2)} m across and ${q.p.toFixed(2)} m down.${a&&d?' Anyone can now read the depth from the elevation alone.':''}`)}}};
start("Face it square");
