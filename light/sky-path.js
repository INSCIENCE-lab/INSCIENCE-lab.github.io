// A two-dimensional meridian through the observer. Use km for all ray tests,
// then stretch the vertical coordinate in the teaching illustration.
const D=Math.PI/180,R=6371,top=100,level=22;
const colours=['#ab83ff','#539fff','#95e493','#ffb43c','#ff674f'];
const bands=[400,450,550,600,650];
const polar=(angle,h)=>[(R+h)*Math.sin(angle),(R+h)*Math.cos(angle)];
const add=(p,v,k)=>[p[0]+v[0]*k,p[1]+v[1]*k];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
export function geometry(tilt,position){
 const o=polar(position*D,0),p=polar(position*D,level),s=[-Math.cos(tilt*D),Math.sin(tilt*D)];
 const visible=x=>dot(x,s)>=0||Math.abs(x[0]*s[1]-x[1]*s[0])>=R-1e-9;
 return {o,p,s,lit:visible(p),direct:visible(o),elevation:tilt-position};
}
export function mountPath(root,w,nf){
 const L=w.labels;
 const rows=bands.map((nm,i)=>'<button type="button" data-band="'+nm+'"><span>'+nm+' '+L[26]+'</span><i><b style="width:'+100*(400/nm)**4+'%;background:'+colours[i]+'"></b></i><span>'+nf((650/nm)**4)+'×</span></button>').join('');
 const control=(id,i,min,max,value,unit)=>'<label for="'+id+'">'+L[i]+'<output></output><input id="'+id+'" type="range" min="'+min+'" max="'+max+'" value="'+value+'" step="1" data-unit="'+unit+'"></label>';
 root.innerHTML='<h3>'+L[0]+'</h3><p>'+L[1]+'</p><div class="rayFigure"><div class="rayTop"><button type="button" id="rayRun"></button><button type="button" data-angle="7">'+L[11]+'</button><button type="button" data-angle="-3">'+L[10]+'</button></div><canvas role="img"></canvas><div class="rayLegend"><span>'+L[28]+'</span><span>'+L[29]+'</span><span>'+L[5]+'</span><span id="rayShadow">'+L[20]+'</span></div><div class="rayData"><span>'+L[12]+' <b id="rayHeight"></b></span><span>'+L[13]+' <b id="rayPower"></b></span></div><p id="rayResult" aria-live="polite"></p></div><div class="rayInputs">'+control('raySun',2,-7,22,7,'°')+control('rayPosition',3,-4,4,0,'°')+control('rayWave',4,400,700,450,' '+L[26])+'</div><div class="rayBars" role="group" aria-label="'+L[18]+'">'+rows+'</div><p class="rayFoot">'+L[17]+'</p>';
 const pick=q=>root.querySelector(q),can=pick('canvas'),ctx=can.getContext('2d'),run=pick('#rayRun');
 let playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=false,frame=0,time=0,last=0;
 const sun=pick('#raySun'),observer=pick('#rayPosition'),wave=pick('#rayWave');
 let geom,col;
 function draw(){
  const {o,p,s,lit,direct}=geom,angle=Number(sun.value)*D;
  const w=can.clientWidth,h=can.clientHeight;if(w<5||h<5)return;
  const d=Math.min(devicePixelRatio||1,2);
  if(can.width!==Math.round(w*d)||can.height!==Math.round(h*d)){can.width=Math.round(w*d);can.height=Math.round(h*d)}
  const c=ctx;c.setTransform(d,0,0,d,0,0);
  const map=([x,y])=>[w*(.5+x/2380),h*(.60-(y-R)/192)];
  const gradient=(a,b,stops)=>{const g=c.createLinearGradient(0,a,0,b);for(const [x,v] of stops)g.addColorStop(x,v);return g};
  c.fillStyle='#091424';c.fillRect(0,0,w,h);
  for(let i=0;i<54;i++){c.fillStyle='#d8edff96';c.fillRect(w*((i*.618)%1),h*.24*(.5+.5*Math.sin(31*i)),1,1)}
  function surface(height){for(let x=-1200;x<=1200;x+=8)c.lineTo(...map([x,Math.sqrt((R+height)**2-x*x)]))}
  function under(z,fill,edge){
   c.beginPath();surface(z);c.lineTo(w,h);c.lineTo(0,h);c.closePath();c.fillStyle=fill;c.fill();
   if(edge){c.strokeStyle=edge;c.lineWidth=1.2;c.stroke()}
  }
  const dusk=geom.elevation<3;
  under(top,gradient(h*.075,h*.88,[[0,'#0a1728'],[.33,'#234978'],[.68,dusk?'#c0817b':'#4f98b5'],[1,dusk?'#ffbd79':'#a0d4e7']]));
  // The terminator is the tangent at the point with zero solar elevation.
  const tangent=polar(angle,0);
  c.beginPath();c.moveTo(...map(tangent));c.lineTo(...map(add(tangent,s,-3600)));
  c.lineTo(...map([3500,R-2000]));c.lineTo(...map([tangent[0],R-2000]));c.closePath();
  c.fillStyle='#0d1b3bd1';c.fill();
  under(0,gradient(h*.58,h,[[0,'#1d363e'],[1,'#0a1622']]),'#b6cdc4');
  const circle=(pt,r,fill)=>{c.beginPath();c.arc(...pt,r,0,2*Math.PI);c.fillStyle=fill;c.fill()};
  const halo=(pt,r,color)=>{const g=c.createRadialGradient(...pt,0,...pt,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');circle(pt,r,g)};
  function path(a,b,colour,width,phase=0,broken=false){
   const x=map(a),y=map(b);
   c.strokeStyle=colour;c.lineWidth=width;c.setLineDash(broken?[4,5]:[]);
   c.beginPath();c.moveTo(...x);c.lineTo(...y);c.stroke();c.setLineDash([]);
   if(broken)return;
   const dx=y[0]-x[0],dy=y[1]-x[1],len=Math.hypot(dx,dy);
   if(len<4)return;
   const point=t=>[x[0]+dx*t,y[1]-dy*(1-t)];
   c.save();c.translate(...point(.5));c.rotate(Math.atan2(dy,dx));c.fillStyle=colour;
   c.beginPath();c.moveTo(4,0);c.lineTo(-3,3);c.lineTo(-3,-3);c.fill();c.restore();
   const n=Math.max(1,Math.ceil(len/76));
   for(let i=0;i<n;i++){const t=(i+(phase+time*.00056)%1)/n;circle(point(t),width+1,colour)}
  }
  // Backtrack a parallel ray to the top edge of the visible frame.
  const entry=x=>add(x,s,Math.max(0,Math.min((x[0]+1185)/(-s[0]),s[1]>0?(R+113-x[1])/s[1]:Infinity,s[1]<0?(R-75-x[1])/s[1]:Infinity)));
  if(direct)path(entry(o),o,'#fff4c3',1.6,.5);
  if(lit){path(entry(p),p,col,2);path(p,o,col,2,.3)}
  else path(p,o,'#b0bad4',1,0,true);
  // Faint parallel rays in the upper air end at the first surface intersection.
  for(const z of [51,74]){
   const mid=polar(observer.value*D,z),b=dot(mid,s),disc=b*b-dot(mid,mid)+R*R;
   if(disc>=0&&b<0)continue;
   const end=add(mid,s,-(disc>=0?b-Math.sqrt(disc):3000));
   path(entry(mid),end,'#ffe69b77',.8,z/100);
  }
  const P=map(p),O=map(o);
  if(lit)halo(P,22,col);
  circle(P,5,'#101e33');circle(P,3.4,lit?col:'#afb3bb');
  circle(O,8,'#15202a');circle(O,5.8,'#fff');circle(O,2.5,'#162535');
  function label(pt,t,y){
   c.font='14px NAMU,sans-serif';c.textAlign='center';
   const width=Math.min(c.measureText(t).width+16,w-10),x=Math.max(width/2+4,Math.min(w-width/2-4,pt[0]));
   c.fillStyle='#071122df';c.beginPath();c.roundRect(x-width/2,y-15,width,22,5);c.fill();
   c.fillStyle='#fff';c.fillText(t,x,y+1,w-24);
  }
  label(O,L[5],O[1]+25);
  label(P,'22 '+L[27],P[1]-15);
  // Show an icon on the incoming boundary ray, never inside the Earth.
  const source=direct?o:lit?p:polar(0,74);
  const marker=map(entry(source));
  halo(marker,44,'#ffad37fa');circle(marker,16,'#ffbc54');circle(marker,13,'#fff2b7');

 }
 function tick(t){
  frame=0;
  if(!can.isConnected||!playing||!visible)return;
  if(t-last>32){time+=Math.min(t-last,55);last=t;draw()}
  frame=requestAnimationFrame(tick)
 }
 function sync(){
  if(frame)cancelAnimationFrame(frame);frame=0;
  geom=geometry(+sun.value,+observer.value);
  const nm=+wave.value;
  col=nm<425?colours[0]:nm<495?colours[1]:nm<570?colours[2]:nm<590?'#ffe562':nm<630?colours[3]:colours[4];
  for(const s of [sun,observer,wave])s.previousElementSibling.textContent=s.value+s.dataset.unit;
  for(const b of root.querySelectorAll('[data-band]'))b.setAttribute('aria-pressed',String(+b.dataset.band===nm));
  for(const b of root.querySelectorAll('[data-angle]'))b.setAttribute('aria-pressed',String(+b.dataset.angle===+sun.value&&+observer.value===0));
  const result=L[geom.direct?14:geom.lit?15:16];
  pick('#rayShadow').hidden=geom.direct;
  pick('#rayResult').textContent=result;pick('#rayHeight').textContent=geom.elevation+'°';pick('#rayPower').textContent=nf((650/nm)**4)+'×';
  can.setAttribute('aria-label',L[0]+'. '+result);
  run.textContent=playing?'Ⅱ  '+L[8]:'▷  '+L[9];root.style.setProperty('--ray',col);draw();
  if(visible&&playing)frame=requestAnimationFrame(tick);
 }
 for(const input of [sun,observer,wave])input.oninput=sync;
 for(const b of root.querySelectorAll('[data-angle]'))b.onclick=()=>{sun.value=b.dataset.angle;observer.value=0;sync()};
 for(const b of root.querySelectorAll('[data-band]'))b.onclick=()=>{wave.value=b.dataset.band;sync()};
 run.onclick=()=>{playing=!playing;sync()};
 sync();
 const viewport=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()});
 viewport.observe(can);
 const resize=new ResizeObserver(()=>draw());resize.observe(can);
 const cleanup=new MutationObserver(()=>{if(!root.isConnected){viewport.disconnect();resize.disconnect();cleanup.disconnect();cancelAnimationFrame(frame)}});
 cleanup.observe(document.getElementById('main'),{childList:true});
}
