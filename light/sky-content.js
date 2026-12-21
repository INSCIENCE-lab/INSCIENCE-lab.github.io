import {marsIntro,skyReading} from './sky-reading.js?v=1';
import {stories} from './sky-text.js?v=skylight1';
import {underHorizon} from './sky-story.js?v=skylight1';
const languages=['uk','en','it','es'];
const references={
 geometry:['USNO · Computing Altitude and Azimuth','https://aa.usno.navy.mil/faq/alt_az'],
 structure:['Catling & Kasting · The Structure of Planetary Atmospheres, ch. 1','https://sseh.uchicago.edu/doc/Catling_and_Kasting_Chapter_1.pdf'],
 glare:['Spencer et al. (1995) · Physically-Based Glare Effects for Digital Images','https://www.froyok.fr/blog/2021-12-ue4-custom-bloom/resources/papers/physically-based_glare_effects_for_digital_images.pdf'],
 nasa:['NASA Space Place · Why Is the Sky Blue?','https://spaceplace.nasa.gov/blue-sky/en/'],
 metOffice:['Met Office · Why the sky is blue and sunsets red','https://weather.metoffice.gov.uk/learn-about/weather/optical-effects/why-is-the-sky-blue'],
 aerosol:['NASA Earth Observatory · Aerosols: Tiny Particles, Big Impact','https://science.nasa.gov/earth/earth-observatory/aerosols/'],
 aeronet:['Schuster, Dubovik & Holben (2006) · Ångström exponent and aerosol size','https://ntrs.nasa.gov/citations/20080015843'],
 ozone:['NASA Ozone Watch · Dobson Unit','https://ozonewatch.gsfc.nasa.gov/facts/dobson_SH.html'],
 mars:['NASA/JPL · Pathfinder sunset observations','https://www.jpl.nasa.gov/images/pia00917-color-variations-in-the-sky-at-sunset/'],
 solarSize:['NASA GISS · Mars24 — apparent solar radius','https://www.giss.nasa.gov/tools/mars24/help/faq.html'],
 marsPhoto:['NASA/JPL · Curiosity sunset at Gale Crater','https://www.jpl.nasa.gov/images/pia19400-sunset-in-mars-gale-crater/'],
 lifting:['NASA · Dust Lifting and Dust Cycle Modeling','https://www.nasa.gov/general/dust-lifting-and-dust-cycle-modeling/'],
 depth:['Montabone et al. (2015) · Eight-year climatology of dust optical depth on Mars','https://arxiv.org/abs/1409.4841'],
 composition:['Berger et al. (2016) · Martian dust composition from Curiosity · OpenAlex','https://openalex.org/works/W2222082876'],
 mie:['Schneegans et al. (2024) · Physically Based Real-Time Rendering of Atmospheres using Mie Theory','https://elib.dlr.de/204028/1/v43i2_15_15010.pdf'],
 blue:['Ehlers, Chakrabarty & Moosmüller (2014) · Blue moons and Martian sunsets','https://www.researchgate.net/publication/261068312_Blue_moons_and_Martian_sunsets'],
 ice:['Khayat et al. (2023) · Mars water-ice aerosol climatology','https://ntrs.nasa.gov/citations/20240003611'],
 marsOzone:['Perrier et al. (2006) · Total ozone on Mars from Mars Express · OpenAlex','https://openalex.org/works/W2052693215'],
 optical:['NASA Goddard · Planetary Spectrum Generator: atmospheric scattering','https://psg.gsfc.nasa.gov/helpatm.php'],
 light:['OpenStax · University Physics: blackbody radiation','https://openstax.org/books/university-physics-volume-3/pages/6-1-blackbody-radiation'],
 flux:['OpenStax · Astronomy: the inverse-square law','https://openstax.org/books/astronomy-2e/pages/5-1-the-behavior-of-light'],
 chemistry:['Moses (2014) · Chemical kinetics on extrasolar planets','https://arxiv.org/abs/1307.5450'],
 transport:['Pharr, Jakob & Humphreys · Light Transport II: Volume Rendering','https://www.pbr-book.org/4ed/Light_Transport_II_Volume_Rendering/The_Equation_of_Transfer'],
};

const modes={
 earth:{
 title:['Земля: чому небо блакитне, а Сонце на заході червоне','Earth: a blue sky and a red sunset','Terra: cielo azzurro e Sole rosso al tramonto','Tierra: cielo azul y Sol rojo al atardecer'],
 note:['Опусти Сонце до горизонту. Порівняй колір прямого сонячного світла й неба осторонь від Сонця.','Lower the Sun toward the horizon. Compare direct sunlight with sky light away from the Sun.','Abbassa il Sole verso l’orizzonte. Confronta la luce diretta con quella del cielo lontano dal Sole.','Baja el Sol hacia el horizonte. Compara la luz solar directa con la del cielo lejos del Sol.'],
 task:['Порівняй полудень і захід. Потім за тієї самої висоти Сонця зміни оптичну товщину земної димки. Для порівняння яскравості обери сталу експозицію.','Compare noon and sunset. Then hold the Sun’s elevation fixed and vary the Earth haze optical depth. Use fixed exposure to compare brightness.','Confronta mezzogiorno e tramonto. Poi, alla stessa altezza del Sole, varia lo spessore ottico della foschia terrestre. Per confrontare la luminosità usa un’esposizione fissa.','Compara mediodía y atardecer. Luego, a la misma altura del Sol, cambia el espesor óptico de la bruma terrestre. Usa exposición fija para comparar el brillo.'],
 limit:['Склад сухого повітря й температура сталі. Димка — спрощена суміш в одному шарі, озон має фіксований земний профіль. Хмари, вологість, метеорологію й заломлення біля горизонту не моделюємо.','Dry-air composition and temperature are fixed. Haze is a simplified single layer, and ozone follows a fixed Earth profile. The model omits clouds, humidity, weather and refraction near the horizon.','La composizione dell’aria secca e la temperatura sono fisse. La foschia è uno strato semplificato e l’ozono segue un profilo terrestre fisso. Il modello omette nubi, umidità, meteo e rifrazione all’orizzonte.','La composición del aire seco y la temperatura son fijas. La bruma es una capa simplificada y el ozono sigue un perfil terrestre fijo. El modelo omite nubes, humedad, meteorología y refracción en el horizonte.'],
 links:['nasa','metOffice','aerosol','aeronet','ozone'],
 chapters:[
  [['Чому вдень небо блакитне?','Why is the daytime sky blue?','Perché di giorno il cielo è azzurro?','¿Por qué el cielo diurno es azul?'],
   ['Сонячне світло містить багато кольорів. Молекули повітря, переважно азоту й кисню, змінюють напрям частини світла. Короткі хвилі, як-от блакитні, розсіюються сильніше за довгі, червоні. Тому навіть осторонь від Сонця до ока надходить блакитне світло з різних ділянок неба.','Sunlight contains many colours. Air molecules, mainly nitrogen and oxygen, redirect some of that light. Short blue wavelengths scatter more strongly than long red ones. Blue light therefore reaches your eyes from patches of sky away from the Sun.','La luce solare contiene molti colori. Le molecole dell’aria, soprattutto azoto e ossigeno, deviano parte della luce. Le onde corte, come quelle azzurre, si diffondono più delle onde rosse. Perciò la luce azzurra arriva all’occhio anche lontano dal Sole.','La luz solar contiene muchos colores. Las moléculas del aire, sobre todo de nitrógeno y oxígeno, desvían parte de esa luz. Las ondas cortas azules se dispersan más que las rojas. Así llega luz azul desde regiones alejadas del Sol.'],'σ<sub>R</sub>(λ) ∝ λ<sup>−4</sup>',['nasa','optical']],
  [['Що змінюється на заході?','What changes at sunset?','Che cosa cambia al tramonto?','¿Qué cambia al atardecer?'],
   ['Коли Сонце низько, його світло йде до нас довшим шляхом крізь повітря. Більше коротких хвиль виходить із прямого пучка через розсіювання. У світлі, яке дійшло прямо, зростає частка помаранчевого й червоного. Димка може змінити насиченість і яскравість. Дуже густі аерозолі можуть і приглушити захід.','When the Sun is low, its light takes a longer path through air. More short wavelengths scatter out of the direct beam, leaving it relatively richer in orange and red. Haze can change the colour and brightness. Very thick aerosol layers can also dim the sunset.','Quando il Sole è basso, la sua luce percorre più aria. Più onde corte vengono deviate dal fascio diretto, che si arricchisce di arancio e rosso. La foschia può cambiare colori e luminosità. Uno strato molto denso può anche attenuare il tramonto.','Cuando el Sol está bajo, su luz atraviesa más aire. Se dispersan más ondas cortas fuera del haz directo, que queda relativamente enriquecido en naranja y rojo. La bruma modifica el color y el brillo. Una capa muy densa también puede apagar el atardecer.'],null,['nasa','metOffice']],
  [['Звідки беруться земні аерозолі?','Where do Earth aerosols come from?','Da dove vengono gli aerosol terrestri?','¿De dónde vienen los aerosoles terrestres?'],
   ['Аерозолі — дрібні тверді частинки або рідкі краплі, завислі в повітрі. Вітер піднімає мінеральний пил із сухого ґрунту. Морські бризки залишають частинки солі після випаровування. Пожежі й спалювання палива дають дим і сажу, вулкани — попіл та гази, з яких можуть утворитися сульфатні частинки. У досліді один повзунок змінює загальну оптичну товщину умовної земної димки. Окремі види частинок тут не відтворюємо.','Aerosols are tiny solid particles or liquid droplets suspended in air. Wind lifts mineral dust from dry soil. Evaporating sea spray leaves salt particles. Fires and burning fuel produce smoke and soot. Volcanoes emit ash and gases that can form sulfate particles. One slider varies the optical depth of a simplified Earth haze, without treating each particle type separately.','Gli aerosol sono piccole particelle solide o goccioline sospese. Il vento solleva polvere minerale dai suoli aridi. Gli spruzzi marini evaporano lasciando sale. Incendi e combustione producono fumo e fuliggine. I vulcani emettono cenere e gas da cui si possono formare solfati. Il cursore varia lo spessore ottico di una foschia terrestre semplificata.','Los aerosoles son partículas sólidas o gotitas suspendidas. El viento levanta polvo mineral del suelo seco. Al evaporarse, las salpicaduras marinas dejan sal. Los incendios y la combustión producen humo y hollín. Los volcanes emiten ceniza y gases que pueden formar sulfatos. Un solo control cambia el espesor óptico de una bruma terrestre simplificada.'],null,['aerosol','aeronet']],
 ],
 },
 mars:{
 title:['Марс: руде небо й блакитне сяйво навколо Сонця','Mars: a rusty sky and a blue glow around the Sun','Marte: cielo rossastro e alone azzurro intorno al Sole','Marte: cielo rojizo y halo azul alrededor del Sol'],
 note:['Порівняй схід, полудень і захід. Потім вибери ділянку на 20° вище Сонця й простеж, як зміниться спектр.','Compare sunrise, noon and sunset. Then select a patch 20° above the Sun and see how the spectrum changes.','Confronta alba, mezzogiorno e tramonto. Poi scegli una zona 20° sopra il Sole e osserva come cambia lo spettro.','Compara el amanecer, el mediodía y el atardecer. Después elige una zona 20° por encima del Sol y observa cómo cambia el espectro.'],
 task:['На заході порівняй напрям біля Сонця з напрямом далі від нього. Потім встанови оптичну товщину пилу на нуль. Як зміняться панорама й спектр?','At sunset, compare directions close to and away from the Sun. Then set the dust optical depth to zero. What changes in the panorama and spectrum?','Al tramonto confronta una direzione vicina al Sole con una lontana. Poi azzera lo spessore ottico della polvere. Che cosa cambia nel panorama e nello spettro?','Al atardecer compara una dirección cerca del Sol con otra lejana. Pon luego a cero el espesor óptico del polvo. ¿Qué cambia en el panorama y el espectro?'],
 limit:["У моделі атмосфера складається з 95 % CO₂ і 5 % N₂. За середньої відстані Марса від Сонця видимий діаметр диска становить приблизно 0,35°. На краю денної дуги центр диска лежить на горизонті для спостерігача на поверхні. Враховано сухий мінеральний пил. Хмари водяного льоду, озон і заломлення в атмосфері не враховано. Колір залежить від пилу й експозиції. Модель не передбачає точного вигляду неба в певному місці й у певний день.", "The model uses 95% CO₂ and 5% N₂. At the mean Mars–Sun distance the apparent solar diameter is about 0.35°. At either end of the daytime arc the centre of the disc is on the horizon for a surface observer. The model includes dry mineral dust and omits water-ice clouds, ozone and atmospheric refraction. Colour depends on dust and exposure. The model cannot predict the exact sky at a given place and time.", "Il modello usa il 95% di CO₂ e il 5% di N₂. Alla distanza media tra Marte e il Sole, il diametro apparente del Sole è di circa 0,35°. Alle estremità dell’arco diurno, per chi osserva dalla superficie, il centro del disco è sull’orizzonte. Il modello include la polvere minerale secca e trascura le nubi di ghiaccio d’acqua, l’ozono e la rifrazione atmosferica. Il colore dipende dalla polvere e dall’esposizione. Il modello non prevede l’aspetto esatto del cielo in un luogo e in una data specifici.", "El modelo usa un 95 % de CO₂ y un 5 % de N₂. A la distancia media entre Marte y el Sol, el diámetro aparente del Sol es de unos 0,35°. En los extremos del arco diurno, el centro del disco está en el horizonte para quien observa desde la superficie. El modelo incluye polvo mineral seco y omite las nubes de hielo de agua, el ozono y la refracción atmosférica. El color depende del polvo y de la exposición. El modelo no predice el aspecto exacto del cielo en un lugar y una fecha concretos."],
 links:['mars','marsPhoto','glare','solarSize','lifting','blue','mie','composition','depth','ice','marsOzone'],
 chapters:[
  [['Що літає в марсіанському повітрі?','What floats in the Martian air?','Che cosa resta sospeso nell’aria marziana?','¿Qué queda suspendido en el aire marciano?'],
   ['Вітер і пилові вихори підіймають дрібні мінеральні частинки з поверхні. Коли більші піщинки підстрибують і вдаряються об ґрунт, вони також можуть вивільняти дрібніший пил. Частинки, що залишилися завислими в газі, — аерозоль. Кількість пилу змінюється з місцем, сезоном і пиловими бурями.','Wind and dust devils lift fine mineral particles from the surface. Larger grains can bounce along the ground and knock finer dust loose. The particles suspended in the gas are an aerosol. Dust amounts change with location, season and dust storms.','Vento e vortici sollevano dalla superficie particelle minerali fini. I granelli più grandi, rimbalzando sul terreno, possono liberare polvere più fine. Le particelle sospese formano un aerosol. La quantità varia con il luogo, la stagione e le tempeste.','El viento y los remolinos levantan partículas minerales finas del suelo. Los granos más grandes, al rebotar, pueden desprender polvo fino. Las partículas suspendidas forman un aerosol. Su cantidad varía con el lugar, la estación y las tormentas.'],null,['lifting','depth']],
  [['Чому блакитна саме ділянка біля Сонця?','Why is the blue tint concentrated near the Sun?','Perché l’azzurro si concentra vicino al Sole?','¿Por qué se concentra el azul cerca del Sol?'],
   ['Уяви два промені, що потрапили на пилинки. Один повернув далеко вбік, інший лише трохи змінив напрям. Саме другий може прийти до нас із ділянки поряд із диском. За малих кутів марсіанський пил спрямовує туди відносно більше синього світла. Це називають розсіюванням уперед. Колір самого диска залежить від того, які хвилі дійшли прямо. На графіку можна порівняти обидва спектри.',
   'Imagine two rays striking dust grains. One turns far to the side. The other changes direction only slightly and can reach us from just beside the disc. Martian dust concentrates a larger proportion of blue light at these small angles. This is forward scattering. The colour of the disc itself depends on which wavelengths reach us directly. You can compare the two spectra on the graph.',
   'Immagina due raggi che incontrano granelli di polvere. Uno devia molto, l’altro appena. Il secondo può arrivarci da una zona vicina al disco. A questi piccoli angoli la polvere marziana concentra una quota maggiore di luce blu. È la diffusione in avanti. Il colore del disco dipende invece dalle lunghezze d’onda che arrivano direttamente. Confronta i due spettri sul grafico.',
   'Imagina dos rayos que encuentran partículas de polvo. Uno se desvía mucho y el otro apenas cambia de dirección. El segundo puede llegarnos desde una zona junto al disco. A estos ángulos pequeños el polvo marciano concentra una mayor proporción de luz azul. Es la dispersión hacia delante. El color del disco depende de las longitudes de onda que llegan directamente. Compara ambos espectros en la gráfica.'],null,['blue','marsPhoto']],
  [['Який саме пил у розрахунку?','Which dust does the calculation use?','Quale polvere usa il calcolo?','¿Qué polvo usa el cálculo?'],
   ['Використовуємо опублікований набір оптичних властивостей марсіанського пилу для двох груп розмірів. Ефективний радіус більших частинок — 1,4 мкм, дрібніших — 0,04 мкм. Виміри Curiosity показують, що пил має склад, близький до базальтового, з домішками сполук сірки та хлору. Оптична модель використовує усереднені властивості, а не відтворює кожен мінерал. У моделі газ переважно CO₂, тиск біля поверхні 600 Па, а температура газу 210 К. Повзунок оптичної товщини задає, наскільки сильно пил послаблює пряме світло. Вертикальний масштаб розтягує довідковий профіль, зберігаючи задану оптичну товщину.','We use published Martian dust optical properties for two groups of sizes. Their effective radii are 1.4 μm for the larger grains and 0.04 μm for the smaller grains. Curiosity measurements show a near-basaltic composition with sulfur and chlorine compounds. The optical model uses bulk properties rather than tracing each mineral. The gas is mostly CO₂, with 600 Pa surface pressure and a gas temperature of 210 K in this model. Optical depth controls attenuation by dust. The vertical scale stretches the reference profile while preserving its chosen optical depth.','Usiamo proprietà ottiche pubblicate per due gruppi di dimensioni, con raggi efficaci di 1,4 μm e 0,04 μm. Le misure di Curiosity indicano una composizione simile a quella del basalto con composti di zolfo e cloro. Il modello usa proprietà ottiche medie. Il gas è soprattutto CO₂; il modello usa 600 Pa alla superficie e 210 K. Lo spessore ottico regola l’attenuazione e la scala verticale dilata il profilo di riferimento senza cambiare lo spessore scelto.','Usamos propiedades ópticas publicadas para dos grupos de tamaños, con radios efectivos de 1,4 μm y 0,04 μm. Las mediciones de Curiosity indican una composición similar a la del basalto con compuestos de azufre y cloro. El modelo usa propiedades ópticas medias. El gas es sobre todo CO₂, con 600 Pa en superficie y 210 K en el modelo. El espesor óptico regula la atenuación y la escala vertical estira el perfil sin cambiar el espesor elegido.'],null,['mie','composition','depth']],
 ],
 },
 custom:{
 title:['Екзопланета: що визначає колір її неба?','Exoplanet: what sets the colour of its sky?','Esopianeta: che cosa determina il colore del cielo?','Exoplaneta: ¿qué determina el color de su cielo?'],
 note:['Змінюй по одному чиннику: спектр зорі, газ або частинки. Для порівняння яскравості залиш сталу експозицію.','Change one factor at a time: the stellar spectrum, the gas or the particles. Keep exposure fixed to compare brightness.','Cambia un fattore alla volta: spettro stellare, gas o particelle. Mantieni fissa l’esposizione per confrontare la luminosità.','Cambia un factor por vez: espectro estelar, gas o partículas. Mantén la exposición fija para comparar el brillo.'],
 task:['Спочатку встанови аерозолі на нуль. Порівняй дві температури зорі за того самого газу. Потім залиш зорю сталою, зміни газ і додай трохи димки. Запиши, що змінило колір, а що — переважно яскравість.','First remove aerosols. Compare two stellar temperatures with the same gas. Then keep the star fixed, change gas and add some haze. Record which changes affect colour and which mainly affect brightness.','Prima togli gli aerosol. Confronta due temperature stellari a gas invariato. Poi mantieni fissa la stella, cambia il gas e aggiungi foschia. Annota gli effetti sul colore e sulla luminosità.','Primero quita los aerosoles. Compara dos temperaturas estelares con el mismo gas. Mantén luego la estrella fija, cambia el gas y añade bruma. Anota los efectos sobre el color y el brillo.'],
 limit:['Це навчальна атмосфера зі сталими температурою й силою тяжіння в розрахунковій області. Враховано розсіювання молекулами та аерозолями, зокрема повторні розсіювання. Хімічні реакції, поглинання газами, хмари й погоду не обчислюємо. Випадкові набори — вправи, а не відкриті екзопланети.','This teaching model uses constant temperature and gravity. It includes molecular and aerosol scattering, including multiple scattering. It omits chemical reactions, gas absorption, clouds and weather. Random setups are exercises rather than discovered exoplanets.','Il modello didattico usa temperatura e gravità costanti. Include la diffusione molecolare e degli aerosol, anche multipla. Omette reazioni chimiche, assorbimento dei gas, nubi e meteo. Le configurazioni casuali sono esercizi.','El modelo didáctico usa temperatura y gravedad constantes. Incluye dispersión molecular y por aerosoles, también múltiple. Omite reacciones químicas, absorción por gases, nubes y meteorología. Las configuraciones aleatorias son ejercicios.'],
 links:['optical','light','flux','chemistry','aeronet','mie','transport'],
 chapters:[
  [['Що надсилає зоря?','What does the star send?','Che cosa invia la stella?','¿Qué envía la estrella?'],
   ['Гарячіша зоря має інший розподіл енергії за довжинами хвиль. У моделі її спектр наближено законом Планка. Для порівняння кольорів ми задаємо однаковий сумарний видимий потік на вході. Підвищення температури змінює співвідношення довжин хвиль, які освітлюють атмосферу.','A hotter star has a different distribution of energy across wavelengths. We approximate its spectrum with Planck’s law. The total visible input is held fixed to compare colours. Changing stellar temperature changes the mix of wavelengths lighting the atmosphere.','Una stella più calda distribuisce diversamente l’energia tra le lunghezze d’onda. Approssimiamo lo spettro con la legge di Planck, mantenendo fisso il flusso visibile totale. La temperatura cambia la miscela di lunghezze d’onda che illumina l’atmosfera.','Una estrella más caliente distribuye de otro modo la energía entre longitudes de onda. Aproximamos su espectro con la ley de Planck y fijamos el flujo visible total. La temperatura cambia la mezcla de longitudes de onda que ilumina la atmósfera.'],null,['light']],
  [['Що змінює відстань до зорі?','What does stellar distance change?','Che cosa cambia con la distanza dalla stella?','¿Qué cambia con la distancia a la estrella?'],
   ['Якщо віддалитися вдвічі від тієї самої зорі, потік падає вчетверо. Для тієї самої незмінної атмосфери це зменшує фізичну яскравість, але однаково масштабує всі довжини хвиль. У реальності інше опромінення може змінити температуру, хімію й хмари, а отже, і колір. Відстань у цій вправі не задається: модель нормує вхідний видимий потік і не обчислює клімат.','Twice as far from the same star, the incoming flux is one quarter. With an unchanged atmosphere that scales the brightness at each wavelength by the same amount. In reality a different irradiation level can change temperature, chemistry and clouds, and thus colour. There is no distance slider because the model normalises visible input and does not calculate climate.','A distanza doppia dalla stessa stella il flusso è un quarto. A parità di atmosfera il fattore è uguale a tutte le lunghezze d’onda. Nella realtà l’irraggiamento può cambiare temperatura, chimica e nubi, quindi anche il colore. Il modello normalizza il flusso visibile e non calcola il clima.','Al doble de distancia de la misma estrella, el flujo es la cuarta parte. Con la misma atmósfera el factor es idéntico en todas las longitudes de onda. En la realidad la irradiación puede cambiar la temperatura, la química y las nubes, y así el color. El modelo normaliza el flujo visible y no calcula el clima.'],'F = L / (4πd²)',['flux','chemistry']],
  [['Як діють гази й частинки?','What do gas and particles do?','Che cosa fanno gas e particelle?','¿Qué hacen el gas y las partículas?'],
   ['Молекули розсіюють короткі хвилі сильніше, але переріз розсіювання різний для N₂, O₂, CO₂ і H₂. Важливі також кількість молекул над спостерігачем і довжина шляху світла. Хімічний склад реальної атмосфери визначає і поглинання. У цій вправі гази лише розсіюють. Аерозолі можуть і розсіювати, і поглинати. Їхня дія залежить від розміру, складу й напряму спостереження.','Molecules scatter short wavelengths more strongly, but N₂, O₂, CO₂ and H₂ have different scattering cross-sections. The column of gas and the light path also matter. Real atmospheric composition affects absorption as well. Here gases only scatter. Aerosols can scatter and absorb, with effects that depend on size, composition and viewing direction.','Le molecole diffondono di più le onde corte, ma N₂, O₂, CO₂ e H₂ hanno sezioni d’urto diverse. Contano anche la colonna di gas e il cammino della luce. In un’atmosfera reale la composizione incide anche sull’assorbimento. Qui i gas diffondono soltanto. Gli aerosol diffondono e assorbono secondo dimensioni, composizione e direzione.','Las moléculas dispersan más las ondas cortas, pero N₂, O₂, CO₂ y H₂ tienen distintas secciones eficaces. También cuentan la columna de gas y el trayecto de la luz. La composición real afecta además a la absorción. Aquí los gases solo dispersan. Los aerosoles dispersan y absorben según su tamaño, composición y dirección.'],'H = k<sub>B</sub>T / (m̄g) &nbsp; · &nbsp; N = p / (m̄g)',['optical','transport']],
  [['Що означають дві моделі аерозолів?','What do the two aerosol models mean?','Che cosa indicano i due modelli di aerosol?','¿Qué significan los dos modelos de aerosoles?'],
   ['Для димки можна окремо змінювати залежність послаблення від довжини хвилі, перевагу розсіювання вперед і частку світла, що розсіюється без поглинання. Для мінерального пилу ці властивості задають таблиці для трьох розподілів розмірів. Це модельні частинки, а їхній ефективний радіус описує суміш.','The haze controls separately vary wavelength-dependent extinction, the preference for forward scattering, and the fraction scattered rather than absorbed. With mineral dust, tables give these properties for three size distributions. These are model particles; their effective radius describes the mixture.','Per la foschia si regolano separatamente la dipendenza spettrale, la diffusione in avanti e la frazione diffusa invece che assorbita. Per la polvere minerale le tabelle fissano queste proprietà per tre distribuzioni dimensionali. Il raggio efficace descrive la miscela.','La bruma permite ajustar por separado la dependencia espectral, la dispersión hacia delante y la fracción dispersada en lugar de absorbida. Para el polvo mineral, las tablas fijan estas propiedades para tres distribuciones de tamaño. El radio efectivo describe la mezcla.'],'τ<sub>a</sub>(λ) = τ<sub>a,550</sub>(550 nm/λ)<sup>α</sup>',['aeronet','optical']],
 ],
 },
};

const labels={
 planet:['Атмосфера','Atmosphere','Atmosfera','Atmósfera'],
 dayPhase:['Положення Сонця або зорі на денній дузі','Position of the Sun or star on the daily arc','Posizione del Sole o della stella sull’arco diurno','Posición del Sol o la estrella en el arco diurno'],
 latitude:['Північна широта','Northern latitude','Latitudine nord','Latitud norte'],
 view:['Висота напряму для спектра','Elevation of the spectrum direction','Altezza della direzione dello spettro','Altura de la dirección del espectro'],
 azimuth:['Азимут погляду від Сонця або зорі','Viewing azimuth relative to the Sun or star','Azimut di osservazione rispetto al Sole o alla stella','Acimut de observación relativo al Sol o la estrella'],
 alt:['Висота спостерігача','Observer altitude','Quota dell’osservatore','Altitud del observador'],
 T:['Температура зорі','Stellar temperature','Temperatura stellare','Temperatura de la estrella'],
 logP:['Тиск біля поверхні, log₁₀(p/Па)','Surface pressure, log₁₀(p/Pa)','Pressione in superficie, log₁₀(p/Pa)','Presión en superficie, log₁₀(p/Pa)'],
 airT:['Температура газу','Gas temperature','Temperatura del gas','Temperatura del gas'],
 oxygen:['Частка O₂','O₂ fraction','Frazione di O₂','Fracción de O₂'],
 co2:['Частка CO₂','CO₂ fraction','Frazione di CO₂','Fracción de CO₂'],
 hydrogen:['Частка H₂','H₂ fraction','Frazione di H₂','Fracción de H₂'],
 planetRadius:['Радіус планети','Planet radius','Raggio del pianeta','Radio del planeta'],
 gravity:['Прискорення вільного падіння','Gravitational acceleration','Accelerazione di gravità','Aceleración de la gravedad'],
 dust:['Оптична товщина аерозолів за 550 нм','Aerosol optical depth at 550 nm','Spessore ottico degli aerosol a 550 nm','Espesor óptico de los aerosoles a 550 nm'],
 dustH:['Вертикальний масштаб аерозолів','Aerosol vertical scale','Scala verticale degli aerosol','Escala vertical de los aerosoles'],
 ozone:['Загальний вміст озону, DU','Total ozone, DU','Ozono totale, DU','Ozono total, DU'],
 ground:['Частка світла, яку відбиває поверхня','Fraction of light reflected by the surface','Frazione di luce riflessa dal suolo','Fracción de luz reflejada por el suelo'],
 aerosol:['Тип аерозолів','Aerosol type','Tipo di aerosol','Tipo de aerosoles'],
 radius:['Ефективний радіус частинок пилу','Effective dust particle radius','Raggio efficace delle particelle di polvere','Radio efectivo de las partículas de polvo'],
 angstrom:['Показник Ангстрема α','Ångström exponent α','Esponente di Ångström α','Exponente de Ångström α'],
 asymmetry:['Перевага розсіювання вперед, gₐ','Forward-scattering preference, gₐ','Preferenza per la diffusione in avanti, gₐ','Preferencia por la dispersión hacia delante, gₐ'],
 albedo:['Альбедо одноразового розсіювання ω','Single-scattering albedo ω','Albedo di diffusione singola ω','Albedo de dispersión simple ω'],
 skyPlot:['Що показати на графіку','Graph display','Grandezza nel grafico','Qué mostrar en la gráfica'],
 sunFov:['Поле зору збільшеного виду','Close-up field of view','Campo visivo dell’ingrandimento','Campo de visión de la ampliación'],
 displayMode:['Режим показу яскравості','Brightness display mode','Modalità di visualizzazione della luminosità','Modo de visualización del brillo'],
 exposure:['Яскравість зображення (логарифмічна шкала)','Image brightness (logarithmic scale)','Luminosità dell’immagine (scala logaritmica)','Brillo de la imagen (escala logarítmica)'],
};
const glossary=[
 [['planet'],['Перемикає склад, властивості частинок і пояснення. Земля й Марс використовують окремі довідкові налаштування. У режимі екзопланети можна змінити і газ, і частинки.','Changes the composition, particle properties and explanation. Earth and Mars use separate reference settings. The exoplanet mode allows both gas and particle properties to vary.','Cambia composizione, particelle e spiegazione. Terra e Marte usano riferimenti distinti. L’esopianeta permette di modificare sia il gas sia le particelle.','Cambia la composición, las partículas y la explicación. Tierra y Marte tienen ajustes de referencia distintos. El exoplaneta permite cambiar tanto el gas como las partículas.']],
 [['dayPhase','latitude'],['0° — схід, 90° — полудень, 180° — захід. Дуга умовна, як у рівнодення на Землі. Більша північна широта робить полуденне Сонце або зорю нижчими.','0° is sunrise, 90° noon and 180° sunset. This is an equinox-style arc. At a higher northern latitude the Sun or star is lower at noon.','0° è l’alba, 90° mezzogiorno e 180° tramonto. L’arco è di tipo equinoziale. A latitudine nord maggiore, il Sole o la stella culmina più in basso.','0° es amanecer, 90° mediodía y 180° atardecer. El arco es de tipo equinoccial. A mayor latitud norte, el Sol o la estrella culmina más bajo.']],
 [['view','azimuth'],['Вибирають, звідки береться спектр. Висота 0° — горизонт, 90° — зеніт. Азимут 0° — у бік Сонця або зорі, ±180° — протилежний напрям. Можна також торкнутися панорами.','These pick the spectrum direction. Elevation 0° is the horizon; 90° is straight up. Relative azimuth 0° faces the Sun or star; ±180° is opposite. You can also tap the panorama.','Scelgono la direzione dello spettro. Altezza 0° indica l’orizzonte, 90° lo zenit. Azimut 0° è verso il Sole o la stella, ±180° dalla parte opposta. Puoi anche toccare il panorama.','Eligen la dirección del espectro. Altura 0° es el horizonte y 90° el cenit. Acimut 0° apunta hacia el Sol o la estrella; ±180° es la dirección opuesta. Puedes tocar el panorama.']],
 [['alt'],['Висота камери над поверхнею. З іншої висоти змінюється кількість газу й частинок уздовж променя.','Camera height above the surface. A different height changes how much gas and aerosol lies along the light path.','Quota della camera sopra il suolo. Cambia la quantità di gas e aerosol lungo il percorso della luce.','Altitud de la cámara sobre el suelo. Cambia la cantidad de gas y aerosoles a lo largo del trayecto de la luz.']],
 [['T'],['Температура зорі визначає форму вхідного спектра. У моделі вона не змінює температуру газу.','Stellar temperature sets the shape of the incoming spectrum. In this model it does not change the gas temperature.','La temperatura stellare determina la forma dello spettro in entrata, indipendentemente dalla temperatura del gas.','La temperatura estelar determina la forma del espectro incidente. En el modelo, es independiente de la temperatura del gas.']],
 [['logP','airT'],['Тиск показує вагу стовпа газу на одиницю площі. На шкалі 3 означає 1 000 Па, а 4 — 10 000 Па. За інших рівних умов тепліший газ спадає з висотою повільніше.','Pressure is the weight of the gas column per unit area. A slider value of 3 means 1,000 Pa and 4 means 10,000 Pa. Other things equal, warmer gas thins more slowly with altitude.','La pressione è il peso della colonna di gas per unità di superficie. Sul cursore 3 vale 1 000 Pa e 4 vale 10 000 Pa. A parità delle altre condizioni, il gas più caldo si dirada più lentamente con la quota.','La presión es el peso de la columna de gas por unidad de superficie. Un 3 equivale a 1 000 Pa y un 4, a 10 000 Pa. En igualdad de condiciones, el gas más cálido se enrarece más lentamente con la altitud.']],
 [['oxygen','co2','hydrogen'],['Вибирай частки трьох газів. Решта — N₂. Разом виходить 100 %. Суміш змінює середню масу молекули й те, наскільки ефективно газ розсіює світло.','Set fractions of the three gases. N₂ makes up the rest, for a total of 100%. This changes the average molecular mass and the gas scattering efficiency.','Scegli le frazioni dei tre gas. Il resto è N₂, per un totale del 100 %. La miscela cambia massa molecolare media ed efficacia della diffusione.','Elige las fracciones de los tres gases. El resto es N₂, hasta sumar el 100 %. La mezcla cambia la masa molecular media y la eficacia de dispersión.']],
 [['planetRadius','gravity'],['Радіус визначає кривину поверхні та шлях променів поблизу горизонту. Сильніше тяжіння за того самого тиску, температури й складу стискає газовий шар і зменшує число молекул у стовпі. Радіус і тяжіння тут задаються незалежно.','Radius sets curvature and affects light paths near the horizon. At fixed pressure, temperature and composition, stronger gravity compresses the layer and decreases the number of molecules in the column. Radius and gravity are independent settings here.','Il raggio determina la curvatura e influisce sui raggi all’orizzonte. A pressione, temperatura e composizione fisse, più gravità comprime lo strato e riduce le molecole nella colonna. Qui raggio e gravità sono indipendenti.','El radio controla la curvatura y los trayectos cerca del horizonte. Con presión, temperatura y composición fijas, una gravedad mayor comprime la capa y reduce el número de moléculas de la columna. Aquí radio y gravedad se ajustan por separado.']],
 [['dust'],['Безрозмірна міра послаблення прямого світла частинками у вертикальному стовпі. Нуль вимикає внесок частинок. Для цього стовпа без газового внеску пряма частка світла дорівнює exp(−τ). Це міра оптики, а не маса пилу.','A dimensionless measure of how much particles attenuate direct light along a vertical column. Zero removes particles. With no gas contribution, the direct fraction of light through that column is exp(−τ). It measures optics rather than dust mass.','Misura adimensionale dell’attenuazione diretta dovuta alle particelle lungo una colonna verticale. Zero elimina il contributo delle particelle. Senza il gas, la frazione diretta è exp(−τ). È una misura ottica, non una massa.','Medida adimensional de la atenuación de luz directa por partículas en una columna vertical. Cero elimina su contribución. Sin el aporte del gas, la fracción directa es exp(−τ). Es una medida óptica, no una masa.']],
 [['dustH'],['Це висота, на якій густина частинок падає в e разів. Повзунок змінює вертикальний розподіл, залишаючи задану оптичну товщину сталою.','This is the height over which particle density drops by a factor e. The slider changes the vertical distribution at fixed optical depth.','È la quota a cui la densità delle particelle cala di un fattore e. Il cursore varia il profilo verticale a spessore ottico fisso.','Es la altura a la que la densidad de partículas cae por un factor e. El control modifica el perfil vertical con espesor óptico fijo.']],
 [['ozone'],['Кількість молекул озону в усьому стовпі в одиницях Добсона. Змінюється поглинання за тим самим земним висотним профілем. Озон — газ.','The number of ozone molecules in the whole column, in Dobson units. The fixed Earth profile is scaled to change absorption. Ozone is a gas.','Quantità di ozono nella colonna in unità Dobson. Si scala il profilo terrestre per cambiare l’assorbimento. L’ozono è un gas.','Cantidad de ozono en la columna en unidades Dobson. Se escala el perfil terrestre para cambiar la absorción. El ozono es un gas.']],
 [['ground'],['Частка освітлення, яку повертає поверхня. У моделі поверхня сіра й матова. Частина відбитого світла може повторно розсіятися в небі.','The fraction of illumination reflected by the ground. We use a grey matte surface. Reflected light can scatter again in the atmosphere.','Frazione di illuminazione riflessa da un suolo grigio e opaco. La luce riflessa può diffondersi di nuovo nell’atmosfera.','Fracción de luz reflejada por un suelo gris y mate. La luz reflejada puede dispersarse de nuevo en la atmósfera.']],
 [['aerosol','radius'],['Димка задається трьома оптичними параметрами. Мінеральний пил використовує таблиці для розподілів різного ефективного радіуса. Радіус описує суміш розмірів.','Haze uses three optical parameters. Mineral dust uses tables for distributions with different effective radii. An effective radius describes a mixture of sizes.','La foschia usa tre parametri ottici. La polvere minerale usa tabelle per distribuzioni con raggi efficaci diversi. Il raggio descrive una miscela di dimensioni.','La bruma usa tres parámetros ópticos. El polvo mineral usa tablas para distribuciones con distintos radios efectivos. El radio describe una mezcla de tamaños.']],
 [['angstrom','asymmetry','albedo'],['Більше α означає сильніше послаблення коротких хвиль відносно довгих. Більше gₐ спрямовує більше розсіяного світла вперед. За ω = 1 частинки лише розсіюють, за ω = 0 — лише поглинають.','Larger α means stronger extinction of short wavelengths compared with long ones. Larger gₐ favours forward scattering. At ω = 1 particles only scatter; at ω = 0 they only absorb.','Un α maggiore accentua l’estinzione delle onde corte. Un gₐ maggiore favorisce la diffusione in avanti. Con ω = 1 le particelle diffondono soltanto, con ω = 0 assorbono soltanto.','Un α mayor acentúa la extinción de las ondas cortas. Un gₐ mayor favorece la dispersión hacia delante. Con ω = 1 las partículas solo dispersan y con ω = 0 solo absorben.']],
 [['skyPlot','sunFov'],['Ненормований спектр показує і форму, і відносну величину сигналу. Окреме нормування залишає форму. Оптична товщина газу — окрема величина. Поле зору змінює лише ділянку, яку бачить збільшена камера.','The unnormalised spectrum shows shape and relative signal. Separate normalisation keeps only shape. Gas optical depth is a separate quantity. Field of view changes only the crop in the close-up.','Lo spettro non normalizzato mostra forma e segnale relativo. La normalizzazione separata conserva solo la forma. Lo spessore ottico del gas è una grandezza diversa. Il campo visivo cambia solo l’inquadratura.','El espectro sin normalizar muestra forma y señal relativa. La normalización separada conserva solo la forma. El espesor óptico del gas es otra magnitud. El campo de visión cambia solo el encuadre.']],
 [['displayMode','exposure'],['Автоматичний режим підлаштовує яскравість до сцени. Стала експозиція полегшує порівняння різних атмосфер. Повзунок яскравості змінює вигляд зображення, а фізичний спектр зберігається.','Auto mode adapts brightness to the scene. Fixed exposure helps compare different atmospheres. The brightness slider affects display while leaving physical spectra unchanged.','Il modo automatico adatta la luminosità alla scena. L’esposizione fissa aiuta a confrontare atmosfere. Il cursore cambia la visione, non gli spettri fisici.','El modo automático adapta el brillo a la escena. La exposición fija ayuda a comparar atmósferas. El control cambia la imagen, no los espectros físicos.']],
];

const modeTerms={
 earth:{
 dust:['Оптична товщина земної димки за 550 нм','Earth haze optical depth at 550 nm','Spessore ottico della foschia terrestre a 550 nm','Espesor óptico de la bruma terrestre a 550 nm'],
 dustH:['Вертикальний масштаб земної димки','Earth haze vertical scale','Scala verticale della foschia terrestre','Escala vertical de la bruma terrestre'],
 },
 mars:{
 dust:['Оптична товщина марсіанського пилу за 550 нм','Martian dust optical depth at 550 nm','Spessore ottico della polvere marziana a 550 nm','Espesor óptico del polvo marciano a 550 nm'],
 dustH:['Вертикальний масштаб профілю пилу','Dust profile vertical scale','Scala verticale del profilo della polvere','Escala vertical del perfil de polvo'],
 },
};

const marsHeightGuide=['Розтягує або стискає довідковий профіль пилу за висотою, зберігаючи задану оптичну товщину. Значення 10 км відповідає профілю без розтягнення. Це налаштування моделі, а не виміряна товщина конкретного шару.','Stretches or compresses the reference dust profile vertically while keeping optical depth fixed. At 10 km the profile is unchanged. This is a model setting rather than the measured thickness of a particular layer.','Dilata o comprime il profilo della polvere in verticale a spessore ottico fisso. A 10 km il profilo resta invariato. È un parametro del modello, non lo spessore misurato di uno strato.','Estira o comprime verticalmente el perfil del polvo con espesor óptico fijo. A 10 km el perfil queda intacto. Es un parámetro del modelo, no el grosor medido de una capa.'];

const headings=[
 ['Що змінює кожен параметр','What each control changes','Che cosa cambia ogni controllo','Qué cambia cada control'],
 ['Джерела та спостереження','Sources and observations','Fonti e osservazioni','Fuentes y observaciones'],
 ['Показати захід','Show sunset','Mostra il tramonto','Mostrar el atardecer'],
 ['Як читати зображення. Панорама й збільшений вид мають однакову експозицію. Коло на панорамі позначає напрям для спектра.','Reading the image. Both views use the same exposure. The circle on the panorama marks the spectrum direction.','Come leggere l’immagine. Le viste usano la stessa esposizione. Il cerchio sul panorama indica la direzione dello spettro.','Cómo leer la imagen. Ambas vistas usan la misma exposición. El círculo del panorama indica la dirección del espectro.'],
 ['Небо біля Сонця','Sky around the Sun','Cielo intorno al Sole','Cielo alrededor del Sol'],
 ['Небо біля зорі','Sky around the star','Cielo intorno alla stella','Cielo alrededor de la estrella'],
];
const parameterHelp=[
 'Що означають ці параметри?',
 'What do these settings mean?',
 'Che cosa significano questi parametri?',
 '¿Qué significan estos parámetros?',
];

function addParameterHelp(doc,languageIndex){
 const heading=doc.querySelector('.settings > h3');
 if(!heading||doc.querySelector('.skyParameterHelp'))return;
 const link=doc.createElement('a');
 link.className='skyParameterHelp';
 link.href='#lab/sky/sky-parameters';
 link.setAttribute('data-brand-managed','');
 link.textContent=parameterHelp[languageIndex];
 heading.after(link);
}

function refLinks(ids){
 return ids.map(id=>{const [name,url]=references[id];return `<a href="${url}" target="_blank" rel="noopener">${name}</a>`;});
}

function writeText(doc,selector,value){
 const node=doc.querySelector(selector);
 if(!node||node.textContent===value)return;
 node.setAttribute('data-brand-managed','');
 node.textContent=value;
}

export function showSkyTheory(doc,planet,fields){
 const i=Math.max(0,languages.indexOf(doc.documentElement.lang)),mode=modes[planet];
 const article=doc.querySelector('#calculations .theoryarticle');
 if(!article)return;
 const terms=k=>(modeTerms[planet]?.[k]??labels[k])?.[i];
 const active=fields.filter(key=>terms(key));
 const key=planet+':'+i+':'+active.join(',');
 if(article.dataset.skyTheory===key)return;
 article.dataset.skyTheory=key;
 article.setAttribute('data-brand-managed','');
 for(const field of active)writeText(doc,'label[for="p-'+field+'"] > span',terms(field));
 const chapters=(planet==="earth"?mode.chapters.slice(2):mode.chapters).map(([title,body,formula,refs])=>
  `<section><h3>${title[i]}</h3><p>${body[i]}</p>${formula?`<div class="formula">${i===0?formula.replaceAll('550 nm','550 нм'):formula}</div>`:''}<p class="skyTheoryRefs">${refLinks(refs).join(' · ')}</p></section>`
 ).join('');
 const rows=glossary.map(([keys,body])=>[keys.filter(k=>active.includes(k)),keys[0]==='dustH'&&planet==='mars'?marsHeightGuide[i]:body[i]]).filter(([keys])=>keys.length);
 const notes=article.querySelector('details.model-notes');
 notes.open=false;
 const limits=notes.querySelector('.callout');
 notes.replaceChildren(notes.querySelector('summary'),limits);
 notes.insertAdjacentHTML('beforeend',skyReading(i,planet,refLinks));
 article.innerHTML=`<h2>${mode.title[i]}</h2>${planet==='mars'?marsIntro(i,refLinks):''}${chapters}<section id="sky-parameters" aria-labelledby="sky-parameters-title"><h3 id="sky-parameters-title" tabindex="-1">${headings[0][i]}</h3><dl class="skyControlGuide">${rows.map(([keys,body])=>`<div><dt><strong>${keys.map(terms).join(' · ')}</strong></dt><dd>${body}</dd></div>`).join('')}</dl></section><section class="sources"><h3>${headings[1][i]}</h3><ul>${refLinks(mode.links).map(link=>'<li>'+link+'</li>').join('')}</ul></section>`;
 article.querySelector('#sky-parameters').before(notes);
 addParameterHelp(doc,i);
 writeText(doc,'.settings .note p',mode.note[i]);
 writeText(doc,'.theoryaside .task p',mode.task[i]);
 writeText(doc,'.model-notes .callout p',mode.limit[i]);
 if(planet==='earth'){
   const first=article.querySelector('dd');
   if(first)first.textContent+=' '+stories[languages[i]].controls[15];
 }
 writeText(doc,'.stage > p.stagefoot:last-child',headings[3][i]);
 writeText(doc,'#skySunset',headings[2][i]);
 writeText(doc,'#preset',headings[2][i]);
 writeText(doc,'.skyViewportGrid figure:first-child figcaption',['Панорама неба','Sky panorama','Panorama del cielo','Panorámica del cielo'][i]);
 writeText(doc,'.skyViewportGrid figure:nth-child(2) figcaption',headings[planet==='custom'?5:4][i]);
}

export function skyDepthLabel(planet){
 const i=Math.max(0,languages.indexOf(document.documentElement.lang));
 return (modeTerms[planet]?.dust??labels.dust)[i];
}

export function skyCanvasCaption(p,view){
 const i=Math.max(0,languages.indexOf(document.documentElement.lang));
 if(view==='panorama'){
  return [
   'Панорама 200° · висота '+p.alt+' км',
   '200° panorama · altitude '+p.alt+' km',
   'Panorama di 200° · quota '+p.alt+' km',
   'Panorámica de 200° · altitud '+p.alt+' km',
  ][i];
 }
 const star=p.planet==='custom',fov=Number(p.sunFov||20)+'°';
 if(underHorizon(p))return stories[languages[i]].controls[14]+' · '+fov;
 return [
  (star?'У напрямку зорі':'У напрямку Сонця')+' · поле '+fov,
  (star?'Towards the star':'Towards the Sun')+' · field '+fov,
  (star?'Verso la stella':'Verso il Sole')+' · campo '+fov,
  (star?'Hacia la estrella':'Hacia el Sol')+' · campo '+fov,
 ][i];
}
