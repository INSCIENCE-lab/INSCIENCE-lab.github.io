import {emission} from './molecular-data.js?v=1';
import {drawPrism} from './prism-preview.js?v=1';
const {sin,cos,PI,exp,sqrt,hypot,pow,abs}=Math;
const tau=2*PI, W=420,H=200, ice='#68edff', hot='#ff7954', gold='#ffc968', violet='#c098ff';
function stop(g,colors){
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
  return g;
}
function gradient(c,a,b,colors){return stop(c.createLinearGradient(...a,...b),colors)}
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function disc(c,x,y,r,color){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill();
}
function oval(c,x,y,w,h,color,width=1,fill){
  c.beginPath();c.ellipse(x,y,w,h,0,0,tau);
  if(fill){c.fillStyle=fill;c.fill()}
  if(width){c.lineWidth=width;c.strokeStyle=color;c.stroke()}
}
function glow(c,x,y,r,color){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
  rect(c,x-r,y-r,r*2,r*2,g);
}
function sphere(c,x,y,r,tint){
  disc(c,x,y,r,stop(c.createRadialGradient(x-r*.32,y-r*.45,0,x,y,r),['#ffffff',tint,'#11142a']));
  oval(c,x,y,r,r,tint+'99',.75);
}
function line(c,pts,color,width=1,fill){
  c.beginPath();c.moveTo(...pts[0]);
  for(let j=1;j<pts.length;j++)c.lineTo(...pts[j]);
  if(fill){c.fillStyle=fill;c.fill()}
  if(width){c.lineWidth=width;c.strokeStyle=color;c.stroke()}
}
function luminous(c,pts,color,w=1.6){
  line(c,pts,color+'1a',w*5);line(c,pts,color+'35',w*2.2);line(c,pts,color,w);
}
function light(c,x,y,color,r=2.7){
  glow(c,x,y,r*5,color+'9a');disc(c,x,y,r,color);disc(c,x,y,r*.5,'#fff');
}
function field(c,t) {
  const cycle=t*tau/4.8;
  // Two perpendicular transverse axes in an oblique projection.
  const base=x=>[x,113-x*.06];
  line(c,[base(0),base(420)],'#c6e4ff85');
  for(const [u,v,color] of [[-37,22,hot],[0,-63,ice]]) {
    const points=[];
    for(let x=-40;x<=460;x+=2) {
      const a=sin(x*tau/164-cycle),[px,py]=base(x),q=[px+a*u,py+a*v];
      points.push(q);
      if(x%8===0)line(c,[[px,py],q],color+'84',1.1);
    }
    line(c,[...points,base(460),base(-40)],null,0,color+'19');
    luminous(c,points,color,1.7);
    for(let j=-1;j<4;j++){
      const x=164*(j+.25+cycle/tau%1),q=base(x);
      light(c,q[0]+u,q[1]+v,color,2.65);
    }
  }
  line(c,[[383,85],[393,89.4],[384,95]],'#e9fbff',1.7);
}
// Cache the two coherent spherical wave phases. Their sum vanishes on the nodal lines.
function doubleSlit() {
  const d=54,lambda=12.4,x0=84,x1=356,scale=tau/lambda;
  const layer=document.createElement('canvas');layer.width=x1-x0;layer.height=H;
  const ctx=layer.getContext('2d'),frame=ctx.createImageData(layer.width,H);
  const terms=[];
  for(let y=0;y<H;y++)for(let x=0;x<layer.width;x++){
    const a=hypot(x,y-100-d/2),b=hypot(x,y-100+d/2);
    const amp=cos((a-b)*scale/2),phase=(a+b)*scale/2;
    terms.push(amp*amp,Math.sign(amp)*cos(phase),Math.sign(amp)*sin(phase));
  }
  const data=Float32Array.from(terms);
  return (c,t)=>{
    const phase=t*tau/1.35,co=cos(phase),si=sin(phase);
    for(let k=0,m=0;k<data.length;k+=3,m+=4){
      const a=data[k],u=.5+.5*(co*data[k+1]+si*data[k+2]),v=a*(.17+.83*u*u*u*u);
      frame.data[m]=44+v*94;frame.data[m+1]=140+v*100;frame.data[m+2]=255;frame.data[m+3]=v*200;
    }
    ctx.putImageData(frame,0,0);c.drawImage(layer,x0,0);
    for(let i=0;i<8;i++){
      const x=x0-lambda*(i+1-(t/1.35)%1);
      line(c,[[x,6],[x,194]],'#63e4ff94',1.3);
    }
    for(const [y,h] of [[0,69],[77,46],[131,69]])rect(c,x0-3,y,6,h,'#c2d6ee');
    for(const y of [73,127])light(c,x0,y,ice,3);
    rect(c,x1,0,2,H,'#85bdfd87');
    for(let y=0;y<H;y++){
      const delta=hypot(x1-x0,y-73)-hypot(x1-x0,y-127);
      const I=cos(PI*delta/lambda)**2;
      c.globalAlpha=I;rect(c,x1+10,y,30,1,'#7beaff');
      if(y%3===0)glow(c,x1+25,y,18,'#4faeff65');
    }
    c.globalAlpha=1;
  };
}
function diffraction(c,t) {
  // Circular aperture. Its first dark ring scales inversely with the diameter.
  const aperture=25+10*sin(t*.92),unit=525/aperture;
  const beam=gradient(c,[0,100],[135,100],['#ff863a04','#ff673467']);
  rect(c,0,100-aperture,110,aperture*2,beam);
  for(let i=-2;i<=2;i++) {
    const y=100+i*aperture*.46;
    line(c,[[0,y],[110,y]],'#ffad6988');
    light(c,(t*43+45-i*3)%109,y,gold,1.6);
  }
  const rim=gradient(c,[80,40],[145,148],['#b5d1f4','#273a60','#92acc9']);
  oval(c,110,100,30,75,rim,2,'#1d2842cc');
  oval(c,110,100,aperture*.4,aperture,'#ffe3b4',1.4,'#ed5e2a');
  glow(c,111,100,aperture*1.6,'#ff8e49ee');
  for(const sign of [-1,1])line(c,[[111,100],[211,100+sign*unit*1.4]],'#ff9954aa',1);
  for(let n=0;n<6;n++){
    const r=12+((t*26+n*17)%102);
    c.beginPath();c.arc(110,100,r,-unit/66,unit/66);c.strokeStyle='#ff935c89';c.stroke();
  }
  const x=311;
  glow(c,x,100,100,'#f65d302f');
  const rings=[1.34,2.20,3.03,3.86,4.69,5.51,6.33];
  rings.forEach((r,j)=>{
    const a=.87/(1+j*.65);
    c.globalAlpha=a*.22;oval(c,x,100,r*unit,r*unit,hot,unit*.5);
    c.globalAlpha=a;oval(c,x,100,r*unit,r*unit,'#ffab6a',unit*.16);
  });
  c.globalAlpha=1;
  disc(c,x,100,unit,stop(c.createRadialGradient(x,100,0,x,100,unit),['#fffce6','#ffd282','#ff6026c4','#ff622000']));
}
function polarizers(c,t){
  const angle=PI/4+.68*sin(.98*t);
  let I=1;
  for(let j=0;j<4;j++){
    if(j===1)I=.5;
    if(j===2)I*=cos(angle)**2;
    if(j===3)I*=sin(angle)**2;
    const x=[0,80,210,340,420];
    c.globalAlpha=sqrt(I);
    rect(c,x[j],93,x[j+1]-x[j],14,'#5df0fe35');
    luminous(c,[[x[j],100],[x[j+1],100]],ice,2.7);
    for(let m=0;m<6;m++){
      const px=(t*84+m*70)%420;
      if(px>x[j]&&px<x[j+1])light(c,px,100,'#ffffff',2);
    }
    c.globalAlpha=1;
  }
  [0,angle,PI/2].forEach((a,k)=>{
    const x=80+k*130,col=k===1?gold:ice;
    oval(c,x-5,100,33,75,'#6e90b4',2,'#0d253b5d');
    oval(c,x,100,33,75,col,1.5,gradient(c,[x-33,100],[x+33,100],[col+'61',col+'0a',col+'47']));
    c.save();c.translate(x,100);c.scale(33/75,1);c.rotate(a);
    for(let j=-6;j<=6;j++){
      const y=sqrt(74*74-(10*j)**2);
      line(c,[[10*j,-y],[10*j,y]],j===0?'#ffffff':col+'6c',j===0?3:1.25);
    }
    c.restore();light(c,x+33*sin(a),100-75*cos(a),col,2.9);
  });
}
function packet(c,x,y,col,angle=0){
  const points=[];
  for(let j=-30;j<=30;j++){
    const a=sin(j*.56)*exp(-j*j/260)*9;
    points.push([x+cos(angle)*j-sin(angle)*a,y+sin(angle)*j+cos(angle)*a]);
  }
  luminous(c,points,col,1.55);
}
function photoelectric(c,t){
  const metal=gradient(c,[145,100],[159,100],['#315083','#5a769c','#badbf7','#f1fcff']);
  rect(c,145,25,14,150,metal);
  rect(c,364,25,13,150,gradient(c,[364,100],[377,100],['#ffeebd','#e2a261','#633c39']));
  for(let j=0;j<5;j++){
    const y=43+j*28,p=(t*.31+j*.41)%1;
    line(c,[[169,y],[354,y]],'#34547166',.8);
    if(p<.44)packet(c,15+129*p/.44,y,violet);
    else{
      const q=(p-.44)/.56,x=159+204*(.65*q+.35*q*q);
      glow(c,159,y,26,'#b390ff'+Math.round(240*exp(-q*9)).toString(16).padStart(2,'0'));
      line(c,[[Math.max(161,x-39),y],[x,y]],gradient(c,[x-39,y],[x,y],['#43e4ff00',ice]),2);
      light(c,x,y,ice,4);
      if(q>.8)glow(c,362,y,20,'#ffb954a4');
    }
  }
  for(const [x,color] of [[151,ice],[370,gold]]){
    glow(c,x,100,90,color+'1a');
    for(const y of [25,175])disc(c,x,y,2.6,'#ffffff');
  }
}
function atom(c,t){
  // Schematic energy levels and a single emission, without a classical electron orbit.
  const p=(.36+t/4.2)%1;
  const levels=[155,79,40],x=121;
  levels.forEach((y,j)=>{
    line(c,[[39,y],[204,y]],['#49689c','#61f3fb','#c8b6ff'][j],2);
    for(const u of [39,204])disc(c,u,y,2.6,'#a7b7d9');
  });
  glow(c,x,60,87,'#4857dd4a');
  line(c,[[x,47],[x,70]],gold,2);line(c,[[x-4,64],[x,70],[x+4,64]],gold,2);
  light(c,x,p<.24?40:79,ice,5);
  if(p>=.24){
    const q=(p-.24)/.76;
    glow(c,x,79,40,'#ff6649'+Math.round(230*exp(-10*q)).toString(16).padStart(2,'0'));
    packet(c,x+34+296*q,79,'#ff594b');
  }
  const bands=[['#9751ff',246],['#6954ff',258],['#3ccfff',289],['#ff5244',381]];
  rect(c,222,122,185,50,'#030918');
  for(const [col,X] of bands){
    rect(c,X-1.3,122,2.6,50,col);
    rect(c,X-7,122,14,50,gradient(c,[X-7,122],[X+7,122],[col+'00',col+'9f',col+'00']));
    if(X===381)glow(c,X,145,33,'#ff54364f');
  }
}
function molecule(c,t){
  // Excite a cuvette of fluorescein in ethanol. Trace the measured spectrum.
  const pulse=(t*.36+.28)%1,beam=pulse*365;
  const light=Math.exp(-((beam-139)**2)/2200);
  const glass=gradient(c,[101,0],[189,0],['#bfeaff55','#bde8ff10','#bde8ff0d','#d9fffa66']);
  glow(c,145,113,92,'#12e89938');
  rect(c,101,34,88,136,glass);
  rect(c,106,65,78,99,gradient(c,[105,60],[186,163],['#94ffc53a','#0ff48a52','#056949b3']));
  for(const y of [34,65,166])oval(c,145,y,43,6,y===65?'#8bffd4':'#d8fbff99',1.5,y===65?'#14ef815c':'#a9e3ff25');
  for(const x of [101,189])rect(c,x,34,1.5,132,'#e4fcff99');
  rect(c,10,100,159,14,gradient(c,[0,100],[0,114],['#9265ff00','#9967ffb5','#9265ff00']));
  rect(c,10,106,159,2,gradient(c,[8,0],[169,0],['#b79bff','#f9deff','#c196ff00']));
  if(beam<163)glow(c,beam,107,20,'#c4aaff');
  c.globalCompositeOperation='lighter';
  glow(c,131,107,44+light*24,'#28ed8199');
  for(let i=0;i<32;i++){
    const a=i*2.39996,r=(i*4.7+t*29)%62;
    const x=137+r*cos(a),y=107+r*sin(a);
    c.globalAlpha=(1-r/62)*.9;
    glow(c,x,y,6,'#5bff9b');disc(c,x,y,1.6,'#b0ffd4');
  }
  c.globalAlpha=1;c.globalCompositeOperation='source-over';
  const X=x=>225+173*(x-435)/315,Y=y=>152-99*y;
  const color=c.createLinearGradient(225,0,398,0);
  for(const [l,col] of [[435,'#8f79fc'],[470,'#77d6ff'],[515.5,'#44ffa0'],[572,'#f6f872'],[670,'#ff8060'],[750,'#db5792']])color.addColorStop((l-435)/315,col);
  rect(c,224,153,175,1,'#b2d5ed88');
  c.beginPath();emission.forEach(([x,y])=>c.lineTo(X(x),Y(y)));
  c.strokeStyle=color;c.lineWidth=2.4;c.stroke();
  c.lineTo(398,152);c.lineTo(225,152);c.closePath();c.globalAlpha=.17;c.fillStyle=color;c.fill();c.globalAlpha=1;
  const [x,y]=emission[Math.floor(((t*.21+.24)%1)*emission.length)];
  glow(c,X(x),Y(y),12,'#abffe7cc');disc(c,X(x),Y(y),2.5,'#fff');
}
function atmosphere(c,t){
  // A limb view from space. The sun passes behind the opaque planet.
  const y=101+43*sin(t*.52),x=251+30*sin(t*.26),a=(y-58)/86;
  const horizon=127;
  glow(c,x,y,144,'#ff8c573b');
  glow(c,x,y,92,'#ff9555cd');
  glow(c,x,y,48,'#ffd67bee');
  disc(c,x,y,17,'#fff1cf');
  const R=442;
  const g=c.createRadialGradient(210,horizon+R,R-12,210,horizon+R,R+65);
  stop(g,['#ff8c54','#ffcc7d','#7cc9ff91','#286ce547','#3476ea17','#3774e900']);
  rect(c,0,0,W,H,g);
  const planet=gradient(c,[0,horizon],[0,H],['#e19f6e','#485373','#162f52','#08152b','#080d1b']);
  disc(c,210,horizon+R,R,planet);
  c.save();c.clip();
  for(let j=0;j<48;j++){
    const u=(j*117.76+t*2)%500-45,z=137+(j*19.27)%62;
    oval(c,u,z,13+13*sin(j*7),1.8,'',0,'#b8dcff14');
  }
  glow(c,x,horizon,93,'#ffc581'+Math.round(167-95*a).toString(16));
  c.restore();
  oval(c,210,horizon+R,R,R,'#ffdc9fef',1.55);
}
function blackbody(c,t){
  const f=.5+.5*sin(.69*t),temp=3200+6600*f;
  const tint='rgb(255,'+Math.round(136+108*f)+','+Math.round(56+198*f)+')';
  const x=102,y=98,r=62;
  c.save();c.translate(x,y);c.rotate(t*.023);
  c.globalAlpha=1-f;glow(c,0,0,122,'#ff7c3560');
  c.globalAlpha=f;glow(c,0,0,122,'#649cef60');
  for(let j=0;j<168;j++){
    const a=j*2.4,k=r+3+sin(j*7+t*.9)**6*17;
    c.globalAlpha=.17+.16*sin(j*11+t);
    line(c,[[r*.98*cos(a),r*.98*sin(a)],[k*cos(a+.025),k*sin(a+.025)]],tint,1.4);
  }
  c.globalAlpha=1;
  const limb=stop(c.createRadialGradient(-12,-16,1,0,0,r),[tint,tint,`rgb(${254-93*f},${101+102*f},${33+218*f})`]);
  disc(c,0,0,r,limb);c.clip();
  for(let j=0;j<780;j++){
    const u=j*2.4,v=r*sqrt(j/780);
    disc(c,v*cos(u),v*sin(u),.6+1.6*(.5+.5*sin(j+t*.8)),j%2?'#f951141c':'#ffffff39');
  }
  c.restore();
  const x0=194,base=157,w=207;
  const X=nm=>x0+nm*w/1800;
  const spec=gradient(c,[X(380),0],[X(780),0],['#9841fa','#305bff','#2fcffc','#57ed8d','#ffe74d','#ff9442','#fe4139']);
  const peak=2897772/temp, curve=[];
  const B=nm=>pow(peak/nm,5)*Math.expm1(4.9651)/Math.expm1(4.9651*peak/nm);
  rect(c,X(380),27,X(780)-X(380),base-27,'#58628c21');
  rect(c,X(380),base+6,X(780)-X(380),5,spec);
  line(c,[[x0,23],[x0,base],[407,base]],'#59728b',1);
  for(let nm=2;nm<=1800;nm+=9)curve.push([X(nm),base-111*B(nm)]);
  line(c,[...curve,[X(1800),base],[x0,base]],null,0,gradient(c,[0,42],[0,base],['#ff996055','#ff926100']));
  luminous(c,curve,gold);
  light(c,X(peak),base-111,'#ffedb5',3);
}
function sunset(c,t){
  const p=(.28+t/15)%1, x=132+150*p,y=61+111*p;
  const lightness=Math.max(0,(1-p)*1.4);
  rect(c,0,0,W,H,gradient(c,[0,0],[0,150],['#141740','#5a497e','#df6475','#ffad6a']));
  glow(c,x,y,140,'#ff8f41c5');glow(c,x,y,56,'#ffdb74c9');
  disc(c,x,y,26,'#ffebaf');
  rect(c,0,134,W,H,gradient(c,[0,134],[0,200],['#f48b6f','#764863','#362e55']));
  for(let j=0;j<64;j++){
    const u=x+sin(9*j+sin(t+j))*j*.67;
    rect(c,u,134+j,3+j*.23,1.2,j%2?'#fff5b6a1':'#ffba80ae');
  }
  for(let j=0;j<3;j++){
    const ridge=[];
    for(let u=-3;u<=425;u+=3){
      const z=j===0?124+8*sin(u*.04)+5*cos(u*.013)+1.4*sin(u*.19):
        152+51*j-abs(u-215)*.38+6*sin(u*.055+j)+1.6*sin(u*.34);
      ridge.push([u,z]);
    }
    line(c,[...ridge,[425,j===0?135:203],[-3,j===0?135:203]],null,0,['#6d405a','#332845','#13182e'][j]);
  }
  c.globalAlpha=Math.min(1,Math.max(0,1-lightness));
  rect(c,0,0,W,H,'#0e164acc');
  c.globalAlpha=1;
  if(p>.9||p<.08){c.globalAlpha=p>.9?(p-.9)*10:1-p/.08;rect(c,0,0,W,H,'#13182e');c.globalAlpha=1}
}
const scenes={wave:field,refraction:drawPrism,polarization:polarizers,diffraction,photoelectric,atom,molecule,sky:atmosphere,blackbody,sunset};
const labels={
 uk:['Призупинити анімації','Відтворити анімації'],
 en:['Pause animations','Play animations'],
 it:['Pausa animazioni','Riproduci animazioni'],
 es:['Pausar animaciones','Reproducir animaciones']
};
let explicit;
export function mountPreviews(catalogue){
  const cards=catalogue.querySelectorAll('.cardart[data-scene]');
  const lang=document.documentElement.lang;
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const button=document.createElement('button');
  button.type='button';button.className='preview-toggle';button.dataset.brandManaged='';
  const bar=catalogue.querySelector('.groupbar');
  const row=document.createElement('div');row.className='preview-controls';
  bar.before(row);row.append(bar,button);
  let playing=false,frame=0,last=0;
  const items=new Map();
  for(const box of cards){
    const id=box.dataset.scene,draw=id==='interference'?doubleSlit():scenes[id];
    if(!draw)continue;
    const canvas=document.createElement('canvas');canvas.width=840;canvas.height=400;
    const c=canvas.getContext('2d');
    if(!c)continue;
    c.scale(2,2);box.replaceChildren(canvas);
    const item={elapsed:0,visible:false,paint(){
      c.save();
      rect(c,0,0,W,H,gradient(c,[0,0],[420,200],['#0c1224','#111c33','#080e1c']));
      if(id==='sky'||id==='atom'||id==='blackbody'){
        for(let i=0;i<96;i++)disc(c,(i*131.63)%420,(i*67.22)%200,.33+(i%4)*.18,'#b1defa63');
      }
      draw(c,item.elapsed);c.restore();
    }};
    items.set(canvas,item);item.paint();
  }
  function schedule(){
    if(!playing||document.hidden||![...items.values()].some(item=>item.visible)){
      cancelAnimationFrame(frame);frame=last=0;return;
    }
    if(!frame)frame=requestAnimationFrame(tick);
  }
  function tick(now){
    frame=0;
    if(!last||now-last>=32){
      for(const item of items.values())if(item.visible){
        item.elapsed+=last?Math.min(80,now-last)/1000:0;
        item.paint();
      }
      last=now;
    }
    schedule();
  }
  function sync(){
    playing=explicit??!media.matches;
    button.textContent=(labels[lang]||labels.uk)[playing?0:1];
    button.dataset.icon=playing?'pause':'play';
    schedule();
  }
  const observer=new IntersectionObserver(entries=>{
    for(const e of entries)items.get(e.target).visible=e.isIntersecting;
    schedule();
  });
  for(const el of items.keys())observer.observe(el);
  button.onclick=()=>{explicit=!playing;sync()};
  document.addEventListener('visibilitychange',schedule);
  media.addEventListener('change',sync);sync();
  return ()=>{playing=false;observer.disconnect();cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',schedule);media.removeEventListener('change',sync)};
}
