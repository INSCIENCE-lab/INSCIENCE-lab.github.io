export const lang=document.documentElement.lang;
export const tr=(uk,en,it,es)=>({uk,en,it,es})[lang]||en;
export const unit=tr('еВ','eV','eV','eV'), nm=tr('нм','nm','nm','nm');
export const num=(x,d=3)=>Number(x.toFixed(d)).toLocaleString(lang,{maximumFractionDigits:d,useGrouping:false});
export const dye=tr('Флуоресцеїн в етанолі','Fluorescein in ethanol','Fluoresceina in etanolo','Fluoresceína en etanol');
export const lineTitle=tr('Положення ліній CO','CO line positions','Posizione delle righe del CO','Posiciones de las líneas de CO');
export const bandTitle=tr('Виміряний спектр флуоресценції','Measured fluorescence spectrum','Spettro di fluorescenza misurato','Espectro de fluorescencia medido');

export function configureMolecule(exps){
 const e=exps.find(e=>e.id==='molecule');
 const view=e.fields.find(f=>f.key==='view');
 view.options[0][1]=tr('Молекула та світло','Molecule and light','Molecola e luce','Molécula y luz');
 const transition=e.fields.find(f=>f.key==='transition');
 transition.value='fluorescence';
 transition.options=[
  ['fluorescence',tr('Флуоресценція','Fluorescence','Fluorescenza','Fluorescencia')+' · '+tr('флуоресцеїн','fluorescein','fluoresceina','fluoresceína')],
  ['rotation',tr('Обертання','Rotation','Rotazione','Rotación')+' · CO'],
  ['vibration',tr('Коливання й обертання','Vibration and rotation','Vibrazione e rotazione','Vibración y rotación')+' · CO'],
  ['electronic',tr('Електронний перехід','Electronic transition','Transizione elettronica','Transición electrónica')+' · CO']
 ];
 e.note=tr(
  'Флуоресцеїн в етанолі дає широку смугу. У трьох режимах для газу CO позначено окремі лінії. Їхня висота лише виділяє вибраний перехід.',
  'Fluorescein in ethanol emits a broad band. The three gas-phase CO modes show individual lines. Their heights only highlight the selected transition.',
  'La fluoresceina in etanolo emette una banda larga. Nelle tre modalità del CO gassoso le altezze delle righe servono solo a evidenziare la transizione scelta.',
  'La fluoresceína en etanol emite una banda ancha. En los tres modos del CO gaseoso, la altura de las líneas solo sirve para resaltar la transición elegida.');
 e.observe=tr(
  'Запусти дослід. Простеж, як розчин поглинає фіолетове світло й випромінює зелене. Відкрий «Енергетичні рівні» й порівняй енергії двох фотонів. На графіку торкнися зеленої ділянки спектра.',
  'Run the experiment. Follow the absorption of violet light and the emission of green light. Switch to energy levels and compare the two photon energies. Tap the green region of the spectrum.',
  'Avvia l’esperimento. Osserva come la soluzione assorbe luce viola ed emette luce verde. Passa ai livelli energetici e confronta le energie dei due fotoni. Tocca la regione verde dello spettro.',
  'Inicia el experimento. Observa cómo la disolución absorbe luz violeta y emite luz verde. Pasa a los niveles de energía y compara las energías de los dos fotones. Toca la zona verde del espectro.');
 e.task=tr(
  'Перейди від флуоресцеїну до CO. Обери обертання й порівняй переходи J = 1 → 0 та J = 3 → 2. Яка хвиля коротша? Залиш J = 3 і перемкнися на коливання, а потім на електронний перехід. Як змінюється діапазон випромінювання чи поглинання?',
  'Switch from fluorescein to CO. Compare the rotational transitions J = 1 → 0 and J = 3 → 2. Which wavelength is shorter? Keep J = 3, then try the vibrational and electronic modes. Which spectral region does each probe?',
  'Passa dalla fluoresceina al CO. Confronta le transizioni rotazionali J = 1 → 0 e J = 3 → 2. Quale ha la lunghezza d’onda minore? Con J = 3 passa alla vibrazione e poi alla transizione elettronica. Quali regioni dello spettro osservi?',
  'Cambia de la fluoresceína al CO. Compara las transiciones de rotación J = 1 → 0 y J = 3 → 2. ¿Cuál tiene la longitud de onda más corta? Con J = 3 prueba la vibración y luego la transición electrónica. ¿Qué regiones del espectro observas?');
 e.limit=tr(
  'Для флуоресцеїну використано спектр PhotochemCAD № 010. Крок вимірювань становить 0,5 нм, спектральна ширина смуги приладу — 4,25 нм. Інтенсивність поділено на її максимальне значення. 515,5 нм — положення найвищої точки в цьому наборі даних. Форма смуги залежить, зокрема, від розчинника. Анімація показує один можливий цикл. Час, напрям випромінювання й кольори схематичні.',
  'PhotochemCAD spectrum 010 was sampled every 0.5 nm with a 4.25 nm spectral bandwidth. Intensities are divided by their maximum. The highest sample is at 515.5 nm. The solvent can change the band shape. The animation shows one possible cycle. Timing, direction of emission and colours are schematic.',
  'Lo spettro 010 di PhotochemCAD è campionato ogni 0,5 nm con una larghezza di banda strumentale di 4,25 nm. Le intensità sono divise per il massimo. Il campione più intenso è a 515,5 nm. Il solvente può modificare la banda. L’animazione illustra un possibile ciclo. Tempi, direzione di emissione e colori sono schematici.',
  'El espectro 010 de PhotochemCAD se midió cada 0,5 nm con un ancho de banda instrumental de 4,25 nm. Las intensidades se dividen por el máximo. El punto más intenso está en 515,5 nm. El disolvente puede modificar la banda. La animación ilustra un ciclo posible. Los tiempos, la dirección de emisión y los colores son esquemáticos.');
 e.theory=[
 [tr('Що таке стоксів зсув?','Why do 425 nm and 515.5 nm alone not give the Stokes shift?','Bastano 425 nm e 515,5 nm per ricavare lo spostamento di Stokes?','¿Bastan 425 nm y 515,5 nm para hallar el desplazamiento de Stokes?'),
 tr('Знайди на графіку найвищу точку смуги випромінювання. Якби ми поряд побудували спектр поглинання, його відповідний максимум був би зміщений у бік коротших хвиль. Різницю між положеннями цих двох максимумів називають стоксовим зсувом. А 425 нм — довжина хвилі, яку обрали для освітлення розчину. Тому для визначення зсуву нам потрібен ще й спектр поглинання.',
 'Light at 425 nm excites the solution. The graph shows the light the solution emits. The excitation wavelength is set by the experimenter. To find the Stokes shift, compare the maxima of the corresponding absorption and emission bands. This also requires the absorption spectrum.',
 'La luce a 425 nm eccita la soluzione. Il grafico mostra la luce emessa. I 425 nm corrispondono alla sorgente scelta. Per ricavare lo spostamento di Stokes si confrontano i massimi delle bande di assorbimento e di emissione corrispondenti. Serve quindi anche lo spettro di assorbimento.',
 'La luz de 425 nm excita la disolución. La gráfica muestra la luz emitida. Los 425 nm corresponden a la fuente elegida. Para obtener el desplazamiento de Stokes se comparan los máximos de las bandas de absorción y emisión correspondientes. También hace falta el espectro de absorción.')],
 [tr('Як упізнати CO в космосі?','How do we detect CO in space?','Come si riconosce il CO nello spazio?','¿Cómo se detecta el CO en el espacio?'),
 tr('У холодних міжзоряних хмарах астрономи спостерігають чадний газ, або монооксид вуглецю (CO). У молекулі ¹²C¹⁶O атоми Карбону й Оксигену можуть обертатися навколо спільного центра мас. Коли молекула переходить з обертального рівня J = 1 на J = 0, вона випромінює фотон. У системі відліку газу це лінія з частотою близько 115,27 ГГц і довжиною хвилі 2,60 мм. Її реєструють радіотелескопи.',
 'Radio telescopes detect carbon monoxide (CO) in cold interstellar clouds. The carbon and oxygen atoms in ¹²C¹⁶O can rotate around their common centre of mass. When the molecule changes from rotational level J = 1 to J = 0, it emits a photon. In the gas rest frame the line is near 115.27 GHz, or 2.60 mm.',
 'I radiotelescopi rilevano il monossido di carbonio (CO) nelle nubi interstellari fredde. In ¹²C¹⁶O il carbonio e l’ossigeno possono ruotare attorno al centro di massa comune. Nel passaggio dal livello rotazionale J = 1 a J = 0 la molecola emette un fotone. Nel sistema di riferimento del gas la riga è a circa 115,27 GHz, pari a 2,60 mm.',
 'Los radiotelescopios detectan monóxido de carbono (CO) en nubes interestelares frías. En ¹²C¹⁶O el carbono y el oxígeno pueden girar alrededor del centro de masas común. Al pasar del nivel de rotación J = 1 a J = 0 la molécula emite un fotón. En el sistema de referencia del gas la línea está cerca de 115,27 GHz, unos 2,60 mm.')],
 [tr('Що змінюється під час переходу?','What changes in a transition?','Che cosa cambia in una transizione?','¿Qué cambia en una transición?'),
 tr('Обертальні рівні нумеруємо числом J, коливальні — числом v. Коли атоми коливаються, відстань між ними змінюється. Перехід CO з v = 1 на v = 0 супроводжується тут випромінюванням в інфрачервоному діапазоні. Щоб змінити електронний стан CO з X на A, потрібна значно більша енергія. У цьому режимі молекула поглинає ультрафіолетовий фотон. Крапка на схемі позначає стан молекули.',
 'J labels rotational levels and v labels vibrational levels. As the atoms vibrate, their separation changes. Here CO emits infrared light when it goes from v = 1 to v = 0. Changing its electronic state from X to A requires much more energy. In this mode CO absorbs an ultraviolet photon. A dot marks the molecular state.',
 'J indica il livello rotazionale e v quello vibrazionale. Durante la vibrazione cambia la distanza tra gli atomi. Qui il CO emette luce infrarossa passando da v = 1 a v = 0. Per passare dallo stato elettronico X allo stato A occorre molta più energia. In questa modalità il CO assorbe un fotone ultravioletto. Il punto indica lo stato della molecola.',
 'J indica el nivel de rotación y v el de vibración. Al vibrar cambia la distancia entre los átomos. Aquí el CO emite luz infrarroja al pasar de v = 1 a v = 0. El cambio del estado electrónico X al A requiere mucha más energía. En este modo el CO absorbe un fotón ultravioleta. El punto señala el estado molecular.')],
 [tr('Чому обертання CO можна побачити?','Why can we detect CO rotation?','Perché si può rilevare la rotazione del CO?','¿Por qué se detecta la rotación del CO?'),
 tr('У CO електричний заряд розподілений нерівномірно. Молекула має постійний електричний дипольний момент. Завдяки цьому можливі обертальні переходи з випромінюванням фотона. Коли змінюється відстань між атомами, змінюється й дипольний момент. Саме тому ми бачимо коливальні переходи CO в інфрачервоному діапазоні.',
 'An uneven distribution of charge gives CO a permanent electric dipole moment. This allows rotational electric dipole transitions. The dipole moment also changes as the bond stretches, so we can detect vibrational transitions in the infrared.',
 'La distribuzione asimmetrica della carica conferisce al CO un momento di dipolo elettrico permanente. Sono quindi possibili transizioni rotazionali di dipolo elettrico. Il momento varia anche quando cambia la lunghezza del legame, perciò si osservano transizioni vibrazionali nell’infrarosso.',
 'La distribución asimétrica de la carga da al CO un momento dipolar eléctrico permanente. Esto permite transiciones de rotación de dipolo eléctrico. El momento dipolar también cambia al variar la longitud del enlace, de modo que se observan transiciones de vibración en el infrarrojo.')],
 [tr('Як обчислено лінії CO','Calculating the CO lines','Calcolo delle righe del CO','Cálculo de las líneas de CO'),
 tr('Для обертання частоти взято з бази LAMDA. Для молекули зі сталою довжиною зв’язку енергія обертання наближено дорівнює BJ(J + 1), де B — обертальна стала в одиницях енергії. Для переходу J → J − 1 звідси отримуємо',
 'Rotational frequencies come from LAMDA. At fixed bond length the rotational energy is approximately BJ(J + 1), where B is the rotational constant in energy units. For J → J − 1 this gives',
 'Le frequenze rotazionali provengono da LAMDA. A lunghezza di legame fissa l’energia rotazionale è circa BJ(J + 1), dove B è la costante rotazionale in unità di energia. Per J → J − 1 si ottiene',
 'Las frecuencias de rotación proceden de LAMDA. Con longitud de enlace fija la energía de rotación es aproximadamente BJ(J + 1), donde B es la constante de rotación en unidades de energía. Para J → J − 1 se obtiene')+
 '<div class="formula">ΔE ≈ 2BJ<br>ΔE = hν<br>λ = c/ν</div>'+
 tr('Для коливально-обертальних і електронно-коливальних переходів використано сталі з таблиці Губера й Герцберга в NIST. Показано лише переходи, у яких верхній рівень має J на одиницю більше за нижній. Для смуг A–X не враховано збурень і розщеплення рівнів. Положення ліній наближені. Населеності рівнів та інтенсивності ліній CO не обчислюються.',
 'Vibrational and electronic transitions use Huber and Herzberg’s constants from NIST. Only transitions with the upper J one greater than the lower J are shown. The A–X model omits perturbations and level splitting. Line positions are approximate. CO populations and intensities are not calculated.',
 'Per le transizioni vibrazionali ed elettroniche si usano le costanti di Huber e Herzberg del NIST. Il livello superiore ha J maggiore di un’unità rispetto a quello inferiore. Per le bande A–X si trascurano perturbazioni e sdoppiamenti. Le posizioni sono approssimate. Non si calcolano popolazioni e intensità delle righe del CO.',
 'Para las transiciones vibratorias y electrónicas se usan las constantes de Huber y Herzberg del NIST. Solo se muestran transiciones con J superior en una unidad al del nivel inferior. Para las bandas A–X se omiten las perturbaciones y el desdoblamiento. Las posiciones son aproximadas. No se calculan las poblaciones ni las intensidades de las líneas del CO.'),'method']
 ];
}
