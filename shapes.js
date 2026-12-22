// Drawings used in the portfolio: a car park at night (Tekoto Yazilim) and a knotted carpet (Nivad Barzan).
const Shapes={
 cars(rows=3,cols=8){const W=100,H=190;let s='';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=c*W,y=r*(H+34),n=r*cols+c;s+=`<path d="M${x} ${y}V${y+H}M${x+W} ${y}V${y+H}" stroke="#ffffff38" stroke-width="3"/><g class="car" style="--n:${n}" transform="translate(${x+18} ${y+16})"><rect width="64" height="154" rx="20" class="b"/><path d="M9 46Q32 34 55 46L51 64H13Z M13 112H51L54 128Q32 136 10 128Z" class="w"/><rect x="13" y="68" width="38" height="40" rx="5" class="r"/></g>`}
  return `<svg viewBox="-4 -4 ${cols*W+8} ${rows*(H+34)-26}" aria-hidden="true">${s}</svg>`},
 // An original red medallion carpet, drawn as knots. W and H are the number of knots.
 carpet(cv,k=4,W=300,H=190){
  const RED='#b8141c',DK='#2a1214',IV='#ead9b8',OR='#cf6a26',GR='#7f8a6c',GO='#b98a3c',DR='#7d0f17';
  const o=document.createElement('canvas');o.width=W;o.height=H;const x=o.getContext('2d'),X=W/2,Y=H/2,T=Math.PI*2;
  const disc=(cx,cy,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(cx,cy,r,0,T);x.fill()};
  const lobes=(cx,cy,rx,ry,n,d,c,ph=0)=>{x.fillStyle=c;x.beginPath();for(let i=0;i<=240;i++){const t=i/240*T,m=1-d*(1-Math.abs(Math.cos(n*t/2+ph)));x.lineTo(cx+rx*m*Math.cos(t),cy+ry*m*Math.sin(t))}x.fill()};
  const rose=(cx,cy,r,p,m,c='#2a1214')=>{lobes(cx,cy,r,r,8,.3,c);lobes(cx,cy,r*.74,r*.74,8,.42,p);disc(cx,cy,r*.34,m);if(r>5)disc(cx,cy,r*.15,DK)};
  const leaf=(cx,cy,a,l,c)=>{x.save();x.translate(cx,cy);x.rotate(a);x.fillStyle=c;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(l/2,-l*.42,l,0);x.quadraticCurveTo(l/2,l*.42,0,0);x.fill();x.restore()};
  const four=f=>[[1,1],[-1,1],[1,-1],[-1,-1]].forEach(([u,v])=>{x.save();x.translate(X,Y);x.scale(u,v);f();x.restore()});
  const box=(m,c)=>{x.fillStyle=c;x.fillRect(m,m,W-2*m,H-2*m)};
  // borders, outside in
  box(0,RED);box(2,DK);box(3,DR);box(9,DK);box(10,IV);box(25,DK);box(26,DR);box(31,DK);box(32,RED);
  const ring=(m,step,f)=>{const run=(L,g)=>{const n=Math.max(2,Math.round(L/step/2)*2),d=L/n;for(let i=0;i<=n;i++)g(m+i*d,i)};run(W-2*m,(p,i)=>{f(p,m,i,0);f(p,H-m,i,2)});run(H-2*m,(p,i)=>{f(m,p,i,3);f(W-m,p,i,1)})};
  ring(6,7,(a,b,i)=>{disc(a,b,2.3,i%2?IV:OR);disc(a,b,1,DK)});
  ring(17.5,11,(a,b,i,q)=>{const t=q%2?Math.PI/2:0;if(i%2){leaf(a,b,t,6.5,GR);leaf(a,b,t+Math.PI,6.5,GR);leaf(a,b,t+Math.PI/2,6,RED);leaf(a,b,t-Math.PI/2,6,RED);disc(a,b,1.6,GO)}else rose(a,b,6.2,RED,OR)});
  ring(28.5,6,(a,b,i)=>{disc(a,b,1.8,i%2?GO:IV)});
  // corner pieces and scalloped edge
  const fx=X-32,fy=Y-32;
  four(()=>{x.save();x.beginPath();x.rect(0,0,fx,fy);x.clip();
   for(const [g,c] of [[0,DK],[1.6,OR],[3,DK]]){x.fillStyle=c;const R=Math.min(fx,fy)*.62-g;x.beginPath();x.moveTo(fx,fy);x.lineTo(fx,fy-R);for(let i=0;i<=80;i++){const t=i/80*Math.PI/2,m=R*(.74+.16*Math.abs(Math.sin(t*6)));x.lineTo(fx-Math.sin(t)*m,fy-Math.cos(t)*m)}x.lineTo(fx-R,fy);x.fill();
    for(let p=0;p<fx+9;p+=18)disc(p,fy+2,9-g,c);for(let p=0;p<fy+9;p+=18)disc(fx+2,p,9-g,c)}
   for(let p=0;p<fx;p+=18){disc(p,fy-1.5,2.4,IV);disc(p,fy-1.5,1,RED)}for(let p=0;p<fy;p+=18){disc(fx-1.5,p,2.4,IV);disc(fx-1.5,p,1,RED)}
   const R=Math.min(fx,fy)*.62;rose(fx-R*.32,fy-R*.32,R*.2,OR,IV,GR);for(const t of [.22,.78,1.35])leaf(fx-R*.32-Math.sin(t)*R*.2,fy-R*.32-Math.cos(t)*R*.2,Math.atan2(-Math.cos(t),-Math.sin(t)),R*.24,t>.7&&t<.9?IV:GR);
   x.restore()});
  // vines and flowers across the field
  const S=Math.min(fx,fy);
  four(()=>{const F=[[.2,.8,5],[.52,.72,4.4],[.86,.42,4.6],[1.12,.2,4.2],[.98,.62,3.6],[1.3,.44,4.4]];
   x.lineWidth=.8;x.strokeStyle=DK;x.beginPath();x.moveTo(.06*S,.86*S);x.bezierCurveTo(.4*S,.92*S,.6*S,.5*S,.9*S,.5*S);x.bezierCurveTo(1.05*S,.5*S,1.0*S,.2*S,1.3*S,.3*S);x.stroke();
   F.forEach(([u,v,r],i)=>{const a=u*S,b=v*S;if(a>fx-12)return;for(let j=0;j<4;j++)leaf(a,b,j*T/4+i*.7,r*1.9,j%2?GR:GO);rose(a,b,r,i%2?IV:OR,i%2?RED:IV)})});
  // medallion with pendants
  const M=S*.66,wide=fx/fy>1.15?1.22:1;
  const PX=M*wide*1.16;for(const u of [-1,1]){lobes(X+u*PX,Y,M*.25,M*.2,6,.22,DK);lobes(X+u*PX,Y,M*.21,M*.16,6,.22,IV);rose(X+u*PX,Y,M*.11,RED,GO);lobes(X,Y+u*M*1.1,M*.17,M*.2,6,.22,DK);lobes(X,Y+u*M*1.1,M*.13,M*.16,6,.22,OR)}
  for(const [r,c,d] of [[1,DK,.24],[.96,IV,.24],[.66,DK,.2],[.62,DR,.2],[.42,DK,.26],[.385,RED,.26]])lobes(X,Y,M*r*wide,M*r,12,d,c);
  for(let i=0;i<12;i++){const t=i*T/12,c=Math.cos(t),q=Math.sin(t);rose(X+c*M*.78*wide,Y+q*M*.78,M*.085,i%2?RED:OR,IV);leaf(X+c*M*.44*wide,Y+q*M*.44,Math.atan2(q,c*wide),M*.15,i%2?GO:GR)}
  rose(X,Y,M*.27,IV,OR);for(let i=0;i<8;i++)disc(X+Math.cos(i*T/8)*M*.17,Y+Math.sin(i*T/8)*M*.17,M*.028,RED);
  // knots
  cv.width=W*k;cv.height=H*k;const y=cv.getContext('2d');y.imageSmoothingEnabled=false;y.drawImage(o,0,0,W*k,H*k);y.fillStyle='#00000024';if(k>2){for(let j=0;j<H;j++)y.fillRect(0,j*k+k-1,W*k,1);y.fillStyle='#00000014';for(let i=0;i<W;i++)y.fillRect(i*k+k-1,0,1,H*k)}},
 // The planned Kish Island shipyard, redrawn from the February 2017 business plan. Units are metres.
 yardPlan(){const L=80,t=(x,y,s,c='')=>`<text x="${x}" y="${y}" class="${c}">${s}</text>`;let o='';
  [['z0',7,12,'Composite production shed','12 m wide'],['z1',19,19,'Steel production shed','19 m wide'],['z2',38,12,'Aluminium production shed','12 m wide']].forEach(([z,y,h,n,w])=>{o+=`<g class="${z} zone"><rect x="0" y="${y}" width="${L}" height="${h}"/>${t(40,y+h/2+.2,n,'big')}${t(40,y+h/2+2.9,w)}</g>`});
  const row=(y,R)=>R.forEach(([a,b,n])=>{const W=b-a;o+=`<g class="z3 zone"><rect x="${a}" y="${y}" width="${W}" height="7"/>`;if(n){const p=n.split('|'),q=y+3.5+.55-(p.length-1)*.95;p.forEach((k,i)=>o+=t(a+W/2,q+i*1.9,k,'sm'))}o+='</g>'});
  row(0,[[0,19.2,'Joinery'],[19.2,23.9,''],[23.9,40,'Carpentry'],[40,49.4,'Chemical|store'],[49.4,51.9,''],[51.9,62,'Lamination'],[62,80,'Stockroom']]);
  row(50,[[0,8.5,'Changing|room'],[8.5,15.3,'Showers'],[15.3,21.3,'Mainte-|nance'],[21.3,31,'Metal'],[31,40.9,'Machinery'],[40.9,46,'Power'],[46,51.9,''],[51.9,63.5,'Fit out'],[63.5,74.3,'Piping'],[74.3,80,'Recep-|tion']]);
  o+=`<path class="dim" d="M0 60.5H80M0 59.5v2M80 59.5v2"/>${t(40,63.6,'80 m')}`;
  return `<svg viewBox="-.5 -.5 81 65.5" role="img" aria-label="Floor plan of the planned shipyard: three production sheds side by side, 80 metres long, with workshops along both sides">${o}</svg>`},
 yardFront(){const G=21,p=a=>'M'+a.map(([x,y])=>`${x} ${G-y}`).join('L')+'Z',t=(x,y,s)=>`<text x="${x}" y="${y}">${s}</text>`,door=(a,b,h)=>`<path class="door" d="M${a} ${G}V${G-h}H${b}V${G}M${(a+b)/2} ${G-h}V${G}"/>`;
  return `<svg viewBox="-.5 -.5 58 25.5" role="img" aria-label="Front view of the planned building: a 19 metre wide central shed with 12 metre sheds on each side and 7 metre workshops at the ends">
  <g class="z3 zone"><path d="${p([[0,0],[0,8],[7,8.9],[7,0]])}"/><path d="${p([[50,0],[50,8.9],[57,8],[57,0]])}"/></g>
  <g class="z0 zone"><path d="${p([[7,0],[7,11.1],[19,13],[19,0]])}"/>${door(8,18,9)}</g>
  <g class="z1 zone"><path d="${p([[19,0],[19,18.4],[28.5,19.9],[38,18.4],[38,0]])}"/>${door(20.5,36.5,16)}</g>
  <g class="z2 zone"><path d="${p([[38,0],[38,16.9],[50,15.1],[50,0]])}"/>${door(39,49,13)}</g>
  ${[[3.5,'7 m'],[13,'12 m'],[28.5,'19 m'],[44,'12 m'],[53.5,'7 m']].map(([x,s])=>t(x,24,s)).join('')}</svg>`}
};
