// Public submission URL only. No credentials, user identity or journal data.
(()=>{
 const endpoint='https://script.google.com/macros/s/AKfycbxwxW5Z2bhdU55dmqzZu9GwscHDpLORoZrcKxEwpPxFfezIDfWl2T6qOoAGUfheBSxAFg/exec';
 if(!endpoint)return; // Activate only after a verified end-to-end POST.
 const copy={
 uk:['Лабораторія працює в тестовому режимі','Залишити відгук','Про що відгук?','Технічна помилка|Неточність у фізичній моделі|Незрозуміле пояснення|Проблема з відображенням|Ідея для покращення','Що ти помітив або хочеш змінити?','Для вчителів · Наскільки зручно використовувати лабораторію на уроці?','Не оцінюю','Дуже складно','Дуже зручно','Скриншот за бажанням','Не додавай імен, облич чи контактів. Команда INSCIENCE отримає відгук, вибране зображення й технічні дані нижче.','Переглянути технічні дані','Надіслати','Закрити','Надсилаю…','Дякуємо! Відгук збережено.','Не отримали підтвердження. Спробуй ще раз.','Вибери PNG, JPEG або WebP до 10 МБ.','Сторінка · мова · браузер · вікно · екран · параметри'],
 en:['The lab is in beta','Give feedback','What is this about?','Technical issue|Physics model inaccuracy|Unclear explanation|Display issue|Suggestion','What did you notice or what would you change?','For teachers · How easy is it to use the lab in class?','Skip rating','Very difficult','Very easy','Optional screenshot','Leave out names, faces and contact details. INSCIENCE will receive your feedback, the selected image and the technical details below.','Review technical details','Send','Close','Sending…','Thank you! Feedback saved.','No confirmation received. Please try again.','Choose a PNG, JPEG or WebP up to 10 MB.','Page · language · browser · window · screen · settings'],
 it:['Il laboratorio è in fase di prova','Lascia un commento','Di cosa si tratta?','Problema tecnico|Imprecisione nel modello fisico|Spiegazione poco chiara|Problema di visualizzazione|Suggerimento','Che cosa hai notato o vorresti cambiare?','Per chi insegna · Quanto è facile usare il laboratorio in classe?','Non valuto','Molto difficile','Molto facile','Schermata facoltativa','Evita nomi, volti e recapiti. INSCIENCE riceverà il commento, l’immagine scelta e i dati tecnici riportati qui sotto.','Vedi i dati tecnici','Invia','Chiudi','Invio in corso…','Grazie! Commento salvato.','Nessuna conferma ricevuta. Riprova.','Scegli un file PNG, JPEG o WebP fino a 10 MB.','Pagina · lingua · browser · finestra · schermo · parametri'],
 es:['El laboratorio está en fase de pruebas','Enviar comentarios','¿De qué se trata?','Problema técnico|Imprecisión en el modelo físico|Explicación poco clara|Problema de visualización|Sugerencia','¿Qué has observado o qué cambiarías?','Para docentes · ¿Qué tan fácil es usar el laboratorio en clase?','Sin valoración','Muy difícil','Muy fácil','Captura de pantalla opcional','Evita nombres, caras y datos de contacto. INSCIENCE recibirá tu comentario, la imagen elegida y los datos técnicos que aparecen abajo.','Ver datos técnicos','Enviar','Cerrar','Enviando…','¡Gracias! Comentario guardado.','No se recibió confirmación. Inténtalo de nuevo.','Elige un archivo PNG, JPEG o WebP de hasta 10 MB.','Página · idioma · navegador · ventana · pantalla · parámetros']
 };
 const language=()=>Object.hasOwn(copy,document.documentElement.lang)?document.documentElement.lang:'uk';
 const $=s=>document.querySelector(s);
 const visible=e=>e.getClientRects().length>0;
 function context(){
  const config={};
  const region=$('#lab:not([hidden]),#laboratory:not([hidden]),.labgrid,#simulation');
  if(region){
   for(const el of region.querySelectorAll('input,select,button[aria-pressed=true],button.active')){
    if(el.closest('dialog,.experiment-nav,.lab-switches,[hidden]:not(#setup-panel)'))continue;
    if(!visible(el)&&!el.closest('.fold-options,.controls[hidden]'))continue;
    if(el.tagName==='BUTTON'){(config.modes??=[]).push(el.textContent.trim().slice(0,60));continue}
    if(!['range','number','checkbox','radio','date','select-one'].includes(el.type))continue;
    const key=el.id||el.name||el.getAttribute('aria-label')||el.dataset.key;
    if(key)config[key]=['checkbox','radio'].includes(el.type)?el.checked:el.value.slice(0,80);
   }
   if($('#selectedName'))config.city=$('#selectedName').textContent;
   if($('#scene')?.dataset.view)config.view=$('#scene').dataset.view;
   if($('.fold-options'))config.folded=true;
  }
  const ua=navigator.userAgent.match(/(?:EdgA?|OPR|Firefox|FxiOS|CriOS)\/[\d.]+/)||navigator.userAgent.match(/Chrome\/[\d.]+|Version\/[\d.]+.*Safari/);
  const title=[...document.querySelectorAll('#labTitle,#experimentTitle,.exphead h1,h1')].find(visible)?.innerText.trim().replace(/\s+/g,' ')||document.title;
  const experiment=new URLSearchParams(location.search).get('experiment');
  const path=location.pathname+(experiment&&/^[a-z]{1,25}$/.test(experiment)?'?experiment='+experiment:'')+(location.hash.match(/^#lab\/[a-z]+(?=\/|$)/)?.[0]||'');
  return {title,path,lang:language(),config,browser:ua?.[0].replace(/Version\/([\d.]+).*Safari/,'Safari/$1')||'—',viewport:innerWidth+' × '+innerHeight,screen:screen.width+' × '+screen.height};
 }
 async function jpeg(file){
  if(!file)return '';
  if(file.size>10485760||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error('image');
  const img=new Image();
   img.src=await new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=()=>reject(reader.error);
    reader.readAsDataURL(file);
   });
   await img.decode();
   const c=document.createElement('canvas');
   const scale=Math.min(1,1500/Math.max(img.width,img.height));
   c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));
   const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);
   const data=c.toDataURL('image/jpeg',.8).split(',')[1];
   if(!data||data.length>1400000)throw Error('image');
   return data;

 }
 const host=document.createElement('div');
 host.dataset.brandManaged='';
 document.body.append(host);
 const root=host.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 *{box-sizing:border-box}dialog{background:white;color:#211e2f;border:0;width:min(540px,94vw);max-height:90vh;max-height:90dvh;border-radius:20px;padding:clamp(16px,4vw,28px);font:16px/1.45 NAMU,system-ui,sans-serif;overscroll-behavior:contain}
 dialog::backdrop{background:#060e26ad}h2,p{margin:0}h2{font-size:1.45rem}form,label{display:grid;gap:7px;min-width:0}form{gap:15px}
 select,textarea,button,input{font:inherit;max-width:100%;min-width:0;min-height:44px;color:inherit}select,textarea{width:100%;padding:9px;border:1px solid #89859c;background:white;border-radius:8px}input{width:100%}button,summary{cursor:pointer}button{border:0;padding:9px 15px;border-radius:10px;background:#eaeef8}button[type=submit]{color:white;background:#073fd0}button:disabled{opacity:.65}footer{display:flex;flex-wrap:wrap;gap:10px}pre,p,summary{font:15px/1.5 NAMU,system-ui,sans-serif;overflow-wrap:anywhere;white-space:pre-wrap}summary{color:#073fd0}p[role=status]{font-weight:bold}
 </style><dialog aria-labelledby="feedback-title"></dialog>`;
 const dialog=root.querySelector('dialog');
 // Keep typing in this dialog from triggering simulation shortcuts.
 root.addEventListener('keydown',event=>event.stopPropagation());
 function open(event){
  const info=context(),t=copy[info.lang],id=crypto.randomUUID();
  const journal=event.currentTarget.closest('dialog');
  const heading=journal?.querySelector('h2')?.textContent.trim();
  if(heading)info.title=heading+' · '+info.title;
  dialog.innerHTML=`<form><h2 id="feedback-title">${t[1]}</h2><p></p>
  <label>${t[2]}<select name="kind">${t[3].split('|').map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')}</select></label>
  <label>${t[4]}<textarea name="body" rows="4" required maxlength="3000"></textarea></label>
  <label>${t[5]}<select name="score"><option value="">${t[6]}</option><option value="1">1 — ${t[7]}</option><option>2</option><option>3</option><option>4</option><option value="5">5 — ${t[8]}</option></select></label>
  <label>${t[9]}<input name="photo" type="file" accept="image/jpeg,image/png,image/webp"></label>
  <input name="website" hidden tabindex="-1" autocomplete="off">
  <p>${t[10]}</p><details><summary>${t[11]}</summary><pre></pre></details>
  <p role="status"></p><footer><button type="submit">${t[12]}</button><button type="button">${t[13]}</button></footer></form>`;
  const f=dialog.querySelector('form'),status=f.querySelector('[role=status]'),submit=f.querySelector('[type=submit]');
  f.querySelector('p').textContent=info.title;
  f.querySelector('pre').textContent=t[18]+'\n'+[info.path,info.lang,info.browser,info.viewport,info.screen,JSON.stringify(info.config,null,2)].join('\n');
  f.querySelector('[type=button]').onclick=()=>dialog.close();
  f.onsubmit=async e=>{
   e.preventDefault();if(submit.disabled||!f.body.value.trim()){f.body.focus();return}
   submit.disabled=true;status.textContent=t[14];
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),35000);
   try{
    const image=await jpeg(f.photo.files[0]).catch(()=>{throw Error('image')});
    const res=await fetch(endpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',body:JSON.stringify({...info,id,kind:+f.kind.value,score:f.score.value,body:f.body.value.trim(),website:f.website.value,image}),signal:controller.signal});
    if(!res.ok||(await res.json()).ok!==true)throw Error();
    f.reset();submit.hidden=true;status.textContent=t[15];
    f.querySelectorAll('label,details,p:not([role])').forEach(el=>el.remove());f.querySelector('[type=button]').focus();
   }catch(err){submit.disabled=false;status.textContent=t[err.message==='image'?17:16]}
   finally{clearTimeout(timer)}
  };
  dialog.showModal();
 }

 // All pages use the same location, independent of experiment controls and routes.
 const strip=document.createElement('div');
 strip.className='feedback-strip';
 strip.dataset.brandManaged='';
 const header=$('header');
 if(header)header.after(strip);
 else document.body.prepend(strip);
 // On laboratory pages the lesson reader places the localized beta notice here.
 const homeNotice=location.pathname==='/'?document.createElement('span'):null;
 if(homeNotice)strip.append(homeNotice);
 const anchor=document.createElement('div');
 anchor.className='feedback-anchor';
 strip.append(anchor);
 function trigger(parent,css){
  const b=document.createElement('button');
  b.type='button';
  b.className=css;
  b.dataset.brandManaged='';
  b.addEventListener('click',open);
  parent.append(b);
  return b;
 }
 const button=trigger(anchor,'feedback-trigger');
 button.innerHTML='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"><path d="M5 3.5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8L5 21v-3.5a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2Z"/><path d="M7.5 8.5h9m-9 4h6"/></svg><span></span>';
 // Keep the primary action in the header and repeat it after the content on compact screens.
 const endStrip=document.createElement('div');
 endStrip.className='feedback-strip feedback-end';
 endStrip.dataset.brandManaged='';
 const footer=$('footer');if(footer)footer.before(endStrip);else document.body.append(endStrip);
 const endButton=trigger(endStrip,'feedback-trigger');
 const label=button.querySelector('span');
 // Native modal journals make the rest of the page inert. Give them their own trigger.
 const journalActions=$('#journal .actions,#journalDialog .journal-actions,#notebook .notebook-actions');
 const journalButton=journalActions?trigger(journalActions,'journal-feedback'):null;
 if(journalActions)journalActions.classList.add('has-feedback');
 function localise(){
  const t=copy[language()];
  if(homeNotice)homeNotice.textContent=t[0];
  anchor.dataset.label=t[1];
  label.textContent=t[1];
  button.title=t[1];endButton.textContent=t[1];button.setAttribute("aria-label",t[1]);
  if(journalButton)journalButton.textContent=t[1];
 }
 localise();
 new MutationObserver(localise).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 // Observe the space reserved for the button, never the moving button itself.
 // This keeps the layout stable when scrolling back and forth across the header.
 const wide=matchMedia('(min-width: 1600px)');
 wide.addEventListener('change',pin);
 let outside=false;
 function pin(){
  const expanded=document.body.classList.contains('scene-is-expanded');
  const toolbar=expanded&&$('.workbench.is-expanded .sceneToolbar,.is-expanded .sceneToolbar');
  if(toolbar&&!toolbar.querySelector('.scene-feedback'))trigger(toolbar,'scene-feedback').textContent=label.textContent;
  const floating=outside&&!expanded&&wide.matches;
  button.classList.toggle('is-floating',floating);
 }
 if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{
   outside=entry.intersectionRatio<0.75;
   pin();
  },{threshold:[0,0.75,1]}).observe(anchor);
 }
 new MutationObserver(pin).observe(document.body,{attributes:true,attributeFilter:['class']});
 pin();
})();
