export default {
  "surface": [
    "¿Qué marcaría una báscula en un ascensor en caída libre?",
    "Cuando te subes a una báscula, comprimes un poco su mecanismo. La fuerza con que aprietas la plataforma es tu *peso aparente*. Si la plataforma cae contigo, dejas de apretarla aunque la Tierra siga atrayéndote.",
    "La Tierra te atrae hacia su centro. Una flecha indica la dirección, el sentido y la magnitud de la aceleración de la gravedad. Una cantidad así es un *vector*. La longitud de la flecha a escala representa su *módulo*. Escribimos g⃗ para la aceleración de la gravedad y g para su módulo.",
    "=g = GM / (R + h)²",
    "Suma la altura h al radio terrestre R para medir la distancia al centro. M es la masa de la Tierra y G la constante de gravitación. El resultado g indica cuánto aumenta cada segundo la rapidez de caída si despreciamos el aire.",
    "=∑_{i} F⃗_{i} = ma⃗     ·     N⃗ + F⃗_{g} = ma⃗",
    "Para saber cómo cambia la velocidad, suma todas las fuerzas sobre un mismo cuerpo teniendo en cuenta su dirección y sentido. El símbolo ∑ indica la suma e i identifica cada fuerza. Es la *segunda ley de Newton* para una masa m constante en un sistema inercial. La gravedad F⃗_{g} tira hacia abajo y la fuerza normal N⃗ de la báscula empuja hacia arriba.",
    "=F_{g} = mg     ·     N − mg = ma_{z}",
    "Orienta el eje z hacia arriba. La parte de una fuerza a lo largo del eje es su *componente*. La báscula aporta +N y la gravedad aporta −mg. N y mg son los módulos de las fuerzas en newtons. En reposo a_{z} = 0, así que N = mg. En caída libre a_{z} = −g, así que N = 0. Por eso la báscula marca cero.",
    ">¿Qué se duplica al cambiar la masa de 50 a 100 kg a la misma altura?",
    "Cerca del suelo la atracción pasa de unos 491 a 982 N. Como la masa también se duplica, la aceleración F/m sigue igual. Ambos cuerpos caen juntos."
  ],
  "binary": [
    "¿Alrededor de qué giran dos estrellas?",
    "En un balancín, quien pesa el doble se sienta a la mitad de la distancia del punto de apoyo. Dos estrellas también tienen un punto de equilibrio, el *centro de masas*. Las dos giran a su alrededor.",
    "=F⃗₁ = −F⃗₂     ·     |F⃗₁| = |F⃗₂|",
    "Cada estrella atrae a la otra. Las flechas de las fuerzas tienen la misma longitud y sentidos opuestos. Las barras verticales indican el módulo. Las fuerzas actúan sobre estrellas distintas, así que no se anulan en ninguna de ellas.",
    "=m₁r₁ = m₂r₂     ·     r₁ + r₂ = d",
    "Los números 1 y 2 distinguen las estrellas. Multiplica cada masa m por su distancia r al punto de equilibrio. Los productos son iguales y las distancias suman la separación d.",
    "=v² = G(m₁ + m₂) / d     ·     T = 2πd / v",
    "En una órbita circular la gravedad fija la rapidez relativa v. G es la constante de gravitación. Divide la longitud de una circunferencia de radio d por v para hallar lo que dura una vuelta, el *periodo* T. Aquí v = |v⃗₁ − v⃗₂|. Primero resta los vectores velocidad y después toma el módulo de la diferencia.",
    ">Elige masas de 1 y 2 masas solares, una separación de 1 unidad astronómica y un factor de velocidad de 1. ¿Dónde queda el centro?",
    "A un tercio de la separación desde la estrella más masiva. La más ligera recorre el doble de camino en el mismo tiempo, así que se mueve el doble de rápido."
  ],
  "jump": [
    "¿Se apaga la gravedad en lo alto del salto?",
    "Detén una grabación justo cuando alcanzas la altura máxima. Tu velocidad vertical es cero por un instante. La gravedad sigue cambiándola y empiezas a bajar. Ese cambio de velocidad por unidad de tiempo es la *aceleración*.",
    "Para un salto vertical corto consideramos constante la aceleración de la gravedad g⃗.",
    "=v⃗ = v⃗₀ + g⃗t     ·     v_{z} = v₀ − gt     ·     t↑ = v₀ / g",
    "Orienta el eje z hacia arriba. Al despegar, la componente vertical v_{z} vale v₀. La gravedad apunta hacia abajo, por lo que su componente es −g. Iguala v_{z} a cero para hallar el tiempo de subida. Al bajar, v_{z} es negativa y el módulo |v_{z}| aumenta.",
    "=h = (v₀ / 2)t↑ = v₀² / (2g)",
    "Como la velocidad disminuye de manera uniforme hasta cero, su valor medio es v₀/2. Multiplícalo por el tiempo de subida para obtener la altura h. Comparamos saltos con la misma velocidad inicial y sin aire.",
    ">Si saltas medio metro en la Tierra, ¿superarás un metro en Marte?",
    "Sí. Sales a unos 3,13 m/s. En Marte el modelo da g ≈ 3,73 m/s² y alcanzas unos 1,32 m. En los planetas gigantes dibujamos un nivel de referencia porque carecen de suelo sólido accesible."
  ],
  "projectile": [
    "¿Se detiene la pelota en lo alto de su trayectoria?",
    "Imagina su sombra con el Sol justo encima. La sombra avanza incluso cuando la pelota deja de subir. Así separamos el movimiento en dos *componentes*, horizontal y vertical.",
    "=v₀ₓ = v₀ cos α     ·     v₀ᵧ = v₀ sin α",
    "La flecha v⃗₀ representa la velocidad inicial. Su módulo es v₀ = |v⃗₀|. Orienta x hacia la derecha e y hacia arriba. Dibuja una flecha de longitud v₀ inclinada un ángulo α sobre la horizontal. El coseno y el seno indican qué fracción de esa longitud corresponde a la base y a la altura del triángulo.",
    "=x = v₀ₓt     ·     y = h₀ + v₀ᵧt − gt²/2",
    "Sin aire la distancia horizontal x aumenta uniformemente con el tiempo t. Para calcular la altura y, suma a la altura inicial h₀ lo que subiría sin gravedad y resta la caída debida a la aceleración g. Al bajar, vᵧ < 0. El módulo v = √(vₓ² + vᵧ²) nunca es negativo.",
    ">Fija g = 9,81 m/s² y lanza la pelota a 20 m/s con un ángulo de 45°. ¿Qué rapidez tiene en el punto más alto?",
    "Ambas componentes empiezan en unos 14,1 m/s. Arriba solo queda la horizontal. La pelota sigue avanzando a 14,1 m/s. Solo en un lanzamiento vertical se detiene por completo durante un instante."
  ],
  "satellite": [
    "¿Cómo caer sin tocar el suelo?",
    "Imagina que lanzas una pelota horizontalmente por encima de la atmósfera. En cada breve intervalo, la pelota cae respecto a la tangente tanto como se aleja de esa recta la superficie curva de la Tierra. Su distancia al centro se mantiene. Has conseguido una *órbita circular*.",
    "=a⃗_{g} = −GMr⃗ / r³     ·     r = |r⃗|",
    "Dibuja r⃗ desde el centro de la Tierra hasta el satélite. Su longitud a escala da la distancia r. El signo menos indica que la aceleración gravitatoria apunta hacia el centro. Para una órbita circular sin resistencia igualamos los módulos de las aceleraciones.",
    "=v²/r = GM/r²     →     vₖ = √(GM/r)",
    "Para curvar la trayectoria con rapidez v y radio r hace falta una aceleración v²/r. La proporciona la Tierra de masa M. G es la constante de gravitación. Iguala las aceleraciones y toma la raíz para hallar la rapidez circular. La rapidez orbital vₖ es un módulo. El vector v⃗ cambia continuamente de dirección.",
    "=ε = v²/2 − GM/r     ·     v₂ = √2 vₖ",
    "Por cada kilogramo suma la energía de movimiento y la gravitatoria, que tomamos igual a cero en el infinito. Si la suma ε llega a cero, el satélite puede alejarse sin volver. La rapidez mínima v₂ se llama *velocidad de escape*.",
    ">Sin atmósfera y a 250 km de altura, compara 7,76, 9 y 11 km/s. ¿Qué cambia?",
    "Primero verás casi un círculo y luego una elipse alargada. A 11 km/s superas por poco el límite de unos 10,97 km/s. Con aire, la resistencia puede quitar energía al satélite."
  ],
  "transfer": [
    "¿Hacia dónde conviene apuntar para llegar a Marte?",
    "Al pasar una pelota a alguien que corre, apuntas adonde estará cuando llegue. Marte también avanza. Una ruta posible recorre media elipse que toca las dos órbitas circulares sin cruzarlas. Es la *transferencia de Hohmann*.",
    "=a = (r₁ + r₂)/2     ·     t = π√(a³/μ)",
    "El promedio de los radios orbitales r₁ y r₂ da la mitad del eje más largo de la elipse, el semieje mayor a. Con μ igual a la constante gravitatoria por la masa solar, la tercera ley de Kepler da el tiempo t de media vuelta.",
    "=v² = μ(2/r − 1/a)     ·     Eₖ = mv²/2     ·     Δv = |v⃗₂ − v⃗₁|",
    "Aquí v = |v⃗| es la rapidez. Los índices 1 y 2 indican los instantes anterior y posterior a la maniobra. La primera fórmula da la rapidez v a una distancia r del Sol. La segunda da la energía cinética de la nave de masa m respecto al Sol. En cada maniobra resta el vector de velocidad inicial del final. El módulo de esa diferencia es el Δv de la maniobra. Incluso un cambio de dirección a rapidez constante requiere un Δv. Suma los valores de ambos impulsos. El consumo de combustible también depende de la masa de la nave y del motor.",
    ">¿Por qué puedes fallar si apuntas a la posición actual de Marte?",
    "El viaje ideal dura unos 259 días. Marte avanza unos 136°, así que debe empezar unos 44° por delante de la Tierra, con el ángulo medido desde el Sol. Pasar cerca de un planeta en movimiento permite cambiar de dirección e intercambiar energía con él. Eso es una *asistencia gravitatoria*."
  ],
  "pn": [
    "¿Por qué la órbita dibuja pétalos?",
    "Marca el punto de máximo acercamiento en cada vuelta. Si las marcas se desplazan, el eje de la elipse está girando. Ese giro lento se llama *precesión del periastro*.",
    "=r_g = GM/c²     ·     ε = r_g/r",
    "Convierte la masa total M en una longitud r_g usando la constante gravitatoria G y la velocidad de la luz c. Al dividir por la separación r obtienes un número sin unidades ε. Cuando es pequeño y las velocidades son bajas frente a c, podemos aplicar la primera corrección posnewtoniana, llamada *1PN*.",
    "=Δφ ≈ 6πr_g / [a(1 − e²)]",
    "Δφ es el giro en radianes por vuelta con la primera corrección relativista. El semieje mayor a mide el tamaño de la órbita y la excentricidad e indica cuánto se alarga. Esta aproximación supone gravedad débil y desprecia la energía que se llevan las ondas gravitatorias. El ángulo Δφ y la longitud a son escalares. En las ecuaciones del movimiento a⃗ es la aceleración relativa y ṙ es la componente de la velocidad relativa en la dirección que va de la segunda estrella a la primera.",
    ">Con factor de velocidad 0,85, compara separaciones iniciales de 250 y 1000 radios gravitatorios. ¿Dónde gira más el eje?",
    "A 250. Con una forma parecida, el semieje es unas cuatro veces menor y el giro por vuelta unas cuatro veces mayor. Compara el mismo número de vueltas sin mover la cámara."
  ],
  "schwarzschild": [
    "¿Qué hace girar una nave con los motores apagados?",
    "Suelta un lápiz en una nave en caída libre. Flota a tu lado aunque desde lejos se vea que la nave gira. En el espacio y el tiempo curvados por la masa, el camino de un objeto que cae libremente se llama *geodésica*. Aquí el agujero negro no gira.",
    "=r_g = GM/c²     ·     R = r/r_g",
    "Con la constante gravitatoria G, la masa M y la velocidad de la luz c se forma una longitud, el radio gravitatorio r_g. R indica cuántas de esas unidades contiene el radio r. En R = 2 está el horizonte, la frontera desde cuyo interior ni la luz puede salir.",
    "=vₖ/c = 1/√(R − 2)     ·     vφ = f vₖ",
    "La rapidez circular vₖ es un módulo. El símbolo vφ indica la componente tangencial de la velocidad elegida. Un observador que se mantiene a ese radio mide la rapidez circular en fracciones de c. Multiplícala por f para obtener la componente tangencial vφ. La radial indica acercamiento o alejamiento. Las órbitas circulares son estables para R mayor que 6. Una nave con masa solo puede seguir una órbita circular en caída libre si R > 3. Para 3 < R < 6 la órbita es inestable. R = 6 es el límite de estabilidad.",
    ">En R = 12 y con velocidad radial nula, ¿qué cambia al bajar f de 1 a 0,9?",
    "Para el círculo hacen falta unos 0,316 c. Con f = 0,9 la nave sale a 0,285 c y cae hacia el horizonte. Prueba f = 0,95. El radio disminuye hasta unos 8,46 radios gravitatorios y después aumenta. Observa el tiempo suficiente para distinguir los dos casos."
  ],
  "lens": [
    "¿Cómo se desvía la luz si no tiene masa?",
    "Envía rayos paralelos a ambos lados de un agujero negro. Cada uno sigue un camino marcado por la geometría del espacio y del tiempo. Una fuente distante puede parecer desplazada o incluso producir varias imágenes. Es el efecto de *lente gravitatoria*.",
    "=r_g = GM/c²     ·     α ≈ 4r_g/b",
    "Prolonga la dirección inicial en línea recta. La distancia de esa recta al centro es el parámetro de impacto b. La masa M, la constante G y la velocidad de la luz c determinan la longitud r_g. Solo para b mucho mayor que r_g el ángulo α en radianes es aproximadamente inversamente proporcional a b. El ángulo α mide cuánto se desvía el rayo. El dibujo muestra hacia qué lado se curva.",
    "=bcrit = 3√3 r_g ≈ 5,196 r_g",
    "Cerca de un agujero negro sin rotación necesitamos el cálculo completo. Para luz que llega de lejos, el valor crítico separa la captura del escape. El rayo límite se acerca a una órbita inestable a 3 r_g.",
    ">Compara b/r_g = 5,15 y 5,25. ¿Por qué cambia tanto el resultado?",
    "5,15 está por debajo del límite de aproximadamente 5,196 y el rayo queda atrapado. Con 5,25 sale tras desviarse mucho. El valor b no mide la distancia mínima real."
  ],
  "clocks": [
    "¿Pueden dos relojes idénticos medir duraciones distintas?",
    "Mantén dos relojes quietos a distintas distancias de una masa. Junto a cada uno los segundos parecen normales. Al comparar señales, el más cercano acumula menos tiempo. Es la *dilatación gravitatoria del tiempo*.",
    "=rₛ = 2GM/c²     ·     τ/T = √(1 − rₛ/r)",
    "Para una masa esférica M sin rotación calcula el radio de Schwarzschild rₛ con la constante gravitatoria G y la velocidad de la luz c. Fuera del cuerpo, a una distancia r mayor que rₛ, la raíz indica la fracción del tiempo lejano T que mide el reloj cercano. Los intervalos de tiempo y la razón τ/T son escalares y no tienen dirección espacial.",
    "=τ = T √(1 − rₛ/r)     ·     Δt = T − τ",
    "Multiplica T por esa fracción para obtener el tiempo propio τ. Resta τ de T y tendrás la diferencia Δt. Mantener el reloj quieto exige un empuje. En órbita también influye el movimiento. Si el reloj se mueve en caída libre en una órbita circular, sustituye rₛ/r por 3rₛ/(2r) bajo la raíz.",
    ">Si r/rₛ = 5 y lejos pasa un día, ¿cuántas horas marca el reloj suspendido?",
    "24 × √0,8 da unas 21,47 horas. Para dos agujeros negros distintos la fracción coincide si el cociente es el mismo. En la Tierra esa posición estaría dentro del planeta, donde la fórmula exterior no vale. Para ese mismo cociente r/rₛ = 5, un reloj en órbita circular registra 24 × √0,7 ≈ 20,08 horas."
  ],
  "pendulum": [
    "¿Dónde está la energía cuando el péndulo se detiene?",
    "Arriba la pesa se detiene un instante, pero todavía puede bajar. La energía que depende de su posición respecto a la Tierra se llama *energía potencial gravitatoria*.",
    "=h = L(1 − cos θ)     ·     Ep = mgh",
    "El hilo de longitud L, inclinado un ángulo θ respecto a la vertical, cubre verticalmente solo L cos θ. La diferencia es la altura h sobre el punto más bajo. Multiplícala por la masa m y la aceleración gravitatoria g.",
    "=Ek = mv²/2     ·     mgh₀ = mv²/2",
    "Abajo la energía inicial a altura h₀ se ha convertido en energía de movimiento, llamada *cinética*. Si sueltas la pesa desde el reposo y sin resistencia, iguala las dos energías. La masa aparece en ambos lados y se cancela. En la fórmula de la energía v = |v⃗| es la rapidez. Sin resistencia, el péndulo pasa a la misma altura en sentidos opuestos con la misma energía cinética.",
    ">Con 2 m de hilo, un ángulo inicial de 60° y una masa de 1 kg, ¿qué rapidez alcanza abajo sin resistencia?",
    "El coseno de 60° vale 0,5. La pesa baja 1 m y transforma 9,81 J en energía cinética. La rapidez es √(2gh₀), unos 4,43 m/s."
  ],
  "track": [
    "¿Cuándo vuelve el carrito a la altura de partida?",
    "Al bajar, el carrito gana rapidez. Si hay resistencia, parte de la energía acaba en movimientos microscópicos del carrito y del entorno. Aumenta su *energía interna*. Sin resistencia el carrito sube hasta la altura inicial en el lado opuesto y se detiene un instante.",
    "=Emech = mgh + mv²/2",
    "Suma la energía debida a la altura h y la debida a la rapidez v. Obtienes la energía mecánica del carrito de masa m. La letra g indica la aceleración gravitatoria.",
    "=F⃗_{d} = −mγv⃗     ·     P = mγv²",
    "Las flechas indican los vectores fuerza y velocidad. En la fórmula de la potencia v = |v⃗| es la rapidez. El signo menos indica que la fuerza se opone al movimiento. El parámetro γ, en segundos inversos, controla la resistencia del modelo. Multiplica la magnitud de la fuerza por la rapidez para obtener P, los julios transformados cada segundo.",
    ">Un carrito de 2 kg parte del reposo a 3 m. Si un tercio de la energía pasa a energía interna antes de invertir el sentido, ¿hasta dónde sube?",
    "Al principio dispone de 2 × 9,81 × 3 = 58,86 J. Quedan 39,24 J. Divide por mg y obtendrás 2 m de altura."
  ],
  "spring": [
    "¿Cuánta energía almacena un muelle si lo estiras el doble?",
    "Estira un muelle centímetro a centímetro. Cada paso exige más fuerza que el anterior. La fuerza necesaria por unidad de alargamiento mide la *rigidez* k, en newtons por metro.",
    "=Fₓ = −kx     ·     |F⃗| = k|x|",
    "Toma la derecha como sentido positivo. A la derecha del equilibrio x > 0 y el muelle tira hacia la izquierda, así que la componente Fₓ es negativa. Al otro lado se invierten los signos. El módulo de la fuerza |F⃗| nunca es negativo. Esta relación se cumple dentro del intervalo de validez de la ley de Hooke.",
    "=E_s = (kx/2)x = kx²/2",
    "Al estirarlo despacio desde cero hasta x aplicas en promedio la mitad de la fuerza final. Multiplica la fuerza media por la distancia para obtener el trabajo realizado. Sin pérdidas, esa energía queda almacenada en el muelle como energía potencial elástica.",
    ">Con k = 40 N/m pasa de 0,20 a 0,40 m. ¿Se duplica la energía?",
    "Pasas de 0,8 J a 3,2 J. Se duplican tanto la fuerza media como la distancia, así que su producto se cuadruplica."
  ],
  "collision": [
    "¿Pueden detenerse dos carritos sin que desaparezca energía?",
    "Lanza dos carritos iguales uno hacia el otro. Multiplica la masa de cada uno por su vector velocidad. El vector resultante apunta en el sentido del movimiento y se llama *cantidad de movimiento*. Si el impulso externo a lo largo de la vía es despreciable, la cantidad de movimiento total en esa dirección se conserva.",
    "=p⃗ = m₁v⃗₁ + m₂v⃗₂     ·     pₓ = m₁v_{1x} + m₂v_{2x}",
    "La primera ecuación suma los vectores de cantidad de movimiento. La segunda usa sus componentes a lo largo de la vía. Orienta x hacia la derecha. La componente de la velocidad es positiva hacia la derecha y negativa hacia la izquierda. Con masas iguales y velocidades opuestas, pₓ = 0.",
    "=Eₖ = (m₁v₁² + m₂v₂²)/2",
    "Aquí v₁ y v₂ son las rapideces. La energía cinética es un escalar. Ambos carritos en movimiento aportan energía positiva aunque su cantidad de movimiento total sea nula.",
    "=e = (u_{2x} − u_{1x})/(v_{1x} − v_{2x})",
    "El carrito 1 parte de la izquierda. Usamos v antes del choque y u después. El subíndice x indica las componentes con signo de las velocidades. Después del choque usa las velocidades u_{1x} y u_{2x}. Divide la rapidez de separación por la de acercamiento. Obtienes el coeficiente de restitución e. Vale 1 en un choque elástico y 0 si los carritos quedan unidos.",
    ">Elige una masa de 1 kg para cada carrito y velocidades de +2 y −2 m/s. Prueba «Colisión elástica» (e = 1), luego elige «Colisión inelástica» y fija e = 0. ¿Qué ocurre con los 4 J?",
    "En ambos casos p es cero. En el primero intercambian velocidades y conservan 4 J de energía cinética. En el segundo se detienen. Los 4 J pasan a deformaciones, vibraciones y calentamiento."
  ],
  "lamp": [
    "¿Cuánta energía de la batería se convierte en luz visible?",
    "Dos lámparas pueden agotar la misma batería en el mismo tiempo y producir cantidades distintas de luz. Primero pregunta cuántos julios transforman por segundo. Esa es la *potencia* P.",
    "=P = E/t     →     E = Pt",
    "Divide la energía E por el tiempo t. Un vatio equivale a un julio por segundo. Con potencia constante, multiplica P por los segundos para obtener la energía consumida mientras la batería pueda suministrarla. La energía y la potencia son escalares. La dirección del haz de luz no interviene en el balance de energía.",
    "=Evis = ηPt     ·     Eheat = (1 − η)Pt",
    "Escribe el porcentaje destinado a luz visible como fracción η, por ejemplo 0,35 para el 35 %. Multiplica por Pt. En el modelo la fracción restante, 1 − η, se dedica al calentamiento.",
    ">Elige 40 W y 1000 J. Después de 10 s, ¿qué diferencia hay entre el 5 % y el 35 %?",
    "Ambas lámparas consumen 400 J. Las lámparas emiten 20 y 140 J de luz visible, respectivamente. Al calentamiento van 380 o 260 J respectivamente. Quedan 600 J en la batería."
  ],
  "wave": [
    "¿Qué diferencia hay entre cambiar de color y aumentar la intensidad?",
    "Mira dos crestas vecinas. La distancia entre ellas es la *longitud de onda* λ. Cuenta ahora cuántas crestas pasan por un punto cada segundo. Es la *frecuencia* ν.",
    "=E⃗ ⟂ B⃗     ·     E⃗ ⟂ k⃗     ·     B⃗ ⟂ k⃗",
    "Observa tres direcciones. Los vectores E⃗ y B⃗ describen los campos eléctrico y magnético. El vector de onda k⃗ indica el sentido de propagación. En una onda plana en el vacío, estas direcciones son perpendiculares entre sí, como indica ⟂. La amplitud E₀ y la energía del fotón Eph son escalares.",
    "=c = λν     ·     ν = c/λ",
    "En una oscilación el perfil avanza una longitud de onda. El producto λν da la velocidad de la luz en el vacío c. Si la velocidad se mantiene, reducir la distancia a la mitad duplica el número de crestas por segundo.",
    "=Eph = hν = hc/λ     ·     I ∝ E₀²",
    "La luz intercambia energía en paquetes llamados fotones. Multiplica ν por la constante de Planck h para obtener la energía de uno. La intensidad I mide la energía que cruza una unidad de superficie cada segundo. El signo ∝ se lee «es proporcional a». Aquí I es proporcional al cuadrado de la amplitud E₀ del campo eléctrico.",
    "A 800 nm la radiación es infrarroja e invisible para el ojo. El color de la pantalla sirve de guía. A 400 nm la luz es visible y violeta.",
    ">Pasa de 800 a 400 nm. Luego, con longitud de onda fija, duplica la amplitud. ¿Qué cambia?",
    "En el primer caso cada fotón transporta el doble de energía. En el segundo la intensidad se cuadruplica y cada fotón conserva su energía."
  ],
  "interference": [
    "¿Cómo pueden dos rendijas iluminadas crear franjas oscuras?",
    "Imagina dos ondas que se encuentran. Dos crestas se refuerzan, mientras que una cresta y un valle iguales se anulan. Esta suma se llama *interferencia*.",
    "=Δ ≈ d sin θ     ·     Δ = kλ",
    "Para una pantalla lejana, la diferencia de caminos Δ depende de la separación d entre rendijas y del ángulo θ respecto a la perpendicular. Aquí las crestas salen a la vez, es decir, *en fase*. Si un camino es más largo que el otro en un número entero k de longitudes de onda λ, vuelven a coincidir las crestas. Con media longitud de onda más, una cresta coincide con un valle. Las ondas tienen la misma polarización. Podemos sumar las componentes de los campos a lo largo de un eje común teniendo en cuenta la fase. La diferencia de camino Δ es una longitud con signo.",
    "=Δx ≈ λL/d",
    "Para ángulos pequeños la separación entre centros de franjas brillantes vecinas es aproximadamente λ por la distancia L a la pantalla dividida por d. Usa la misma unidad para todas las longitudes. Las detecciones individuales se acumulan hasta revelar las franjas.",
    "Si la diferencia de fase se mantiene constante, las franjas no se desplazan. A esta relación la llamamos *coherencia*. Al perderla por completo desaparecen las franjas finas, pero se conserva el patrón de difracción de cada rendija.",
    ">Con luz coherente de 600 nm, L = 2 m y d = 0,30 mm, ¿dónde esperas la primera franja brillante lateral?",
    "0,0000006 × 2 / 0,00030 da 0,004 m, es decir, 4 mm desde el centro. Duplica la separación entre rendijas y la distancia entre franjas baja a 2 mm."
  ],
  "diffraction": [
    "¿Por qué una abertura más estrecha ensancha la mancha?",
    "La luz se abre al atravesar una abertura. Esto se llama *difracción*. Imagina que divides una rendija en dos mitades y emparejas cada punto de la primera con el correspondiente de la segunda.",
    "=(a/2) sin θ = λ/2     →     sin θ = λ/a",
    "Los puntos están separados por la mitad de la anchura a. Cuando la diferencia de caminos es media longitud de onda λ, las ondas de cada pareja se anulan. El ángulo θ respecto a la dirección inicial marca el primer mínimo oscuro.",
    "=sin θ₁ ≈ 1,22λ/D     ·     d sin θ = kλ",
    "Para un orificio circular de diámetro D el primer anillo oscuro tiene un factor distinto, 1,22. Con muchas rendijas regulares separadas por d, las direcciones brillantes principales corresponden a diferencias de recorrido de k longitudes de onda, con k entero. Para el orificio circular usa como D el diámetro que figura como a en los controles. Aquí k indica el orden de difracción. En el experimento sobre ondas k⃗ con flecha es el vector de onda.",
    ">Con luz de 500 nm reduce una rendija de 10 a 5 micrómetros. ¿Adónde va el primer mínimo?",
    "500 nm son 0,5 micrómetros. El seno pasa de 0,05 a 0,10 y el ángulo de unos 2,87° a 5,74°. La zona central se ensancha."
  ],
  "polarization": [
    "¿Puede un filtro adicional hacer que vuelva la luz?",
    "Dos filtros con ejes perpendiculares bloquean la luz. Intercala uno inclinado. Cada filtro deja pasar la componente del campo eléctrico a lo largo de su eje. La dirección en que oscila el campo caracteriza la *polarización*.",
    "=Eout = Ein cos θ     ·     Iout = Iin cos² θ",
    "El campo eléctrico es un vector E⃗. Ein y Eout son las componentes con signo en la dirección de polarización incidente y en el eje del filtro, respectivamente. La intensidad nunca es negativa. Para luz ya polarizada linealmente mide el ángulo θ entre el campo de entrada y el eje del filtro. Multiplica el campo incidente por cos θ para obtener su componente a lo largo del eje. Para la intensidad I debes elevar ese factor al cuadrado.",
    "=I₁ = I₀/2     ·     I₃ = I₁ cos² 45° cos² 45°",
    "Con luz inicial sin polarizar de intensidad I₀, el primer filtro ideal transmite en promedio la mitad. Cada filtro siguiente recibe la dirección seleccionada por el anterior.",
    ">¿Qué fracción atraviesa los ejes a 0°, 45° y 90°?",
    "Queda primero la mitad, después un cuarto y al final un octavo, el 12,5 %. Gira el filtro central a 0° y el último vuelve a bloquearlo todo."
  ],
  "refraction": [
    "¿Por qué parece doblada una pajita dentro del agua?",
    "La luz cambia de velocidad entre el agua y el aire. Si una cresta llega inclinada, un extremo cambia de velocidad antes que el otro. La dirección cambia. Es la *refracción*. El ojo prolonga en línea recta el rayo que sale del agua. Por eso la parte sumergida de la pajita parece desplazada.",
    "=n = c/v     ·     n₁ sin θ₁ = n₂ sin θ₂",
    "Divide la velocidad en el vacío c por la del material v. Obtienes el índice de refracción n. Mide los ángulos θ₁ y θ₂ desde la perpendicular a la superficie. El producto del índice por el seno del ángulo es igual a ambos lados. Aquí v es el módulo de la velocidad de fase. Mide ambos ángulos desde la normal a la superficie.",
    "=sin θcrit = n₂/n₁     (n₁ > n₂)",
    "Al pasar de un índice mayor a uno menor existe un ángulo límite. Lo encuentras cuando el rayo saliente roza la superficie a 90°. Por encima del límite se produce reflexión interna total.",
    ">A 550 nm prueba 30° del aire al agua. Después prueba 60° del agua al aire.",
    "Con un índice del agua de aproximadamente 1,33 el primer rayo se acerca a la perpendicular hasta unos 22°. El segundo supera el límite de unos 49° y se refleja."
  ],
  "photoelectric": [
    "¿Por qué puede no bastar una luz roja muy intensa?",
    "Para salir de un metal un electrón necesita una energía mínima, la *función de trabajo* W. Aquí la recibe de un solo paquete de luz, un fotón. Aumentar el número de paquetes no cambia el contenido de cada uno.",
    "=Eph = hc/λ     ·     Kₘₐₓ = Eph − W",
    "Multiplica la constante de Planck h por la velocidad de la luz c y divide por la longitud de onda λ. Si la energía supera W, la diferencia es la energía cinética máxima de los electrones emitidos. La energía cinética depende de la rapidez del electrón y no determina la dirección del movimiento.",
    "=eUstop = Kₘₐₓ",
    "Una tensión opuesta frena los electrones. Cuando incluso el más rápido se detiene, el valor absoluto de la carga e multiplicado por la tensión de frenado da esa energía. Un electronvoltio es la energía que gana un electrón al acelerarse a través de un voltio.",
    ">Para el cesio elige tensión nula y compara 700 y 400 nm con flujo positivo.",
    "Divide 1240 eV·nm por cada longitud. A 700 nm obtienes 1,77 eV, por debajo del umbral de 2,14 eV. A 400 nm obtienes 3,10 eV. La energía cinética máxima es de unos 0,96 eV."
  ],
  "atom": [
    "¿Por qué un átomo emite solo ciertos colores?",
    "Imagina una escalera de peldaños desiguales. Mientras el electrón permanece ligado, el átomo solo puede tener ciertos valores de energía, los *niveles energéticos*. Al bajar puede emitir un fotón que se lleva exactamente la diferencia.",
    "=Eₙ ≈ −13,6 eV / n²     ·     ΔE = Ehigh − Elow",
    "En el hidrógeno n numera los peldaños desde 1. La energía se mide en electronvoltios. El cero corresponde a un protón y un electrón en reposo e infinitamente separados. El signo menos indica que está ligado. Resta el nivel inferior del superior para hallar el salto ΔE. La energía de un nivel es un escalar. El signo menos indica un estado ligado. El cero corresponde a un electrón y un protón a distancia infinita, sin movimiento relativo.",
    "=λ = hc/ΔE",
    "El producto de la constante de Planck h por la velocidad de la luz c vale unos 1240 eV·nm. Divídelo por el salto en electronvoltios para hallar la longitud de onda λ en nanómetros.",
    ">Compara el salto de 3 a 2 con el inverso. ¿Cambia el color?",
    "La diferencia es de unos 1,89 eV. Con los valores sin redondear del modelo se obtiene una longitud de onda en el vacío de 656,47 nm. Es la línea roja Hα. Al pasar de 3 a 2 el átomo emite un fotón. Al pasar de 2 a 3 absorbe un fotón de la misma energía."
  ],
  "molecule": [
    "¿Por qué una disolución iluminada con luz violeta brilla en verde?",
    "Imagina una cubeta de vidrio con un colorante, la *fluoresceína*, disuelto en etanol. Ilumínala con un haz estrecho de luz violeta. Si miras desde un lado, verás un resplandor verde a lo largo del haz. ¿De dónde sale esa luz?",
    "Una molécula absorbe un fotón y pasa a un estado de mayor energía. Cede parte de esa energía a las moléculas cercanas del disolvente. Al cambiar de nuevo su estado electrónico, puede emitir otro fotón. Esta rápida emisión tras la absorción se llama *fluorescencia*.",
    "=E = hc/λ",
    "E es la energía del fotón, h es la constante de Planck, c es la velocidad de la luz en el vacío y λ es la longitud de onda en el vacío. Cuanto menor es la energía, mayor es la longitud de onda. En el experimento de PhotochemCAD se iluminó la disolución a 425 nm, unos 2,917 eV por fotón.",
    "Observa la gráfica. La transición puede terminar en distintos estados vibracionales. El entorno también influye en las energías moleculares. Por eso muchas moléculas juntas emiten una banda de longitudes de onda. El punto más alto de estas mediciones está en 515,5 nm, en la región verde.",
    "=ΔE = E₁ − E₂",
    "Considera una molécula que absorbe un fotón de energía E₁ y emite otro cerca del máximo de la banda, con E₂ ≈ 2,405 eV. La diferencia, unos 0,512 eV, pasa al movimiento de los átomos y del disolvente. Esto puede ocurrir tanto antes como después de la emisión.",
    ">Si otra molécula absorbe la misma energía pero emite un fotón de 550 nm, ¿recibe el entorno más o menos energía?",
    "Más, si la molécula vuelve al mismo estado inicial. El fotón de 550 nm lleva unos 2,254 eV. En el ciclo completo quedan unos 0,663 eV para otros movimientos. Busca 550 nm en la gráfica y compara la intensidad con la del máximo."
  ],
  "sky": [
    "¿Por qué ves luz lejos del disco de la estrella?",
    "Parte de la luz cambia de dirección al encontrar moléculas o partículas y llega a tus ojos desde otra zona del cielo. Este proceso se llama *dispersión*. La luz recibida depende del color inicial y de las direcciones en las que se desvía.",
    "=Idir / I₀ = exp(−τ)",
    "Sigue solo el haz directo. Divide la intensidad restante por la inicial I₀. La cantidad sin unidades τ, la profundidad óptica del recorrido, mide el efecto de la dispersión y la absorción. La función exp da la fracción restante, cerca del 37 % para τ = 1. La dirección de la mirada determina el trayecto por la atmósfera. Para un rayo dado, la razón de intensidades es un número.",
    "En la misma atmósfera un camino más largo puede encontrar más partículas. La luz desviada hacia ti también depende del ángulo respecto a la estrella. Mantén fija la exposición y cambia la dirección de observación.",
    "En la Tierra, las moléculas del aire dispersan más las longitudes de onda visibles más cortas. Por eso el cielo suele verse azul de día. En Marte, el polvo fino dispersa la luz azul sobre todo hacia delante. Al atardecer compara la zona azulada alrededor del Sol con el resto del cielo. El color depende de la cantidad y las propiedades del polvo.",
    ">¿Un haz directo más débil oscurece todo el cielo?",
    "No necesariamente. Algunas partículas desvían luz justo hacia ti. Compara dos direcciones a la misma altura, una cerca de la estrella y otra lejos. Observa qué colores aumentan en el espectro."
  ],
  "blackbody": [
    "¿De qué colores pueden ser las estrellas?",
    "Al calentar un filamento se ve primero rojo y después casi blanco. Emite muchas longitudes de onda a la vez. La gráfica que muestra cómo se reparte la energía entre ellas se llama *espectro*. Usamos un emisor térmico ideal, el cuerpo negro.",
    "=λₘₐₓ T ≈ 2 898 000 nm·K",
    "Busca el punto más alto de la gráfica por unidad de longitud de onda. Divide 2 898 000 nm·K por la temperatura absoluta T en kelvin para obtener la posición del máximo en nanómetros. A mayor temperatura se desplaza hacia ondas más cortas.",
    "=L = 4πR² σT⁴",
    "Multiplica la superficie de una estrella de radio R por la potencia emitida por metro cuadrado, σT⁴. La constante σ es la de Stefan y Boltzmann. El resultado L es la luminosidad total, la energía emitida cada segundo en todas las direcciones. La luminosidad L es la potencia total emitida en todas las direcciones. Es un escalar.",
    ">Fija la temperatura en 5800 K y elige «Color calculado del cuerpo negro». Si el máximo está cerca de 500 nm, ¿por qué la estrella no se ve verde?",
    "El rojo y el azul también contribuyen mucho. Juntos dan una luz casi blanca. Las estrellas más frías parecen rojizas y las más calientes blanco-azuladas. Duplicar R con temperatura fija cuadruplica L sin desplazar el máximo."
  ]
};
