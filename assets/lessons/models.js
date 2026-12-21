// Native disclosures keep the content searchable and support keyboard navigation.
const prompts = {
  uk: ['Цікаво, як працюють обчислення?', 'Нумо розглянемо моделі та припущення для цієї лабораторії.', 'Нумо розглянемо модель і припущення для цього досліду.'],
  en: ['Curious about the calculations?', 'Explore the models and assumptions behind this lab.', 'Explore the model and assumptions behind this experiment.'],
  it: ['Come funzionano i calcoli?', 'Scopriamo i modelli e le ipotesi alla base di questo laboratorio.', 'Scopriamo il modello e le ipotesi alla base di questo esperimento.'],
  es: ['¿Cómo se hacen los cálculos?', 'Veamos los modelos y los supuestos de este laboratorio.', 'Veamos el modelo y los supuestos de este experimento.']
};
function label(box) {
  const lang = document.documentElement.lang;
  const copy = prompts[lang] || prompts.uk;
  const summary = box.querySelector(':scope > summary');
  if (summary.dataset.prompt === lang) return;
  summary.dataset.brandManaged = '';
  summary.dataset.prompt = lang;
  const question = document.createElement('span');
  const invitation = document.createElement('span');
  question.textContent = copy[0];
  invitation.textContent = copy[box.hasAttribute('data-lab') ? 1 : 2];
  summary.replaceChildren(question, ' ', invitation);
}
function update() {
  // The three custom gravity experiments rebuild these blocks on a language change.
  for (const el of document.querySelectorAll('#transferTheory,#satelliteTheory,#gp-theory')) {
    if (el.closest('.model-notes')) continue;
    const box = document.createElement('details');
    box.className = 'model-notes';
    el.before(box);
    box.append(document.createElement('summary'), el);
    // Keep direct jumps to the theory section on the visible control.
    if (el.id !== 'gp-theory') {
      box.id = el.id;
      el.removeAttribute('id');
    }
  }
  document.querySelectorAll('details.model-notes').forEach(label);
  openGravityNotes();
}
const energy = document.getElementById('modelHeading');
if (energy) {
  const reveal = () => {
    if (location.hash === '#modelHeading') energy.open = true;
  };
  reveal();
  window.addEventListener('hashchange', reveal);
  document.querySelector('[data-home-section="modelHeading"]')?.addEventListener('click', () => { energy.open = true; });
}
function openGravityNotes() {
  if (!['#satelliteTheory','#transferTheory'].includes(location.hash)) return;
  const panel=document.getElementById(location.hash.slice(1));
  if (!panel?.matches('details.model-notes') || panel.open) return;
  panel.open=true;
  requestAnimationFrame(()=>panel.scrollIntoView({block:'start'}));
}
if(document.querySelector('#lab.lab-layout')){
  window.addEventListener('hashchange',openGravityNotes);
  document.getElementById('theoryLink')?.addEventListener('click',event=>{
    if(event.currentTarget.hash===location.hash)openGravityNotes();
  });
}
const observer = new MutationObserver(update);
observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
for (const host of document.querySelectorAll('#main,#satelliteHost,#projectileHost,#transferHost')) {
  observer.observe(host,{childList:true});
}
update();
