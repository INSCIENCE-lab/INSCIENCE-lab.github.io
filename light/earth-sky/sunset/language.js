// Localise the same calculation for all languages. The city coordinates,
// Kyiv time zone and selected date are independent of the UI language.
const sunsetLang = ['uk','en','it','es'].find(l=>l===new URLSearchParams(location.search).get('lang'))||'uk';
const sunText = (() => {
 const translations = {
  "Коли заходить Сонце? · INSCIENCE Lab": ["When does the Sun set? · INSCIENCE Lab", "Quando tramonta il Sole? · INSCIENCE Lab", "¿Cuándo se pone el Sol? · INSCIENCE Lab"],
  "До симуляції": ["Skip to simulation", "Vai alla simulazione", "Ir a la simulación"],
  "Симуляція": ["Simulation", "Simulazione", "Simulación"],
  "Міста": ["Cities", "Città", "Ciudades"],
  "Чому так?": ["Why does this happen?", "Perché succede?", "¿Por qué ocurre?"],
  "← До вибору дослідів": ["← Back to experiments", "← Torna agli esperimenti", "← Volver a los experimentos"],
  "Земля й Сонце": ["Earth and the Sun", "La Terra e il Sole", "La Tierra y el Sol"],
  "Коли заходить": ["When does the Sun", "Quando tramonta", "¿Cuándo se pone"],
  "Сонце?": ["set?", "il Sole?", "el Sol?"],
  "Обери дату й простеж, як вечір рухається Україною. Де Сонце сховається за горизонтом першим?": ["Pick a date and follow the evening across Ukraine. Where will the Sun disappear below the horizon first?", "Scegli una data e segui l’arrivo della sera in Ucraina. Dove scomparirà prima il Sole sotto l’orizzonte?", "Elige una fecha y sigue el avance de la tarde por Ucrania. ¿Dónde se ocultará primero el Sol bajo el horizonte?"],
  "за Києвом": ["Kyiv time", "ora di Kyiv", "hora de Kyiv"],
  "Вечір над Україною": ["Evening across Ukraine", "La sera in Ucraina", "El atardecer en Ucrania"],
  "Натисни на місто на мапі, щоб дізнатися час заходу.": ["Select a city on the map to see when the Sun sets.", "Seleziona una città sulla mappa per vedere l’ora del tramonto.", "Elige una ciudad en el mapa para ver la hora de la puesta del Sol."],
  "Київський час": ["Kyiv time", "Ora di Kyiv", "Hora de Kyiv"],
  "− Налаштування": ["− Settings", "− Impostazioni", "− Ajustes"],
  "Мапа показує освітлену частину України, цивільні сутінки та території після цивільних сутінків. Міста можна вибирати клавішами Enter або Пробіл.": ["The map shows daytime, civil twilight and the period after civil twilight in Ukraine. Select a city with Enter or Space.", "La mappa mostra il giorno, il crepuscolo civile e il periodo successivo in Ucraina. Seleziona una città con Invio o Spazio.", "El mapa muestra el día, el crepúsculo civil y el período posterior en Ucrania. Elige una ciudad con Intro o Espacio."],
  "Пн": ["N", "N", "N"],
  "Чорне море": ["Black Sea", "Mar Nero", "Mar Negro"],
  "День": ["Day", "Giorno", "Día"],
  "Межа заходу": ["Sunset line", "Linea del tramonto", "Línea de puesta del Sol"],
  "Цивільні сутінки": ["Civil twilight", "Crepuscolo civile", "Crepúsculo civil"],
  "Після цивільних сутінків": ["After civil twilight", "Dopo il crepuscolo civile", "Tras el crepúsculo civil"],
  "Налаштуй дослід": ["Experiment settings", "Impostazioni dell’esperimento", "Ajustes del experimento"],
  "Обери дату": ["Choose a date", "Scegli la data", "Elige la fecha"],
  "Сьогодні": ["Today", "Oggi", "Hoy"],
  "20 березня": ["20 March", "20 marzo", "20 de marzo"],
  "21 червня": ["21 June", "21 giugno", "21 de junio"],
  "22 вересня": ["22 September", "22 settembre", "22 de septiembre"],
  "21 грудня": ["21 December", "21 dicembre", "21 de diciembre"],
  "Прокрути час": ["Change the time", "Cambia l’ora", "Cambia la hora"],
  "Відтворити": ["Play", "Avvia", "Reproducir"],
  "Київ": ["Kyiv", "Kyiv", "Kyiv"],
  "Захід Сонця": ["Sunset", "Tramonto", "Puesta del Sol"],
  "Показати момент заходу": ["Jump to sunset", "Vai al tramonto", "Ir a la puesta del Sol"],
  "Порівняй міста": ["Compare cities", "Confronta le città", "Compara ciudades"],
  "Від найранішого до найпізнішого заходу за обрану дату.": ["From the earliest to the latest sunset on the selected date.", "Dal primo all’ultimo tramonto della data scelta.", "Desde la primera hasta la última puesta del Sol en la fecha elegida."],
  "Місто": ["City", "Città", "Ciudad"],
  "Стан на мапі": ["Light conditions", "Luce", "Iluminación"],
  "Захід": ["Sunset", "Tramonto", "Ocaso"],
  "Між першим і останнім заходом": ["Time between the first and last sunsets", "Intervallo tra il primo e l’ultimo tramonto", "Tiempo entre la primera y la última puesta del Sol"],
  "Спробуй перевірити": ["Try it yourself", "Prova tu", "Haz la prueba"],
  "Порівняй час заходу Сонця у Львові, Києві й Херсоні 21 грудня. Потім обери 21 червня. У яких двох містах змінилася черговість заходу?": ["Compare sunset times in Lviv, Kyiv and Kherson on 21 December. Then choose 21 June. Which two cities switch places?", "Confronta i tramonti a Lviv, Kyiv e Kherson il 21 dicembre. Poi scegli il 21 giugno. Quali due città si scambiano di posto?", "Compara las horas de la puesta del Sol en Lviv, Kyiv y Kherson el 21 de diciembre. Luego elige el 21 de junio. ¿Qué dos ciudades intercambian posiciones?"],
  "Земля обертається": ["Earth rotates", "La Terra ruota", "La Tierra gira"],
  "Сонце": ["Sun", "Sole", "Sol"],
  "Вигляд із боку Північного полюса": ["View from above the North Pole", "Vista dal Polo Nord", "Vista desde el polo norte"],
  "Львів ·": ["Lviv ·", "Lviv ·", "Lviv ·"],
  "день": ["day", "giorno", "día"],
  "Харків ·": ["Kharkiv ·", "Kharkiv ·", "Kharkiv ·"],
  "Земля обертається із заходу на схід. Міста на сході України зазвичай першими переходять на нічний бік. На мапі видно, як межа заходу рухається зі сходу на захід.": ["Earth spins from west to east. Cities in eastern Ukraine usually reach the night side first. Watch the sunset line travel west across the map.", "La Terra ruota da ovest verso est. Le città dell’Ucraina orientale entrano di solito per prime nella zona d’ombra. Segui la linea del tramonto mentre si sposta verso ovest.", "La Tierra gira de oeste a este. Las ciudades del este de Ucrania suelen entrar antes en la zona nocturna. Observa cómo la línea de puesta del Sol avanza hacia el oeste."],
  "Вісь Землі нахилена": ["Earth’s axis is tilted", "L’asse terrestre è inclinato", "El eje terrestre está inclinado"],
  "Нахил осі ≈ 23,4°": ["Axial tilt ≈ 23.4°", "Inclinazione ≈ 23,4°", "Inclinación ≈ 23,4°"],
  "Орбіта й розміри схематичні": ["Orbit and sizes are schematic", "Orbita e dimensioni schematiche", "Órbita y tamaños esquemáticos"],
  "Зима": ["Winter", "Inverno", "Invierno"],
  "8 год": ["8 h", "8 h", "8 h"],
  "світла в Києві": ["of daylight in Kyiv", "di luce a Kyiv", "de luz en Kyiv"],
  "Влітку в Північній півкулі Сонце довше залишається над горизонтом. Узимку світловий день коротшає. Через різну широту міст із сезоном може змінюватися і порядок заходу.": ["In the Northern Hemisphere the Sun stays above the horizon longer in summer. Winter days are shorter. Because the cities are at different latitudes, their sunset order can change with the seasons.", "Nell’emisfero nord il Sole resta sopra l’orizzonte più a lungo in estate. In inverno le giornate si accorciano. Poiché le città si trovano a latitudini diverse, l’ordine dei tramonti può cambiare con le stagioni.", "En el hemisferio norte el Sol permanece más tiempo sobre el horizonte en verano. En invierno los días son más cortos. Como las ciudades están en latitudes distintas, el orden de las puestas del Sol puede cambiar con las estaciones."],
  "Після заходу ще світло": ["Light after sunset", "La luce dopo il tramonto", "Luz tras la puesta del Sol"],
  "Горизонт": ["Horizon", "Orizzonte", "Horizonte"],
  "Висота центра Сонця": ["Altitude of the Sun’s centre", "Altezza del centro del Sole", "Altura del centro del Sol"],
  "До заходу Сонця": ["Before sunset", "Prima del tramonto", "Antes de la puesta del Sol"],
  "Сонце вже під горизонтом, але його промені ще розсіюються в атмосфері. На мапі цивільні сутінки показано фіолетовим. Вони тривають, доки центр Сонця не опуститься на 6° під горизонт.": ["The Sun is below the horizon, but the atmosphere still scatters sunlight. Purple shows civil twilight. It ends when the centre of the Sun is 6° below the horizon.", "Il Sole è sotto l’orizzonte, ma l’atmosfera ne diffonde ancora la luce. Il viola indica il crepuscolo civile, che finisce quando il centro del Sole è 6° sotto l’orizzonte.", "El Sol ya está bajo el horizonte, pero la atmósfera sigue dispersando su luz. El violeta indica el crepúsculo civil, que termina cuando el centro del Sol está 6° por debajo del horizonte."],
  "Як розраховано час заходу?": ["How is sunset calculated?", "Come si calcola l’ora del tramonto?", "¿Cómo se calcula la hora de la puesta del Sol?"],
  "Для обраної дати й координат центра міста розраховуємо положення Сонця за рівняннями": ["For the selected date and the coordinates of each city centre, we calculate the Sun’s position using equations from", "Per la data scelta e le coordinate del centro di ogni città calcoliamo la posizione del Sole con le equazioni della", "Para la fecha elegida y las coordenadas del centro de cada ciudad, calculamos la posición del Sol con las ecuaciones de la"],
  ". Захід настає, коли центр Сонця опускається до висоти −0,833°. Цей поріг наближено враховує видимий розмір сонячного диска та атмосферну рефракцію.": [". Sunset occurs when the Sun’s centre reaches −0.833° on the way down. This threshold approximates the effects of the Sun’s apparent radius and atmospheric refraction.", ". Il tramonto avviene quando il centro del Sole scende a −0,833°. Questa soglia tiene conto in modo approssimato del raggio apparente del Sole e della rifrazione atmosferica.", ". La puesta ocurre cuando el centro del Sol desciende a −0,833°. Este umbral tiene en cuenta aproximadamente el radio aparente del Sol y la refracción atmosférica."],
  "Час округлено до хвилини й подано за часовим поясом Києва з урахуванням сезонного переведення годинника за даними браузера. Розрахунок використовує рівний горизонт. Пагорби, будівлі, хмари та фактичний стан атмосфери можуть змінити те, коли Сонце зникне з поля зору.": ["Times are rounded to the nearest minute in the Kyiv time zone, including seasonal clock changes according to the browser. We assume a level horizon. Hills, buildings, clouds and atmospheric conditions can change when the Sun disappears from view.", "Gli orari sono arrotondati al minuto nel fuso orario di Kyiv, con i cambi stagionali indicati dal browser. Si assume un orizzonte piano. Colline, edifici, nuvole e condizioni atmosferiche possono cambiare il momento in cui il Sole scompare alla vista.", "Las horas se redondean al minuto en la zona horaria de Kyiv, con los cambios estacionales según el navegador. Se supone un horizonte plano. Las colinas, los edificios, las nubes y las condiciones atmosféricas pueden cambiar el momento en que el Sol deja de verse."],
  "Географічна основа —": ["Map data from", "Dati cartografici di", "Datos cartográficos de"],
  "Інтерактив Science Kids: порівняй час заходу Сонця в містах України й досліди, як обертання Землі змінює освітлення.": ["Compare sunset times across Ukraine and see how Earth’s rotation changes the light.", "Confronta i tramonti in Ucraina e osserva come la rotazione terrestre cambia la luce.", "Compara las puestas del Sol en Ucrania y observa cómo la rotación terrestre cambia la iluminación."],
  "Головна INSCIENCE Lab": ["INSCIENCE Lab home", "Pagina iniziale INSCIENCE Lab", "Inicio de INSCIENCE Lab"],
  "Розділи сайту": ["Sections", "Sezioni", "Secciones"],
  "Інтерактивна мапа України": ["Interactive map of Ukraine", "Mappa interattiva dell’Ucraina", "Mapa interactivo de Ucrania"],
  "Легенда мапи": ["Map key", "Legenda della mappa", "Leyenda del mapa"],
  "Приклади дат у різні пори року": ["Dates in different seasons", "Date in stagioni diverse", "Fechas de distintas estaciones"],
  "На початок вечора": ["Return to the start of the evening", "Torna all’inizio della sera", "Volver al inicio de la tarde"],
  "Час заходу Сонця в містах": ["Sunset times by city", "Tramonto per città", "Hora del ocaso por ciudad"],
  "Земля з боку Північного полюса. Промені Сонця освітлюють ліву половину. Львів і Харків рухаються разом із Землею.": ["Earth seen from above the North Pole. Sunlight illuminates the left half. Lviv and Kharkiv rotate with Earth.", "Terra vista dal Polo Nord. La luce solare illumina la metà sinistra. Lviv e Kharkiv ruotano con la Terra.", "Tierra vista desde el polo norte. La luz solar ilumina la mitad izquierda. Lviv y Kharkiv giran con la Tierra."],
  "Відтворити анімацію «Земля обертається»": ["Play Earth’s rotation", "Avvia la rotazione terrestre", "Reproducir la rotación terrestre"],
  "Кадр анімації «Земля обертається»": ["Earth rotation frame", "Fotogramma della rotazione terrestre", "Fotograma de la rotación terrestre"],
  "Земля рухається навколо Сонця. Напрям нахилу осі Землі зберігається, а тривалість світлового дня у Києві змінюється.": ["As Earth orbits the Sun, its axis keeps its orientation while daylight hours change in Kyiv.", "La Terra orbita intorno al Sole. L’orientamento dell’asse resta fisso, mentre cambiano le ore di luce a Kyiv.", "La Tierra orbita alrededor del Sol. La orientación del eje se mantiene y cambian las horas de luz en Kyiv."],
  "Відтворити анімацію «Вісь Землі нахилена»": ["Play axial tilt animation", "Avvia l’animazione dell’inclinazione", "Reproducir la inclinación del eje"],
  "Кадр анімації «Вісь Землі нахилена»": ["Axial tilt frame", "Fotogramma dell’inclinazione", "Fotograma de la inclinación"],
  "Сонце опускається за горизонт, небо поступово темніє, а цивільні сутінки закінчуються при висоті центра Сонця мінус шість градусів.": ["After sunset the sky darkens. Civil twilight ends when the centre of the Sun is 6° below the horizon.", "Dopo il tramonto il cielo si oscura. Il crepuscolo civile finisce con il centro del Sole 6° sotto l’orizzonte.", "Tras la puesta del Sol el cielo se oscurece. El crepúsculo civil termina con el centro del Sol a 6° bajo el horizonte."],
  "Відтворити анімацію «Після заходу ще світло»": ["Play twilight animation", "Avvia l’animazione del crepuscolo", "Reproducir el crepúsculo"],
  "Кадр анімації «Після заходу ще світло»": ["Twilight frame", "Fotogramma del crepuscolo", "Fotograma del crepúsculo"],
  "На початок": ["Back to top", "Torna in alto", "Volver arriba"],
  "Налаштування": ["Settings", "Impostazioni", "Ajustes"],
  "Львів": ["Lviv", "Lviv", "Lviv"],
  "Харків": ["Kharkiv", "Kharkiv", "Kharkiv"],
  "Ужгород": ["Uzhhorod", "Uzhhorod", "Uzhhorod"],
  "Луганськ": ["Luhansk", "Luhansk", "Luhansk"],
  "Донецьк": ["Donetsk", "Donetsk", "Donetsk"],
  "Дніпро": ["Dnipro", "Dnipro", "Dnipro"],
  "Одеса": ["Odesa", "Odesa", "Odesa"],
  "Херсон": ["Kherson", "Kherson", "Kherson"],
  "Сімферополь": ["Simferopol", "Simferopol", "Simferopol"],
  "Сутінки": ["Twilight", "Crepuscolo", "Crepúsculo"],
  "Після сутінків": ["After twilight", "Dopo il crepuscolo", "Tras el crepúsculo"],
  "захід о": ["sunset at", "tramonto alle", "ocaso a las"],
  "хв": ["min", "min", "min"],
  "год": ["h", "h", "h"],
  "Пауза": ["Pause", "Pausa", "Pausa"],
  "Повторити": ["Replay", "Ripeti", "Repetir"],
  "після заходу": ["after sunset", "dopo il tramonto", "tras el ocaso"],
  "Весна": ["Spring", "Primavera", "Primavera"],
  "Літо": ["Summer", "Estate", "Verano"],
  "Осінь": ["Autumn", "Autunno", "Otoño"]
 };
 const i=['en','it','es'].indexOf(sunsetLang);
 const local=s=>translations[s.trim()]?.[i] ? s.replace(s.trim(),translations[s.trim()][i]):s;
 document.documentElement.lang=sunsetLang;
 if(i>=0){
  const nodes=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  let node;
  while(node=nodes.nextNode()){
   if(!node.parentElement.closest('script,style,noscript,[data-inscience-credit]') && node.nodeValue.trim())node.nodeValue=local(node.nodeValue);
  }
  for(const el of document.querySelectorAll('[aria-label],[title],meta[name=description]')){
   for(const k of ['aria-label','title','content'])if(el.hasAttribute(k))el.setAttribute(k,local(el.getAttribute(k)));
  }
  document.title=local(document.title);
  for(const el of document.querySelectorAll('a[href*="lang=uk"]'))el.href=el.href.replace('lang=uk','lang='+sunsetLang);
 }
 const base=document.querySelector('link[rel=canonical]').href;
 for(const lang of ['uk','en','it','es']){
  const alt=document.createElement('link');
  alt.rel='alternate';alt.hreflang=lang;alt.href=base+'?lang='+lang;document.head.append(alt);
 }
 document.querySelector('link[rel=canonical]').href=base+'?lang='+sunsetLang;
 const selector=document.querySelector('#sunLanguage');selector.value=sunsetLang;
 selector.onchange=()=>{const u=new URL(location.href);u.searchParams.set('lang',selector.value);location.assign(u)};
 return local;
})();
