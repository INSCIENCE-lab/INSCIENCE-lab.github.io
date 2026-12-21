// The three covers share a clock, but advance only while the card is in view.
import {drawPrism} from './light/prism-preview.js?v=covers1';

const {sin,cos,PI}=Math, tau=2*PI;
function line(c,points,stroke,width=1){
  c.beginPath();c.moveTo(...points[0]);
  for(let k=1;k<points.length;k++)c.lineTo(...points[k]);
  c.strokeStyle=stroke;c.lineWidth=width;c.stroke();
}
function disc(c,x,y,r,color) {
  c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();
}
function glow(c,x,y,r,color){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
}
function sphere(c,x,y,r,colors){
  const g=c.createRadialGradient(x-.34*r,y-.44*r,0,x,y,r);
  colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));
  disc(c,x,y,r,g);
}
function gravity({warpPoint}){
  // Same illustrative map as in the gravity lab. Rotate the camera, not the field.
  const lattice=[], spec={kind:'schwarzschild',rs:18};
  const coords=[[-114,-76,-38,0,38,76,114],[-114,-76,-38,0,38,76,114],[-46,-23,0,23,46]];
  for(let axis=0;axis<3;axis++){
    const u=(axis+1)%3,v=(axis+2)%3;
    for(const a of coords[u])for(const b of coords[v]){
      const curve=[],q=[0,0,0];
      q[u]=a;q[v]=b;
      const boundary=Math.abs(a)===coords[u].at(-1)&&Math.abs(b)===coords[v].at(-1);
      for(let j=-18;j<=18;j++){
        q[axis]=coords[axis].at(-1)*j/18;
        curve.push(warpPoint(q,spec,114,5.8));
      }
      lattice.push({curve,boundary,central:Math.hypot(a,b)<47});
    }
  }
  return (c,t)=>{
    c.fillStyle='#111829';c.fillRect(0,0,420,200);
    for(let j=1;j<=84;j++)disc(c,j*144.39%418,j*76.87%200,j%8?.52:.96,'#bfdfed65');
    glow(c,210,100,106,'#b8dd2633');
    const yaw=.56+t*.16, tilt=.265+.022*sin(t*.41),cy=cos(yaw),sy=sin(yaw);
    function project([x,y,z]){
      return [210+x*cy-y*sy,100+(x*sy+y*cy)*sin(tilt)-z*cos(tilt)];
    }
    const orbit=angle=>project([130*cos(angle),130*sin(angle),0]);
    for(const {curve,central,boundary} of lattice){
      line(c,curve.map(project),boundary?'#b4dcb688':central?'#c9e65983':'#b4dba53d',boundary?1:.76);
    }
    const phase=t*tau/7.6-.92;
    // A circular orbit viewed obliquely. A fading trail shows direction.
    const ring=[];
    for(let j=0;j<=128;j++)ring.push(orbit(phase+j*tau/128));
    line(c,ring,'#8bdcf88f',1.3);
    for(let j=0;j<34;j++){
      const u=phase-j*.037;
      c.globalAlpha=(1-j/34)**1.6;
      line(c,[orbit(u),orbit(u-.04)],'#bcf6ff',2.4);
    }
    c.globalAlpha=1;
    glow(c,210,100,51,'#cfee547f');
    sphere(c,210,100,22,['#ffffe7','#edeFA1','#b9d433','#5c7526','#263811']);
    const [x,y]=orbit(phase);
    glow(c,x,y,20,'#6de8ffbc');
    sphere(c,x,y,6,['#ffffff','#cff9ff','#52baf2','#3577ae']);
  };
}
function energy({Experiment,DT}) {
  // Four genuine damped swings. Record the same energies as the experiment,
  // ending at a turning point so each new release starts from rest.
  const pendulum=new Experiment('pendulum',{angle:53,length:2.5,damping:.085},true);
  const samples=[pendulum.snapshot()];
  let turns=0;
  for(let i=0;turns<4 && i<20/DT;i++){
    const before=pendulum.y[1];
    pendulum.step(DT);
    samples.push(pendulum.snapshot());
    if(before>0 && pendulum.y[1]<=0)turns++;
  }
  const duration=samples.at(-1).t;
  const pivot=[135,22],radius=136;
  const coord=a=>[pivot[0]+radius*sin(a),pivot[1]+radius*cos(a)];
  const colors=['#e4beff','#ad5aff','#ffa977'];
  const textColors=['#f0d7ff','#d7adff','#ffcda2'];
  function chart(c,index,values,alpha){
    const x=282+index*44,base=151,h=values[index]*116,col=colors[index];
    c.beginPath();c.roundRect(x-11,35,22,116,5);
    c.fillStyle='#352344';c.fill();
    if(h>.01){
      c.globalAlpha=alpha;
      const g=c.createLinearGradient(x,base-h,x,base);
      g.addColorStop(0,col);g.addColorStop(1,['#9472c7','#7120df','#c85544'][index]);
      c.beginPath();c.roundRect(x-11,base-h,22,h,Math.min(h/2,5));c.fillStyle=g;c.fill();
      glow(c,x,base-h,17,col+'4a');
      c.globalAlpha=1;
    }
    c.fillStyle=textColors[index];c.font='italic 20px Georgia, serif';
    if(index===2)c.fillText('ΔU',x-14,179);
    else{
      c.fillText('E',x-11,179);
      c.font='14px NAMU, sans-serif';
      c.fillText((document.documentElement.lang==='uk'?'пк':'pk')[index],x+2,183);
    }
  }
  return (c,t,still)=>{
    const time=still?3.88:t%duration;
    const i=Math.min(samples.length-1,Math.round(time/DT));
    const {e,state,initial}=samples[i];
    const [x,y]=coord(state.angle);
    c.fillStyle='#190d26';c.fillRect(0,0,420,200);
    glow(c,130,103,112,'#7329b32a');
    for(let j=0;j<7;j++)line(c,[[33+34*j,22],[33+34*j,182]],'#bc84e521');
    for(let j=0;j<5;j++)line(c,[[15,22+34*j],[252,22+34*j]],'#bc84e526');
    const angle=samples[0].state.angle;
    c.setLineDash([3,5]);
    c.beginPath();c.arc(...pivot,radius,PI/2-angle,PI/2+angle);
    c.strokeStyle='#ddaeff98';c.lineWidth=1.3;c.stroke();
    line(c,[pivot,[135,160]],'#debfff75');
    c.setLineDash([]);
    line(c,[[79,22],[191,22]],'#dbbaf5',2.4);
    line(c,[[260,157],[392,157]],'#a47bc180');
    // A short dissolve separates the end of one run from the next release.
    const alpha=still?1:Math.min(1,Math.min(time,duration-time)/.25);
    c.globalAlpha=alpha;
    for(let j=10;j>0;j--){
      const p=coord(samples[Math.max(0,i-j*5)].state.angle);
      disc(c,...p,17-j*.95,'#c657ff0e');
    }
    line(c,[pivot,[x,y]],'#edcaff',2);
    glow(c,x,y,45,'#af45ff9e');
    sphere(c,x,y,19,['#fff5ff','#dfadff','#ae50ff','#8224ed','#420a8d']);
    c.globalAlpha=1;
    disc(c,...pivot,4.2,'#f2d5ff');
    const values=[e.potential/initial,e.kinetic/initial,e.thermal/initial];
    for(let k=0;k<3;k++){
      chart(c,k,values,alpha);
    }
  };
}
const button=document.getElementById('coverMotion');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const cards=new Map();
let chosen,playing=false,frame=0,last=0;
function schedule(){
  if(!playing||document.hidden||![...cards.values()].some(card=>card.visible)){
    cancelAnimationFrame(frame);frame=last=0;
  }else if(!frame)frame=requestAnimationFrame(tick);
}
function tick(now){
  frame=0;
  if(!last||now-last>=32){
    const delta=last?Math.min(.08,(now-last)/1000):0;
    for(const card of cards.values())if(card.visible){
      card.time+=delta;
      card.render(false);
    }
    last=now;
  }
  schedule();
}
const observer=new IntersectionObserver(entries=>{
  for(const e of entries)cards.get(e.target).visible=e.isIntersecting && e.intersectionRatio>=.15;
  schedule();
},{threshold:.15});
function mount(name,draw){
  const canvas=document.getElementById('cover-'+name);
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  ctx.scale(canvas.width/420,canvas.height/200);
  const card={visible:false,time:name==='energy' ? .45 : 0,render(still){
    this.still=still;
    ctx.save();draw(ctx,this.time,still);ctx.restore();
  }};
  cards.set(canvas,card);
  card.render(!playing);
  observer.observe(canvas);
}
function sync(){
  playing=chosen??!reduced.matches;
  button.toggleAttribute('data-paused',!playing);
  if(chosen===undefined&&!playing)for(const card of cards.values())card.render(true);
  schedule();
}
button.addEventListener('click',()=>{chosen=!playing;sync()});
reduced.addEventListener('change',sync);
document.addEventListener('visibilitychange',schedule);
sync();
mount('light',(c,t,still)=>drawPrism(c,t,still?'still':'cover'));
button.hidden=false;
import('./gravity-lab/cube-warp.js?v=palette2').then(api=>mount('gravity',gravity(api)));
import('./energy/physics.js?v=labreview1').then(api=>mount('energy',energy(api)));

// Keep the bar labels in sync even when the animation is paused.
function updateLabels(){
  const energyCard=cards.get(document.getElementById('cover-energy'));
  if(energyCard)energyCard.render(energyCard.still);
}
new MutationObserver(updateLabels).observe(document.documentElement,{attributeFilter:['lang']});
document.fonts.ready.then(updateLabels);
