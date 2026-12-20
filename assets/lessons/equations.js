// Typeset the notation used in the labs. Each run is reduced inside-out:
// indices and groups first, then the operands on either side of each bar.
// Plain text around the expression is left in its original language.
const subChars='₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵧᵩ';
const supChars='⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁱʲᵏᵐᵍ';
const decode=(s,from,to)=>Array.from(s,c=>to[from.indexOf(c)]??c).join('');
const isSlot=c=>c>='\ue000'&&c<='\uf8ff';
const textOf=parts=>parts.map(p=>p.source).join('');
const needsMath=/[\/½⃗]|_\{/u;
const mathChar=String.raw`[A-Za-zΑ-ωℐℓℏṙṀ∞☉⊕⊥′″⃗̄\ue000-\uf8ff]`;
const number=String.raw`\d`;
const atom='(?:'+number+'|'+mathChar+'|°)+';
const factor=String.raw`(?:${atom})(?:\s+(?:еВ|eV|хв|год))?`;
const numerator=new RegExp(String.raw`(?:${atom}\s*×\s*)*${factor}$`,'u');
const denominator=new RegExp('^'+atom,'u');
const units=/^(?:(?:km|cm|m|rad)\/s|(?:W|V|N|kg|rad)\/m|(?:M?J|mJ)\/(?:kg|K)|W\/Hz)$/u;

function parse(source,whole=false){
 const slots=[];
 const save=item=>String.fromCharCode(0xe000+slots.push(item)-1);
 const at=c=>slots[c.charCodeAt(0)-0xe000];
 function expand(s){
  const parts=[];
  for(const piece of s.split(/([\ue000-\uf8ff])/u)){
   if(piece)parts.push(isSlot(piece)?at(piece):{type:'text',source:piece});
  }
  return parts;
 }
 const unpack=s=>textOf(expand(s));
 const slot=(type,source,more={})=>save({type,source,...more});
 function reduce(s){
  // Leave unit abbreviations, filter orientations and nonmathematical labels alone.
  const bars=[...s.matchAll(/\//g)].reverse();
  for(const match of bars){
   const before=s.slice(0,match.index).trimEnd(),after=s.slice(match.index+1).trimStart();
   let a=before.match(numerator)?.[0],b=after.match(denominator)?.[0];
   if(!a)continue;
   // A bracket to the right of a grouped denominator starts a new factor.
   if(b&&isSlot(b[0])&&at(b[0]).type==='group'){
    let j=1;
    while(j<b.length&&isSlot(b[j])&&['sup','sub'].includes(at(b[j]).type))j++;
    b=b.slice(0,j);
   }
   if(!b&&after.startsWith('∫'))b=after.match(/^∫[\ue000-\uf8ff]\s+I[\ue000-\uf8ff]\s+dx′/u)?.[0];
   if(!b&&after.startsWith('км')&&a==='B')b='км';
   if(!b&&whole&&after.startsWith('год'))b='год';
   if(!b)continue;
   if(b==='sin')b=after.match(/^sin\s+[Α-ω]/u)?.[0]||b;
   if(whole&&/^\d+$/.test(b)&&after.startsWith(b+' год'))b+=' год';
   const plain=unpack(a)+'/'+unpack(b);
   if(!whole&&(units.test(plain.replace(/\^\{[^}]+\}|[²³⁻¹⁴]/gu,''))||/°\/\d/.test(plain)||
      /[A-Za-z]{5,}/.test(a+b)||/^0[1-9]$/.test(a)))continue;
   // Products with spaces and integrals in the theory pages.
   const product=before.match(/(?:π[aDd]|v[\ue000-\uf8ff]*)?\s*sin\s+[\wΑ-ω\ue000-\uf8ff]+$|v[\ue000-\uf8ff]+\s+sin[\ue000-\uf8ff]$|[μM]\s+[\ue000-\uf8ff]$|ρ[\ue000-\uf8ff]\s+C[\ue000-\uf8ff]\s+A\s+(?:[\ue000-\uf8ff]\s+)?v?[\ue000-\uf8ff]+$|A\s+r[\ue000-\uf8ff],a\s+exp[\ue000-\uf8ff]$/u);
   if(product)a=product[0].trimStart();

   const start=before.length-a.length,end=s.length-after.length+b.length;
   const top=expand(a),bottom=expand(b);
   const frac=slot('fraction',unpack(s.slice(start,end)),{top,bottom});
   s=s.slice(0,start)+frac+s.slice(end);
  }
  return expand(s);
 }
 let code=source
  .replace(/([_^])\{([^{}]+)\}|\^\[([^\]]+)\]|_([a-zA-Z]+|⊥)|[₀-₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵧᵩ]+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁱʲᵏᵐᵍ]+/gu,
   (raw,sign,label,power,latin)=>{
    const sub=sign==='_'||latin||subChars.includes(raw[0]);
    const value=label||power||latin||(sub?decode(raw,subChars,'0123456789aehijklmnoprstuvxyφ'):decode(raw,supChars,'0123456789−+ijkmg'));
    return slot(sub?'sub':'sup',raw,{value});
   })
  .replace(/\d+(?:(?:[ \u00a0\u202f]\d{3})+(?:[.,]\d+)?|[.,]\d+)/gu,raw=>slot('number',raw))
  .replace(/([A-Za-z0-9])⃗/gu,(raw,base)=>slot('vector',raw,{base}))
  .replace(/½/g,raw=>slot('fraction',raw,{top:expand('1'),bottom:expand('2')}))
  .replace(/\|([^|\s](?:[^|]*?[^|\s])?)\|/gu,(raw,body)=>slot('group',unpack(raw),{open:'|',close:'|',body:reduce(body)}));
 // Brackets keep a whole sum or product on the correct side of a fraction.
 const group=/(√)?(\([^()[\]{}]*\)|\[[^()[\]{}]*\]|\{[^()[\]{}]*\})/gu;
 let prev;
 do{
  prev=code;
  code=code.replace(group,(raw,root,pair)=>slot(root?'root':'group',unpack(raw),{
   open:pair[0],close:pair.at(-1),body:reduce(pair.slice(1,-1))
  }));
 }while(code!==prev);
 code=code.replace(/√(\d+|[a-zA-ZΑ-ω]+[\ue000-\uf8ff]*|[\ue000-\uf8ff]+)/gu,(raw,body)=>slot('root',unpack(raw),{body:expand(body)}));
 return reduce(code);
}

// MathML output. Use semantic fractions, radicals and combined sub/superscripts.
// The browser handles stretchable fences and the sizing of nested expressions.
function m(name,...children){
 const el=document.createElementNS('http://www.w3.org/1998/Math/MathML',name);
 el.append(...children);
 return el;
}
function variable(s){
 const el=m('mi',s);
 if(s.length>1||s==='π')el.setAttribute('mathvariant','normal');
 return el;
}
function operands(parts){
 if(parts.length===1&&parts[0].type==='group'&&parts[0].open!=='|')return row(parts[0].body);
 return row(parts);
}
function row(parts){
 const nodes=[];
 function script(kind,label){
  const base=nodes.pop()||m('mrow');
  const arg=/^\d+$/.test(label)?m('mn',label):label.includes('/')||/^\d*[xyzijkφ]$/u.test(label)?row(parse(label)):m('mrow',m('mtext',label));
  if(base.localName==='msub'&&kind==='sup')nodes.push(m('msubsup',...base.childNodes,arg));
  else if(base.localName==='msup'&&kind==='sub')nodes.push(m('msubsup',base.firstChild,arg,base.lastChild));
  else nodes.push(m('m'+kind,base,arg));
 }
 for(const part of parts){
  const {type,source}=part;
  if(type==='fraction')nodes.push(m('mfrac',operands(part.top),operands(part.bottom)));
  else if(type==='root')nodes.push(m('msqrt',row(part.body)));
  else if(type==='group')nodes.push(m('mrow',m('mo',part.open),row(part.body),m('mo',part.close)));
  else if(type==='sub'||type==='sup')script(type,part.value);
  else if(type==='vector'){
   const arrow=m('mo','→');
   arrow.setAttribute('stretchy','false');
   arrow.style.fontSize='.67em';
   const mark=m('mover',part.base==='0'?m('mn','0'):variable(part.base),arrow);
   mark.setAttribute('accent','true');
   nodes.push(mark);
  }
  else if(type==='number')nodes.push(m('mn',source.replace(/\s/g,'\u2009')));
  else for(const token of source.match(/arcsin|sin|cos|exp|ln|eV|еВ|нм|nm|год|хв|км|km|см|\d+|\S/gu)||[]){
   if(/^\d+$/.test(token))nodes.push(m('mn',token));
   else if(/^(еВ|eV|нм|nm|год|хв|км|km|см)$/.test(token))nodes.push(m('mtext','\u2009'+token));
   else if(token==='↑'||token==='⊕'||token==='☉')script('sub',token);
   else if(token==='⃗'||token==='̄'){
    const accent=m('mo',token==='⃗'?'→':'¯');
    const marked=m('mover',nodes.pop()||m('mrow'),accent);
    marked.setAttribute('accent','true');
    nodes.push(marked);
   }
   else if(/[\p{L}ℓℏℐ]/u.test(token))nodes.push(variable(token));
   else nodes.push(m('mo',token));
  }
 }
 return m('mrow',...nodes);
}
function equation(parts){
 const el=m('math',row(parts));
 el.classList.add('lab-equation');
 el.setAttribute('display','inline');
 return el;
}
function containsFraction(item){
 return item.type==='fraction'||item.body?.some(containsFraction);
}
function mixed(el,parts){
 for(let i=0;i<parts.length;i++){
  const item=parts[i];
  if(item.type==='vector'){
   const expr=[item];
   while(['sub','sup'].includes(parts[i+1]?.type))expr.push(parts[++i]);
   el.append(equation(expr));
  }else if(item.type==='fraction'||item.type==='root'){
   el.append(equation([item]));
  }else if(item.type==='group'){
   if(item.body.length===1&&item.body[0].type==='fraction'&&parts[i+1]?.type==='sup'){
    el.append(equation([item,parts[++i]]));
   }else{
    el.append(item.open);mixed(el,item.body);el.append(item.close);
   }
  }else if((item.type==='sub'||item.type==='sup')&&/^[_^]/u.test(item.source)){
   const tag=document.createElement(item.type);
   if(item.value.includes('/'))tag.append(equation(parse(item.value)));
   else tag.textContent=item.value;
   el.append(tag);
  }else el.append(item.source);
 }
}
export function typesetStep(el){
 const source=Array.from(el.childNodes,linear).join('');
 const parts=parse(source,true);
 if(textOf(parts)===source)el.replaceChildren(equation(parts));
}

// Read existing HTML subscripts without flattening paragraphs, links or controls.
function linear(node){
 if(node.nodeType===3)return node.data;
 if(node.localName==='sub'||node.localName==='sup')return (node.localName==='sub'?'_':'^')+'{'+node.textContent+'}';
 return Array.from(node.childNodes,linear).join('');
}
const saved=new WeakMap();
function formatRun(nodes){
 const s=nodes.map(linear).join('');
 if(!needsMath.test(s)||/[\ue000-\uf8ff]/u.test(s))return;
 const parts=parse(s);
 if(textOf(parts)!==s||(!/[⃗]|_\{/u.test(s)&&!parts.some(containsFraction)))return;
 const box=document.createElement('span');
 box.className='lab-typeset';
 box.dataset.brandManaged='';
 mixed(box,parts);
 saved.set(box,nodes);
 nodes[0].before(box);
 for(const node of nodes)node.remove();
}
function formatElement(el){
 const nodes=Array.from(el.childNodes);
 let run=[];
 for(const node of nodes){
  if(node.nodeType===3||node.matches?.('sub,sup,span[data-math-source]'))run.push(node);
  else if(run.length){formatRun(run);run=[]}
 }
 if(run.length)formatRun(run);
}
const regions=[
 '.disk-info p','#comparison th','#sourceList p','#timelineValue',
 '.lesson-reader p','.lesson-reader h2','#theoryContent','#worked','.theoryarticle','.theoryaside','.topic-equations',
 '.theory-grid','.model-list','.topic-equation','.intro-formula','.sat-theory','.transfer-theory',
 '.black-hole-guide','.gp-theory-block','#procedure','#gp-procedure','.geometry-learning',
 '.energy-theory','.intro-prose','.theorycard','.formula','.investigate','.stagefoot',
 '.topic-layout','.topic-details','.topic-symbols','.theory-intro','.metric label','.metric span','.map-clock strong','.clock-dashboard','.scene-caption',
 '#sceneNote','#cubeGainWrap','#live>span','.field label','.control-heading','.param-head label'
].join(',');
const ignore='math,svg,button,a,code,pre,script,style,canvas,select,textarea,.lab-typeset,.lesson-math,.mathfrac';
function typesetRegion(root){
 if(!root.isConnected||root.closest(ignore))return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const parents=new Set();
 for(let n=walker.nextNode();n;n=walker.nextNode()){
  if(!needsMath.test(n.data))continue;
  let p=n.parentElement;
  if(p.closest(ignore))continue;
  if(p.matches('sub,sup'))p=p.parentElement;
  if(p.matches('[data-math-source]'))p=p.parentElement;
  parents.add(p);
 }
 for(const el of parents)formatElement(el);
}
export function watchEquations(){
 // Localisation retains the original nodes as translation keys. Put them back
 // before a language switch, then typeset the newly translated text.
 function restore(){
  for(const el of document.querySelectorAll('.lab-typeset')){
   const original=saved.get(el);
   if(original)el.replaceWith(...original);
  }
 }
 // Energy also translates on initial load. Restore in the same call stack
 // as its dictionary pass so the observer cannot reformat the old language.
 document.addEventListener('lab-before-translate',restore);
 document.addEventListener('click',event=>{
  if(event.target.closest?.('[data-lang]'))restore();
 },true);
 const pending=new Set();
 let scheduled=false;
 function request(root){
  pending.add(root);
  if(scheduled)return;
  scheduled=true;
  queueMicrotask(()=>{
   scheduled=false;
   for(const root of pending)typesetRegion(root);
   pending.clear();
  });
 }
 const observer=new MutationObserver(records=>{
  for(const change of records){
   if(!change.target.isConnected)continue;
   const el=change.target.nodeType===3?change.target.parentElement:change.target;
   if(el.namespaceURI!=='http://www.w3.org/1999/xhtml'||el.closest(ignore))continue;
   if(change.type==='characterData'){
    if(needsMath.test(change.target.data)&&el.closest(regions))request(el.closest(regions));
    continue;
   }
   for(const n of change.addedNodes){
    if(!n.isConnected||n.nodeType===8||n.matches?.(ignore))continue;
    if(n.nodeType===3){
     if(needsMath.test(n.data)&&el.closest(regions))request(el.closest(regions));
    }else if(n.nodeType===1&&n.namespaceURI==='http://www.w3.org/1999/xhtml'){
     const parent=n.closest(regions);
     if(parent)request(parent);
     else n.querySelectorAll(regions).forEach(request);
    }
   }
  }
 });
 observer.observe(document.body,{childList:true,subtree:true,characterData:true});
 document.querySelectorAll(regions).forEach(request);
}
