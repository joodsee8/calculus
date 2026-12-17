const CLC={ln:'#7bd88f',wm:'#f4a259',bl:'#5b8def',rd:'#e5707e',cr:'#f2e8cf',bg:'#0a151c',dim:'#ffffff26'};
const clTx=(x,y,s,c=CLC.cr,z=12,a='middle',b='')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${z}" text-anchor="${a}" font-family="Georgia,serif" ${b?`font-weight="${b}"`:''}>${s}</text>`;
const clLn=(x1,y1,x2,y2,c=CLC.cr,w=2,d='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${d?`stroke-dasharray="${d}"`:''} stroke-linecap="round"/>`;
function clAr(x1,y1,x2,y2,c=CLC.wm,w=2.5){const a=Math.atan2(y2-y1,x2-x1),s=9;return clLn(x1,y1,x2,y2,c,w)+`<path d="M${x2} ${y2}L${x2-s*Math.cos(a-.45)} ${y2-s*Math.sin(a-.45)}L${x2-s*Math.cos(a+.45)} ${y2-s*Math.sin(a+.45)}Z" fill="${c}"/>`}
const clDot=(x,y,c=CLC.wm,r=5,open=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${open?CLC.bg:c}" stroke="${c}" stroke-width="2.5"/>`;
const clBox=(x,y,w,h,s,c=CLC.bl,z=13)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#16303d" stroke="${c}" stroke-width="2.5"/>`+clTx(x+w/2,y+h/2+5,s,CLC.cr,z);
const clP=(x,y,xr,yr)=>[48+(x-xr[0])/(xr[1]-xr[0])*292,200-(y-yr[0])/(yr[1]-yr[0])*172];
function clAx(xr,yr,xl='x',yl='y'){let o=`<rect x="48" y="28" width="292" height="172" fill="none" stroke="${CLC.dim}"/>`;
 if(xr[0]<0&&xr[1]>0){const[x]=clP(0,0,xr,yr);o+=clLn(x,28,x,200,CLC.cr,1.5)}
 if(yr[0]<0&&yr[1]>0){const[,y]=clP(0,0,xr,yr);o+=clLn(48,y,340,y,CLC.cr,1.5)}
 return o+clTx(334,222,xl,CLC.cr,13)+clTx(30,36,yl,CLC.cr,13)}
function clCv(f,xr,yr,c=CLC.ln,w=3,d=''){let p='',pen=0;for(let i=0;i<=160;i++){const x=xr[0]+(xr[1]-xr[0])*i/160,y=f(x);
  if(isFinite(y)&&y>=yr[0]&&y<=yr[1]){const[sx,sy]=clP(x,y,xr,yr);p+=(pen?'L':'M')+sx.toFixed(1)+' '+sy.toFixed(1);pen=1}else pen=0}
 return `<path d="${p}" fill="none" stroke="${c}" stroke-width="${w}" ${d?`stroke-dasharray="${d}"`:''} stroke-linecap="round"/>`}
function clArea(f,xr,yr,a,b,c=CLC.ln){const n=80,xs=Array.from({length:n+1},(_,i)=>a+(b-a)*i/n),[x0,y0]=clP(a,0,xr,yr),[x1]=clP(b,0,xr,yr);
 return `<path d="M${x0} ${y0}L${xs.map(x=>clP(x,f(x),xr,yr).join(' ')).join('L')}L${x1} ${y0}Z" fill="${c}44"/>`}
const clSvg=(inner,label)=>`<svg class="art" viewBox="0 0 360 240" role="img" aria-label="${label}">${inner}</svg>`;
const clSurf=(cx=180,cy=150,s=1)=>{let o='';const pr=(u,v)=>[cx+(u-v)*30*s,cy+(u+v)*10*s-(u*u+v*v)*5*s];
 for(let i=-4;i<=4;i++){const k=i*.55;let p1='',p2='';
  for(let j=-22;j<=22;j++){const u=j/10;p1+=(j+22?'L':'M')+pr(u,k).join(' ');p2+=(j+22?'L':'M')+pr(k,u).join(' ')}
  o+=`<path d="${p1}" fill="none" stroke="${CLC.bl}" stroke-width="1.6" opacity=".85"/><path d="${p2}" fill="none" stroke="${CLC.ln}" stroke-width="1.6" opacity=".85"/>`}
 return o};
const clCont=(cx=180,cy=122,rx=118,ry=72)=>[1,.78,.56,.34].map((k,i)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx*k}" ry="${ry*k}" fill="none" stroke="${[CLC.bl,CLC.ln,CLC.wm,CLC.rd][i]}" stroke-width="2.5"/>`).join('');
function clField(fn){let o='';for(let gx=70;gx<=310;gx+=40)for(let gy=52;gy<=196;gy+=36){const[u,v]=fn((gx-190)/90,(124-gy)/70),m=Math.hypot(u,v)||1,l=13;
  o+=clAr(gx-u/m*l,gy+v/m*l,gx+u/m*l,gy-v/m*l,CLC.bl,2)}return o}
const ART={
limite:()=>clAx([-1,5],[-1,7])+clCv(x=>x+2,[-1,5],[-1,7])+clDot(...clP(2,4,[-1,5],[-1,7]),CLC.wm,6,1)
 +clAr(96,150,158,102,CLC.wm)+clAr(292,58,224,92,CLC.wm)+clTx(180,228,'x se acerca a 2 · f(x) se acerca a 4',CLC.wm,13),
directa:()=>clAx([-1,4],[-1,10])+clCv(x=>x*x+1,[-1,4],[-1,10])+clDot(...clP(2,5,[-1,4],[-1,10]),CLC.wm,6)
 +clLn(...clP(2,0,[-1,4],[-1,10]),...clP(2,5,[-1,4],[-1,10]),CLC.wm,2,'5 4')+clLn(...clP(0,5,[-1,4],[-1,10]),...clP(2,5,[-1,4],[-1,10]),CLC.wm,2,'5 4')
 +clTx(180,228,'sustituir x = 2 da f(2) = 5',CLC.wm,13),
factoriza:()=>clAx([-1,5],[-1,7])+clCv(x=>x+2,[-1,5],[-1,7])+clDot(...clP(2,4,[-1,5],[-1,7]),CLC.rd,7,1)
 +clBox(58,38,118,34,'(x−2)(x+2)',CLC.ln,14)+clBox(196,38,86,34,'(x−2)',CLC.rd,14)+clLn(202,44,276,66,CLC.rd,3)
 +clTx(180,228,'se cancela el factor que causa el 0/0',CLC.wm,13),
racionaliza:()=>clBox(42,82,128,48,'√(x+4) − 2',CLC.bl,16)+clTx(186,112,'×',CLC.wm,22)+clBox(204,82,128,48,'√(x+4) + 2',CLC.ln,16)
 +clAr(180,140,180,172,CLC.wm)+clBox(104,178,152,40,'(x+4) − 4 = x',CLC.wm,16)+clTx(180,52,'el conjugado quita la raíz del numerador',CLC.cr,13),
laterales:()=>clAx([-3,3],[-2,4])+clCv(x=>x<0?x+1:2,[-3,3],[-2,4])+clDot(...clP(0,1,[-3,3],[-2,4]),CLC.bl,6,1)+clDot(...clP(0,2,[-3,3],[-2,4]),CLC.wm,6)
 +clAr(92,150,168,132,CLC.bl)+clAr(300,84,222,84,CLC.wm)+clTx(122,52,'por la izquierda → 1',CLC.bl,13)+clTx(262,52,'por la derecha → 2',CLC.wm,13)
 +clTx(180,228,'laterales distintos: el límite no existe',CLC.rd,13),
infinito:()=>clAx([0,20],[0,1.4])+clLn(48,clP(0,.6,[0,20],[0,1.4])[1],340,clP(0,.6,[0,20],[0,1.4])[1],CLC.rd,2,'7 5')
 +clCv(x=>(3*x*x+x)/(5*x*x-2),[1.2,20],[0,1.4]) +clAr(226,112,310,122,CLC.wm)+clTx(286,52,'y = 3/5',CLC.rd,14)
 +clTx(180,228,'al crecer x, la curva se pega a la asíntota',CLC.wm,13),
asintota:()=>clAx([-4,4],[-6,6])+clLn(...clP(1,-6,[-4,4],[-6,6]),...clP(1,6,[-4,4],[-6,6]),CLC.rd,2,'7 5')
 +clCv(x=>1/(x-1),[-4,4],[-6,6]) +clTx(296,76,'+∞',CLC.wm,16)+clTx(186,180,'−∞',CLC.wm,16)+clTx(252,44,'x = 1',CLC.rd,14)
 +clTx(180,228,'cerca de x = 1, |f(x)| crece sin cota',CLC.wm,13),
discontinua:()=>[[70,'evitable',CLC.ln],[180,'salto',CLC.wm],[290,'infinita',CLC.rd]].map(([cx,t,c],i)=>{
  let g=clLn(cx-42,190,cx+42,190,CLC.cr,1.5)+clLn(cx,42,cx,190,CLC.cr,1.5);
  if(i===0)g+=clLn(cx-38,158,cx+38,74,c,3)+clDot(cx,116,c,6,1);
  if(i===1)g+=clLn(cx-38,150,cx,150,c,3)+clLn(cx,86,cx+38,86,c,3)+clDot(cx,150,c,5,1)+clDot(cx,86,c,5);
  if(i===2)g+=`<path d="M${cx-38} 178Q${cx-8} 170 ${cx-5} 52M${cx+38} 58Q${cx+8} 66 ${cx+5} 184" fill="none" stroke="${c}" stroke-width="3"/>`+clLn(cx,42,cx,190,c,2,'6 5');
  return g+clTx(cx,216,t,c,13)}).join(''),
continua:()=>clAx([-1,4],[-1,6])+clCv(x=>x<2?x+1:NaN,[-1,4],[-1,6],CLC.bl)+clCv(x=>x>=2?1.5*x:NaN,[-1,4],[-1,6],CLC.wm)
 +clDot(...clP(2,3,[-1,4],[-1,6]),CLC.ln,7)+clAr(112,150,176,112,CLC.bl)+clAr(292,58,230,88,CLC.wm)
 +clTx(180,228,'izquierda = derecha = f(2): sin salto ni hueco',CLC.ln,13),
teorema:()=>clAx([-1,5],[-3,4])+clCv(x=>x*x-3*x+1,[-1,5],[-3,4])+clDot(...clP(.382,0,[-1,5],[-3,4]),CLC.wm,6)+clDot(...clP(2.618,0,[-1,5],[-3,4]),CLC.wm,6)
 +clDot(...clP(0,1,[-1,5],[-3,4]),CLC.bl,5)+clDot(...clP(3,1,[-1,5],[-3,4]),CLC.bl,5)
 +clTx(180,228,'si cambia de signo, cruza el eje',CLC.wm,13),
potencias:()=>clAx([-2.5,2.5],[-1,7])+clCv(x=>x*x,[-2.5,2.5],[-1,7])
 +[-1.5,0,1.5].map(a=>clCv(x=>a*a+2*a*(x-a),[-2.5,2.5],[-1,7],CLC.wm,2,'6 4')+clDot(...clP(a,a*a,[-2.5,2.5],[-1,7]),CLC.wm,4)).join('')
 +clTx(180,228,'la pendiente de x² en cada punto es 2x',CLC.wm,13),
producto:()=>`<rect x="92" y="72" width="176" height="104" fill="${CLC.bl}33" stroke="${CLC.bl}" stroke-width="3"/>`
 +`<rect x="268" y="72" width="26" height="104" fill="${CLC.ln}55" stroke="${CLC.ln}" stroke-width="2.5"/>`
 +`<rect x="92" y="46" width="176" height="26" fill="${CLC.wm}55" stroke="${CLC.wm}" stroke-width="2.5"/>`
 +clTx(180,128,'área = u · v',CLC.cr,17)+clTx(180,196,'u',CLC.bl,15)+clTx(70,128,'v',CLC.bl,15)
 +clTx(180,228,'cambia u y cambia v: dos franjas nuevas',CLC.wm,13),
cociente:()=>clBox(62,58,104,52,'u',CLC.ln,20)+clTx(180,92,'÷',CLC.wm,24)+clBox(194,58,104,52,'v',CLC.bl,20)
 +clAr(114,122,114,158,CLC.ln)+clAr(246,122,246,158,CLC.bl)+clBox(52,164,124,42,"u′v",CLC.ln,16)+clBox(190,164,124,42,"− u v′",CLC.rd,16)
 +clTx(180,228,'arriba cambia u, abajo cambia v: se restan',CLC.wm,13),
cadena:()=>clBox(34,92,72,52,'x',CLC.bl,20)+clAr(112,118,146,118,CLC.wm)+clBox(152,92,72,52,'u = g(x)',CLC.ln,14)
 +clAr(230,118,264,118,CLC.wm)+clBox(270,92,72,52,'y = f(u)',CLC.wm,14)
 +clTx(129,84,"g′",CLC.ln,16)+clTx(247,84,"f′",CLC.wm,16)+clTx(180,196,"dy/dx = f′(u) · g′(x)",CLC.cr,17)
 +clTx(180,228,'cada capa aporta su derivada',CLC.wm,13),
logaritmica:()=>clAx([0,6],[-2,2])+clCv(x=>Math.log(x),[0,6],[-2,2],CLC.ln)+clCv(x=>1/x,[0,6],[-2,2],CLC.wm,2.5,'7 5')
 +clTx(268,66,'ln x',CLC.ln,15)+clTx(104,66,'1/x',CLC.wm,15)+clDot(...clP(1,0,[0,6],[-2,2]),CLC.wm,5)
 +clTx(180,228,'la pendiente de ln x vale 1/x',CLC.wm,13),
trigonometrica:()=>`<circle cx="150" cy="118" r="78" fill="none" stroke="${CLC.bl}" stroke-width="3"/>`
 +clLn(52,118,248,118,CLC.cr,1.5)+clLn(150,28,150,208,CLC.cr,1.5)
 +clLn(150,118,205,62,CLC.wm,3)+clDot(205,62,CLC.wm,5)+clLn(205,62,205,118,CLC.ln,2.5,'5 4')+clLn(150,118,205,118,CLC.rd,2.5)
 +clTx(214,96,'sen θ',CLC.ln,13,'start')+clTx(178,136,'cos θ',CLC.rd,13)+clTx(150,228,'al girar, sen y cos se derivan entre sí',CLC.wm,13),
implicita:()=>`<circle cx="180" cy="118" r="82" fill="none" stroke="${CLC.bl}" stroke-width="3"/>`
 +clLn(72,118,288,118,CLC.cr,1.5)+clLn(180,20,180,216,CLC.cr,1.5)+clDot(229,52,CLC.wm,6)
 +clLn(173,10,285,94,CLC.wm,3)+clTx(266,34,'(3, 4)',CLC.wm,14)+clTx(180,228,'y depende de x aunque no esté despejada',CLC.wm,13),
tangente:()=>clAx([-2,3],[-2,6])+clCv(x=>x*x,[-2,3],[-2,6])+clCv(x=>2*(x-1)+1,[-2,3],[-2,6],CLC.wm,2.5)
 +clCv(x=>-.5*(x-1)+1,[-2,3],[-2,6],CLC.rd,2.5,'7 5')+clDot(...clP(1,1,[-2,3],[-2,6]),CLC.wm,6)
 +clTx(282,52,'tangente',CLC.wm,13)+clTx(96,66,'normal',CLC.rd,13)+clTx(180,228,'la normal es perpendicular a la tangente',CLC.wm,13),
criticos:()=>clAx([-2.5,2.5],[-3,4])+clCv(x=>x*x*x-3*x,[-2.5,2.5],[-3,4])
 +clDot(...clP(-1,2,[-2.5,2.5],[-3,4]),CLC.wm,6)+clDot(...clP(1,-2,[-2.5,2.5],[-3,4]),CLC.ln,6)
 +clLn(...clP(-1.7,2,[-2.5,2.5],[-3,4]),...clP(-.3,2,[-2.5,2.5],[-3,4]),CLC.wm,2,'6 4')
 +clLn(...clP(.3,-2,[-2.5,2.5],[-3,4]),...clP(1.7,-2,[-2.5,2.5],[-3,4]),CLC.ln,2,'6 4')
 +clTx(112,52,'máximo local',CLC.wm,13)+clTx(252,196,'mínimo local',CLC.ln,13)+clTx(180,228,"en ambos, f′(x) = 0",CLC.cr,13),
concavidad:()=>clAx([-2.5,2.5],[-8,8])+clCv(x=>x*x*x,[-2.5,2.5],[-8,8])+clDot(...clP(0,0,[-2.5,2.5],[-8,8]),CLC.wm,6)
 +clTx(104,176,'cóncava abajo',CLC.bl,13)+clTx(262,66,'cóncava arriba',CLC.ln,13)+clTx(216,132,'inflexión',CLC.wm,13)
 +clTx(180,228,'la concavidad cambia en la inflexión',CLC.wm,13),
optimizacion:()=>`<path d="M92 66L268 66L244 190L116 190Z" fill="${CLC.bl}33" stroke="${CLC.bl}" stroke-width="3"/>`
 +clLn(92,66,116,190,CLC.cr,2)+clLn(268,66,244,190,CLC.cr,2)+clAr(92,52,268,52,CLC.wm)+clAr(268,52,92,52,CLC.wm)
 +clTx(180,42,'lado variable',CLC.wm,13)+clTx(180,136,'volumen máximo',CLC.cr,16)+clTx(180,228,'derivar, igualar a cero y revisar extremos',CLC.wm,13),
tasas:()=>`<path d="M118 42L242 42L196 178L164 178Z" fill="${CLC.bl}33" stroke="${CLC.bl}" stroke-width="3"/>`
 +`<path d="M140 108L220 108L196 178L164 178Z" fill="${CLC.ln}55"/>`+clAr(272,178,272,108,CLC.wm)+clTx(288,146,'h',CLC.wm,16,'start')
  +clAr(180,100,218,100,CLC.rd)+clTx(199,90,'r',CLC.rd,15)+clTx(180,228,'r y h cambian con el tiempo: derivar respecto a t',CLC.wm,13),
hopital:()=>clAx([-2,2],[-2,4])+clCv(x=>x*x+x,[-2,2],[-2,4],CLC.ln)+clCv(x=>x,[-2,2],[-2,4],CLC.bl)
 +clDot(...clP(0,0,[-2,2],[-2,4]),CLC.wm,6) +clTx(272,58,'f(x)',CLC.ln,14)+clTx(296,116,'g(x)',CLC.bl,14)
 +clTx(180,228,"si ambas → 0, compara sus pendientes: f′/g′",CLC.wm,13),
inmediatas:()=>clBox(38,62,126,46,'xⁿ',CLC.bl,18)+clAr(170,85,204,85,CLC.wm)+clBox(210,62,126,46,'xⁿ⁺¹/(n+1)',CLC.ln,16)
 +clBox(38,138,126,46,'eˣ',CLC.bl,18)+clAr(170,161,204,161,CLC.wm)+clBox(210,138,126,46,'eˣ + C',CLC.ln,16)
 +clTx(180,42,'derivar al revés',CLC.cr,15)+clTx(180,222,'no olvides la constante + C',CLC.wm,13),
definida:()=>clAx([0,3],[0,10])+clArea(x=>x*x+1,[0,3],[0,10],0,2)
 +Array.from({length:10},(_,i)=>{const a=i*.2,[x,y]=clP(a,(a+.1)**2+1,[0,3],[0,10]),[x2,y0]=clP(a+.2,0,[0,3],[0,10]);
  return `<rect x="${x}" y="${y}" width="${x2-x}" height="${y0-y}" fill="none" stroke="${CLC.wm}" stroke-width="1.6"/>`}).join('')+clCv(x=>x*x+1,[0,3],[0,10])+clTx(180,228,'sumar rectángulos cada vez más finos',CLC.wm,13),
sustitucion:()=>clBox(34,92,104,52,'∫ 2x·e^(x²) dx',CLC.bl,14)+clAr(144,118,176,118,CLC.wm)
 +clBox(182,92,72,52,'u = x²',CLC.ln,15)+clAr(260,118,292,118,CLC.wm)+clBox(298,92,54,52,'∫eᵘdu',CLC.wm,13)
 +clTx(218,72,'du = 2x dx',CLC.ln,14)+clTx(180,196,'la derivada de adentro ya está en el integrando',CLC.cr,13)
 +clTx(180,228,'al final se regresa de u a x',CLC.wm,13),
partes:()=>`<rect x="92" y="58" width="176" height="118" fill="none" stroke="${CLC.cr}" stroke-width="3"/>`
 +`<path d="M92 176Q180 176 268 58L268 176Z" fill="${CLC.ln}44"/><path d="M92 176Q180 176 268 58L92 58Z" fill="${CLC.wm}44"/>`
 +clTx(150,96,'∫ v du','#0a151c',16,'middle','bold')+clTx(216,150,'∫ u dv','#0a151c',16,'middle','bold')+clTx(180,42,'u · v',CLC.cr,15)
 +clTx(180,222,"∫u dv = uv − ∫v du",CLC.wm,15),
sustTrig:()=>`<path d="M92 190L292 190L292 58Z" fill="${CLC.bl}2a" stroke="${CLC.bl}" stroke-width="3"/>`
 +`<rect x="268" y="166" width="24" height="24" fill="none" stroke="${CLC.cr}" stroke-width="2"/>`
 +clTx(192,212,'x',CLC.wm,16)+clTx(248,152,'√(a²−x²)',CLC.ln,13)+clTx(176,104,'a',CLC.cr,16)+clTx(126,176,'θ',CLC.rd,17)
 +clTx(180,228,'x = a·sen θ convierte la raíz en coseno',CLC.wm,13),
fracciones:()=>clBox(112,42,136,46,'1 / (x(x+1))',CLC.bl,16)+clAr(150,96,108,132,CLC.ln)+clAr(210,96,252,132,CLC.wm)
 +clBox(52,140,112,46,'A / x',CLC.ln,16)+clTx(180,170,'+',CLC.cr,20)+clBox(196,140,112,46,'B / (x+1)',CLC.wm,16)
 +clTx(180,222,'una fracción difícil = dos fáciles',CLC.wm,13),
areaCurvas:()=>clAx([-.3,1.3],[-.2,1.5])+clArea(x=>x,[ -.3,1.3],[-.2,1.5],0,1,CLC.wm)
 +clCv(x=>x,[-.3,1.3],[-.2,1.5],CLC.wm)+clCv(x=>x*x,[-.3,1.3],[-.2,1.5],CLC.ln)
 +clDot(...clP(0,0,[-.3,1.3],[-.2,1.5]),CLC.cr,5)+clDot(...clP(1,1,[-.3,1.3],[-.2,1.5]),CLC.cr,5)
 +clTx(226,70,'y = x',CLC.wm,14)+clTx(306,58,'y = x²',CLC.ln,14)+clTx(180,228,'área = ∫ (arriba − abajo) dx',CLC.wm,13),
volumen:()=>clLn(56,132,324,132,CLC.cr,2,'7 5')+[0,1,2,3,4,5].map(i=>{const x=92+i*36,r=18+i*8;
  return `<ellipse cx="${x}" cy="132" rx="13" ry="${r}" fill="${CLC.bl}44" stroke="${CLC.bl}" stroke-width="2.5"/>`}).join('')
 +`<path d="M92 114Q200 66 272 74" fill="none" stroke="${CLC.wm}" stroke-width="3"/>`
 +clTx(180,228,'al girar, cada rebanada es un disco: πr²·dx',CLC.wm,13),
acumulacion:()=>`<path d="M112 58L248 58L236 196L124 196Z" fill="${CLC.bl}2a" stroke="${CLC.bl}" stroke-width="3"/>`
 +`<path d="M120 128L240 128L236 196L124 196Z" fill="${CLC.ln}55"/>`+clAr(88,36,132,66,CLC.wm)+clAr(228,66,272,36,CLC.rd)
 +clTx(66,32,'entra',CLC.wm,13)+clTx(292,32,'sale',CLC.rd,13)+clTx(180,168,'cantidad acumulada',CLC.cr,14)
 +clTx(180,228,'integrar el flujo neto da lo acumulado',CLC.wm,13),
impropia:()=>clAx([0,8],[0,1.2])+clArea(x=>Math.exp(-x/2),[0,8],[0,1.2],0,8)+clCv(x=>Math.exp(-x/2),[0,8],[0,1.2])
 +clAr(272,150,332,150,CLC.wm)+clTx(302,136,'∞',CLC.wm,20)+clTx(180,228,'largo infinito, área finita',CLC.wm,13),
varias:()=>clSurf(180,156)+clLn(58,206,150,206,CLC.rd,2.5)+clTx(158,210,'x',CLC.rd,14,'start')
 +clLn(58,206,96,168,CLC.bl,2.5)+clTx(100,164,'y',CLC.bl,14,'start')+clAr(322,206,322,58,CLC.wm)+clTx(306,44,'z = f(x, y)',CLC.wm,14)
 +clDot(240,152,CLC.wm,5)+clTx(180,228,'cada punto (x, y) tiene una altura z',CLC.wm,13),
nivel:()=>clCont()+clDot(180,122,CLC.wm,5)+clTx(180,108,'cima',CLC.wm,13)
 +clTx(312,58,'f = 1',CLC.bl,13)+clTx(282,86,'f = 2',CLC.ln,13)+clTx(250,110,'f = 3',CLC.wm,13)
 +clTx(180,228,'misma altura en toda la curva, como un mapa',CLC.wm,13),
parcial:()=>clSurf(160,150,.92)+`<path d="M94 124Q143 160 193 156L193 206L94 206Z" fill="${CLC.wm}1f" stroke="${CLC.wm}" stroke-width="2.5"/>`
 +`<path d="M94 124Q143 160 193 156" fill="none" stroke="${CLC.rd}" stroke-width="4"/>`+clDot(166,158,CLC.rd,6)
 +clTx(272,52,'y = constante',CLC.wm,14)+clTx(272,76,'solo cambia x',CLC.cr,13)+clTx(180,228,'cortar la superficie y medir esa pendiente: ∂f/∂x',CLC.wm,13),
gradiente:()=>clCont(168,122,104,66)+clDot(226,88,CLC.cr,6)+clAr(226,88,292,46,CLC.rd,4)
 +clTx(306,42,'∇f',CLC.rd,18)+clTx(180,228,'apunta cuesta arriba, perpendicular a la curva de nivel',CLC.wm,13),
direccional:()=>clCont(158,122,100,64)+clDot(214,88,CLC.cr,6)+clAr(214,88,286,88,CLC.bl,3.5)+clAr(214,88,262,42,CLC.rd,4)
 +clTx(298,94,'u',CLC.bl,16)+clTx(272,36,'∇f',CLC.rd,16)+clTx(180,228,'solo cuenta la parte del gradiente hacia u',CLC.wm,13),
planoTangente:()=>clSurf(160,152,.88)+`<path d="M84 164L208 124L290 148L166 192Z" fill="${CLC.wm}38" stroke="${CLC.wm}" stroke-width="2.5"/>`
 +clDot(186,150,CLC.rd,6)+clTx(272,84,'plano tangente',CLC.wm,13)+clTx(180,228,'cerca del punto, el plano aproxima a la superficie',CLC.wm,13),
diferencial:()=>clSurf(156,150,.86)+clDot(166,155,CLC.cr,6)+clAr(166,155,208,168,CLC.rd,3.5)+clAr(166,155,138,172,CLC.bl,3.5)
 +clAr(166,155,166,112,CLC.ln,3.5)+clTx(216,174,'dx',CLC.rd,14,'start')+clTx(124,188,'dy',CLC.bl,14)+clTx(174,118,'dz',CLC.ln,14,'start')
 +clTx(180,228,'dz ≈ (∂f/∂x)dx + (∂f/∂y)dy',CLC.wm,14),
campo:()=>clField((x,y)=>[-y,x])+clDot(190,124,CLC.wm,5)+clTx(180,228,'en cada punto, una flecha: F(x, y)',CLC.wm,13),
divergencia:()=>clField((x,y)=>[x,y])+clDot(190,124,CLC.rd,7)+clTx(190,104,'fuente',CLC.rd,14)
 +clTx(180,228,'las flechas salen: divergencia positiva',CLC.wm,13),
rotacional:()=>clField((x,y)=>[-y,x])+`<circle cx="190" cy="124" r="52" fill="none" stroke="${CLC.wm}" stroke-width="2.5" stroke-dasharray="7 6"/>`
 +clDot(190,124,CLC.wm,5)+clTx(180,228,'las flechas empujan en círculo: hay rotación',CLC.wm,13),
extremosVarias:()=>clCont(112,118,78,54)+clDot(112,118,CLC.ln,5)+clTx(112,206,'mínimo',CLC.ln,13)
 +`<path d="M196 62Q248 118 300 62M196 174Q248 118 300 174" fill="none" stroke="${CLC.rd}" stroke-width="3"/>`
 +clDot(248,118,CLC.rd,5)+clTx(248,206,'silla',CLC.rd,13)+clTx(180,228,'donde ∇f = 0 puede haber mínimo, máximo o silla',CLC.wm,13),
cadenaVarias:()=>clBox(36,96,64,48,'t',CLC.bl,18)+clAr(104,104,148,72,CLC.ln)+clAr(104,136,148,168,CLC.wm)
 +clBox(152,48,76,44,'x(t)',CLC.ln,15)+clBox(152,148,76,44,'y(t)',CLC.wm,15)
 +clAr(232,70,276,104,CLC.ln)+clAr(232,170,276,136,CLC.wm)+clBox(280,96,64,48,'z',CLC.rd,18)
 +clTx(180,228,'dos caminos: se suman',CLC.wm,13),
implicitaVarias:()=>clSurf(168,146,.9)+`<ellipse cx="180" cy="190" rx="104" ry="28" fill="none" stroke="${CLC.wm}" stroke-width="3"/>`
 +clDot(211,145,CLC.rd,6)+clTx(282,72,'F(x, y, z) = 0',CLC.wm,14)+clTx(180,228,'z está escondida en la ecuación: ∂z/∂x = −Fₓ/F_z',CLC.wm,13),
edoConcepto:()=>{let o=clAx([-1,5],[-2,5]);for(let gx=.2;gx<5;gx+=.7)for(let gy=-1.4;gy<5;gy+=.9){const[x,y]=clP(gx,gy,[-1,5],[-2,5]),m=1+(gy-gx)*.16;
   o+=clLn(x-9,y+9*m,x+9,y-9*m,CLC.bl,2)}return o+clCv(x=>x+Math.exp(-x),[-1,5],[-2,5],CLC.wm,3.5)
 +clTx(180,228,'la EDO da la pendiente en cada punto',CLC.wm,13)},
verificar:()=>clBox(44,62,120,52,'y = 3e^(2x)',CLC.bl,16)+clAr(168,88,202,88,CLC.wm)+clBox(206,62,110,52,"y′ = 6e^(2x)",CLC.ln,15)
 +clBox(104,150,152,44,"¿y′ = 2y?  ✔",CLC.ln,16)+clAr(180,122,180,144,CLC.wm)
 +clTx(180,222,'derivar la candidata y sustituir en la ecuación',CLC.wm,13),
separables:()=>clBox(52,88,112,56,"dy/dx = g(x)h(y)",CLC.bl,13)+clAr(168,116,202,116,CLC.wm)
 +clBox(206,88,118,56,'dy/h(y) = g(x)dx',CLC.ln,13)+clTx(180,196,'cada variable con su diferencial',CLC.cr,14)
 +clTx(180,228,'después se integra cada lado',CLC.wm,13),
crecimiento:()=>clAx([0,4],[0,60])+clCv(x=>4*Math.exp(x),[0,4],[0,60])+clAr(218,112,258,62,CLC.wm)
 +clTx(180,228,"y′ = ky: crece en proporción a lo que ya hay",CLC.wm,13),
enfriamiento:()=>clAx([0,8],[0,110])+clLn(48,clP(0,20,[0,8],[0,110])[1],340,clP(0,20,[0,8],[0,110])[1],CLC.rd,2,'7 5')
 +clCv(x=>20+80*Math.exp(-.55*x),[0,8],[0,110])+clTx(292,150,'ambiente',CLC.rd,13)
 +clTx(180,228,'la diferencia con el ambiente decae',CLC.wm,13),
factorIntegrante:()=>clBox(38,66,132,50,"y′ + P(x)y",CLC.bl,15)+clTx(186,98,'× μ',CLC.wm,17)+clBox(214,66,112,50,"(μy)′",CLC.ln,17)
 +clTx(180,156,'μ(x) = e^(∫P(x)dx)',CLC.cr,17)+clTx(180,196,'el lado izquierdo se vuelve una sola derivada',CLC.cr,13)
 +clTx(180,228,'integrar y despejar y',CLC.wm,13),
lineal:()=>clAx([0,8],[0,24])+clLn(48,clP(0,20,[0,8],[0,24])[1],340,clP(0,20,[0,8],[0,24])[1],CLC.rd,2,'7 5')
 +clCv(x=>20*(1-Math.exp(-.6*x)),[0,8],[0,24])+clTx(282,46,'equilibrio',CLC.rd,13)
 +clTx(180,228,'transitorio que decae + valor de equilibrio',CLC.wm,13),
tanque:()=>`<path d="M112 62L248 62L238 198L122 198Z" fill="${CLC.bl}2a" stroke="${CLC.bl}" stroke-width="3"/>`
 +`<path d="M119 126L241 126L238 198L122 198Z" fill="${CLC.ln}55"/>`+clAr(74,34,128,70,CLC.wm)+clAr(232,70,286,34,CLC.rd)
 +clTx(58,30,'entra sal',CLC.wm,13)+clTx(302,30,'sale mezcla',CLC.rd,13)+clTx(180,168,'A(t) kg de sal',CLC.cr,15)
 +clTx(180,228,"dA/dt = lo que entra − lo que sale",CLC.wm,13),
balance:()=>`<rect x="118" y="66" width="124" height="116" fill="${CLC.bl}2a" stroke="${CLC.bl}" stroke-width="3"/>`
 +clAr(52,92,112,92,CLC.wm)+clAr(248,92,308,92,CLC.rd)+clTx(72,78,'q, Cₑ',CLC.wm,13)+clTx(288,78,'q, C',CLC.rd,13)
 +clTx(180,118,'reactor',CLC.cr,16)+clTx(180,144,'reacción kC',CLC.ln,14)+clTx(180,228,'acumulación = entrada − salida − reacción',CLC.wm,13),
laplace:()=>clAx([0,6],[0,3])+clCv(x=>x<1?0:1.6*(1-Math.exp(-(x-1))),[0,6],[0,3],CLC.ln)
 +clBox(216,44,112,48,'Y(s) = 1/(s(s+1))',CLC.wm,12)+clAr(188,122,212,96,CLC.wm)
 +clTx(112,52,'y(t)',CLC.ln,15)+clTx(180,228,'Laplace convierte derivadas en álgebra en s',CLC.wm,13),
estabilidad:()=>clLn(56,132,324,132,CLC.cr,2.5)+clDot(112,132,CLC.rd,7,1)+clDot(252,132,CLC.ln,7)
 +clAr(66,112,96,112,CLC.rd)+clAr(160,112,132,112,CLC.rd)+clAr(176,112,232,112,CLC.ln)+clAr(312,112,272,112,CLC.ln)
 +clTx(112,168,'inestable',CLC.rd,13)+clTx(252,168,'estable',CLC.ln,13)
 +clTx(180,228,'las flechas dicen hacia dónde va la solución',CLC.wm,13),
};
const CLASES=[
{w:0,t:'Concepto intuitivo de límite',a:'limite',i:'El límite pregunta a qué valor se acerca f(x) cuando x se acerca a un punto, sin importar si la función vale eso ahí o ni siquiera está definida.',f:'lím x→a f(x) = L',p:['Acércate a a por la izquierda y por la derecha.','Observa a qué altura se acerca la curva.','Si ambos lados apuntan al mismo L, ese es el límite.'],e:'En (x²−4)/(x−2), cerca de x = 2 la curva se acerca a 4 aunque en x = 2 haya un hueco: el límite es 4.',x:'Confundir el límite con f(a): pueden ser distintos, y f(a) puede no existir.',q:'Si f(x) se acerca a 7 por ambos lados de x = 3, ¿cuánto vale lím x→3 f(x)?',r:'7, aunque f(3) valga otra cosa o no exista.'},
{w:0,t:'Evaluación directa',a:'directa',i:'Si la función es continua en el punto, el límite se obtiene sustituyendo. Es siempre el primer intento.',f:'lím x→a f(x) = f(a)  si f es continua en a',p:['Sustituye x = a.','Si sale un número, terminaste.','Si sale 0/0 o ∞/∞, hay que simplificar primero.'],e:'lím x→2 (x²+1) = 2²+1 = 5.',x:'Seguir simplificando cuando la sustitución ya dio un número válido.',q:'Calcula lím x→−1 (3x²−2x).',r:'3(1)−2(−1) = 5.'},
{w:0,t:'Factorización y simplificación',a:'factoriza',i:'Un 0/0 casi siempre esconde un factor común que se puede cancelar. Al cancelarlo, el hueco desaparece y se sustituye.',f:'(x²−4)/(x−2) = x+2  para x ≠ 2',p:['Sustituye: si da 0/0, factoriza arriba y abajo.','Cancela el factor que se anula en el punto.','Sustituye en la expresión simplificada.'],e:'lím x→3 (x²−9)/(x²−x−6) = lím (x+3)/(x+2) = 6/5.',x:'Cancelar términos sueltos (como x²) en vez de factores completos.',q:'Calcula lím x→1 (x²−1)/(x−1).',r:'Se cancela (x−1), queda x+1 → 2.'},
{w:0,t:'Racionalización',a:'racionaliza',i:'Cuando hay una raíz y sale 0/0, multiplicar por el conjugado convierte la resta de raíces en una resta de cuadrados, sin raíz.',f:'(√u − v)(√u + v) = u − v²',p:['Multiplica arriba y abajo por el conjugado.','Simplifica el numerador: la raíz desaparece.','Cancela el factor común y sustituye.'],e:'lím x→0 (√(x+4)−2)/x = lím 1/(√(x+4)+2) = 1/4.',x:'Multiplicar solo el numerador por el conjugado y olvidar el denominador.',q:'Calcula lím x→0 (√(x+9)−3)/x.',r:'Queda 1/(√(x+9)+3) → 1/6.'},
{w:0,t:'Límites laterales',a:'laterales',i:'El límite existe solo si por la izquierda y por la derecha se llega al mismo valor. En funciones por partes se revisa cada lado con su fórmula.',f:'lím x→a⁻ f(x) = lím x→a⁺ f(x)',p:['Calcula el límite por la izquierda con su tramo.','Calcula el límite por la derecha con el suyo.','Si coinciden, existe; si no, no existe.'],e:'f(x)=x+1 si x<0 y f(x)=2 si x≥0: por la izquierda tiende a 1 y por la derecha a 2, así que lím x→0 no existe.',x:'Usar la misma fórmula para ambos lados en una función por partes.',q:'f(x)=x² si x<1 y f(x)=2x−1 si x≥1. ¿Existe lím x→1 f(x)?',r:'Izquierda: 1. Derecha: 1. Sí existe y vale 1.'},
{w:0,t:'Límites al infinito',a:'infinito',i:'Para x muy grande manda el término de mayor grado. En un cociente de polinomios se comparan grados y coeficientes principales.',f:'grados iguales → cociente de coeficientes principales',p:['Compara el grado de arriba y de abajo.','Si son iguales, divide los coeficientes principales.','Si arriba es menor, el límite es 0; si es mayor, es ±∞.'],e:'lím x→∞ (3x²+x)/(5x²−2) = 3/5, porque ambos grados son 2.',x:'Responder ∞ solo por ver x² arriba y abajo.',q:'Calcula lím x→∞ (2x+1)/(x²+3).',r:'Grado de abajo mayor: tiende a 0.'},
{w:0,t:'Límites infinitos y asíntotas',a:'asintota',i:'Si el denominador se anula y el numerador no, la función se dispara: hay asíntota vertical y el límite es ±∞ según el lado.',f:'denominador → 0, numerador ≠ 0  ⇒  |f(x)| → ∞',p:['Encuentra dónde se anula el denominador.','Revisa el signo a cada lado del punto.','Escribe +∞ o −∞ según el signo.'],e:'1/(x−1) cerca de x = 1: por la derecha → +∞ y por la izquierda → −∞.',x:'Decir «no existe» sin revisar el signo de cada lado.',q:'¿A qué tiende 1/x cuando x→0⁺?',r:'A +∞.'},
{w:0,t:'Tipos de discontinuidad',a:'discontinua',i:'Tres formas de romperse: un hueco (evitable), un salto (laterales distintos) o una asíntota (infinita).',f:'evitable: el límite existe, f(a) no o es otro valor',p:['Calcula los límites laterales.','Si coinciden pero f(a) falta o difiere: evitable.','Si difieren: salto. Si alguno es ∞: infinita.'],e:'(x²−1)/(x−1) en x = 1: el límite es 2 pero f(1) no existe. Es evitable.',x:'Llamar asíntota a cualquier 0/0, cuando suele ser un hueco.',q:'f(x)=1/x en x = 0, ¿qué tipo de discontinuidad tiene?',r:'Infinita: hay asíntota vertical.'},
{w:0,t:'Parámetros de continuidad',a:'continua',i:'Para pegar dos tramos sin salto, se igualan el límite por la izquierda, el de la derecha y el valor en el punto, y se despeja el parámetro.',f:'lím x→a⁻ f(x) = lím x→a⁺ f(x) = f(a)',p:['Evalúa cada tramo en el punto de unión.','Iguala las expresiones.','Despeja el parámetro.'],e:'f(x)=x+1 si x<2 y f(x)=kx−3 si x≥2: 3 = 2k−3, así que k = 3.',x:'Igualar las fórmulas en un x cualquiera en vez de en el punto de unión.',q:'f(x)=2x si x<1 y f(x)=x+k si x≥1. ¿Qué k la hace continua en x = 1?',r:'2 = 1+k, así que k = 1.'},
{w:0,t:'Teoremas de continuidad',a:'teorema',i:'El teorema del valor intermedio dice que una función continua que cambia de signo en un intervalo forzosamente cruza el eje dentro de él.',f:'f continua en [a,b], f(a)·f(b) < 0  ⇒  existe c con f(c) = 0',p:['Verifica que f sea continua en el intervalo.','Evalúa f en los extremos.','Si los signos son opuestos, hay una raíz adentro.'],e:'f(x)=x²−3x+1: f(0)=1 y f(1)=−1, así que hay una raíz entre 0 y 1.',x:'Aplicar el teorema sin verificar la continuidad en todo el intervalo.',q:'f(x)=x³−x−1, con f(1)=−1 y f(2)=5. ¿Hay raíz entre 1 y 2?',r:'Sí: es continua y cambia de signo.'},
{w:1,t:'Derivadas de potencias',a:'potencias',i:'La derivada es la pendiente de la tangente. Para una potencia, el exponente baja multiplicando y disminuye en uno.',f:'d/dx (xⁿ) = n·xⁿ⁻¹',p:['Baja el exponente como coeficiente.','Resta 1 al exponente.','Las constantes derivan a 0 y las sumas se derivan término a término.'],e:'f(x)=x³−3x → f′(x)=3x²−3. En x = 2 la pendiente es 9.',x:'Olvidar restar 1 al exponente, o derivar la constante como si fuera x.',q:'Deriva f(x)=5x⁴−2x+7.',r:'f′(x)=20x³−2.'},
{w:1,t:'Regla del producto',a:'producto',i:'Si dos factores cambian a la vez, el cambio total es la suma de lo que aporta cada uno: como las dos franjas que crecen en un rectángulo.',f:'(u·v)′ = u′v + u v′',p:['Identifica u y v.','Deriva uno y deja el otro intacto.','Suma los dos términos.'],e:'f(x)=x²·sen x → f′(x)=2x·sen x + x²·cos x.',x:'Derivar cada factor y multiplicar: (uv)′ no es u′v′.',q:'Deriva f(x)=x·eˣ.',r:'f′(x)=eˣ + x·eˣ = (1+x)eˣ.'},
{w:1,t:'Regla del cociente',a:'cociente',i:'En un cociente, el numerador y el denominador empujan en sentidos opuestos; por eso en el centro va una resta y abajo el denominador al cuadrado.',f:'(u/v)′ = (u′v − u v′) / v²',p:['Escribe u′v primero.','Resta u v′.','Divide entre v² y simplifica.'],e:'f(x)=x/(x+1) → f′(x)=((x+1)−x)/(x+1)² = 1/(x+1)².',x:'Sumar en vez de restar, o olvidar elevar el denominador al cuadrado.',q:'Deriva f(x)=1/x con la regla del cociente.',r:'(0·x − 1·1)/x² = −1/x².'},
{w:1,t:'Regla de la cadena',a:'cadena',i:'Una función dentro de otra se deriva capa por capa: primero la de afuera, evaluada en la de adentro, y se multiplica por la derivada de adentro.',f:'d/dx f(g(x)) = f′(g(x)) · g′(x)',p:['Identifica la función externa y la interna.','Deriva la externa sin tocar la interna.','Multiplica por la derivada de la interna.'],e:'f(x)=sen(x²) → f′(x)=cos(x²)·2x.',x:'Olvidar multiplicar por la derivada de adentro, el error más común de todos.',q:'Deriva f(x)=(3x+1)⁵.',r:'5(3x+1)⁴·3 = 15(3x+1)⁴.'},
{w:1,t:'Derivadas logarítmicas',a:'logaritmica',i:'La derivada de ln x es 1/x. Si adentro hay una función, la cadena pone su derivada arriba: queda u′/u.',f:'d/dx ln(u) = u′/u',p:['Reconoce el ln de algo.','Escribe 1 entre ese algo.','Multiplica por la derivada de ese algo.'],e:'f(x)=ln(x²+1) → f′(x)=2x/(x²+1).',x:'Escribir solo 1/(x²+1) y olvidar el 2x de la cadena.',q:'Deriva f(x)=ln(5x).',r:'5/(5x) = 1/x.'},
{w:1,t:'Derivadas trigonométricas',a:'trigonometrica',i:'sen y cos se derivan entre sí con un cambio de signo: la derivada de sen es cos y la de cos es −sen. Ojo: los ángulos van en radianes.',f:'(sen x)′ = cos x · (cos x)′ = −sen x',p:['Identifica la función trigonométrica.','Aplica su derivada directa.','Si el ángulo es una función, multiplica por su derivada (cadena).'],e:'f(x)=sen(3x) → f′(x)=3cos(3x).',x:'Olvidar el signo menos al derivar cos, o trabajar en grados.',q:'Deriva f(x)=cos(x²).',r:'−sen(x²)·2x.'},
{w:1,t:'Derivación implícita',a:'implicita',i:'Cuando y no está despejada, se deriva todo respecto a x recordando que y depende de x: cada término con y lleva un factor y′.',f:'d/dx (y²) = 2y·y′',p:['Deriva ambos lados respecto a x.','Cada derivada de y se multiplica por y′.','Despeja y′.'],e:'x²+y²=25 → 2x+2y·y′=0 → y′=−x/y. En (3,4) vale −3/4.',x:'Derivar y² como 2y sin el factor y′.',q:'En x²+y²=9, ¿cuánto vale y′ en el punto (0,3)?',r:'y′=−x/y = 0: la tangente es horizontal.'},
{w:1,t:'Rectas tangentes y normales',a:'tangente',i:'La tangente toca la curva con su misma pendiente, f′(a). La normal es perpendicular, así que su pendiente es el recíproco negativo.',f:'tangente: y−f(a) = f′(a)(x−a) · normal: m = −1/f′(a)',p:['Calcula el punto (a, f(a)).','Calcula la pendiente f′(a).','Usa punto-pendiente; para la normal, invierte y cambia el signo.'],e:'f(x)=x² en x = 1: punto (1,1), pendiente 2. Tangente: y−1=2(x−1). Normal: y−1=−(x−1)/2.',x:'Usar f(a) como pendiente en vez de f′(a).',q:'Pendiente de la normal a y=x² en x = 2.',r:'f′(2)=4, así que la normal tiene pendiente −1/4.'},
{w:1,t:'Puntos críticos y máximos/mínimos',a:'criticos',i:'Donde la función cambia de subir a bajar (o al revés), la tangente es horizontal: f′(x)=0. El signo de f′ a cada lado dice si es máximo o mínimo.',f:'f′(c) = 0 y f′ cambia de signo en c',p:['Deriva e iguala a cero.','Revisa el signo de f′ antes y después.','+ a − es máximo; − a + es mínimo.'],e:'f(x)=x³−3x: f′(x)=3x²−3=0 en x=±1. Máximo local en x=−1 y mínimo en x=1.',x:'Concluir que todo punto con f′=0 es máximo o mínimo: x³ en 0 no es ninguno.',q:'f(x)=x²−4x. ¿Dónde está su mínimo?',r:'f′(x)=2x−4=0 en x = 2.'},
{w:1,t:'Concavidad y puntos de inflexión',a:'concavidad',i:'La segunda derivada dice hacia dónde se curva la gráfica: f′′>0 abre hacia arriba y f′′<0 hacia abajo. Donde cambia el signo hay inflexión.',f:'f′′ > 0 cóncava arriba · f′′ < 0 cóncava abajo',p:['Calcula f′′.','Encuentra dónde se anula o no existe.','Revisa el cambio de signo de f′′.'],e:'f(x)=x³: f′′(x)=6x, negativa antes de 0 y positiva después. Inflexión en (0,0).',x:'Buscar inflexiones con f′ en vez de f′′.',q:'f(x)=x⁴. ¿Tiene inflexión en x = 0?',r:'f′′(x)=12x² no cambia de signo: no hay inflexión.'},
{w:1,t:'Optimización',a:'optimizacion',i:'Optimizar es escribir la cantidad como función de una sola variable, derivar, igualar a cero y comparar con los extremos del intervalo.',f:'máximo/mínimo en f′(x) = 0 o en los extremos',p:['Plantea la función a optimizar con una variable.','Deriva e iguala a cero.','Compara candidatos y extremos; interpreta en el contexto.'],e:'Caja sin tapa de una lámina de 12×12 recortando cuadrados de lado x: V=x(12−2x)², máximo en x = 2.',x:'Olvidar revisar los extremos del intervalo, donde a veces está el óptimo.',q:'Dos números suman 10. ¿Qué producto máximo pueden tener?',r:'5·5 = 25, cuando son iguales.'},
{w:1,t:'Tasas relacionadas',a:'tasas',i:'Si dos cantidades están ligadas por una ecuación y ambas cambian con el tiempo, se deriva la ecuación respecto a t y aparecen sus tasas.',f:'derivar la relación respecto a t, luego sustituir',p:['Escribe la relación entre las cantidades.','Deriva ambos lados respecto a t (cadena).','Sustituye los valores del instante y despeja la tasa buscada.'],e:'Un globo esférico se infla con dV/dt=100 cm³/s. Como V=(4/3)πr³, dV/dt=4πr²·dr/dt; en r = 5, dr/dt=1/π cm/s.',x:'Sustituir los valores antes de derivar: se pierde la variación.',q:'Un cuadrado crece con lado x y dx/dt=2. ¿Cuánto crece el área cuando x = 3?',r:'A=x², dA/dt=2x·dx/dt=2·3·2=12.'},
{w:1,t:'Regla de L’Hôpital',a:'hopital',i:'En un 0/0 o ∞/∞, el cociente de funciones se comporta como el cociente de sus derivadas: se comparan las pendientes con que llegan a cero.',f:'lím f/g = lím f′/g′  si es 0/0 o ∞/∞',p:['Verifica que sea 0/0 o ∞/∞.','Deriva numerador y denominador por separado.','Evalúa el nuevo límite; repite si sigue indeterminado.'],e:'lím x→0 sen x / x = lím cos x / 1 = 1.',x:'Aplicarla cuando no hay indeterminación, o derivar como cociente.',q:'Calcula lím x→0 (eˣ−1)/x.',r:'Derivando: eˣ/1 → 1.'},
{w:2,t:'Integrales inmediatas',a:'inmediatas',i:'Integrar es derivar al revés: se busca una función cuya derivada sea el integrando. Como la constante se pierde al derivar, se escribe +C.',f:'∫xⁿ dx = xⁿ⁺¹/(n+1) + C  (n ≠ −1) · ∫dx/x = ln|x| + C',p:['Reconoce la forma: potencia, exponencial, seno, coseno, 1/x.','Escribe la antiderivada.','Comprueba derivando tu respuesta.'],e:'∫(3x²+2x) dx = x³+x²+C. Al derivar regresa 3x²+2x.',x:'Olvidar el +C, o usar la regla de la potencia con n = −1.',q:'Calcula ∫5x⁴ dx.',r:'x⁵ + C.'},
{w:2,t:'Integral definida',a:'definida',i:'La integral definida es el área neta bajo la curva: área sobre el eje menos área bajo el eje. Se calcula con una antiderivada evaluada en los extremos.',f:'∫ₐᵇ f(x) dx = F(b) − F(a)',p:['Encuentra una antiderivada F.','Evalúa F en el extremo superior.','Resta F del extremo inferior.'],e:'∫₀² (3x²+1) dx = [x³+x]₀² = (8+2)−0 = 10.',x:'Sumar F(a) en vez de restarlo, o poner +C en una definida.',q:'Calcula ∫₁³ 2x dx.',r:'[x²]₁³ = 9−1 = 8.'},
{w:2,t:'Sustitución (cambio de variable)',a:'sustitucion',i:'Es la regla de la cadena al revés: si el integrando trae una función y su derivada multiplicando, esa función se vuelve u y todo se simplifica.',f:'u = g(x), du = g′(x) dx  ⇒  ∫f(g(x))g′(x) dx = ∫f(u) du',p:['Elige u como la función de adentro.','Calcula du y verifica que esté en el integrando.','Integra en u y regresa a x.'],e:'∫2x·e^(x²) dx con u=x², du=2x dx: queda ∫eᵘ du = e^(x²)+C.',x:'Elegir u sin que su derivada aparezca en el integrando.',q:'Calcula ∫cos(3x) dx.',r:'Con u=3x: (1/3)sen(3x)+C.'},
{w:2,t:'Integración por partes',a:'partes',i:'Es la regla del producto al revés. Sirve para productos donde una parte se simplifica al derivar, como un polinomio por una exponencial.',f:'∫u dv = u·v − ∫v du',p:['Elige u como lo que se simplifica al derivar (polinomio, ln).','El resto es dv; intégralo para obtener v.','Aplica la fórmula y resuelve la integral nueva, más simple.'],e:'∫x·eˣ dx con u=x, dv=eˣdx: x·eˣ − ∫eˣ dx = (x−1)eˣ+C.',x:'Elegir u como la exponencial: la integral nueva sale igual de difícil.',q:'Calcula ∫ln x dx.',r:'Con u=ln x, dv=dx: x·ln x − x + C.'},
{w:2,t:'Sustitución trigonométrica',a:'sustTrig',i:'Una raíz como √(a²−x²) sugiere un triángulo rectángulo: con x = a·sen θ la raíz se vuelve a·cos θ y el integrando se simplifica.',f:'√(a²−x²): x = a·sen θ · √(a²+x²): x = a·tan θ · √(x²−a²): x = a·sec θ',p:['Identifica la forma de la raíz.','Sustituye x y dx según el triángulo.','Integra en θ y regresa con el triángulo.'],e:'∫dx/√(1−x²) con x=sen θ: dx=cos θ dθ y queda ∫dθ = θ+C = arcsen x + C.',x:'Olvidar sustituir también dx, no solo x.',q:'Si x = 2·sen θ, ¿cuánto vale √(4−x²)?',r:'2·cos θ.'},
{w:2,t:'Fracciones parciales',a:'fracciones',i:'Un cociente de polinomios se parte en fracciones simples, una por cada factor del denominador, y cada una se integra como un logaritmo.',f:'1/(x(x+1)) = 1/x − 1/(x+1)',p:['Factoriza el denominador.','Escribe una fracción por factor con constantes A, B…','Despeja las constantes e integra término a término.'],e:'∫dx/(x(x+1)) = ∫(1/x − 1/(x+1)) dx = ln|x/(x+1)|+C.',x:'Suponer que A y B salen positivas sin comprobar con valores de x.',q:'Escribe 1/(x(x−1)) en fracciones parciales.',r:'−1/x + 1/(x−1).'},
{w:2,t:'Área entre curvas',a:'areaCurvas',i:'El área encerrada entre dos curvas es la integral de la de arriba menos la de abajo, entre los puntos donde se cruzan.',f:'A = ∫ₐᵇ (f(x) − g(x)) dx,  f arriba de g',p:['Encuentra dónde se cruzan las curvas.','Identifica cuál va arriba en el intervalo.','Integra arriba menos abajo.'],e:'Entre y=x y y=x² de 0 a 1: ∫₀¹(x−x²)dx = 1/2−1/3 = 1/6.',x:'Restar al revés y obtener un área negativa sin darte cuenta.',q:'Área entre y=x+1 y y=1, de x=0 a x=2.',r:'∫₀² x dx = 2.'},
{w:2,t:'Volúmenes de revolución',a:'volumen',i:'Al girar una curva alrededor de un eje, cada rebanada vertical es un disco de radio f(x) y grosor dx. Sumar los discos es integrar π[f(x)]².',f:'V = π ∫ₐᵇ [f(x)]² dx',p:['Identifica el radio de cada disco.','Eleva el radio al cuadrado y multiplica por π.','Integra entre los extremos.'],e:'Girar y=√x de 0 a 4 alrededor del eje x: V=π∫₀⁴x dx = 8π.',x:'Olvidar elevar f(x) al cuadrado, o el factor π.',q:'Volumen al girar y=2 de 0 a 3 alrededor del eje x.',r:'π∫₀³4 dx = 12π, un cilindro de radio 2 y altura 3.'},
{w:2,t:'Acumulación en ingeniería química',a:'acumulacion',i:'Integrar una tasa da lo acumulado: si conoces el flujo neto que entra a un tanque, su integral es cuánto se juntó. Es el puente hacia los balances de MAPIQ.',f:'cantidad acumulada = ∫ (flujo de entrada − flujo de salida) dt',p:['Escribe la tasa neta en función del tiempo.','Intégrala entre los tiempos de interés.','Suma la cantidad inicial si te piden el total.'],e:'Si a un tanque entra agua a (4+6t) L/min, en 3 min se acumulan ∫₀³(4+6t)dt = 39 L.',x:'Confundir la tasa (L/min) con la cantidad acumulada (L).',q:'Un flujo constante de 5 kg/min durante 12 min, ¿cuánto acumula?',r:'60 kg.'},
{w:2,t:'Integrales impropias',a:'impropia',i:'Una integral hasta infinito se define como límite: se integra hasta un número grande b y se ve a qué tiende cuando b crece sin cota.',f:'∫ₐ^∞ f(x) dx = lím b→∞ ∫ₐᵇ f(x) dx',p:['Cambia ∞ por b e integra normal.','Toma el límite cuando b→∞.','Si el límite es finito, converge; si no, diverge.'],e:'∫₀^∞ e^(−x) dx = lím (1−e^(−b)) = 1. Área infinita de largo, finita de tamaño.',x:'Sustituir ∞ como si fuera un número en la antiderivada.',q:'¿Converge ∫₁^∞ dx/x²?',r:'Sí: vale 1.'},
{w:3,t:'Funciones de varias variables',a:'varias',i:'En MAPIQ casi nada depende de una sola variable: la temperatura de un reactor depende de la posición, la concentración del tiempo y del lugar. Una función f(x,y) asigna una altura z a cada punto del plano.',f:'z = f(x, y)',p:['Identifica las variables independientes.','Cada par (x,y) da un valor de f.','La gráfica es una superficie sobre el plano xy.'],e:'f(x,y)=x²+y² es un paraboloide: en (1,2) vale 1+4=5.',x:'Evaluar f(x,y) sustituyendo solo una de las variables.',q:'Si f(x,y)=x²y+3y², ¿cuánto vale f(2,1)?',r:'4·1+3·1 = 7.'},
{w:3,t:'Curvas y superficies de nivel',a:'nivel',i:'Una curva de nivel junta los puntos donde f vale lo mismo, como las curvas de un mapa topográfico. Donde están muy juntas, la superficie es empinada.',f:'f(x, y) = c  para una constante c',p:['Iguala f a una constante c.','Despeja la relación entre x y y.','Repite con varios valores de c para ver el mapa.'],e:'Para f(x,y)=x²+y², las curvas de nivel x²+y²=c son círculos de radio √c.',x:'Creer que la curva de nivel es la gráfica de f: vive en el plano xy, no en la superficie.',q:'Curvas de nivel de f(x,y)=x+y.',r:'Rectas x+y=c, diagonales de pendiente −1.'},
{w:3,t:'Derivadas parciales',a:'parcial',i:'La parcial ∂f/∂x es la pendiente de la superficie cuando solo te mueves en dirección x, con y congelada. Al derivar, la otra variable se trata como constante.',f:'∂f/∂x: derivar respecto a x, y constante · ∂f/∂y: al revés',p:['Elige la variable respecto a la que derivas.','Trata la otra como un número fijo.','Deriva con las reglas de siempre y evalúa en el punto si lo piden.'],e:'f(x,y)=x²y+3y²: ∂f/∂x=2xy y ∂f/∂y=x²+6y. En (2,1): ∂f/∂x=4 y ∂f/∂y=10.',x:'Derivar también los términos de la otra variable, como el 3y² al derivar respecto a x.',q:'f(x,y)=ln(x²+y²). Calcula ∂f/∂x en (1,1).',r:'∂f/∂x=2x/(x²+y²)=2/2=1.'},
{w:3,t:'Plano tangente y aproximación lineal',a:'planoTangente',i:'Cerca de un punto, la superficie se parece a su plano tangente. Ese plano da una aproximación lineal de f, la base de linealizar modelos en ingeniería.',f:'z ≈ f(a,b) + fₓ(a,b)(x−a) + f_y(a,b)(y−b)',p:['Evalúa f y sus parciales en el punto.','Arma el plano con la fórmula.','Úsalo solo cerca del punto.'],e:'f(x,y)=x²+y² en (1,2): f=5, fₓ=2, f_y=4. Plano: z≈5+2(x−1)+4(y−2).',x:'Usar la aproximación lejos del punto, donde la superficie ya se curvó.',q:'Aproxima f(1.1, 2) para f(x,y)=x²+y² con el plano anterior.',r:'5+2(0.1)+0 = 5.2 (el valor real es 5.21).'},
{w:3,t:'Gradiente',a:'gradiente',i:'El gradiente junta las dos parciales en un vector. Apunta en la dirección en que f crece más rápido y es perpendicular a la curva de nivel.',f:'∇f = (∂f/∂x, ∂f/∂y)',p:['Calcula ambas parciales.','Evalúalas en el punto.','El vector resultante es la dirección de máximo crecimiento.'],e:'f(x,y)=x²+y²: ∇f=(2x,2y). En (1,2) es (2,4), apuntando hacia afuera del origen.',x:'Responder el punto (1,2) en vez de evaluar las derivadas ahí.',q:'f(x,y)=x²y. Calcula ∇f en (1,2).',r:'∇f=(2xy, x²)=(4,1).'},
{w:3,t:'Derivada direccional',a:'direccional',i:'La derivada direccional es la pendiente de la superficie al caminar en una dirección u. Es la proyección del gradiente sobre esa dirección.',f:'D_u f = ∇f · u,  con u unitario',p:['Normaliza la dirección u.','Calcula el gradiente en el punto.','Haz el producto punto.'],e:'f(x,y)=x²+y² en (1,2), dirección u=(1,0): D_u f=(2,4)·(1,0)=2, que es justo ∂f/∂x.',x:'Olvidar normalizar u antes del producto punto.',q:'Con el mismo f y punto, ¿cuánto vale la derivada en dirección (0,1)?',r:'(2,4)·(0,1)=4, que es ∂f/∂y.'},
{w:3,t:'Diferencial total',a:'diferencial',i:'El diferencial total estima cuánto cambia f cuando x y y cambian un poco a la vez: cada variable aporta su parcial por su cambio. Así se propagan errores de medición.',f:'df = (∂f/∂x)dx + (∂f/∂y)dy',p:['Calcula las parciales en el punto.','Multiplica cada una por su incremento, con signo.','Suma: ese es el cambio aproximado de f.'],e:'f(x,y)=x²y en (1,2), dx=0.1, dy=−0.1: df=4(0.1)+1(−0.1)=0.3.',x:'Usar dy positivo cuando la variable disminuye.',q:'f(x,y)=xy en (3,4), dx=0.2, dy=0.1. Estima df.',r:'df=4(0.2)+3(0.1)=1.1.'},
{w:3,t:'Campos vectoriales',a:'campo',i:'Un campo vectorial asigna una flecha a cada punto: la velocidad de un fluido, el flujo de calor, una fuerza. Se escribe F(x,y)=(P,Q).',f:'F(x, y) = (P(x,y), Q(x,y))',p:['Identifica las componentes P y Q.','Evalúa en un punto para ver su flecha.','El dibujo completo muestra el patrón del flujo.'],e:'F=(−y,x): en (1,0) la flecha es (0,1), hacia arriba. Es el campo de un remolino alrededor del origen.',x:'Confundir el campo (flechas) con una función escalar (alturas).',q:'F=(x,y). ¿Qué flecha hay en el punto (2,3)?',r:'(2,3): apunta alejándose del origen.'},
{w:3,t:'Divergencia',a:'divergencia',i:'La divergencia mide si en un punto el campo nace (fuente) o muere (sumidero). En un balance, es lo que sale neto por unidad de volumen.',f:'∇·F = ∂P/∂x + ∂Q/∂y',p:['Deriva P respecto a x.','Deriva Q respecto a y.','Suma: positivo es fuente, negativo sumidero, cero es incompresible.'],e:'F=(x²y, xy²): ∇·F=2xy+2xy=4xy. En (1,1) vale 4: ahí el campo nace.',x:'Derivar P respecto a y y Q respecto a x: eso es para el rotacional.',q:'F=(x,y). Calcula su divergencia.',r:'1+1 = 2 en todo punto.'},
{w:3,t:'Rotacional',a:'rotacional',i:'El rotacional mide la tendencia del campo a hacer girar una ruedita puesta en el punto. En el plano basta su componente z.',f:'(∇×F)_z = ∂Q/∂x − ∂P/∂y',p:['Deriva Q respecto a x.','Deriva P respecto a y.','Resta: si da cero, el campo no rota ahí.'],e:'F=(−y,x): ∂Q/∂x−∂P/∂y = 1−(−1) = 2. El remolino sí rota, en sentido contrario a las manecillas.',x:'Sumar en vez de restar y concluir que no hay rotación.',q:'F=(x,y). ¿Cuánto vale su rotacional z?',r:'0−0 = 0: fluye hacia afuera sin girar.'},
{w:3,t:'Máximos y mínimos en varias variables',a:'extremosVarias',i:'Donde la superficie tiene cima, valle o silla, el gradiente se anula. El criterio de la segunda derivada distingue los tres casos.',f:'∇f = 0 y D = fₓₓf_yy − (fₓy)²',p:['Iguala ambas parciales a cero y resuelve.','Calcula D en cada punto crítico.','D>0 con fₓₓ>0: mínimo; D>0 con fₓₓ<0: máximo; D<0: silla.'],e:'f(x,y)=x²+y²: ∇f=0 solo en (0,0) y D=4>0 con fₓₓ=2>0. Mínimo.',x:'Olvidar el punto silla: gradiente cero no siempre es extremo.',q:'f(x,y)=x²−y² en (0,0), ¿qué es?',r:'D=−4<0: punto silla.'},
{w:3,t:'Regla de la cadena',a:'cadenaVarias',i:'Si z depende de x y de y, y ambas dependen del tiempo, z cambia por dos caminos y la derivada total suma la contribución de cada uno.',f:'dz/dt = (∂z/∂x)(dx/dt) + (∂z/∂y)(dy/dt)',p:['Escribe de qué depende cada variable.','Multiplica parcial por derivada en cada camino.','Suma todos los caminos.'],e:'z=x²y con x=t, y=t²: dz/dt=2xy·1 + x²·2t = 2t³+2t³ = 4t³. En efecto z=t⁴.',x:'Contar solo un camino y olvidar que la otra variable también se mueve.',q:'z=xy con x=2t, y=3t. Calcula dz/dt.',r:'y·2 + x·3 = 6t+6t = 12t.'},
{w:3,t:'Derivación implícita',a:'implicitaVarias',i:'Si F(x,y,z)=0 define a z como función de x y y sin despejarla, sus parciales salen de derivar la ecuación completa.',f:'∂z/∂x = −Fₓ/F_z · ∂z/∂y = −F_y/F_z',p:['Pasa todo a un lado: F(x,y,z)=0.','Calcula las parciales de F.','Aplica la fórmula con el signo menos.'],e:'x²+y²+z²=25: Fₓ=2x, F_z=2z, así que ∂z/∂x=−x/z.',x:'Olvidar el signo menos de la fórmula.',q:'En x+y+z=6, ¿cuánto vale ∂z/∂x?',r:'−1/1 = −1.'},
{w:3,t:'Sustitución (cambio de variable)',a:'sustitucion',i:'En MAPIQ la sustitución aparece al resolver EDO: la integral que queda suele ser de la forma ∫du/u o ∫eᵘ du. Reconocerla rápido ahorra la mitad del examen.',f:'u = g(x), du = g′(x) dx',p:['Busca una función cuya derivada ya esté multiplicando.','Sustituye y simplifica.','Integra y regresa a la variable original.'],e:'∫2x·e^(x²) dx con u=x² da e^(x²)+C, el tipo de integral que sale al separar variables.',x:'Intentar por partes cuando la sustitución es inmediata.',q:'Calcula ∫(2x)/(x²+1) dx.',r:'Con u=x²+1: ln(x²+1)+C.'},
{w:3,t:'Integración por partes',a:'partes',i:'Aparece en Laplace y en EDO con términos como t·e^(at). La elección de u sigue la misma idea: lo que se simplifica al derivar.',f:'∫u dv = u·v − ∫v du',p:['Elige u: polinomio o logaritmo.','Integra dv para obtener v.','Aplica la fórmula.'],e:'∫t·e^t dt = t·e^t − e^t + C = (t−1)e^t+C.',x:'Elegir u como la exponencial y no simplificar nada.',q:'Calcula ∫x·cos x dx.',r:'x·sen x + cos x + C.'},
{w:3,t:'Fracciones parciales',a:'fracciones',i:'Es la herramienta para separar variables con denominadores como y(1−y) y para invertir transformadas de Laplace: partir en fracciones simples que sí se saben integrar.',f:'1/(y(1−y)) = 1/y + 1/(1−y)',p:['Factoriza el denominador.','Una fracción por factor, con constantes.','Despeja constantes e integra: salen logaritmos.'],e:'∫dy/(y(1−y)) = ln|y/(1−y)|+C, el paso clave del modelo logístico.',x:'Integrar como si fuera una potencia y aplicar la regla de xⁿ.',q:'Fracciones parciales de 1/(s(s+1)), típica de Laplace.',r:'1/s − 1/(s+1).'},
{w:3,t:'Conceptos de EDO',a:'edoConcepto',i:'Una ecuación diferencial ordinaria relaciona una función con sus derivadas. El orden es la derivada más alta; la solución es una función, no un número.',f:'orden: derivada más alta · grado: su exponente',p:['Identifica la derivada más alta: ese es el orden.','Su exponente es el grado.','La condición inicial elige una solución de la familia.'],e:'(y′′)²+3y′=x es de orden 2 y grado 2.',x:'Confundir el grado con el exponente de x o de y.',q:'Orden y grado de y′+y²=x.',r:'Orden 1, grado 1: el cuadrado está en y, no en y′.'},
{w:3,t:'Verificar soluciones',a:'verificar',i:'Para comprobar si una función resuelve una EDO no se resuelve nada: se deriva la candidata, se sustituye y se ve si la igualdad se cumple para todo x.',f:'sustituir y, y′, y′′ en la ecuación y comprobar',p:['Deriva la función candidata.','Sustituye en la ecuación.','Si se cumple idénticamente, es solución.'],e:'y=3e^(2x) en y′=2y: y′=6e^(2x)=2y. Sí es solución.',x:'Creer que y=2x resuelve y′=2y porque «aparece un 2».',q:'¿Es y=e^(−x) solución de y′+y=0?',r:'y′=−e^(−x), así que y′+y=0. Sí.'},
{w:3,t:'EDO separables',a:'separables',i:'Si la ecuación se puede escribir con cada variable de su lado, se integra cada lado y se despeja. Es el método base de media unidad.',f:'dy/dx = g(x)h(y)  ⇒  dy/h(y) = g(x) dx',p:['Separa: y con dy, x con dx.','Integra ambos lados.','Despeja y y aplica la condición inicial.'],e:'y′=3y con y(0)=2: dy/y=3dx, ln|y|=3x+C, y=Ae^(3x) y con el dato A=2.',x:'Aplicar la condición inicial antes de despejar y.',q:'Resuelve y′=y con y(0)=5.',r:'y=5eˣ.'},
{w:3,t:'Crecimiento y decaimiento',a:'crecimiento',i:'Cuando la tasa es proporcional a lo que hay, la solución es exponencial: poblaciones, bacterias en un biorreactor, decaimiento radiactivo.',f:'y′ = ky  ⇒  y = y(0)·e^(kt)',p:['Identifica k y el valor inicial.','Escribe la exponencial.','Evalúa en el tiempo pedido.'],e:'y′=0.1y con y(0)=100: y(10)=100e≈271.83.',x:'Multiplicar como si el crecimiento fuera lineal.',q:'y′=−0.5y con y(0)=80. ¿Cuánto vale y(2)?',r:'80e^(−1)≈29.43.'},
{w:3,t:'Enfriamiento de Newton',a:'enfriamiento',i:'La temperatura se acerca a la del ambiente: lo que decae exponencialmente es la diferencia con el ambiente, no la temperatura misma.',f:'T′ = −k(T−T_amb)  ⇒  T = T_amb + (T₀−T_amb)e^(−kt)',p:['Identifica la temperatura ambiente.','Escribe la diferencia inicial.','Suma el ambiente al final.'],e:'Café a 100 °C en cuarto a 20 °C, k=0.2: T(5)=20+80e^(−1)≈49.43 °C.',x:'Olvidar sumar la temperatura ambiente al final.',q:'Un objeto a 90 °C en ambiente de 30 °C, k=0.1. ¿Temperatura a los 10 min?',r:'30+60e^(−1)≈52.07 °C.'},
{w:3,t:'Factor integrante',a:'factorIntegrante',i:'Para una EDO lineal, multiplicar por μ(x)=e^(∫P dx) convierte el lado izquierdo en la derivada de un producto, y la ecuación se integra de inmediato.',f:'y′+P(x)y=Q(x),  μ(x) = e^(∫P(x)dx),  (μy)′ = μQ',p:['Escribe la ecuación en forma estándar, con y′ sola.','Calcula μ solo con P(x).','Multiplica, integra y despeja y.'],e:'y′+2y=eˣ: μ=e^(2x) y el lado izquierdo se vuelve (e^(2x)y)′.',x:'Calcular μ antes de dividir entre el coeficiente de y′, o usar Q en vez de P.',q:'Factor integrante de y′−y=x.',r:'μ=e^(∫−1 dx)=e^(−x).'},
{w:3,t:'EDO lineales de primer orden',a:'lineal',i:'La solución de una lineal es equilibrio más transitorio: un valor fijo al que se tiende y una exponencial que se apaga. Es la forma de casi todo balance con entrada constante.',f:'y′+ay=b  ⇒  y = b/a + Ce^(−at)',p:['El equilibrio es b/a.','El transitorio decae como e^(−at).','La condición inicial fija C.'],e:'y′+2y=4 con y(0)=0: y=2−2e^(−2x), camino al equilibrio 2.',x:'Responder el equilibrio como si ya se hubiera alcanzado en tiempo finito.',q:'y′+0.5y=10 con y(0)=0. ¿Cuánto vale y(2)?',r:'20(1−e^(−1))≈12.64.'},
{w:3,t:'Modelado: tanque con salmuera',a:'tanque',i:'El balance de sal es entra menos sale. Lo que sale depende de la concentración dentro del tanque, A/V, y por eso la EDO es lineal.',f:'dA/dt = (flujo entra)(conc. entra) − (flujo sale)(A/V)',p:['Escribe cuánto entra por minuto.','Escribe cuánto sale: flujo por A/V.','Resuelve la EDO lineal con el dato inicial.'],e:'Tanque de 100 L, entra salmuera a 2 L/min con 0.5 kg/L y sale igual: A′=1−0.02A, A(t)=50(1−e^(−0.02t)). A los 50 min hay 31.61 kg.',x:'Plantear la salida como constante en vez de proporcional a A.',q:'Si el tanque llega al equilibrio, ¿cuánta sal hay en el ejemplo?',r:'50 kg: la concentración iguala a la de entrada, 0.5 kg/L por 100 L.'},
{w:3,t:'Modelado: balances de masa',a:'balance',i:'En un reactor tanque agitado, acumulación = entrada − salida − consumo por reacción. Dividir entre el volumen da la EDO para la concentración.',f:'dC/dt = (q/V)(Cₑ−C) − kC',p:['Escribe el balance en masa por tiempo.','Divide entre el volumen V.','Identifica la EDO lineal resultante y su equilibrio.'],e:'Con q/V=0.1, k=0.4 y Cₑ=10: C′=1−0.5C, equilibrio en C=2.',x:'Sumar el término de reacción: la reacción consume reactivo, no lo crea.',q:'En el ejemplo, ¿qué pasa si la reacción se apaga (k=0)?',r:'El equilibrio sube a C=Cₑ=10: sin consumo, adentro iguala a la entrada.'},
{w:3,t:'Transformada de Laplace',a:'laplace',i:'Laplace convierte derivadas en multiplicaciones por s: la EDO se vuelve álgebra, se despeja Y(s) y se regresa con la tabla. Ideal con condiciones iniciales y entradas por escalones.',f:'L{y′} = sY(s) − y(0) · L{e^(at)} = 1/(s−a) · L{sen(at)} = a/(s²+a²)',p:['Transforma cada término con la tabla.','Despeja Y(s) y parte en fracciones parciales.','Invierte cada término con la tabla.'],e:'y′+y=1 con y(0)=0: (s+1)Y=1/s, Y=1/s−1/(s+1), así que y=1−e^(−t).',x:'Olvidar el −y(0) al transformar la derivada.',q:'¿Cuánto vale L{e^(3t)}?',r:'1/(s−3).'},
{w:3,t:'Estabilidad y equilibrios',a:'estabilidad',i:'Un equilibrio es estable si las soluciones cercanas se le acercan. Se lee en la línea de fase: el signo de y′ a cada lado dice hacia dónde se mueve la solución.',f:'equilibrio: y′ = 0 · estable si atrae por ambos lados',p:['Iguala y′ a cero para hallar equilibrios.','Revisa el signo de y′ entre equilibrios.','Flechas hacia el equilibrio: estable; alejándose: inestable.'],e:'Logístico y′=y(1−y): equilibrios 0 y 1. Entre ellos y′>0 y arriba de 1, y′<0: el 1 atrae, es estable; el 0 no.',x:'Creer que el equilibrio en 0 es estable porque «ahí no pasa nada».',q:'y′=−2(y−5) con y(0)=0. ¿A qué tiende y?',r:'Al equilibrio estable y=5.'},
];
S.cl=S.cl||{};
const CLALIAS={'Diferencia de cuadrados':'Factorización y simplificación','Interpretación geométrica':'Rectas tangentes y normales','Velocidad instantánea':'Tasas relacionadas','Pendiente de la recta tangente':'Rectas tangentes y normales','Aplicaciones físicas':'Acumulación en ingeniería química','Sustitución':'Sustitución (cambio de variable)','Área geométrica vs área neta':'Integral definida','Integrales exponenciales':'Integrales inmediatas','Área bajo una curva':'Integral definida','Concepto de antiderivada':'Integrales inmediatas','Regla de la potencia':'Integrales inmediatas','Integrales trigonométricas básicas':'Integrales inmediatas','Linealidad':'Integrales inmediatas','Integrales definidas':'Integral definida','Acumulación de cantidades':'Acumulación en ingeniería química','Aplicaciones en ingeniería química':'Acumulación en ingeniería química'};
const clKey=c=>c.w+'|'+c.t;
const clIdx=(w,t)=>CLASES.findIndex(c=>c.w===w&&c.t===(CLALIAS[t]||t));
const clTp=i=>clIdx(TP[i][1],TP[i][0]);
let CLW=-1;
function clases(w){CLW=w===undefined?-1:w;const seen=CLASES.filter(c=>S.cl[clKey(c)]).length;
 const secs=WORLDS.map((wd,wi)=>({wd,wi})).filter(({wi})=>CLW<0||CLW===wi).map(({wd,wi})=>{
  const cs=CLASES.map((c,i)=>[c,i]).filter(([c])=>c.w===wi),sn=cs.filter(([c])=>S.cl[clKey(c)]).length;
  return `<div class="pn"><h2>Mundo ${wi+1}: ${wd.n}</h2><p class="tag">${sn}/${cs.length} clases vistas</p><div class="clgrid">${cs.map(([c,i])=>`<div class="clcard"><b>${c.t}</b>${S.cl[clKey(c)]?' <span class="tag">✔ vista</span>':''}<br><button class="btn sm" onclick="clase(${i})">Abrir clase</button></div>`).join('')}</div></div>`}).join('');
 view(`<div class="pn"><h1>Clases ilustradas</h1><p>${seen}/${CLASES.length} vistas. Sin conexión, a tu ritmo.</p>
 <button class="btn ${CLW<0?'':'gh'}" onclick="clases()">Todas</button>${WORLDS.map((wd,wi)=>`<button class="btn ${CLW===wi?'':'gh'}" onclick="clases(${wi})">${wi===3?'MAPIQ':wd.n}</button>`).join('')}</div>${secs}`);
 say(0,'h','Elige un tema, José. La de derivadas parciales es clave para MAPIQ.')}
function clHTML(c){return `${clSvg(ART[c.a](),'Ilustración: '+c.t)}
 <p>${fm(c.i)}</p><p class="formula">${fm(c.f)}</p>
 <h3>Cómo se hace</h3><ol class="pasos">${c.p.map(s=>`<li>${fm(s)}</li>`).join('')}</ol>
 <h3>Ejemplo</h3><p>${fm(c.e)}</p>
 <p class="bad"><b>Error típico:</b> ${fm(c.x)}</p>
 <h3>Mini reto</h3><p>${fm(c.q)}</p><button class="btn alt" onclick="this.nextElementSibling.hidden=false;this.remove()">Ver respuesta</button><p class="ok" hidden>${fm(c.r)}</p>`}
function clase(i){const c=CLASES[i];if(!c)return clases();S.cl[clKey(c)]=1;save();
 const tp=TP.findIndex(([t,w])=>w===c.w&&t===c.t),ex=EX.filter(e=>e.w===c.w&&(e.top===c.t||CLALIAS[e.top]===c.t));
 const nx=(i+1)%CLASES.length;
 view(`<div class="pn pop"><div class="tag">Mundo ${c.w+1}: ${WORLDS[c.w].n} · Clase ${i+1}/${CLASES.length}</div>
 <h2 style="margin-top:10px">${c.t}</h2>${clHTML(c)}
 <div style="margin-top:14px">${ex.length?`<button class="btn" onclick="startRun(shuf(EX.filter(e=>e.w===${c.w}&&(e.top==='${c.t}'||CLALIAS[e.top]==='${c.t}'))),{mode:'practice'})">Practicar (${ex.length})</button>`:''}
 ${tp>=0?`<button class="btn alt" onclick="lesson(${tp})">Clase con Edith</button><button class="btn gh" onclick="aiMode(${tp})">Problemas IA</button>`:''}
 <button class="btn gh" onclick="clase(${nx})">Siguiente: ${CLASES[nx].t}</button>
 <button class="btn gh" onclick="clases(${c.w})">Todas las clases</button></div></div>`);
 document.getElementById('v').scrollIntoView();say(0,'n','Lee la ilustración primero, José: ahí está la idea.')}
function claseTP(i){const j=clTp(i);if(j>=0)clase(j);else lesson(i)}
function claseEjercicio(){if(!P)return;const e=P.q[P.i],j=clIdx(e.w,e.top);if(j<0)return;const c=CLASES[j];
 S.cl[clKey(c)]=1;save();const d=document.createElement('div');d.id='clov';
 d.innerHTML=`<div class="pn"><div class="tag">Explicación · ${WORLDS[c.w].n}</div><h2 style="margin-top:10px">${c.t}</h2>${clHTML(c)}<div style="margin-top:14px"><button class="btn" onclick="document.getElementById('clov').remove()">Volver al ejercicio</button></div></div>`;
 document.body.append(d);d.scrollTop=0}
