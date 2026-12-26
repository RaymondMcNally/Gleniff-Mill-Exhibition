/* buildings made of boxes: [name,x0,x1,y0,y1,z0,z1]. Metres; x east, y north, z up. One model gives every view, so they always agree. */
const uq=a=>[...new Set(a.map(v=>+v.toFixed(3)))].sort((p,q)=>p-q);
/* a wall with openings [from,to,sill,head,kind]; ax is the direction it runs */
function wall(n,ax,a0,a1,t0,t1,h,ops=[]){const B=[],put=(nm,a,b,c,d,z,y)=>{if(b-a>.001&&y-z>.001)B.push(ax==='x'?[nm,a,b,c,d,z,y]:[nm,c,d,a,b,z,y])};let p=a0;const tm=(t0+t1)/2;
 for(const [a,b,z,y,k='glass'] of [...ops].sort((u,v)=>u[0]-v[0])){put(n,p,a,t0,t1,0,h);put(n,a,b,t0,t1,0,z);put(n,a,b,t0,t1,y,h);if(k!=='open')put(k,a,b,tm-.02,tm+.02,z,y);p=b}put(n,p,a1,t0,t1,0,h);return B}
const T6={n:b=>[b[1],b[2],b[5],b[6],b[3],b[4]],s:b=>[-b[2],-b[1],b[5],b[6],-b[4],-b[3]],e:b=>[-b[4],-b[3],b[5],b[6],b[1],b[2]],w:b=>[b[3],b[4],b[5],b[6],-b[2],-b[1]],d:b=>[b[1],b[2],b[3],b[4],-b[6],-b[5]]};
/* look square on: n s e w is the way you face, d is down. c is the cutting plane, measured along the view */
function see(B,dir,c=-1e9){const q=B.map(b=>[...T6[dir](b),b[0]]).filter(b=>b[5]>c+.001),U=uq(q.flatMap(b=>[b[0],b[1]])),V=uq(q.flatMap(b=>[b[2],b[3]])),g=[];
 for(let i=0;i<U.length-1;i++){g[i]=[];const u=(U[i]+U[i+1])/2;for(let j=0;j<V.length-1;j++){const v=(V[j]+V[j+1])/2;let m=null;for(const b of q)if(u>b[0]&&u<b[1]&&v>b[2]&&v<b[3]){const k=b[4]<c-.001,d=k?c:b[4];if(!m||d<m.d-.001||(k&&!m.k&&d<=m.d))m={n:b[6],d,k}}g[i][j]=m}}
 return{U,V,g}}
/* runs of edges; cls(a,b) returns a weight name or nothing for the line between two cells */
function edges(v,cls,X,Y){const {U,V,g}=v,o={},add=(k,d)=>{if(k)o[k]=(o[k]||'')+d},n=U.length-1,m=V.length-1,G=(i,j)=>i<0||j<0||i>=n||j>=m?null:g[i][j],F=a=>(+a).toFixed(1);
 for(let i=0;i<=n;i++){let k0,s=0;for(let j=0;j<=m;j++){const k=j<m?cls(G(i-1,j),G(i,j)):undefined;if(k!==k0){add(k0,`M${F(X(U[i]))} ${F(Y(V[s]))}V${F(Y(V[j]))}`);k0=k;s=j}}}
 for(let j=0;j<=m;j++){let k0,s=0;for(let i=0;i<=n;i++){const k=i<n?cls(G(i,j-1),G(i,j)):undefined;if(k!==k0){add(k0,`M${F(X(U[s]))} ${F(Y(V[j]))}H${F(X(U[i]))}`);k0=k;s=i}}}return o}
const same=(a,b)=>(!a&&!b)||(a&&b&&a.n===b.n&&a.k===b.k&&Math.abs(a.d-b.d)<.02);
/* area covered by the cells that pass a test */
function area(v,ok,X,Y){let d='';const {U,V,g}=v;for(let i=0;i<U.length-1;i++){let s=-1;for(let j=0;j<=V.length-1;j++){const y=j<V.length-1&&g[i][j]&&ok(g[i][j]);if(y&&s<0)s=j;if(!y&&s>=0){d+=box(+X(U[i]).toFixed(2),+Y(V[j]).toFixed(2),+(X(U[i+1])-X(U[i])+.15).toFixed(2),+(Y(V[s])-Y(V[j])+.15).toFixed(2));s=-1}}}return d}
/* an ordinary cut drawing: solid where it is cut, lines beyond */
const cutDraw=(v,X,Y,f=1,skip)=>{const e=edges(v,(a,b)=>same(a,b)?0:(a&&a.k)||(b&&b.k)?'k':skip&&[a,b].some(c=>c&&skip(c))?0:'HB',X,Y);return (e.HB?path(e.HB,'HB',.6*f):'')+`<path d="${area(v,c=>c.k,X,Y)}" fill="var(--w2b)"/>`+(e.k?path(e.k,'2B',.22*f):'')};
/* plan at height h: things overhead come back as dashed outlines */
function planBox(B,h,X,Y,f=1,over=[]){const v=see(B,'d',-h);let s=cutDraw(v,X,Y,f);for(const b of B)if(over.includes(b[0])&&b[5]>=h)s+=path(P([[X(b[1]),Y(b[3])],[X(b[2]),Y(b[3])],[X(b[2]),Y(b[4])],[X(b[1]),Y(b[4])]],1),'H',1.1*f,'stroke-dasharray="6 4"');return s}

/* 3D: every box paints its faces, then only the edges that are real once boxes of one name are joined */
const inU=(L,p)=>L.some(b=>p[0]>b[1]&&p[0]<b[2]&&p[1]>b[3]&&p[1]<b[4]&&p[2]>b[5]&&p[2]<b[6]);
function realEdges(B){const by={};B.forEach(b=>(by[b[0]]=by[b[0]]||[]).push(b));
 return B.map(b=>{const L=by[b[0]],o=[];for(let ax=0;ax<3;ax++){const [p,q]=[0,1,2].filter(i=>i!==ax),lo=b[1+2*ax],hi=b[2+2*ax],cs=uq([lo,hi,...L.flatMap(c=>[c[1+2*ax],c[2+2*ax]])].filter(v=>v>=lo-.0005&&v<=hi+.0005));
  for(const s of [0,1])for(const t of [0,1]){const u=b[1+2*p+s],w=b[1+2*q+t];let run=null;
   for(let i=0;i<cs.length-1;i++){const m=(cs[i]+cs[i+1])/2,occ=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,g])=>{const z=[0,0,0];z[ax]=m;z[p]=u+e*.004;z[q]=w+g*.004;return inU(L,z)}),n=occ.filter(Boolean).length,real=n===1||n===3||(n===2&&occ[0]===occ[2]);
    if(real){if(run)run[1]=cs[i+1];else run=[cs[i],cs[i+1]]}if((!real||i===cs.length-2)&&run){const A=[0,0,0],Z=[0,0,0];A[ax]=run[0];Z[ax]=run[1];A[p]=Z[p]=u;A[q]=Z[q]=w;o.push({a:A,b:Z,p,q,s,t});run=null}}}}return o})}
function order(B,V){const n=B.length,hid=(a,b)=>{for(let i=0;i<3;i++){const a0=a[1+2*i],a1=a[2+2*i],b0=b[1+2*i],b1=b[2+2*i];if(a1<=b0+.001&&V[i]>=a1-.001)return false;if(a0>=b1-.001&&V[i]<=a0+.001)return false}return true};
 const before=B.map(()=>[]),deg=B.map(()=>0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&hid(B[j],B[i])&&!(hid(B[i],B[j])&&i<j)){before[i].push(j);deg[j]++}
 const o=[],done=new Set;while(o.length<n){let k=-1;for(let i=0;i<n;i++)if(!done.has(i)&&deg[i]<=0){k=i;break}if(k<0)k=[...Array(n).keys()].find(i=>!done.has(i));done.add(k);o.push(k);before[k].forEach(j=>deg[j]--)}return o}
/* V: viewer; pj: 3D point to [x,y] or null; clip: polygon clipper for perspective */
function solidDraw(B,V,poly,line,f=1,o={}){const E=realEdges(B),vis=(b,i,s)=>s?V[i]>b[2+2*i]:V[i]<b[1+2*i];let h='';
 for(const k of order(B,V)){const b=B[k],gl=b[0]==='glass',c=(i,j,l)=>[b[1+i],b[3+j],b[5+l]],col=o.fill?o.fill(b):'var(--paper)';
  const fc=[[0,0,[[0,0,0],[0,1,0],[0,1,1],[0,0,1]]],[0,1,[[1,0,0],[1,1,0],[1,1,1],[1,0,1]]],[1,0,[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]],[1,1,[[0,1,0],[1,1,0],[1,1,1],[0,1,1]]],[2,0,[[0,0,0],[1,0,0],[1,1,0],[0,1,0]]],[2,1,[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]]];
  if(!gl)for(const [ax,s,q] of fc)if(vis(b,ax,s)){const d=poly(q.map(v=>c(...v)));if(d){const w=ax===2&&s&&o.top&&o.top(b)?'var(--w2b)':col;h+=`<path d="${d}" fill="${w}" stroke="${w}" stroke-width=".5"/>`}}
  let d='';for(const e of E[k])if(vis(b,e.p,e.s)||vis(b,e.q,e.t))d+=line(e.a,e.b);if(d)h+=path(d,o.w?o.w(b):'HB',(gl?.35:.6)*f)}return h}
const axoDraw=(B,k,ox,oy,f,o)=>{const A=([x,y,z])=>[ox+(x-y)/R2*k,oy-((x+y)/R2+z)*k];return solidDraw(B,[-1e5,-1e5,1e5],q=>P(q.map(A),1),(a,b)=>P([A(a),A(b)]),f,o)};
/* perspective: at [x,y,z], heading in degrees clockwise from north */
function eyeDraw(B,at,hd,F0,cx,cy,f,o){const t=hd*Math.PI/180,s=Math.sin(t),c=Math.cos(t),N=.12,C=([x,y,z])=>{const X=x-at[0],Y=y-at[1];return[X*c-Y*s,X*s+Y*c,z-at[2]]},S=([r,d,z])=>[cx+F0*r/d,cy-F0*z/d],mix=(a,b)=>{const u=(N-a[1])/(b[1]-a[1]);return[a[0]+(b[0]-a[0])*u,N,a[2]+(b[2]-a[2])*u]};
 return solidDraw(B,at,q=>{const p=q.map(C),o=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length];if(a[1]>=N)o.push(a);if((a[1]>=N)!==(b[1]>=N))o.push(mix(a,b))});return o.length>2?P(o.map(S),1):''},(a,b)=>{let p=C(a),q=C(b);if(p[1]<N&&q[1]<N)return'';if(p[1]<N)p=mix(p,q);else if(q[1]<N)q=mix(q,p);return P([S(p),S(q)])},f,o)}
/* a person, 1.7 m tall, seen from the front */
const man=(x,y,s,c='var(--ink)',w=1.4)=>{const p=a=>P(a.map(([u,v])=>[x+u*s,y-v*s]),1);return `<path d="${p([[-.07,1.46],[-.22,1.38],[-.26,.8],[-.18,.8],[-.15,1.15],[-.14,.02],[-.02,.02],[0,.75],[.02,.02],[.14,.02],[.15,1.15],[.18,.8],[.26,.8],[.22,1.38],[.07,1.46]])}" fill="var(--paper)" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/><circle cx="${x}" cy="${y-1.585*s}" r="${.115*s}" fill="var(--paper)" stroke="${c}" stroke-width="${w}"/>`};
/* the same person from above */
const top_=(x,y,s,c='var(--cut)')=>`<ellipse cx="${x}" cy="${y}" rx="${.25*s}" ry="${.13*s}" fill="var(--paper)" stroke="${c}" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="${.1*s}" fill="${c}"/>`;
