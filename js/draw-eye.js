/* Trust your eye (draw-eye.html). Needs js/draw-core.js. */
const GRADE='You draw what you see, and it stands up.';
let ER=[];const third=()=>ER.length?Math.round(sum(ER)/ER.length)+'%':'–';
const F=TS>1?1.4:1.1,dash='stroke-dasharray="6 5"',ff=(d,w='HB',f=F)=>fill(d)+path(d,w,f*.75);
/* a standing figure, 1.7 m */
const man=(x,y,s,w='HB')=>{const p=a=>P(a.map(([u,v])=>[x+u*s,y-v*s]),1),r=.115*s;return ff(p([[-.07,1.46],[-.22,1.38],[-.26,.8],[-.18,.8],[-.15,1.15],[-.14,.02],[-.02,.02],[0,.75],[.02,.02],[.14,.02],[.15,1.15],[.18,.8],[.26,.8],[.22,1.38],[.07,1.46]]),w,.8*F)+`<circle cx="${x}" cy="${y-1.585*s}" r="${r}" fill="var(--paper)" ${st(w,.6*F).replace('fill="none"','')}/>`};

/* overview: a street seen from any height */
function street(e){const H=168,X0=320,f=300,d=6,pr=(x,y,z)=>[X0+f*x/(y+d),H-f*(z-e)/(y+d)],q=(...a)=>P(a.map(v=>pr(...v)),1),l=(...a)=>P(a.map(v=>pr(...v)));let h='';
 let g='';for(const x of [-3,-1.5,0,1.5,3])g+=l([x,-2.5,0],[x,60,0]);for(const y of [-2,0,2,4,7,11,16,24,40])g+=l([-3.2,y,0],[3.2,y,0]);h+=path(g,'H',.8*F);
 const T=[];[[0,4,3,3.4],[5.5,10,3.4,3],[12,17,3,3.6]].forEach(([a,b,hl,hr])=>{for(const [s,z] of [[-1,hl],[1,hr]])T.push([a,()=>{const x=3.2*s,o=8.5*s;let r='';if(e>z)r+=ff(q([x,a,z],[o,a,z],[o,b,z],[x,b,z]));
   r+=ff(q([x,a,0],[x,b,0],[x,b,z],[x,a,z]))+ff(q([x,a,0],[o,a,0],[o,a,z],[x,a,z]));const m=(a+b)/2;r+=path(q([x,m-.9,.9],[x,m+.9,.9],[x,m+.9,2.1],[x,m-.9,2.1])+q([x+1.2*s,a,0],[x+2.1*s,a,0],[x+2.1*s,a,2.1],[x+1.2*s,a,2.1]),'HB',.6*F);return r}])});
 for(const [x,y] of [[-1.5,2.2],[1.7,5],[-.5,9],[1,15],[-1.2,22]])T.push([y,()=>{const p=pr(x,y,0);return man(p[0],p[1],f/(y+d))}]);
 h+=T.sort((a,b)=>b[0]-a[0]).map(t=>t[1]()).join('');
 let v='';for(const s of [-1,1])for(const z of [0,s<0?3:3.4]){const p=pr(3.2*s,4,z);v+=P([p,[X0,H]])}h+=path(v,'R',.8*F,dash)+path(`M0 ${H}H640`,'R',1.3*F)+`<circle cx="${X0}" cy="${H}" r="6" fill="var(--cut)"/>`;
 return svg(640,390,h,`A street drawn from an eye level of ${e.toFixed(1)} metres`)}
const showO=e=>{$('os').innerHTML=street(e);$('ow').textContent=`Eye level ${e.toFixed(1)} m`;$('oy').textContent=e<1.3?'A child’s view. The eye level cuts across everyone at the waist or chest, and the buildings loom.':e<1.95?'Standing. Everybody’s eyes sit on the red line, whether they are beside you or down the street. That is the quickest way to place people in a sketch.':e<3?'Up on a wall or a step. You begin to look down on the tops of heads, but still up at the eaves.':'From an upstairs window. The red line has risen above the low roofs, so now you can see on top of them.'};
$('or').oninput=e=>showO(+e.target.value);showO(1.6);

/* round 1: judge the proportion. Details are drawn on a unit square, so they stretch with it */
const r01=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d],[a,b]],SHP=[['door',.9,2.1,[r01(.12,.06,.88,.94),r01(.8,.45,.86,.5)]],['window',1.8,1.2,[r01(.05,.07,.95,.93),[[.5,.07],[.5,.93]]]],['A2 sheet',420,594,[r01(.05,.035,.95,.965),[[.05,.1],[.95,.1]],[[.62,.035],[.62,.1]]]],['brick, side on',215,65,[]],['tall window',1,2.4,[r01(.08,.035,.92,.965),[[.08,.7],[.92,.7]],[[.5,.035],[.5,.7]]]],['gallery front',9,4,[[[0,.85],[1,.85]],[[.2,0],[.2,.85]],[[.4,0],[.4,.85]],[[.6,0],[.6,.85]],[[.8,0],[.8,.85]]]],['tower',3.2,11,[...[1,2,3,4,5].map(i=>r01(.2,i/6-.02,.8,i/6+.07)),r01(.35,0,.65,.09)]],['pair of doors',1.8,2.1,[[[.5,0],[.5,1]],r01(.07,.06,.43,.94),r01(.57,.06,.93,.94)]]];
let Q1,w1,pc=false;const mk1=()=>Q1=shuf(SHP).slice(0,6).map(s=>({s,k:Math.min(215/s[1],225/s[2])*rnd(.86,1)}));mk1();
const shp=(s,x,y,w,h,c)=>fill(box(x,y-h,w,h))+path(box(x,y-h,w,h),c,F)+path(s[3].map(l=>P(l.map(([u,v])=>[x+u*w,y-v*h]))).join(''),c==='HB'?'H':c,.9*F);
function sheet1(q,show){const [n,a,b]=q.s,k=q.k,W0=a*k,H0=b*k,h1=H0*.62,x0=160-W0/2,x1=470-w1/2;let h=path('M20 270H300M330 270H620','2H',F)+shp(q.s,x0,270,W0,H0,'HB');
 if(pc){const t=a<b,u=t?W0:H0,L=t?H0:W0;let d='';for(let i=0;i<=L/u+.001;i++)d+=t?`M${x0-20} ${270-i*u}h14`:`M${x0+i*u} ${270-H0-20}v14`;h+=path((t?`M${x0-13} 270V${270-L}`:`M${x0} ${270-H0-13}H${x0+L}`)+d,'R',F)+Array.from({length:Math.floor(L/u+.001)},(_,i)=>tx(i+1,t?x0-26:x0+(i+.5)*u,t?270-(i+.5)*u+5:270-H0-20,{a:t?'end':'middle',s:12,c:'var(--cut)'})).join('')+path(t?`M${x0} 282h${W0}`:`M${x0+W0+10} 270v${-H0}`,'R',2.2*F)}
 h+=shp(q.s,x1,270,w1,h1,'HB')+path(`M${x1+w1} ${270-h1}v${h1}`,'R',2*F)+`<circle cx="${x1+w1}" cy="${270-h1/2}" r="9" fill="var(--cut)"/>`;
 if(show){const w=W0*.62;h+=path(box(470-w/2,270-h1,w,h1),'R',1.3*F,dash)}
 return svg(640,296,h,'The original on the left, your copy on the right')}
R.r1={n:6,max:6,reset(){mk1();ER=[]},rest(){$('r1c').innerHTML='';undrag($('r1s'));return `Average ${third()} out`},say:s=>`On average you were ${third()} out. ${s>4?'That is a sound eye.':'Everyone starts here. Hold up the pencil every time and the error halves within a week.'}`,
 q(i){const q=Q1[i],[n,a,b]=q.s,T=a*q.k*.62;pc=false;head('r1',`Shape ${i+1} of 6`,'Original and copy');w1=T*pick([.62,.7,1.4,1.55]);w1=clamp(w1,14,280);
 const set=v=>{w1=clamp(v,12,290);$('r1s').innerHTML=sheet1(q);$('i1').value=w1};
 $('r1c').innerHTML='<div class="ctl"><button id="ma" aria-label="Narrower">−</button><input type="range" id="i1" min="12" max="290" step=".5" aria-label="Width of your copy"><button id="pa" aria-label="Wider">+</button></div>';
 tray('r1',`<span class="lbl">The ${n}</span><p class="ask">Your copy is smaller. Make it as wide as it should be for its height.</p><button id="pn" aria-pressed="false">Hold up your pencil</button><button class="btn" id="c1">That looks right</button><div class="fb" id="r1f"></div>`);
 $('i1').oninput=e=>set(+e.target.value);$('ma').onclick=()=>set(w1-1);$('pa').onclick=()=>set(w1+1);$('pn').onclick=()=>{pc=!pc;$('pn').setAttribute('aria-pressed',pc);set(w1)};drag($('r1s'),x=>{if(x>330)set(Math.abs(x-470)*2)});set(w1);
 $('c1').onclick=()=>{const er=(w1/T-1)*100,y=Math.abs(er)<=6;ER.push(Math.abs(er));pc=true;$('c1').remove();$('pn').remove();$('r1c').querySelectorAll('button,input').forEach(b=>b.disabled=true);undrag($('r1s'));$('r1s').innerHTML=sheet1(q,1);const R0=a<b?b/a:a/b;
  mark('r1',+y,1,`${Math.abs(er)<1?'Spot on.':`Yours was ${Math.abs(er).toFixed(0)}% too ${er>0?'wide':'narrow'}.`} The ${a<b?'width goes into the height':'height goes into the width'} ${R0.toFixed(1)} times.`)}}};

/* round 2: find the eye level, or the point where the edges meet */
function room(v){const {H,X0,cx,e,wd}=v,f=330,d=3.2,pr=(x,y,z)=>[X0+f*(x-cx)/(y+d),H-f*(z-e)/(y+d)],l=(...a)=>P(a.map(p=>pr(...p))),q=(...a)=>P(a.map(p=>pr(...p)),1),w=wd/2,D=8,N=-2.7;let h='';
 let b='';for(let x=-w;x<=w+.01;x+=wd/8)b+=l([x,N,0],[x,D,0]);h+=path(b,'H',.8*F)+path([[-w,0],[w,0],[-w,3],[w,3]].map(([x,z])=>l([x,N,z],[x,D,z])).join('')+q([-w,D,0],[w,D,0],[w,D,3],[-w,D,3]),'HB',F);
 h+=path([1,3.2,5.4].map(y=>l([-w,y,3],[w,y,3])).join(''),'H',.9*F)+path(q([-w,1.2,.9],[-w,3.4,.9],[-w,3.4,2.2],[-w,1.2,2.2])+q([-w,4.4,.9],[-w,6.6,.9],[-w,6.6,2.2],[-w,4.4,2.2])+q([w,2,0],[w,3,0],[w,3,2.1],[w,2,2.1])+q([w,4.6,1],[w,6.8,1],[w,6.8,2],[w,4.6,2])+q([-.5,D,0],[.5,D,0],[.5,D,2.1],[-.5,D,2.1]),'HB',.8*F);
 const L=[[-w,2,3],[w,2,3],[-w,2,0],[w,2,0]];return{h,ray:P([])||'',rays:L.map(p=>P([pr(...p),[X0,H]])).join('')}}
function block(v){const {H,e,th,a,b,z}=v,f=300,d=8.5,c=Math.cos(th),s=Math.sin(th),pr=(u,w,h)=>{const X=u*c-w*s,Y=u*s+w*c;return[330+f*X/(Y+d),H-f*(h-e)/(Y+d)]},q=(...p)=>P(p.map(t=>pr(...t)),1);let h=path(`M0 ${pr(0,0,0)[1]}`,'2H');
 if(e>z)h+=ff(q([0,0,z],[a,0,z],[a,b,z],[0,b,z]));h+=ff(q([0,0,0],[a,0,0],[a,0,z],[0,0,z]))+ff(q([0,0,0],[0,b,0],[0,b,z],[0,0,z]));let o='';const fl=z>4?[.9,3.6]:[.9];
 for(const y of fl){for(let u=.8;u+1.2<a;u+=1.9)o+=q([u,0,y],[u+1.2,0,y],[u+1.2,0,y+1.2],[u,0,y+1.2]);for(let w=.8;w+1.2<b;w+=1.9)o+=q([0,w,y],[0,w+1.2,y],[0,w+1.2,y+1.2],[0,w,y+1.2])}h+=path(o,'HB',.75*F);
 const R1=330+f*c/s,L1=330-f*s/c;return{h,rays:[0,z].map(y=>P([pr(0,0,y),[R1,H]])+P([pr(0,0,y),[L1,H]])).join('')}}
let Q2,v2;const mk2=()=>Q2=[0,1,0,1,0,1].map(t=>t?{t,H:rnd(95,215),e:0,th:rnd(.6,.98),a:rnd(4.5,7.5),b:rnd(4,7),z:pick([3,3.2,6.2])}:{t,H:rnd(110,200),X0:rnd(210,430),cx:rnd(-1,1),e:pick([.7,1.2,1.6,2.3]),wd:rnd(4.6,6)}).map((q,i)=>{if(i===3)q.z=pick([3,3.2]);if(q.t)q.e=i===1?1.6:i===3?q.z+rnd(1,1.8):rnd(.7,1.2);if(q.t&&q.z>4&&q.e<3)q.H=rnd(190,225);if(q.t&&q.e>3)q.H=rnd(70,110);return q});mk2();
function sheet2(q,show){const s=q.t?block(q):room(q);let h=s.h;if(show)h+=path(s.rays,'B',1.2*F,dash)+path(`M0 ${q.H}H640`,'B',1.6*F)+(q.t?'':`<circle cx="${q.X0}" cy="${q.H}" r="7" fill="var(--engrave)"/>`);
 h+=q.t?path(`M0 ${v2.y}H640`,'R',1.4*F)+`<circle cx="612" cy="${v2.y}" r="10" fill="var(--cut)"/>`:path(`M${v2.x-26} ${v2.y}h52M${v2.x} ${v2.y-26}v52`,'R',1.3*F)+`<circle cx="${v2.x}" cy="${v2.y}" r="9" fill="var(--cut)"/>`;
 return svg(640,320,h,'A sketch in perspective')}
R.r2={n:6,max:6,reset:mk2,rest(){$('r2c').innerHTML='';undrag($('r2s'));return ''},say:s=>s>4?'Find the eye level first, every time, and the rest of the sketch has something to hang on.':'Pick two edges that you know are level in real life. Follow both until they cross. That crossing is always on the eye level.',
 q(i){const q=Q2[i];head('r2',`Sketch ${i+1} of 6`,q.t?'Two faces':'Straight on');v2={x:q.X0>320?160:480,y:q.H>155?50:270};
 const set=(x,y)=>{v2={x:clamp(x,10,630),y:clamp(y,6,314)};$('r2s').innerHTML=sheet2(q)};
 $('r2c').innerHTML=`<div class="ctl row">${q.t?'':'<button data-d="-3,0" aria-label="Left">◀</button><button data-d="3,0" aria-label="Right">▶</button>'}<button data-d="0,3" aria-label="Down">▼</button><button data-d="0,-3" aria-label="Up">▲</button></div>`;
 $('r2c').onclick=e=>{const b=e.target.closest('button');if(b){const [a,c]=b.dataset.d.split(',').map(Number);set(v2.x+a,v2.y+c)}};
 tray('r2',`<span class="lbl">${q.t?'Eye level':'Vanishing point'}</span><p class="ask">${q.t?'Drag the red line to the eye level.':'Drag the red dot to the point where the receding edges meet.'}</p><p>${q.t?'Edges above your eye run down towards it as they go away. Edges below it run up. The edge that stays level is on it.':'Follow the floorboards, then the tops of the walls. They all run to one point, and it sits on your eye level.'}</p><button class="btn" id="c2">Check it</button><div class="fb" id="r2f"></div>`);
 let of=null;drag($('r2s'),(x,y,dn)=>{if(dn)of=Math.abs(y-v2.y)<32&&(q.t||Math.abs(x-v2.x)<32)?[x-v2.x,y-v2.y]:[0,0];set(x-of[0],y-of[1])},'none');set(v2.x,v2.y);
 $('c2').onclick=()=>{const dy=v2.y-q.H,y=q.t?Math.abs(dy)<=11:Math.hypot(dy,v2.x-q.X0)<=17;$('c2').remove();$('r2c').innerHTML='';undrag($('r2s'));$('r2s').innerHTML=sheet2(q,1);
  mark('r2',+y,1,q.t?`${y?'':`Your line is too ${dy<0?'high':'low'}. `}${q.e>q.z?'You can see the roof, so your eye is above it.':q.e<1.4?'The eye is low, close to the ground, so nearly every edge runs down towards it.':'The eye is at standing height, about 1.6 m up.'} The blue lines show the edges carried on until they meet it.`:`The blue lines follow the edges of the room to the point.${y?' Everything level that goes straight away from you ends up there.':''}`)}}};

/* round 3: add a block that belongs in the sketch */
const at=(x,x0,y0,vx,H)=>y0+(H-y0)*(x-x0)/(vx-x0);
function solid(o,vl,vr,H,w,win){const {e,a,b,l,r}=o,L=(x,y)=>[x,at(x,e,y,vl,H)],Rr=(x,y)=>[x,at(x,e,y,vr,H)],bk=y=>{const p=L(l,y),q=Rr(r,y),m1=(H-p[1])/(vr-p[0]),m2_=(H-q[1])/(vl-q[0]),x=(q[1]-p[1]+m1*p[0]-m2_*q[0])/(m1-m2_);return[x,p[1]+m1*(x-p[0])]};let h='';
 if(a>H+2)h+=ff(P([[e,a],L(l,a),bk(a),Rr(r,a)],1),w);if(b<H-2)h+=ff(P([[e,b],L(l,b),bk(b),Rr(r,b)],1),w);
 h+=ff(P([[e,a],L(l,a),L(l,b),[e,b]],1),w)+ff(P([[e,a],Rr(r,a),Rr(r,b),[e,b]],1),w);
 if(win){let d='';for(const [t0,t1] of [[.2,.5]]){const y0=a+(b-a)*t0,y1=a+(b-a)*t1;for(const [u,v] of [[.18,.42],[.58,.82]]){const x0=e+(l-e)*u,x1=e+(l-e)*v,x2=e+(r-e)*u,x3=e+(r-e)*v;d+=P([L(x0,y0),L(x1,y0),L(x1,y1),L(x0,y1)],1)+P([Rr(x2,y0),Rr(x3,y0),Rr(x3,y1),Rr(x2,y1)],1)}}const y=a+(b-a)*.62;d+=P([L(l,y),[e,y],Rr(r,y)]);h+=path(d,'HB',.7*F)}return h}
const KIND=[['a low plinth',32,84,50,62],['a tall chimney stack',-112,66,30,34],['a hanging sign',-104,-72,44,48],['a long bench',44,72,74,40]];
let Q3,v3;const mk3=()=>Q3=shuf(KIND).map(([n,a,b,l,r],i)=>{const H=rnd(148,172),e=rnd(300,340),s=n.includes('sign')||n.includes('chimney')?-1:pick([-1,1]),x=s<0?e-rnd(58,78):e+rnd(62,84);return{n,H,vl:rnd(28,112),vr:rnd(528,612),h:{e,a:H-92,b:H+42,l:e-rnd(92,112),r:e+rnd(104,132)},k:{e:x,a:H+a,b:H+b,l:x-l*.85,r:x+r*.85}}});mk3();
function sheet3(q,show){const {H,h:o,k}=q;let h=path('M150 14H490V316H150Z','2H',F)+path(`M4 ${H}H636`,'R',.9*F,dash)+solid(o,q.vl,q.vr,H,'HB',1)+solid(k,v3.l,v3.r,H,'R');
 h+=path([k.a,k.b].map(y=>P([[v3.l,H],[k.e,y]])+P([[v3.r,H],[k.e,y]])).join(''),'R',.6*F,'stroke-opacity=".6"');
 if(show)h+=path([o.a,o.b].map(y=>P([[q.vl,H],[o.e,y]])+P([[q.vr,H],[o.e,y]])).join(''),'B',F,dash)+[q.vl,q.vr].map(x=>`<circle cx="${x}" cy="${H}" r="13" fill="none" stroke="var(--engrave)" stroke-width="3"/>`).join('');
 return svg(640,330,h+[v3.l,v3.r].map(x=>`<circle cx="${x}" cy="${H}" r="9" fill="var(--cut)"/>`).join('')+tx('your sheet',158,308,{s:11,c:'var(--muted)'}),'A building in perspective with a new red block beside it')}
R.r3={n:4,max:8,reset:mk3,rest(){$('r3c').innerHTML='';undrag($('r3s'));return ''},say:s=>s>6?'Your additions belong in the picture. Tape a second sheet on each side of your real drawing and do the same.':'Lay a ruler along the top of the building and carry it out to the dashed line. That is all this round asks.',
 q(i){const q=Q3[i];head('r3',`Block ${i+1} of 4`,'Two vanishing points');v3={l:q.vl<72?rnd(128,140):rnd(12,24),r:q.vr>570?rnd(500,512):rnd(618,628)};
 const set=(l,r)=>{v3={l:clamp(l,5,140),r:clamp(r,500,635)};$('r3s').innerHTML=sheet3(q);$('il').value=v3.l;$('ir').value=v3.r};
 $('r3c').innerHTML='<div class="ctl"><label for="il">Left point</label><input type="range" id="il" min="5" max="140" step=".5"></div><div class="ctl"><label for="ir">Right point</label><input type="range" id="ir" min="500" max="635" step=".5"></div>';
 tray('r3',`<span class="lbl">Add ${q.n}</span><p class="ask">Drag the two red dots until the red block belongs with the building.</p><p>Both use the same two vanishing points, on the same eye level. They are off your sheet, as they usually are.</p><button class="btn" id="c3">It belongs</button><div class="fb" id="r3f"></div>`);
 $('il').oninput=e=>set(+e.target.value,v3.r);$('ir').oninput=e=>set(v3.l,+e.target.value);drag($('r3s'),x=>x<320?set(x,v3.r):set(v3.l,x));set(v3.l,v3.r);
 $('c3').onclick=()=>{const a=Math.abs(v3.l-q.vl)<=16,b=Math.abs(v3.r-q.vr)<=16;$('c3').remove();$('r3c').querySelectorAll('input').forEach(b=>b.disabled=true);undrag($('r3s'));$('r3s').innerHTML=sheet3(q,1);
  mark('r3',+a+ +b,2,`${a&&b?'Both sets of edges now run to the same two points.':a?'The left point is right. The right one is out.':b?'The right point is right. The left one is out.':'Both points are out.'} The blue lines carry the building’s own edges out to where they meet.`)}}};
R.r2.rest=()=>{const q={t:0,H:150,X0:300,cx:.4,e:1.6,wd:5.2};v2={x:300,y:150};$('r2s').innerHTML=sheet2(q,1);$('r2c').innerHTML='';undrag($('r2s'));return ''};
start("Trust your eye");
