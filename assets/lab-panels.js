// Same-origin enhancement shared by the three GitHub Pages projects.
(()=>{
 const copy={
  uk:['Налаштуй дослід','Досліди','Налаштування','Показати','Сховати'],
  en:['Set up the experiment','Experiments','Settings','Show','Hide'],
  it:['Configura l’esperimento','Esperimenti','Impostazioni','Mostra','Nascondi'],
  es:['Configura el experimento','Experimentos','Ajustes','Mostrar','Ocultar']
 };
 const gravity=document.querySelector('#lab.lab-layout');
 const energy=document.querySelector('#laboratory');
 const root=gravity||energy||document.querySelector('#main');
 if(!root)return;
 const words=()=>copy[document.documentElement.lang]||copy.en;
 function setup(){
  const anchor=gravity?.querySelector('.lab-heading')||energy?.querySelector('.section-line')||root.querySelector('.labgrid');
  if(!anchor)return;
  let bar=root.querySelector('.lab-switches');
  if(!bar){
   bar=document.createElement('div');
   bar.className='lab-switches';
   bar.dataset.brandManaged='';
   anchor.before(bar);
   for(const key of (gravity||energy?['catalog','options']:['options'])){
    const button=document.createElement('button');
    button.type='button';
    button.dataset.panel=key;
    button.onclick=()=>{
     root.classList.toggle('fold-'+key);
     setup();
     requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')));
    };
    bar.append(button);
   }
  }
  const [title,catalog,options,show,hide]=words();
  for(const button of bar.querySelectorAll('button[data-panel]')){
   const key=button.dataset.panel,open=!root.classList.contains('fold-'+key);
   const label=key==='catalog'?catalog:options;
   button.setAttribute('aria-expanded',String(open));
   button.title=(open?hide:show)+' '+label.toLocaleLowerCase();
   const text=(open?'− ':'+ ')+label;
   if(button.textContent!==text)button.textContent=text;
  }
  for(const panel of root.querySelectorAll('.transfer-controls')){
   if(!panel.querySelector('h3'))panel.prepend(document.createElement('h3'));
  }
  for(const h of root.querySelectorAll('.transfer-controls>h3,.sat-settings>h3,.controls-card .card-title h3,.gp-controls>h3,.settings>h3,.settings-card .card-heading h2')){
   if(h.textContent!==title)h.textContent=title;
  }
 }
 setup();
 // Light replaces its entire main element's contents on route changes.
 const observer=new MutationObserver(setup);
 observer.observe(root,{childList:true});
 for(const id of ['satelliteHost','transferHost','projectileHost']){
  const host=document.getElementById(id);
  if(host)observer.observe(host,{childList:true});
 }
 observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
