import {skyLinearRGB} from './atmosphere.js';
// Geometry and interpolation shared by the panorama, solar camera and clicks.
const D=Math.PI/180,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function sunCameraRay(p,u,v,fov=20,aspect=1){
 const h=p.sun*D,a=(p.sunAz||0)*D,tx=(2*u-1)*Math.tan(fov*D/2),ty=(1-2*v)*Math.tan(fov*D/2)/aspect;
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
 const sky=sampleSkyRGB(q,p,p.sun,p.sunAz||0);
 const rgb=skyLinearRGB(q.direct).map((v,i)=>v/area+sky[i]);
 return 'rgb('+display(rgb).join(',')+')';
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
 const sun=p.sun*D,v=p.view*D,a=p.azimuth*D;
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
 c.save();
 if(p.sun<solarRadius(p)){c.beginPath();c.rect(0,0,w,edge);c.clip()}
 c.fillStyle=solarColour(q,p,display);c.beginPath();c.arc(w/2,h/2,radius,0,Math.PI*2);c.fill();c.restore();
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
