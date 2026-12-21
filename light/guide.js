import {mountEarth,syncEarth} from './sky-story.js?v=skylight1';
// Extra controls describe the active model without changing recorded measurements.
const L=(uk,en,it,es)=>({uk,en,it,es})[document.documentElement.lang]||uk;
export const vacuum=()=>L('у вакуумі','in vacuum','nel vuoto','en el vacío');
export const noElectrons=()=>L('Електрони не вилітають','No electrons emitted','Nessun elettrone emesso','No se emiten electrones');
export function guide(id,get,render){
 if(id==='sky')mountEarth(get);
 const scene=document.getElementById('scene');
 const tools=document.querySelector('.sceneToolbar');
 const article=document.querySelector('.theoryarticle');
 if(id!=='sky'&&article){
   const more=document.createElement('details');
   more.className='further-reading';
   const summary=document.createElement('summary');
   summary.textContent=L('Дізнатися більше про цей дослід','Explore the physics in more detail','Approfondisci la fisica dell’esperimento','Explora la física del experimento');
   more.append(summary,...article.childNodes);article.append(more);
 }
 if(id==='diffraction'){
   const focus=document.createElement('button');focus.type='button';focus.id='minimumView';
   focus.textContent=L('Показати перший мінімум','Show first minimum','Mostra il primo minimo','Mostrar el primer mínimo');
   const sync=()=>focus.setAttribute('aria-pressed',String(!!get().focusMinimum));
   focus.onclick=()=>{get().focusMinimum=!get().focusMinimum;sync();render()};
   sync();tools.append(focus);
 }
 if(id==='atom'){
   scene.style.minHeight='510px';
 }
}
export function skyLabels(p){
 const custom=p.planet==='custom';
 const camera=document.getElementById('sunScene');
 if(camera){
   const title=custom?L('Небо навколо зорі','Sky around the star','Cielo intorno alla stella','Cielo alrededor de la estrella'):L('Небо навколо Сонця','Sky around the Sun','Cielo intorno al Sole','Cielo alrededor del Sol');
   const caption=camera.closest('figure')?.querySelector('figcaption');
   if(caption&&caption.textContent!==title){caption.dataset.brandManaged='';caption.textContent=title;}
   if(camera.getAttribute('aria-label')!==title)camera.setAttribute('aria-label',title);
 }
 const choice=document.querySelector('#p-sunFov option[value="20"]');
 const option=custom?L('20° · околиця зорі','20° · around the star','20° · intorno alla stella','20° · alrededor de la estrella'):L('20° · околиця Сонця','20° · around the Sun','20° · intorno al Sole','20° · alrededor del Sol');
 if(choice&&choice.textContent!==option){choice.dataset.brandManaged='';choice.textContent=option;}
 syncEarth(p);
}
