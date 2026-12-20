// One cross-section for the site landing page and the experiment catalogue.
// Screen y increases downwards. Angles of incidence are measured from the face normals.
const rad = Math.PI / 180, A = 60*rad, tilt = -14*rad, i = 47*rad;
const H = 142, half = H*Math.tan(A/2);
function point(x,y) {
  return [174+x*Math.cos(tilt)-y*Math.sin(tilt),16+x*Math.sin(tilt)+y*Math.cos(tilt)];
}
const top=point(0,0), left=point(-half,H), right=point(half,H);
const depth=.44*H, entry=point(-depth*Math.tan(A/2),depth);
const start=[0,entry[1]-entry[0]*Math.tan(tilt+A/2-i)];
export function trace(nm) {
  // Illustrative dispersive glass. Cauchy relation with wavelength in micrometres.
  const n=1.60+.013/(nm/1000)**2;
  const r1=Math.asin(Math.sin(i)/n), r2=A-r1;
  const beta=A/2-r1, exitAngle=Math.asin(n*Math.sin(r2))-A/2+tilt;
  const y=depth*(1+Math.tan(beta)*Math.tan(A/2))/(1-Math.tan(beta)*Math.tan(A/2));
  const exit=point(y*Math.tan(A/2),y);
  const end=[420,exit[1]+(420-exit[0])*Math.tan(exitAngle)];
  return {n,start,entry,exit,end};
}
const rays=['#ff3235','#ff7031','#ffac36','#ffe752','#adff6d','#3cfaab','#26e7ff','#429aff','#5265ff','#794aff','#ac5dff'].map((color,j)=>{
  // Uniform spacing in refractive index gives a smooth projected spectrum.
  const nm=1/Math.sqrt((1-j/10)/700**2+(j/10)/400**2);
  return {...trace(nm),color};
});
function path(c,points,stroke,width,fill) {
  c.beginPath();
  points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
}
function halo(c,p,r,color){
  const [x,y]=p, g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
  c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
}
function mix(a,b,u){return a.map((v,i)=>v+(b[i]-v)*u)}
function glass(c){
  c.save();
  c.fillStyle='#090e1c';c.fillRect(0,0,420,200);
  halo(c,[205,95],111,'#3244836f');halo(c,[360,130],75,'#753e792e');
  const facet=c.createLinearGradient(...left,...right);
  ['#aeeaff98','#7792cd19','#1c2e5973','#859df03c','#e5f5ffab'].forEach((color,i)=>facet.addColorStop(i/4,color));
  const vertices=[top,left,right,top];
  path(c,vertices,'#90c2eb',1.1,facet);
  const centre=point(0,2*H/3);
  path(c,vertices.map(p=>mix(p,centre,.062)),'#d3e7ff77',.8,'#0c133753');
  path(c,[left,point(0,H*.75),right],null,0,'#c9f1ff16');
  path(c,[top,point(0,H*.75),right],null,0,'#b6d8ff0d');
  c.globalCompositeOperation='lighter';
  halo(c,top,14,'#c7e3ff62');halo(c,left,16,'#6adbff4e');
  c.restore();
}

// Optical distance along the three segments. The front slows down in glass.
// This is a schematic pulse, not a time-resolved measurement of group velocity.
const length=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
const incoming=length(start,entry);
const opticalPaths=rays.map(r=>({
  ...r, inside:r.n*length(entry,r.exit), outside:length(r.exit,r.end)
}));
const clamp=u=>Math.max(0,Math.min(1,u));
function beam(c,distance,front){
  const air=clamp(distance/incoming), tip=mix(start,entry,air);
  for(let j=0;j<3;j++){
    path(c,[start,tip],['#769eff18','#99caff55','#f4faff'][j],[13,5,2.1][j]);
  }
  if(air<1){
    if(front)halo(c,tip,11,'#eafaffff');
    return;
  }
  halo(c,entry,18,'#8abbff57');halo(c,entry,4,'#e6f6ffd2');
  const travel=distance-incoming;
  const fan=opticalPaths.map(ray=>{
    const progress=clamp((travel-ray.inside)/ray.outside);
    const through=clamp(travel/ray.inside);
    const p=mix(entry,ray.exit,through);
    path(c,[entry,p],ray.color+'45',1.3);
    if(front && through<1)halo(c,p,6,ray.color+'45');
    return {...ray,progress,tip:mix(ray.exit,ray.end,progress)};
  });
  if(!fan[0].progress)return;
  halo(c,rays[5].exit,22,'#8abbff44');halo(c,rays[5].exit,5,'#e6f6ffd2');
  for(let j=0;j<fan.length-1;j++){
    const a=fan[j],b=fan[j+1];
    const tint=c.createLinearGradient(...a.tip,...b.tip);
    tint.addColorStop(0,a.color+'80');tint.addColorStop(1,b.color+'80');
    path(c,[a.exit,a.tip,b.tip,b.exit],null,0,tint);
  }
  for(const {color,exit,tip,progress} of fan){
    path(c,[exit,tip],color+'14',7);
    path(c,[exit,tip],color+'9a',1.1);
    if(front && progress<1)halo(c,tip,5,color+'ca');
  }
}

export function drawPrism(c,t,mode='catalogue'){
  glass(c);
  c.save();
  c.globalCompositeOperation='lighter';
  if(mode==='cover'){
    // Keep a dim guide visible until the next beam arrives.
    const time=(t+.24)%5.9;
    c.globalAlpha=.12;
    beam(c,Infinity,false);
    c.globalAlpha=.88*clamp((5.9-time)/.8)*clamp(time/.14);
    beam(c,time*147,true);
  }else{
    beam(c,Infinity,false);
    if(mode==='catalogue'){
      const phase=(t/4+.21)%1;
      if(phase<.4)halo(c,mix(start,entry,phase/.4),9,'#dcfaffce');
      else if(phase<.68)halo(c,mix(entry,rays[5].exit,(phase-.4)/.28),8,'#e1edffae');
      else for(const {color,exit,end} of rays)halo(c,mix(exit,end,(phase-.68)/.32),4,color+'d4');
    }
  }
  c.restore();
}
