/* Read the rule (draw-scale.html). Needs js/draw-core.js. */
const GRADE='You could hand this rule to a site foreman.';
const circ=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
/* overview: the same chapel on the same A3 sheet at four scales */
const CH=[[[4.8,0],[6,0],[6,4],[0,4],[0,3],[.3,3],[.3,3.7],[5.7,3.7],[5.7,.3],[4.8,.3]],[[3.6,0],[0,0],[0,1],[.3,1],[.3,.3],[3.6,.3]]];
const SAY={20:'At 1:20 the chapel fills an A3 sheet. You have room to show how the wall is built: two skins, insulation, the thickness of the door.',50:'At 1:50 the wall is 6 mm thick on paper. Draw its two faces, the door swing, the window and the paving. The layers inside the wall no longer fit.',100:'At 1:100 the wall is 3 mm thick. Fill it in, show the openings and leave the paving out.',200:'At 1:200 the whole chapel is 30 mm long. The wall is one thick line with gaps in it. Now there is room on the sheet for the site around it.'};
function ov(s){const k=1000/s,x0=210-3*k,y0=140+2*k,A=(x,y)=>[x0+x*k,y0-y*k],w=CH.map(p=>P(p.map(q=>A(...q)),1)).join(''),f=s===20?.6:s===50?.5:.3;let h=`<rect x="6" y="6" width="408" height="285" ${st('2H')}/>`;
 const g=(x0,x1,y0,y1,d)=>{let r='';for(let x=x0+d;x<x1-.01;x+=d)r+=P([A(x,y0),A(x,y1)]);for(let y=y0+d;y<y1-.01;y+=d)r+=P([A(x0,y),A(x1,y)]);return r};
 if(s===20||s===50)h+=path(g(.3,5.7,.3,3.7,.6),'H',.7);
 if(s===20){let z='';for(let i=-30;i<62;i++)z+=P([A(i*.12,-.1),A(i*.12+4.2,4.1)]);h+=`<clipPath id="wc"><path d="${w}"/></clipPath><g clip-path="url(#wc)">${fill(box(...A(0,4),6*k,4*k),'var(--paper)')}<g clip-path="url(#wi)">${path(z,'H',.6)}</g>${path(P([A(.1,.1),A(5.9,.1),A(5.9,3.9),A(.1,3.9)],1)+P([A(.2,.2),A(5.8,.2),A(5.8,3.8),A(.2,3.8)],1),'HB',.6)}</g><clipPath id="wi"><path clip-rule="evenodd" d="${P([A(.1,.1),A(5.9,.1),A(5.9,3.9),A(.1,3.9)],1)}${P([A(.2,.2),A(5.8,.2),A(5.8,3.8),A(.2,3.8)],1)}"/></clipPath>`}
 h+=s>50?`<path d="${w}" fill="var(--w2b)"/>`:(s===50?fill(w,'color-mix(in srgb,var(--board) 30%,var(--paper))'):'')+path(w,'2B',f);
 h+=path(s===20?P([A(0,1),A(0,3)])+P([A(.13,1),A(.13,3)])+P([A(.17,1),A(.17,3)])+P([A(.3,1),A(.3,3)]):P([A(.15,1),A(.15,3)]),'HB',s===20?.7:.5);
 if(s<200){const d=A(3.6,.3),r=1.2*k;h+=path(`M${d[0]} ${d[1]}V${d[1]-r}`+(s===20?`h${.05*k}V${d[1]}`:''),'HB',.7)+path(`M${d[0]} ${d[1]-r}A${r} ${r} 0 0 1 ${d[0]+r} ${d[1]}`,'H',.8)}
 h+=dim(x0,x0+6*k,Math.min(y0+20,272),'',{})+tx(`${6000/s} mm`,x0+6*k+8>330?210:x0+6*k+10,x0+6*k+8>330?280:y0+25,{a:x0+6*k+8>330?'middle':'start',c:'var(--cut)',s:15});
 return svg(420,297,h,`Chapel plan at 1:${s} on an A3 sheet`)}
let os=50;const showO=()=>{$('os').innerHTML=ov(os);$('oy').textContent=SAY[os];$('oh').textContent=`6.0 m wall at 1:${os}`;$('ob').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.s===os))};
$('ob').onclick=e=>{const b=e.target.closest('button');if(b){os=+b.dataset.s;showO()}};showO();

/* round 1: read the rule */
let run=false,tm,t0,TT=[];const third=()=>TT.length?(sum(TT)/TT.length).toFixed(1)+' s':'–';
const RU={20:{k:300,a:.05,b:.1,l:.5,m:1.2},50:{k:120,a:.1,b:.5,l:1,m:3},100:{k:60,a:.1,b:.5,l:1,m:6.1},200:{k:30,a:.5,b:1,l:2,m:12}};
function ruler(s,from,len,show){const r=RU[s],X=v=>18+v*r.k;let h='',n=Math.round(r.m/r.a);
 h+=`<rect x="4" y="84" width="392" height="66" fill="color-mix(in srgb,var(--board) 26%,var(--paper))" stroke="var(--board)"/>`;let a='',b='';
 for(let i=0;i<=n;i++){const v=i*r.a,L=Math.abs(v/r.l-Math.round(v/r.l))<1e-6,M=Math.abs(v/r.b-Math.round(v/r.b))<1e-6,d=`M${X(v).toFixed(1)} 84v${L?24:M?17:10}`;L||M?a+=d:b+=d;if(L)h+=tx(s===20&&v===.5?'0.5':String(Math.round(v*10)/10),X(v),84+24+13*TS,{a:'middle',s:13})}
 h+=path(b,'HB',.4)+path(a,'HB',.6)+tx('1:'+s,390,146,{a:'end',s:13,c:'var(--cut)'})+tx('m',12,146,{s:12,c:'var(--muted)'});
 h+=`<rect x="${X(from)}" y="60" width="${len*r.k}" height="17" fill="var(--w2b)"/>`+path(`M${X(from)} 52V84M${X(from+len)} 52V84`,'2H',1.2);
 if(show)h+=dim(X(from),X(from+len),40,show,{up:1,s:15});
 return svg(400,166,h,'A wall lying on a scale rule')}
const RQ=[()=>{const l=near(rnd(2.2,5.6),.1);return{s:100,f:0,l:Math.abs(l*2%1)<.01?l+.2:l}},()=>({s:50,f:0,l:near(rnd(1.2,2.7),.1)}),()=>({s:20,f:0,l:near(rnd(.35,1.1),.05)}),()=>({s:200,f:0,l:near(rnd(4.5,11),.5)}),()=>({s:50,f:pick([.5,1]),l:near(rnd(1,1.7),.1)}),()=>({s:100,f:0,l:near(rnd(2.4,5.6),.2),w:1})];
R.r1={n:6,max:6,reset(){run=false;TT=[]},rest(){$('r1s').innerHTML=ruler(100,0,4.2,'4.2 m');return '1:100'},say:s=>`${s>4?'You can read a rule.':'Most slips come from using the wrong edge or forgetting where the wall starts.'} Average reading: ${third()}. Accuracy scores; speed does not.`,
 q(i){clearInterval(tm);
 if(!run){$('r1s').innerHTML=ruler(100,0,4.2,'4.2 m');head('r1','Example','1:100');tray('r1','<span class="lbl">Clock</span><p>Six readings, one of them a trap. The clock only tells you how you are doing. It costs you nothing.</p><button class="btn" id="go1">Start reading</button>');$('go1').onclick=()=>{run=true;play('r1');up('r1')};return}
 const q=RQ[i](),d=q.s===20?2:1,L=q.w?q.l/2:q.l,r=RU[q.s],c=[L];
 for(const v of shuf(q.w?[q.l,q.l*2,L+.4]:q.f?[q.f+L,L*2,L+.3]:[L*2,L/2,L+2*r.a,L-2*r.a]))if(c.length<4&&v>0&&!c.some(x=>x.toFixed(d)===v.toFixed(d)))c.push(v);
 if(q.f&&!c.includes(q.f+L))c[3]=q.f+L;const o=shuf(c),ok=o.indexOf(L);
 $('r1s').innerHTML=ruler(q.s,q.f,q.l);head('r1',`Reading ${i+1} of 6`,q.w?'Drawing at 1:50':'Drawing at 1:'+q.s);
 tray('r1',`<span class="lbl">Seconds</span><div class="big" id="ck">0.0</div><p class="ask">${q.w?'Careful. The drawing is at 1:50, but this edge of the rule is 1:100. How long is the real wall?':'How long is the real wall?'}</p>${opts('r1',o.map(v=>m2(v,d)))}<div class="fb" id="r1f"></div>`);
 t0=performance.now();tm=setInterval(()=>{const c=$('ck');c?c.textContent=((performance.now()-t0)/1000).toFixed(1):clearInterval(tm)},100);
 wire('r1',ok,(j,y)=>{clearInterval(tm);TT.push((performance.now()-t0)/1000);$('r1s').innerHTML=ruler(q.s,q.f,q.l,m2(L,d));
  mark('r1',+y,1,q.w?`The 1:100 edge says ${m2(q.l)}. A 1:50 drawing is twice as big as a 1:100 one, so halve it: ${m2(L)}.`:q.f?`The wall runs from ${m2(q.f)} to ${m2(q.f+L)} on the rule. Take one from the other: ${m2(L)}.`:y?`${m2(L,d)} at 1:${q.s} is ${Math.round(L*1000/q.s*10)/10} mm on paper.`:`Each small mark on this edge is ${q.s===200?'half a metre':r.a*1000+' mm'}, so it reads ${m2(L,d)}.`)})}};

/* round 2: draw it to length */
const IT=[['A door leaf','900 mm wide',900,20],['The long wall of the chapel','6.0 m long',6000,50],['An outside wall','300 mm thick',300,50],['A classroom','7.5 m wide',7500,100],['A site boundary','18 m long',18000,200],['A bench','1.8 m long',1800,20],['A window','1.2 m wide',1200,50],['A flight of stairs','2.8 m long',2800,100]];
let I2=shuf(IT),v2=0;
function rule2(v,t){const X=m=>14+m*2.95;let a='',b='',h='<rect x="4" y="72" width="392" height="52" fill="color-mix(in srgb,var(--engrave) 9%,var(--paper))" stroke="var(--engrave)"/>';
 for(let m=0;m<=126;m++){const d=`M${X(m).toFixed(1)} 72v${m%10?m%5?7:12:18}`;m%5?a+=d:b+=d;if(m%(TS>1?20:10)===0)h+=tx(m,X(m),72+18+12*TS,{a:'middle',s:11,c:'var(--engrave)'})}
 h+=`<path d="${a}" stroke="var(--engrave)" stroke-width=".7"/><path d="${b}" stroke="var(--engrave)" stroke-width="1.2"/>`+path(`M${X(0)} 52H${X(v)}`,'2B',1.1);
 const x=X(v);h+=`<g transform="translate(${x} 52) rotate(38)"><path d="M0 0L-5 -13H5Z" fill="var(--board)"/><path d="M0 0L-2 -5H2Z" fill="var(--ink)"/><rect x="-5" y="-46" width="10" height="33" fill="var(--cut)"/></g>`;
 if(t!==undefined)h+=dim(X(0),X(t),64,'')+tx(`${t} mm`,t<24?X(0):(X(0)+X(t))/2,40,{a:t<24?'start':'middle',c:'var(--cut)',s:14});
 return svg(400,132,h,'A pencil line on a millimetre rule')}
R.r2={n:6,max:6,reset(){I2=shuf(IT)},rest(){$('r2s').innerHTML=rule2(60);$('r2c').innerHTML='';undrag($('r2s'));return ''},say:s=>s===6?'Six lines, six right lengths. Do the sum before the pencil touches the paper and it becomes a habit.':'Write the sum down every time: real length in millimetres, divided by the scale.',
 q(i){const [n,t,mm,s]=I2[i],T=mm/s;v2=pick([30,40,50]);if(Math.abs(v2-T)<4)v2+=15;head('r2',`Line ${i+1} of 6`,`Draw at 1:${s}`);
 const set=v=>{v2=clamp(Math.round(v),1,125);$('r2s').innerHTML=rule2(v2);$('i2').value=v2;$('n2').textContent=v2+' mm'};
 $('r2c').innerHTML='<div class="ctl"><button id="m2a" aria-label="1 mm shorter">−</button><input type="range" id="i2" min="1" max="125" aria-label="Line length in millimetres"><button id="p2a" aria-label="1 mm longer">+</button></div>';
 tray('r2',`<span class="lbl">Your line</span><div class="big" id="n2"></div><p class="ask">${n}, ${t}. How long is it on paper at 1:${s}?</p><button class="btn" id="c2">Check the length</button><div class="fb" id="r2f"></div>`);
 $('i2').oninput=e=>set(+e.target.value);$('m2a').onclick=()=>set(v2-1);$('p2a').onclick=()=>set(v2+1);drag($('r2s'),x=>set((x-14)/2.95));set(v2);
 $('c2').onclick=()=>{const y=Math.abs(v2-T)<=1,w=[20,50,100,200].find(z=>z!==s&&Math.abs(v2-mm/z)<=1);$('c2').remove();$('r2c').querySelectorAll('button,input').forEach(b=>b.disabled=true);undrag($('r2s'));$('r2s').innerHTML=rule2(v2,T);
  mark('r2',+y,1,`${mm.toLocaleString('en-IE')} ÷ ${s} = ${T} mm.${y?'':w?` You drew it at 1:${w}.`:Math.abs(v2-T*10)<=2||Math.abs(v2-T/10)<=1?' You are out by a factor of ten.':''}`)}}};

/* round 3: one thing is the wrong scale */
const OB={person:['person',.5,1.7,'A person is about 1.7 m tall.',p=>p.c(0,1.58,.115)+p([[-.07,1.46],[-.22,1.38],[-.26,.8],[-.18,.8],[-.15,1.15],[-.14,.02],[-.02,.02],[0,.75],[.02,.02],[.14,.02],[.15,1.15],[.18,.8],[.26,.8],[.22,1.38],[.07,1.46]],1)],
 door:['door',.9,2.1,'A door is about 2.1 m high.',p=>p([[-.45,0],[-.45,2.1],[.45,2.1],[.45,0]],1)+p([[-.3,.25],[-.3,1.85],[.3,1.85],[.3,.25]],1)+p.c(.38,1,.03)],
 table:['table',1.6,.75,'A table is about 750 mm high.',p=>p([[-.8,.75],[.8,.75],[.8,.7],[-.8,.7]],1)+p([[-.72,.7],[-.72,0]])+p([[.72,.7],[.72,0]])],
 chair:['chair',.5,.85,'A chair seat is about 450 mm high.',p=>p([[-.22,0],[-.25,.85]])+p([[-.23,.45],[.22,.45],[.22,0]])+p([[-.23,.4],[.22,.4]])],
 car:['car',4.3,1.45,'A car is about 4.3 m long.',p=>p([[-2.15,.35],[-2.1,.78],[-1.35,.92],[-.75,1.43],[.55,1.43],[1.25,.95],[2.1,.82],[2.15,.35]],1)+p([[-1.15,.93],[-.65,1.33],[.48,1.33],[1.02,.95]],1)+p.c(-1.3,.33,.33)+p.c(1.35,.33,.33)],
 bench:['bench',1.8,.45,'A bench is about 450 mm high.',p=>p([[-.9,.45],[.9,.45],[.9,.38],[-.9,.38]],1)+p([[-.7,.38],[-.7,0]])+p([[.7,.38],[.7,0]])],
 press:['wardrobe',1.2,2,'A wardrobe is about 2.0 m high.',p=>p([[-.6,0],[-.6,2],[.6,2],[.6,0]],1)+p([[0,0],[0,2]])+p([[-.08,.9],[-.08,1.15]])+p([[.08,.9],[.08,1.15]])],
 pcar:['car',4.3,1.8,'A car is about 4.3 m long.',p=>p([[-2.15,-.7],[-2,-.9],[1.9,-.9],[2.15,-.65],[2.15,.65],[1.9,.9],[-2,.9],[-2.15,.7]],1)+p([[.5,-.72],[1,-.62],[1,.62],[.5,.72]],1)+p([[-1.4,-.7],[-1.7,-.6],[-1.7,.6],[-1.4,.7]],1)],
 ptab:['table and chairs',1.6,1.9,'A table for four is about 1.6 m long.',p=>p([[-.8,-.45],[.8,-.45],[.8,.45],[-.8,.45]],1)+[[-.4,.5],[.4,.5],[-.4,-.95],[.4,-.95]].map(([a,b])=>p([[a-.22,b],[a+.22,b],[a+.22,b+.45],[a-.22,b+.45]],1)).join('')],
 stair:['stairs',1,3,'A step is about 250 mm deep.',p=>p([[-.5,-1.5],[.5,-1.5],[.5,1.5],[-.5,1.5]],1)+Array.from({length:11},(_,i)=>p([[-.5,-1.25+i*.25],[.5,-1.25+i*.25]])).join('')],
 bath:['bath',1.7,.7,'A bath is about 1.7 m long.',p=>p([[-.85,-.35],[.85,-.35],[.85,.35],[-.85,.35]],1)+p([[-.76,-.24],[.6,-.26],[.76,-.12],[.76,.12],[.6,.26],[-.76,.24]],1)],
 bed:['double bed',1.4,1.9,'A double bed is about 1.9 m long.',p=>p([[-.7,-.95],[.7,-.95],[.7,.95],[-.7,.95]],1)+p([[-.6,.55],[-.05,.55],[-.05,.85],[-.6,.85]],1)+p([[.05,.55],[.6,.55],[.6,.85],[.05,.85]],1)+p([[-.7,.4],[.7,.4]])],
 desk:['desk',1.4,1.1,'A desk is about 1.4 m wide.',p=>p([[-.7,-.1],[.7,-.1],[.7,.55],[-.7,.55]],1)+p([[-.23,-.55],[.23,-.55],[.23,-.08],[-.23,-.08]],1)],
 pdoor:['door',1.5,1,'A door is about 900 mm wide.',(p,k)=>p([[-.8,-.5],[-.45,-.5],[-.45,-.35],[-.8,-.35]],1)+p([[.45,-.5],[.8,-.5],[.8,-.35],[.45,-.35]],1)+p([[-.45,-.35],[-.45,.55]])+`M${p.at(-.45,.55)}A${.9*k} ${.9*k} 0 0 1 ${p.at(.45,-.35)}`],
 wc:['toilet',.5,.75,'A toilet is about 700 mm deep.',p=>p([[-.24,.18],[.24,.18],[.24,.37],[-.24,.37]],1)+p([[-.1,.18],[-.18,.05],[-.18,-.15],[-.08,-.33],[.08,-.33],[.18,-.15],[.18,.05],[.1,.18]],1)],
 sofa:['sofa',2,.9,'A sofa is about 2.0 m long.',p=>p([[-1,-.45],[1,-.45],[1,.45],[-1,.45]],1)+p([[-.8,-.45],[-.8,.25],[.8,.25],[.8,-.45]])+p([[0,-.45],[0,.25]])]};
const draw=(n,k,x,y)=>{const f=(a,z)=>P(a.map(([u,v])=>[x+u*k,y-v*k]),z);f.c=(u,v,r)=>circ(x+u*k,y-v*k,r*k);f.at=(u,v)=>`${x+u*k} ${y-v*k}`;return OB[n][4](f,k)};
const SH=[{s:50,k:50,e:1,o:[['person',1],['door',2.7],['table',4.8],['chair',6.9]],w:[['door',.5],['table',.5],['chair',.5],['chair',2.5]]},
 {s:100,k:25,o:[['pcar',3,2.4],['ptab',8.6,2.4],['stair',13.4,2.9],['bath',2.8,7],['bed',8.4,7]],w:[['ptab',2],['ptab',.5],['bed',2],['bed',.5],['bath',2],['pcar',.5],['stair',.5]]},
 {s:50,k:50,o:[['desk',1.3,1.2],['pdoor',4,1.3],['wc',6.7,1.3],['sofa',1.7,3.6],['bath',5.3,3.7]],w:[['desk',.5],['pdoor',.5],['wc',2.5],['sofa',.5],['bath',.5]]},
 {s:100,k:25,e:1,o:[['person',1.3],['door',3.6],['car',7.3],['bench',11.2],['press',14.2]],w:[['door',2],['door',.5],['car',.5],['bench',2],['press',2],['press',.5]]}];
function sheet3(q,sel,fix){const {s,k,e,o}=q.h;let h=e?path('M10 214H390','2B',.7):'';
 h+=o.map(([n,x,y],j)=>{const f=n===q.n?q.f:1,X=x*k,Y=e?213:y*k,d=draw(n,k*f,X,Y),w=OB[n][1]*k*f,H=OB[n][2]*k*f;return `<g data-j="${j}" class="ob">${path(d,sel===j?'R':'HB',.7)}<rect x="${X-w/2-8}" y="${e?Y-H-8:Y-H/2-8}" width="${w+16}" height="${H+16}" fill="transparent"/></g>`+(fix&&n===q.n?path(draw(n,k,X,Y),'R',1,'stroke-dasharray="5 4"'):'')}).join('');
 const b=s===50?2:4;h+=path('M280 252H380M280 247v10M330 249v6M380 247v10','HB',.7)+tx('0',274,256,{a:'end',s:11})+tx(b+' m',380,241,{a:'middle',s:11});
 return svg(400,e?182:264,h,'Drawing with one item at the wrong scale','',e?84:0)}
let Q3=[];const mk3=()=>Q3=shuf(SH).map(h=>{const [n,f]=pick(h.w);return{h,n,f}});mk3();
R.r3={n:4,max:8,reset:mk3,rest(){$('r3s').innerHTML=sheet3({h:SH[1]},-1);return 'All at 1:100'},say:s=>s>6?'Your eye is calibrated. Keep checking against a person, a door and a step.':'When something looks odd, check it against things you know: a door is about 2.1 m, a step 250 mm, a chair seat 450 mm.',
 q(i){const q=Q3[i],a=q.h.o,ok=a.findIndex(o=>o[0]===q.n);$('r3s').innerHTML=sheet3(q,-1);head('r3',`Sheet ${i+1} of 4`,`${q.h.e?'Elevation':'Plan'} at 1:${q.h.s}`);
 tray('r3',`<span class="lbl">Step 1</span><p class="ask">One thing was drawn at the wrong scale. Tap it.</p>${opts('r3',a.map(o=>'The '+OB[o[0]][0]))}<div class="fb" id="r3f"></div>`);
 const step2=(j,y)=>{$('r3s').onclick=null;$('r3s').innerHTML=sheet3(q,ok);const Z=[20,50,100,200].filter(z=>z!==q.h.s),t=q.h.s/q.f,zi=Z.indexOf(t),big=q.f>1;
  tray('r3',`<span class="lbl">Step 2</span><p class="ask">${y?'Yes, the '+OB[q.n][0]+'.':'It is the '+OB[q.n][0]+', now in red.'} ${OB[q.n][3]} What scale was this one drawn at?</p>${opts('r3',Z.map(z=>'1:'+z))}<div class="fb" id="r3f"></div>`);
  wire('r3',zi,(j2,y2)=>{$('r3s').innerHTML=sheet3(q,ok,1);mark('r3',+y+ +y2,2,`It is ${big?q.f+' times too big':'half the size it should be'}, which is its size at 1:${t}. The dashed red outline is right for 1:${q.h.s}.`)})};
 wire('r3',ok,(j,y)=>setTimeout(()=>step2(j,y),450));
 $('r3s').onclick=e=>{const g=e.target.closest('[data-j]');if(g)$('r3o').querySelector(`[data-j="${g.dataset.j}"]`).click()}}};
start("Read the rule");
