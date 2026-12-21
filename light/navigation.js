// A link to an explanation must still identify the experiment when copied,
// opened in a new tab, or restored after a language switch.
const sections=new Set(['main','calculations','sky-parameters']);
function jump(id){
 const node=document.getElementById(id==='sky-parameters'?'sky-parameters-title':id);
 if(!node)return;
 node.tabIndex=-1;
 node.focus({preventScroll:true});
 node.scrollIntoView({block:'start',behavior:'instant'});
}
function currentTarget(){
 const [,id,part]=location.hash.match(/^#lab\/([a-z]+)(?:\/([a-z-]+))?$/)||[];
 return {id,part:sections.has(part)?part:null};
}
function updateLinks(id){
 const prefix=id?'#lab/'+id+'/':'#';
 document.querySelector('header .brand').href='?lang='+document.documentElement.lang;
 document.querySelector('header nav [data-theory]').href=id?prefix+'calculations':'#basics';
 document.querySelector('a.skip').href=prefix+'main';
 if(id)for(const a of document.querySelectorAll('#main a[href="#calculations"]'))a.href=prefix+'calculations';
}
export function navigate(experiments,active,stop,lab,home){
 const {id,part}=currentTarget();
 const experiment=experiments.find(e=>e.id===id);
 const hash=location.hash;
 if(!experiment){
  stop();
  if(!document.getElementById('experiments'))home();
  updateLinks(null);
  const dest=hash==='#theory'?'basics':hash.slice(1);
  if(['experiments','basics','earth-sky','main'].includes(dest)){
   requestAnimationFrame(()=>{if(location.hash===hash)jump(dest)});
  }else window.scrollTo(0,0);
  return;
 }
 if(active!==experiment){stop();lab(experiment)}
 updateLinks(id);
 if(part){
  requestAnimationFrame(()=>{if(location.hash===hash)jump(part)});
 }else window.scrollTo(0,0);
}
// Clicking the same section twice does not generate a second hashchange.
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href]');
 if(!link||link.href!==location.href||event.defaultPrevented||event.button!==0||
    event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
 const {part}=currentTarget();
 if(part){event.preventDefault();jump(part)}
});

// The reading module prepends the lesson asynchronously. Scroll anchoring
// would otherwise keep the previous first paragraph in view on mobile.
document.addEventListener('lessonready',()=>{
 const {part}=currentTarget();
 if(part==='calculations'||part==='sky-parameters'){
  const hash=location.hash;
  requestAnimationFrame(()=>{if(location.hash===hash)jump(part)});
 }
});
