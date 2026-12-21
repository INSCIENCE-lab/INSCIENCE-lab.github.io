import {dayPosition} from './atmosphere.js?v=labreview1';
import {solarGlareEnabled,setSolarGlare} from './sky-camera.js?v=labreview1';

const words={
 uk:['Схід','Полудень','Захід','Засвічення від Сонця','Кожна кнопка встановлює напрям для спектра приблизно на 1° вище Сонця. Засвічення змінює лише зображення.','Висота Сонця','Формули й приклад розрахунку','прямого світла','нм','Обчислюю…','Порівняй час доби','До спостерігача доходить'],
 en:['Sunrise','Noon','Sunset','Solar glare','The buttons sample the sky about 1° above the Sun. Glare changes only the image.','Sun elevation','Equations and worked example','','nm','Calculating…','Compare times of day','Direct light transmitted'],
 it:['Alba','Mezzogiorno','Tramonto','Abbagliamento solare','I pulsanti selezionano il cielo circa 1° sopra il Sole. L’abbagliamento cambia solo l’immagine.','Altezza del Sole','Formule ed esempio di calcolo','','nm','Calcolo in corso…','Confronta le ore del giorno','Luce diretta trasmessa'],
 es:['Amanecer','Mediodía','Atardecer','Deslumbramiento solar','Los botones seleccionan el cielo a 1° aproximadamente por encima del Sol. El deslumbramiento solo cambia la imagen.','Altura del Sol','Fórmulas y ejemplo de cálculo','','nm','Calculando…','Compara las horas del día','Luz directa transmitida']
};
const byId=id=>document.getElementById(id);
const text=()=>words[document.documentElement.lang]||words.en;
const fmt=(x,d)=>x.toLocaleString(document.documentElement.lang,{maximumFractionDigits:d});

export function marsPosition(dayPhase,latitude){
 const sun=dayPosition(dayPhase,latitude);
 return {dayPhase,...sun,azimuth:0,view:Math.round((sun.sun+1)*10)/10};
}

export function mountMarsTools(getParams,redraw){
 const w=text(),root=document.createElement('div');
 root.id='marsTools';
 root.setAttribute('data-brand-managed','');
 root.innerHTML=`<div class="marsToolsRow">
  <div class="marsTimes" role="group" aria-label="${w[10]}">
   ${[2,90,178].map((d,i)=>`<button type="button" data-phase="${d}">${w[i]}</button>`).join('')}
  </div>
  <label><input id="marsGlare" type="checkbox">${w[3]}</label>
 </div><p>${w[4]} <button type="button" id="marsExplain">${w[6]} ↓</button></p><div class="marsReadout"><span id="marsSun"></span><span id="marsBeam" role="status"></span></div>`;
 document.querySelector('.skyTools').prepend(root);
 for(const name of ['view','azimuth']){
  const field=byId('p-'+name);
  field.step='.1';
  field.value=getParams()[name];
 }
 byId('marsGlare').checked=solarGlareEnabled();
 byId('marsGlare').onchange=event=>{setSolarGlare(event.target.checked);redraw()};
 byId('marsExplain').onclick=()=>{
  const notes=document.querySelector('#calculations details.model-notes');
  notes.open=true;
  notes.querySelector('summary').focus({preventScroll:true});
  notes.scrollIntoView({block:'start'});
 };
 for(const button of root.querySelectorAll('[data-phase]')){
  button.onclick=()=>{
   const p=getParams();
   if(p.planet!=='mars')return;
   Object.assign(p,marsPosition(Number(button.dataset.phase),p.latitude));
   for(const name of ['view','azimuth']){
    byId('p-'+name).value=p[name];
    byId('o-'+name).textContent=fmt(p[name],1)+' °';
   }
   const field=byId('p-dayPhase');
   field.value=p.dayPhase;
   field.dispatchEvent(new Event('input',{bubbles:true}));
  };
 }
}

export function syncMarsTools(p){
 const mars=p.planet==='mars';
 byId('marsTools').hidden=!mars;
 byId('skySunset').hidden=mars;
 byId('skyMotionNote').hidden=mars;
 if(!mars)return;
 byId('marsSun').textContent=text()[5]+' '+fmt(p.sun,2)+'°';
 for(const button of byId('marsTools').querySelectorAll('[data-phase]')){
  button.setAttribute('aria-pressed',String(p.dayPhase===Number(button.dataset.phase)));
 }
}

// Use an actual solver band. The user-set vertical dust depth refers to
// 550 nm, but our nearest spectral sample lies at 551.43 nm.
export function marsResult(q){
 const w=text(),node=byId('marsBeam');
 if(!q){node.textContent=w[9];return}
 const i=q.source.reduce((best,[nm],i)=>Math.abs(nm-550)<Math.abs(q.source[best][0]-550)?i:best,0);
 const ratio=q.direct[i][1]/q.source[i][1]*100;
 const percent=ratio>0&&ratio<.01?'< '+fmt(.01,2):fmt(ratio,2);
 node.textContent=[w[11],percent+' %',w[7],'('+fmt(q.source[i][0],1)+' '+w[8]+')'].filter(Boolean).join(' ');
}
