import {prompts} from './first-step.js?v=labreview1';
import {typesetStep,watchEquations} from './equations.js?v=locale2';
// Add a reading path without replacing the simulation or its detailed reference.
const find = s => document.querySelector(s);
const words = {
 uk:['Чому так?','Передбач результат','Перевір своє пояснення','До досліду','Джерела','Крок'],
 en:['Why does this happen?','Make a prediction','Check your reasoning','Back to the experiment','Sources','Step'],
 it:['Perché succede?','Fai una previsione','Verifica il ragionamento','Torna all’esperimento','Fonti','Passo'],
 es:['¿Por qué ocurre?','Haz una predicción','Comprueba tu razonamiento','Volver al experimento','Fuentes','Paso']
};
const volume = n => ['OpenStax · University Physics '+n,'https://openstax.org/details/books/university-physics-volume-'+n];
const relativity = ['David Tong · General Relativity','https://www.davidtong.org/teaching/general-relativity/'];
const trajectories = ['NASA · Trajectories','https://science.nasa.gov/learn/basics-of-space-flight/chapter4-1/'];
const refs = {
 molecule:[
  ['PhotochemCAD · 010', 'https://omlc.org/spectra/PhotochemCAD/html/010.html'],
  ['NIST · ¹²C¹⁶O', 'https://webbook.nist.gov/cgi/cbook.cgi?ID=C630080&Mask=1000#Diatomic'],
  ['LAMDA · CO', 'https://home.strw.leidenuniv.nl/~moldata/CO.html']
 ],
 sunset:[['NOAA · Solar Calculation Details','https://gml.noaa.gov/grad/solcalc/calcdetails.html']],
 sky:[['NASA · Earth','https://spaceplace.nasa.gov/blue-sky/en/'],['NASA · Mars','https://science.nasa.gov/solar-system/planets/mars/what-does-a-sunrise-sunset-look-like-on-mars/']],
 pn:[relativity,['MPIfR · Periastron shift','https://www.mpifr-bonn.mpg.de/1416928/eckart_lec1.pdf#page=89']],
 schwarzschild:[relativity],lens:[relativity],clocks:[relativity],
 satellite:[volume(1),trajectories],transfer:[trajectories,volume(1)],wave:[volume(2),volume(3)]
};
const gravity=find('#lab.lab-layout'), energy=find('#laboratory'), sunset=find('#cities-section');
const theme=gravity?'gravity':energy?'energy':'light';
let current, chapter, shortcut, pending, revision=0;
const books=new Map();
// Write subscripts as text nodes so a formula remains selectable at any zoom.
function notation(el,text){
 const token=/r_g|E(?:пруж|мех|нагр|верх|низ|вих|вх|св|об|ін|п|к|ф|mech|heat|high|low|other|out|in|rot|vis|ph|p|k|_s)|I(?:пр|вих|вх|dir|out|in)|F(?:оп|d)|U(?:з|stop)|[θb](?:кр|crit)|vφ/gu;
 let offset=0;
 for(const match of text.matchAll(token)){
  const word=match[0];
  if(/[\p{L}]/u.test(text[match.index+word.length]||''))continue;
  const sub=document.createElement('sub');
  sub.textContent=word.slice(1).replace('_','');
  el.append(text.slice(offset,match.index),word[0],sub);
  offset=match.index+word.length;
 }
 el.append(text.slice(offset));
}
// Keep short examples, quantities and the last few words together when wrapping.
function readingSpaces(text){
 const join=part=>part.replaceAll(' ','\u00a0');
 return text
  .replace(/(\d) (?=(?:\d{3}|%|r_g|[кмн]?м|мкм|кг|год|хв|с|К|Н|В|Вт|Дж|еВ|[knmμ]?m|kg|s|c|K|N|V|W|J|eV)(?![\p{L}\d]))/gu,'$1\u00a0')
  .replace(/(?:\S+ [=×≈<>∝−+\/] )+\S+/gu,part=>part.length<=19?join(part):part.replace(/([=×≈<>∝−+\/]) /gu,'$1\u00a0'))
  .replace(/ ([^ ]+ [^ ]+)$/u,(match,pair)=>pair.length<=20?' '+join(pair):match);
}
function node(tag, text='', name=''){
 const el=document.createElement(tag);
 if(name)el.className=name;
 if(tag==='p')text=readingSpaces(text);
 for(const [i,part] of text.split('*').entries()){
  if(i%2){const b=document.createElement('strong'); b.textContent=part;el.append(b)}
  else if(tag==='p'||tag==='span')notation(el,part);
  else el.append(part);
 }
 return el;
}
function button(label,target){
 const b=node('button',label,'lesson-jump');
 b.type='button';
 b.dataset.brandManaged='';
 b.onclick=()=>{
  if(!target.hasAttribute('tabindex'))target.tabIndex=-1;
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'start',behavior:'instant'});
 };
 return b;
}
function readingKey(lines,lang){
 const index=['uk','en','it','es'].indexOf(lang);
 const formulas=lines.filter(line=>line.startsWith('=')).join(' ');
 const help=node('details','','lesson-key');
 help.append(node('summary',['Як читати ці формули?','How do I read these equations?','Come si leggono queste formule?','¿Cómo se leen estas fórmulas?'][index]));
 const notes=[
  [/./,'Знак = означає, що вирази ліворуч і праворуч мають однакове значення. Якщо дві величини записано поряд, їх множимо. Наприклад, 2x = 2 × x.','Both sides of = give the same value. Multiply quantities written side by side, as in 2x = 2 × x.','I due lati di = hanno lo stesso valore. I simboli di quantità affiancati si moltiplicano, come in 2x = 2 × x.','Ambos lados de = tienen el mismo valor. Multiplica las cantidades escritas una junto a otra, como en 2x = 2 × x.'],
  [/[\/½]/,'Над рискою дробу пишемо те, що ділимо. Це чисельник. Під рискою пишемо те, на що ділимо. Це знаменник. Наприклад, 6/3 = 2.','Above the fraction bar is the number or expression you divide. This is the numerator. Below the bar is what you divide by. This is the denominator. For example, 6/3 = 2.','Sopra la linea di frazione scriviamo il numero o l’espressione da dividere. È il numeratore. Sotto la linea scriviamo ciò per cui dividiamo. È il denominatore. Per esempio, 6/3 = 2.','Encima de la barra de fracción escribimos el número o la expresión que dividimos. Es el numerador. Debajo escribimos la cantidad por la que dividimos. Es el denominador. Por ejemplo, 6/3 = 2.'],
  [/⃗/,'Стрілка над літерою позначає *вектор*. Він має модуль і, якщо ненульовий, напрям. Довжина стрілки на рисунку в заданому масштабі показує *модуль* |v⃗|. Проєкція vₓ показує, як відбувається рух уздовж осі x. Знак мінус означає рух проти додатного напряму осі.','An arrow over a letter marks a *vector*. A nonzero vector has a direction. The length of its arrow, drawn to scale, gives its *magnitude* |v⃗|. The component vₓ is negative for motion opposite to the positive x direction.','La freccia sopra una lettera indica un *vettore*. Un vettore non nullo ha una direzione e un verso. La lunghezza della freccia in scala ne indica il *modulo* |v⃗|. La componente vₓ è negativa quando il moto è opposto al verso positivo dell’asse x.','Una flecha sobre una letra indica un *vector*. Un vector distinto de cero tiene dirección y sentido. La longitud de la flecha a escala representa su *módulo* |v⃗|. La componente vₓ es negativa si el movimiento se opone al sentido positivo del eje x.'],
  [/²|³|⁴/,'Маленька цифра вгорі вказує, скільки однакових множників узяти. Наприклад, 3² = 3 × 3 = 9.','A positive whole number written above a symbol tells you how many equal factors to multiply. For example, 3² = 3 × 3 = 9.','Il numero in alto conta i fattori uguali. Per esempio, 3² = 3 × 3 = 9.','El número de arriba cuenta los factores iguales. Por ejemplo, 3² = 3 × 3 = 9.'],
  [/√/,'Яке невід’ємне число, помножене саме на себе, дає 9? Відповідь 3 записують як √9 = 3. Це квадратний корінь.','Which nonnegative number times itself gives 9? The answer is 3. We write this square root as √9 = 3.','Quale numero non negativo moltiplicato per se stesso dà 9? La risposta è 3. Scriviamo questa radice quadrata come √9 = 3.','¿Qué número no negativo multiplicado por sí mismo da 9? Es 3. Escribimos esta raíz cuadrada como √9 = 3.'],
  [/Δ/,'Грецька літера Δ (дельта) позначає різницю. Якщо координата x змінилася з 2 до 5 м, то Δx = 5 м − 2 м = 3 м.','The Greek letter Δ (delta) marks a difference. If x changes from 2 to 5 m, then Δx = 5 m − 2 m = 3 m.','La lettera greca Δ (delta) indica una differenza. Se x passa da 2 a 5 m, Δx = 5 m − 2 m = 3 m.','La letra griega Δ (delta) indica una diferencia. Si x pasa de 2 a 5 m, Δx = 5 m − 2 m = 3 m.'],
  [/sin|cos/,'Намалюй прямокутний трикутник і вибери гострий кут. Поділи довжину протилежного катета на довжину найдовшої сторони — отримаєш синус (sin). Для косинуса (cos) візьми прилеглий катет.','Pick an acute angle in a right triangle. Divide the opposite side by the longest side to get its sine (sin). Use the adjacent leg instead for the cosine (cos).','Scegli un angolo acuto in un triangolo rettangolo. Dividi il cateto opposto per il lato più lungo per ottenere il seno (sin). Usa il cateto adiacente per il coseno (cos).','Elige un ángulo agudo en un triángulo rectángulo. Divide el cateto opuesto por el lado más largo para obtener el seno (sin). Usa el cateto adyacente para el coseno (cos).'],
  [/π/,'Поділи довжину кола на його діаметр. Це число π (пі), приблизно 3,14. Повний оберт становить 2π радіанів, тобто 360°.','Divide the circumference by the diameter to get π (pi), about 3.14. A full turn is 2π radians or 360°.','Dividendo la circonferenza per il diametro ottieni π (pi greco), circa 3,14. Un giro misura 2π radianti, cioè 360°.','Al dividir la longitud de la circunferencia por el diámetro obtienes π (pi), aproximadamente 3,14. Una vuelta mide 2π radianes, es decir, 360°.'],
  [/∝/,'Знак ∝ читаємо «пропорційно». Наприклад, якщо I ∝ E₀², то збільшення E₀ утричі збільшує I у 3² = 9 разів.','The symbol ∝ means “is proportional to”. If I ∝ E₀², tripling E₀ multiplies I by 3² = 9.','Il segno ∝ significa «è proporzionale a». Se I ∝ E₀², triplicando E₀ moltiplichi I per 3² = 9.','El signo ∝ se lee «es proporcional a». Si I ∝ E₀², al triplicar E₀ multiplicas I por 3² = 9.'],
  [/exp\(/,'Запис exp(x) означає число e ≈ 2,718, піднесене до степеня x. Наприклад, exp(−1) = 1/e ≈ 0,368.','The notation exp(x) means the number e ≈ 2.718 raised to the power x. For example, exp(−1) = 1/e ≈ 0.368.','La scrittura exp(x) indica il numero e ≈ 2,718 elevato alla potenza x. Per esempio, exp(−1) = 1/e ≈ 0,368.','La expresión exp(x) indica el número e ≈ 2,718 elevado a la potencia x. Por ejemplo, exp(−1) = 1/e ≈ 0,368.'],
  [/≈/,'Знак ≈ читаємо «приблизно дорівнює». У розрахунку є округлення або спрощення.','Read ≈ as “approximately equal to”. The calculation uses rounding or a simplification.','Il segno ≈ significa «circa uguale a». Il calcolo usa un arrotondamento o una semplificazione.','El signo ≈ significa «aproximadamente igual a». El cálculo usa un redondeo o una simplificación.']
 ];
 for(const [test,...translations] of notes)if(test.test(formulas))help.append(node('p',translations[index]));
 return help;
}
function write(id,lang,content,anchor,bar){
 const [title,...lines]=content;
 const host=sunset?find('#simulation'):energy?find('#laboratory .scene-header'):gravity?find('#lab .lab-heading'):find('#main .exphead');
 find('.first-observation')?.remove();
 if(host&&prompts[id]){
   const hint=node('p',prompts[id][lang],'first-observation '+theme);
   hint.dataset.brandManaged='';hint.lang=lang;
   if(sunset)host.prepend(hint);else host.after(hint);
 }
 const [why,predict,check,back,sources,step]=words[lang];
 const section=node('article','','lesson-reader '+theme);
 section.dataset.brandManaged='';
 section.dataset.lesson=id;
 section.lang=lang;
 section.setAttribute('aria-labelledby','lesson-heading');
 const heading=node('h2',title);heading.id='lesson-heading';
 section.append(heading);
 let count=0;
 for(let n=0;n<lines.length-2;n++){
  const line=lines[n];
  if(line.startsWith('=')){
   if(count===0)section.append(readingKey(lines,lang));
   const box=node('div','','lesson-step');
   box.append(node('span',step+' '+(++count)));
   const formula=node('div','','lesson-math');
   for(const term of line.slice(1).replace(/ +· +/g,'   ').replace(/ +→ +/g,'   → ').split(/\s{3,}/)){
    const item=node('span',term);
    typesetStep(item);
    formula.append(item);
   }
   box.append(formula,node('p',lines[++n]));
   section.append(box);
  }else section.append(node('p',line));
 }
 const task=node('div','','lesson-question');
 const details=node('details');
 details.append(node('summary',check),node('p',lines.at(-1)));
 task.append(node('strong',predict),node('p',lines.at(-2).slice(1)),details);
 section.append(task);
 const foot=node('div','','lesson-end');
 foot.append(button('↑ '+back,bar),node('span',sources));
 for(const [label,url] of refs[id]||[volume(theme==='light'?3:1)]){
  const link=node('a',label+' ↗');link.href=url;link.target='_blank';link.rel='noopener';foot.append(link);
 }
 section.append(foot);
 chapter=section;
 shortcut=button(why+' ↓',section);
 shortcut.dataset.lessonLink=id;
 if(theme==='light'&&!sunset)anchor.prepend(section);
 else anchor.before(section);
 bar.append(shortcut);
}
// Keep the testing notice under the header, even on experiment routes
// where the feedback button moves to the controls.
const notice=document.createElement('span');
notice.className='lab-notice';
notice.dataset.brandManaged='';
const testing={
 uk:'Лабораторія працює в тестовому режимі',
 en:'The lab is in beta',
 it:'Il laboratorio è in fase di prova',
 es:'El laboratorio está en fase de pruebas'
};
function updateNotice(lang){
 const header=find('body > header');
 if(!header)return;
 const strip=find('body > header + .feedback-strip');
 if(notice.textContent!==testing[lang])notice.textContent=testing[lang];
 if(strip){
  if(notice.parentElement!==strip)strip.prepend(notice);
 }else if(header.nextElementSibling!==notice)header.after(notice);
}
async function sync(){
 const request=++revision;
 const lang=Object.hasOwn(words,document.documentElement.lang)?document.documentElement.lang:'uk';
 updateNotice(lang);
 const id=sunset?'sunset':gravity||energy?new URLSearchParams(location.search).get('experiment'):location.hash.match(/^#lab\/(\w+)/)?.[1]||find('#calculations [data-lesson]')?.dataset.lesson;
 const anchor=sunset?find('#why'):gravity?find(({satellite:'#satelliteTheory',transfer:'#transferTheory',projectile:'#projectileTheory'})[id]||'#standardExperiment .lab-procedure'):energy?find('#laboratory .investigate'):find('#calculations');
 const bar=sunset?find('#simulation'):find('.lab-switches');
 const key=lang+'/'+id;
 if(!id||id==='cosmic')find('.first-observation')?.remove();
 if(!id||!anchor||!bar||gravity?.hidden||energy?.hidden){current=null;return}
 if(current===key&&chapter?.isConnected&&shortcut?.isConnected)return;
 if(!books.has(lang)){
  const book=sunset&&lang!=='uk'
   ? import('../../light/earth-sky/sunset/lessons.js?v=1').then(m=>({sunset:m.default[lang]}))
   : import('./'+lang+'.js?v='+ (id==='molecule'?'molecules1':'vectors1')).then(m=>m.default);
  books.set(lang,book);
 }
 const book=await books.get(lang);
 if(request!==revision||!Object.hasOwn(book,id)||!anchor.isConnected||!bar.isConnected)return;
 chapter?.remove();shortcut?.remove();
 current=key;
 write(id,lang,book[id],anchor,bar);
 if(theme==='light'&&!sunset)anchor.dispatchEvent(new Event('lessonready',{bubbles:true}));
}
function schedule(){
 if(pending)return;
 pending=requestAnimationFrame(()=>{pending=0;sync()});
}
const observer=new MutationObserver(schedule);
for(const el of [gravity,energy,find('#main'),find('#projectileHost'),find('#satelliteHost'),find('#transferHost'),find('#labTitle'),find('#experimentTitle')]){
 if(el)observer.observe(el,{childList:true,attributes:true,attributeFilter:['hidden']});
}
observer.observe(document.body,{childList:true});
observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
document.addEventListener('click',schedule,true);
window.addEventListener('hashchange',schedule);
window.addEventListener('popstate',schedule);
schedule();

watchEquations();
