import {stories} from './sky-text.js?v=skylight1';
import {mountPath} from './sky-path.js?v=skylight1';
import {horizonElevation,solarRadius} from './sky-camera.js?v=skylight1';
const $=id=>document.getElementById(id);
const edition=()=>stories[document.documentElement.lang]||stories.uk;
const format=(v,k=2)=>Number(v).toLocaleString(document.documentElement.lang,{maximumFractionDigits:k});
const ratio='<math display="block"><msub><mi>σ</mi><mi mathvariant="normal">R</mi></msub><mo>(</mo><mi>λ</mi><mo>)</mo><mo>∝</mo><mfrac><mn>1</mn><msup><mi>λ</mi><mn>4</mn></msup></mfrac></math>';
const phase='<math display="block"><msub><mi>P</mi><mi mathvariant="normal">R</mi></msub><mo>(</mo><mi>Θ</mi><mo>)</mo><mo>=</mo><mfrac><mn>3</mn><mrow><mn>16</mn><mi>π</mi></mrow></mfrac><mo>(</mo><mn>1</mn><mo>+</mo><msup><mi mathvariant="normal">cos</mi><mn>2</mn></msup><mi>Θ</mi><mo>)</mo></math>';
const links=[
 ['NASA · Moon','https://science.nasa.gov/moon/weather-on-the-moon/'],
 ['R. Wordsworth · Scattering I','https://people.seas.harvard.edu/~rwordsworth/teaching/ES_237/12_scattering_I_notes.pdf'],
 ['G. S. Smith · Human color vision and the unsaturated blue color of the daytime sky (PDF)','https://faculty.wallin.wwu.edu/envr442/pdf_files/Smith_G_2005_human_color_vision_unsaturated_blue_color_daytime_sky_Amer_J_Physics.pdf'],
 ['USRA · Belt of Venus','https://epod.usra.edu/blog/2022/02/belt-of-venus-and-cirrus-vertebratus-cloud.html'],
 ['Applied Optics · Ozone and twilight','https://pubmed.ncbi.nlm.nih.gov/22016241/']
];
const paragraphs=lines=>lines.map(t=>'<p>'+t+'</p>').join('');
function lesson(){
 const section=document.querySelector('[data-lesson="sky"].lesson-reader');
 if(!section||section.querySelector('.skyStory'))return;
 const w=edition(),L=w.labels,a=w.numbers;
 const heading=$('lesson-heading');
 heading.textContent=w.title;
 const orig=Array.from(section.children),example=document.createElement('details');
 example.className='skyExtra';example.innerHTML='<summary>'+L[23]+'</summary>';
 // Retain the worked optical-depth example, formula guide and prediction.
 for(const x of orig){
  if(x===heading||x.matches('.lesson-end,.lesson-question'))continue;
  if(x.tagName==='P')x.remove();else example.append(x);
 }
 const body=document.createElement('div');body.className='skyStory';
 const back='<button type="button" class="skyReturn">↑ '+L[21]+'</button>';
 const numberRow=(label,h,b,r)=>'<tr><th scope="row">'+label+' · '+format(h)+'°</th><td>'+format(b,b<1?3:2)+' %</td><td>'+format(r)+' %</td></tr>';
 const table='<details class="skyExtra"><summary>'+a[0]+'</summary><p>'+a[1]+'</p><table><thead><tr><th>'+a[2]+'</th><th>450 '+L[26]+'</th><th>650 '+L[26]+'</th></tr></thead><tbody>'+numberRow(a[3],45,66.4,86.4)+numberRow(a[4],1.41,.092,7.75)+'</tbody></table><p>'+a[5]+'</p></details>';
 body.innerHTML='<p>'+w.intro+'</p>'+w.chapters.map(([title,...text],idx)=>{
   let extra='';
   if(idx===1)extra='<div class="skyEquations">'+ratio+'</div><p>'+w.ratio+'</p><div id="skyPath"></div>';
   if(idx===4)extra='<details class="skyExtra"><summary>'+w.phase+'</summary><div class="skyEquations">'+phase+'</div><p>'+w.phaseNote+'</p></details><a href="#lab/polarization">'+w.polar+' ↗</a>';
   if(idx===5)extra=table;
   if(idx===6)extra='<p class="rayFoot">'+w.controls[17]+'</p>'+back;
   return '<section><h3>'+title+'</h3>'+paragraphs(text)+extra+'</section>';
 }).join('');
 heading.after(body);body.after(example);
 const end=section.querySelector('.lesson-end');
 for(const [name,url] of links){
  const a=document.createElement('a');a.href=url;a.textContent=name+' ↗';a.target='_blank';a.rel='noopener';end.append(a)
 }
 const jump=()=>{$('p-dayPhase').focus({preventScroll:true});document.querySelector('.skyTools').scrollIntoView({block:'start'})};
 body.querySelector('.skyReturn').onclick=jump;
 mountPath($('skyPath'),w,format);
 const hint=document.querySelector('.first-observation');
 if(hint&&!hint.querySelector('button')){
   hint.textContent=w.controls[18]+' ';
   const go=document.createElement('button');go.type='button';go.className='skyReturn';go.textContent=w.controls[16]+' ↓';
   go.onclick=()=>{const path=$('skyPath');path.tabIndex=-1;path.focus({preventScroll:true});path.scrollIntoView({block:'start'})};
   hint.append(go);
 }
}
export function mountEarth(get){
 const w=edition(),t=w.controls,root=document.createElement('div');
 root.id='earthTimes';root.dataset.brandManaged='';
 const buttons=(label,attr,values,start)=>'<div role="group" aria-label="'+label+'">'+values.map((d,i)=>'<button type="button" data-'+attr+'="'+d+'">'+t[start+i]+'</button>').join('')+'</div>';
 root.innerHTML=buttons(t[9],'earth-time',[-4,0,90,180,184],0)+buttons(t[10],'earth-view',[0,90,180],5)+'<div class="earthStatus"><b id="earthAltitude"></b><span id="earthTips"></span></div>';
 document.querySelector('.skyTools').prepend(root);
 for(const b of root.querySelectorAll('button')){
   b.onclick=()=>{
    const p=get();if(p.planet!=='earth')return;
    const set=(key,v)=>{p[key]=v;$('p-'+key).value=v;$('o-'+key).textContent=format(v)+'°'};
    const timing=b.hasAttribute('data-earth-time');
    if(timing)set('dayPhase',Number(b.dataset.earthTime));
    else{
     const v=Number(b.dataset.earthView);
     set('azimuth',v===180?180:0);
     set('view',v===90?90:5);
    }
    $('p-dayPhase').dispatchEvent(new Event('input',{bubbles:true}));
   };
 }
 $('calculations').addEventListener('lessonready',lesson);lesson();
}
export const underHorizon=p=>p.planet==='earth'&&p.sun<horizonElevation(p)-solarRadius(p);
export function syncEarth(p){
 const earth=p.planet==='earth',root=$('earthTimes');
 if(!root)return;
 const w=edition(),t=w.controls,field=$('p-dayPhase');
 root.hidden=!earth;
 $('skySunset').hidden=p.planet!=='custom';$('skyMotionNote').hidden=p.planet!=='custom';
 const min=earth?-6:0,max=earth?186:180;
 if(+field.min!==min||+field.max!==max){
  field.min=min;field.max=max;field.value=p.dayPhase;
  const ends=field.nextElementSibling.children;
  ends[0].textContent=min+'°';ends[1].textContent=max+'°';
 }
 if(!earth)return;
 const caption=document.querySelector('label[for=p-dayPhase] span');
 if(caption.textContent!==t[11])caption.textContent=t[11];
 $('earthAltitude').textContent=t[8]+' '+format(p.sun)+'°';
 const tip=$('p-sunFov').querySelector('option[value="20"]');
 if(underHorizon(p)&&tip)tip.textContent=t[14]+' · 20°';
 $('earthTips').textContent=t[underHorizon(p)?12:13];
 for(const b of root.querySelectorAll('[data-earth-time]'))b.setAttribute('aria-pressed',String(p.dayPhase===+b.dataset.earthTime));
 const v=p.view===90?90:p.view===5?Math.abs(p.azimuth):null;
 for(const b of root.querySelectorAll('[data-earth-view]'))b.setAttribute('aria-pressed',String(v===+b.dataset.earthView));
 if(underHorizon(p)){
  $('sunScene').setAttribute('aria-label',t[14]);
  $('sunScene').closest('figure').querySelector('figcaption').textContent=t[14];
 }
}
