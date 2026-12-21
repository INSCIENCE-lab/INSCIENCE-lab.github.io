import {skyLinearRGB} from './atmosphere.js?v=skylight1';
// Geometry and interpolation shared by the panorama, solar camera and clicks.
const D=Math.PI/180,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
// Keep a visible strip of sky in the close-up during terrestrial twilight.
export function cameraElevation(p){
 const edge=horizonElevation(p);
 return p.planet==='earth'&&p.sun<edge-solarRadius(p)?edge:p.sun;
}
export function sunCameraRay(p,u,v,fov=20,aspect=1){
 const h=cameraElevation(p)*D,a=(p.sunAz||0)*D,tx=(2*u-1)*Math.tan(fov*D/2),ty=(1-2*v)*Math.tan(fov*D/2)/aspect;
 const s=[Math.cos(h)*Math.cos(a),Math.cos(h)*Math.sin(a),Math.sin(h)],right=[-Math.sin(a),Math.cos(a),0],up=[-Math.sin(h)*Math.cos(a),-Math.sin(h)*Math.sin(a),Math.cos(h)];
 const ray=s.map((x,i)=>x+tx*right[i]+ty*up[i]),n=Math.hypot(...ray);
 return {elevation:Math.asin(clamp(ray[2]/n,-1,1))/D,azimuth:Math.atan2(ray[1],ray[0])/D};
}
export function bracket(list,x){x=clamp(x,list[0],list.at(-1));let i=0;while(i<list.length-2&&list[i+1]<x)i++;return[i,(x-list[i])/(list[i+1]-list[i])]}
export function sampleSkyRGB(q,p,elevation,azimuth){
 let a=azimuth;if(q.azimuthFrame==='solar-symmetric')a=Math.abs(((azimuth-(p.sunAz||0)+540)%360)-180);
 const [i,u]=bracket(q.xs,a),[j,v]=bracket(q.ys,elevation),g=q.grid;
 return [0,1,2].map(k=>(g[j][i][k]*(1-u)+g[j][i+1][k]*u)*(1-v)+(g[j+1][i][k]*(1-u)+g[j+1][i+1][k]*u)*v);
}
// The solar image is much brighter than the adjacent patch of sky. Approximate
// the photopic glare from that source only. This is a display layer, never
// applied to the spectral solver, chart, auto-exposure metering or notebook.
// Spencer et al. (1995), eq. 5, doi:10.1145/218380.218466. Angles in degrees.
// The narrow f0 core is rendered as the resolved disc by the two cameras.
let glare = true;
export function setSolarGlare(on){glare=!!on}
export function solarGlareEnabled(){return glare}
function wings(angle){
 const x=angle+.02;
 return (.478*20.91/x+.138*72.37)/(x*x);
}
// Average the wings over the finite disc in its local tangent plane near the
// limb. At larger separations the point approximation is sufficient.
const profiles=new Map();
function solarProfile(r){
 if(profiles.has(r))return profiles.get(r);
 const table=new Float64Array(201);
 for(let k=0;k<table.length;k++){
  const theta=k/100;
  let sum=0;
  for(let j=0;j<24;j++){
   const b=r*Math.sqrt((j+.5)/24);
   for(let i=0;i<64;i++){
    const d=Math.sqrt(theta*theta+b*b-2*theta*b*Math.cos((i+.5)*Math.PI/32));
    sum+=wings(d);
   }
  }
  table[k]=sum/(24*64);
 }
 profiles.set(r,table);
 return table;
}
const sources=new WeakMap();
function projectedSun(q,p){
 let star=sources.get(q);
 if(!star){
  const r=solarRadius(p), h=p.sun*D;
  // Approximate a clipped source by its visible area at the centre radiance.
  const z=clamp((p.sun-horizonElevation(p))/r,-1,1);
  const fraction=(Math.acos(-z)+z*Math.sqrt(1-z*z))/Math.PI;
  star={flux:skyLinearRGB(q.direct).map(x=>x*fraction),s:Math.sin(h),c:Math.cos(h),profile:solarProfile(r)};
  sources.set(q,star);
 }
 return star;
}
export function sampleViewRGB(q,p,elevation,azimuth){
 const sky=sampleSkyRGB(q,p,elevation,azimuth);
 if(!glare||p.planet!=='mars')return sky;
 const star=projectedSun(q,p),h=elevation*D;
 const mu=star.s*Math.sin(h)+star.c*Math.cos(h)*Math.cos((azimuth-(p.sunAz||0))*D);
 if(mu<=0)return sky;
 const angle=Math.acos(Math.min(1,mu))/D;
 let weight=wings(angle);
 if(angle<2){
  const x=angle*100,j=Math.min(199,Math.floor(x)),u=x-j;
  const disc=star.profile[j]*(1-u)+star.profile[j+1]*u;
  weight+=(disc-weight)*Math.min(1,2-angle);
 }
 for(let k=0;k<3;k++)sky[k]+=star.flux[k]*weight;
 return sky;
}

export function skyDisplay(q,p){
 let total=0,area=0;for(let j=0;j<q.ys.length;j++)for(let i=0;i<q.xs.length;i++){const rgb=q.grid[j][i],weight=Math.cos(q.ys[j]*D)*(q.xs[Math.min(i+1,q.xs.length-1)]-q.xs[Math.max(0,i-1)])*(q.ys[Math.min(j+1,q.ys.length-1)]-q.ys[Math.max(0,j-1)]);total+=weight*Math.log(1e-9+.2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]);area+=weight;}
 const average=Math.exp(total/area),gain=p.displayMode==='fixed'?10**p.exposure:Math.max(.01,Math.min(1e6,.35/Math.max(average,1e-9)))*10**(p.exposure-2.5);
 return rgb=>{const peak=Math.max(...rgb);if(peak<=0)return[0,0,0];const mapped=peak*gain/(1+peak*gain);return rgb.map(x=>{const v=Math.max(0,x/peak*mapped);return Math.round(255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055))})};
}

// In the absence of an orbital date, use the apparent radius at the mean
// distance. The generic planet retains the Sun-at-1-AU convention.
export function solarRadius(p){return p.planet==='mars' ? .175 : .266}
export function horizonElevation(p){
 const r=p.planet==='mars'?3389.5:p.planet==='custom'?(p.planetRadius||6371):6371;
 return -Math.acos(r/(r+(p.alt||0)))/D;
}
export function solarColour(q,p,display){
 // Direct irradiance on a plane normal to the beam is L π sin²(radius)
 // for a uniform circular source. Diffuse radiance also reaches this pixel.
 const area=Math.PI*Math.sin(solarRadius(p)*D)**2;
 const sky=sampleViewRGB(q,p,p.sun,p.sunAz||0);
 const core=glare&&p.planet==='mars' ? .384 : 1;
 const rgb=skyLinearRGB(q.direct).map((v,i)=>core*v/area+sky[i]);
 // Render the bright core with the same exposure and a per-channel
 // highlight roll-off so it remains distinguishable from its own glare.
 const pixels=core===1?display(rgb):rgb.map(x=>display([x,x,x])[0]);
 return 'rgb('+pixels.join(',')+')';
}
export function normalisedDensity(samples,q){
 // Trapezoidal integration gives each endpoint half of a wavelength bin.
 const density=samples.map(([x,y],i)=>[x,y/(q.binWidths?.[i]||q.binWidth||1)]);
 const peak=Math.max(...density.map(d=>d[1]),1e-40);
 return density.map(([x,y])=>[x,y/peak]);
}
export function markSample(c,x,y){
 c.save();
 c.beginPath();c.arc(x,y,6,0,Math.PI*2);
 c.strokeStyle='#151422aa';c.lineWidth=3.5;c.stroke();
 c.strokeStyle='white';c.lineWidth=1.5;c.stroke();c.restore();
}
export function projectedSample(p,w,h){
 const sun=cameraElevation(p)*D,v=p.view*D,a=p.azimuth*D;
 const forward=Math.cos(sun)*Math.cos(v)*Math.cos(a)+Math.sin(sun)*Math.sin(v);
 if(forward<=0)return null;
 const scale=w/(2*forward*Math.tan(Number(p.sunFov||20)*D/2));
 const x=w/2+scale*Math.cos(v)*Math.sin(a);
 const y=h/2-scale*(Math.cos(sun)*Math.sin(v)-Math.sin(sun)*Math.cos(v)*Math.cos(a));
 return x>=0&&x<=w&&y>=0&&y<=h?[x,y]:null;
}
export function drawSolarView(c,w,h,p,q,display,canvas){
 const fov=Number(p.sunFov||20),focal=w/(2*Math.tan(fov*D/2));
 const radius=focal*Math.tan(solarRadius(p)*D);
 const edge=h/2+focal*Math.tan((p.sun-horizonElevation(p))*D);
 if(p.sun>=horizonElevation(p)-solarRadius(p)){
 c.save();
 if(p.sun<solarRadius(p)){c.beginPath();c.rect(0,0,w,edge);c.clip()}
 c.fillStyle=solarColour(q,p,display);c.beginPath();c.arc(w/2,h/2,radius,0,Math.PI*2);c.fill();c.restore();
 }
 const target=projectedSample(p,w,h);
 if(target)markSample(c,...target);
 canvas.dataset.solarDiameter=String(2*solarRadius(p));
 canvas.dataset.inFrame=String(!!target);
}

// Put the status below the two cameras so changing it never moves the image.
export function describeSkyView(canvas){
 const note=canvas.closest('.skyViewportGrid')?.nextElementSibling;
 if(!note?.classList.contains('skyViewNote'))return;
 const i=Math.max(0,['uk','en','it','es'].indexOf(document.documentElement.lang));
 const off=['Позначена ділянка неба поза збільшеним кадром.','The selected patch of sky is outside the close-up.','La zona di cielo selezionata è fuori dall’inquadratura ingrandita.','La zona de cielo seleccionada queda fuera de la vista ampliada.'];
 const help=['Торкнися неба, щоб вибрати ділянку для спектра. Коло показує її положення. Темна смуга під горизонтом позначає поверхню.','Tap the sky to select a direction for the spectrum. A circle marks it. The dark strip below the horizon represents the surface.','Tocca il cielo per scegliere la direzione dello spettro. Un cerchio la indica. La fascia scura sotto l’orizzonte rappresenta la superficie.','Toca el cielo para elegir la dirección del espectro. Un círculo la indica. La franja oscura bajo el horizonte representa la superficie.'];
 const message=(canvas.dataset.inFrame==='true'?'':off[i]+' ')+help[i];
 note.setAttribute('data-brand-managed','');
 if(note.textContent!==message)note.textContent=message;
}

export function panoramaLabels(c,w,h,top){
 const i=Math.max(0,['uk','en','it','es'].indexOf(document.documentElement.lang));
 const compass=[['Схід','Південь','Захід'],['East','South','West'],['Est','Sud','Ovest'],['Este','Sur','Oeste']][i];
 const guide=['Пунктир — денна дуга','Dashed line — daytime arc','Tratteggio — arco diurno','Línea discontinua — arco diurno'][i];
 c.save();
 c.fillStyle='#fff';c.font='14px NAMU, sans-serif';
 c.textAlign='left';c.fillText(compass[0],10,top+18);
 c.textAlign='right';c.fillText(compass[2],w-10,top+18);
 c.textAlign='center';c.fillText(compass[1],w/2,top+18);
 c.fillStyle='#eddacd';c.fillText(guide,w/2,h-10,w-20);
 c.restore();
}
