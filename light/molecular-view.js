import {tr,num,unit,nm,dye,bandTitle,lineTitle} from './molecular-text.js?v=1';
import {peak,excitation} from './molecular-data.js?v=1';
const isDye=p=>p.transition==='fluorescence';
export const chartTitle=p=>isDye(p)?bandTitle:lineTitle;
const wavelength=tr('Довжина хвилі','Wavelength','Lunghezza d’onda','Longitud de onda');
const absorbed=tr('Поглинання','Absorption','Assorbimento','Absorción');
const emitted=tr('Випромінювання','Emission','Emissione','Emisión');
const transfer=tr('Рух частинок','Particle motion','Moto delle particelle','Movimiento de partículas');
const peakLabel=tr('Максимум смуги','Band maximum','Massimo della banda','Máximo de la banda');
const photon=(x)=>num(x)+' '+unit;
const wave=(x)=>num(x,1)+' '+nm;

export function workedMolecule(p,q){
 if(isDye(p))return '<strong>'+dye+'</strong><br>'+
  absorbed+' · '+wave(excitation)+' → '+photon(q.inE)+'<br>'+
  peakLabel+' · '+wave(q.lambda)+' → '+photon(q.outE)+'<br>'+
  'ΔE ≈ ('+num(q.inE)+' − '+num(q.outE)+') '+unit+' ≈ <strong>'+photon(q.loss)+'</strong>';
 const rot=p.transition==='rotation',el=p.transition==='electronic';
 const states=el?'X (v = 0, J = '+(p.J-1)+') → A (v = '+p.v+', J = '+p.J+')':
  rot?'J = '+p.J+' → '+(p.J-1):'(v = 1, J = '+p.J+') → (v = 0, J = '+(p.J-1)+')';
 return '<strong>¹²C¹⁶O · '+(el?absorbed:emitted)+'</strong><br>'+states+
 '<br>ΔE ≈ '+num(q.de,rot?7:4)+' '+unit+'<br>λ ≈ <strong>'+num(q.lambda,2)+' '+nm+'</strong>'+
 (rot?' · '+num(299792458/q.lambda,4)+' '+tr('ГГц','GHz','GHz','GHz'):'');
}
export function moleculeChart(p,lines){
 if(isDye(p))return {pts:lines,marker:[peak,1],measured:true,
  xlabel:wavelength+', '+nm,ylabel:tr('Відносна інтенсивність','Relative intensity','Intensità relativa','Intensidad relativa')};
 const rot=p.transition==='rotation',vib=p.transition==='vibration';
 const scale=rot?1e6:vib?1e3:1;
 const label=rot?tr('мм','mm','mm','mm'):vib?tr('мкм','μm','μm','μm'):nm;
 const pts=lines.map(([l,y])=>[l/scale,y]);
 return {pts,sticks:true,marker:pts.find(x=>x[1]===1),fixedY:[0,1],
  xlabel:wavelength+', '+label,ylabel:tr('Вибрану лінію виділено','Selected line highlighted','Riga selezionata in evidenza','Línea elegida resaltada')};
}

export function drawDye(c,w,h,p,t,q){
 c.save();
 const cx=w/2,levels=p.view==='levels',r=Math.min(w/2-18,262);
 const violet='#b2a0ff',green='#8ff1a3',amber='#ffc476';
 const state=t<1.5?0:t<3?1:2,shade=[violet,amber,green][state];
 function label(str,x,y,col='#fff',size=14,max=w-32){
  c.font=size+'px NAMU, sans-serif';c.fillStyle=col;c.textAlign='center';
  c.fillText(str,x,y,max);
 }
 function segment(x,y,X,Y,color,l=2,arrow=false){
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=l;c.strokeStyle=color;c.stroke();
  if(arrow){
   const a=Math.atan2(Y-y,X-x);
   c.beginPath();c.moveTo(X,Y);
   for(const b of [a-.48,a+.48])c.lineTo(X-9*Math.cos(b),Y-9*Math.sin(b));
   c.fillStyle=color;c.fill();
  }
 }
 const glow=(x,y,r,colour)=>{
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,colour);g.addColorStop(1,colour.slice(0,7)+'00');
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
 };
 label(dye,cx,58,'#fff',w>500?21:17);
 label([absorbed,transfer,emitted][state]+'  ·  '+photon([q.inE,q.loss,q.outE][state]),cx,86,shade,16);
 const top=118,bottom=h-88,y=(top+bottom)/2;
 if(!levels){
  // A cell of dye. The wave marks one event, the glow represents the ensemble.
  const a=Math.min(r*.36,(bottom-top)*.41),b=a*1.01;
  const glass=c.createLinearGradient(cx-a,0,cx+a,0);
  for(const [x,col] of [[0,'#d9fff960'],[.08,'#bcf2ff15'],[.8,'#a4dfff09'],[1,'#b9ffff50']])glass.addColorStop(x,col);
  c.fillStyle=glass;c.fillRect(cx-a,y-b,2*a,2*b);
  c.strokeStyle='#d2f6fa99';c.lineWidth=1.4;c.strokeRect(cx-a,y-b,2*a,2*b);
  c.fillStyle='#a7efa81a';c.fillRect(cx-a+3,y-b*.6,2*a-6,b*1.6-4);
  segment(cx-a+3,y-b*.6,cx+a-3,y-b*.6,'#b8f3c1a8',1);
  const source=cx-r,end=cx+r;
  segment(source,y,cx,y,'#a18cff64',3);
  segment(cx,y,end,y+0.37*a,'#9af8b65c',1.8);
  const strength=t<1.5?.11:t<3?.35:.85;
  c.globalAlpha=strength;
  for(let i=-3;i<=3;i++)glow(cx+i*a*.23,y,a*.46,'#69f99584');
  c.globalAlpha=1;
  if(state===1){
   for(let k=0;k<5;k++){
    const angle=k*2.4,dist=a*(.18+.55*(t-1.5)/1.5);
    glow(cx+Math.cos(angle)*dist,y+Math.sin(angle)*dist,9,'#ffc56fe6');
   }
  }else{
   const out=state===2,progress=out?Math.min(1,(t-3)/3.65):t/1.5;
   const x=out?cx+(end-cx-15)*progress:source+15+(cx-source-15)*progress;
   const py=y+(out?.37*a*progress:0);
   glow(x,py,24,shade+'80');c.beginPath();
   for(let i=-17;i<=17;i++){
    const z=py+Math.sin(i/(out?2.85:2.35))*9*Math.exp(-i*i/180);
    if(i===-17)c.moveTo(x+i,z);else c.lineTo(x+i,z);
   }
   c.strokeStyle=shade;c.lineWidth=2.6;c.stroke();
  }
  segment(source+1,y+32,cx-a-8,y+32,violet,1.6,true);
  segment(cx+a+8,y+.37*a+32,end-1,y+.37*a+32,green,1.6,true);
 }else{
  // Total energy budget for one fluorescent cycle, not a diagram of vibrational sublevels.
  const mid=top+(bottom-top)*q.loss/q.inE;
  const xs=[cx-r*.67,cx,cx+r*.67];
  for(const [yy,col] of [[top,violet],[mid,amber],[bottom,green]])segment(cx-r,yy,cx+r,yy,col,1.5);
  const a=[bottom,top,mid],b=[top,mid,bottom];
  for(let i=0;i<3;i++)segment(xs[i],a[i],xs[i],b[i],[violet,amber,green][i],state===i?3.6:1.6,true);
  const k=Math.min(1,state===2?(t-3)/1.6:(t-state*1.5)/1.5);
  const yy=a[state]+(b[state]-a[state])*k;
  glow(xs[state],yy,20,shade+'99');
  c.fillStyle='#fff';c.beginPath();c.arc(xs[state],yy,4,0,Math.PI*2);c.fill();
  label(photon(q.inE),xs[0],top-9,violet,13,r*.6);
  label(photon(q.loss),cx,mid+22,amber,13,r*.61);
  label(photon(q.outE),xs[2],mid-8,green,13,r*.59);
 }
 const gap=Math.min(r*.54,137);
 label(absorbed,cx-gap,h-46,violet,14,gap*1.7);
 label(emitted,cx+gap,h-46,green,14,gap*1.7);
 label(wave(excitation),cx-gap,h-20,violet,18,gap*1.7);
 label(wave(peak),cx+gap,h-20,green,18,gap*1.7);
 c.restore();
}
