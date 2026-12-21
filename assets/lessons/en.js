export default {
  "surface": [
    "What would a scale read in a falling lift?",
    "The scale under your feet measures how hard you press on it. This is your *apparent weight*. In free fall you and the scale accelerate together. Nothing compresses the scale, yet Earth still pulls you down.",
    "Earth pulls you towards its centre. Draw an arrow to show the direction and size of the acceleration due to gravity. A quantity like this is a *vector*. The length of the arrow, drawn to scale, shows its *magnitude*. We write g⃗ for the acceleration due to gravity and g for its magnitude.",
    "=g = GM / (R + h)²",
    "Add height h to Earth’s radius R to get the distance from its centre. G is the gravitational constant and M is Earth’s mass. Near Earth’s surface, an object dropped from rest gains about 9.82 m/s of downward speed in the first second.",
    "=∑_{i} F⃗_{i} = ma⃗     ·     N⃗ + F⃗_{g} = ma⃗",
    "To find how velocity changes, add all the forces on the same body, taking their directions into account. The symbol ∑ means sum and i labels the forces. This is *Newton’s second law* for constant mass m in an inertial frame. Here gravity F⃗_{g} pulls down and the normal force N⃗ from the scale pushes up.",
    "=F_{g} = mg     ·     N − mg = ma_{z}",
    "Point the z axis upwards. The part of a force along that axis is its *component*. The scale contributes +N and gravity contributes −mg. Here N and mg are force magnitudes in newtons. At rest a_{z} = 0, so N = mg. In free fall a_{z} = −g, so N = 0. That is why the scale reads zero.",
    ">Change 50 kg to 100 kg. What doubles?",
    "Near the surface the pull rises from about 491 to 982 newtons. Dividing by twice the mass gives the same acceleration. This model ignores air resistance."
  ],
  "binary": [
    "Where is the pivot between two stars?",
    "Think of a seesaw. A child twice as heavy balances at half the distance from the pivot. Two stars orbit a similar balance point, their *centre of mass*. Their pulls are equal in strength, but the lighter star accelerates more.",
    "=F⃗₁ = −F⃗₂     ·     |F⃗₁| = |F⃗₂|",
    "Each star pulls on the other. The force arrows are equally long but point in opposite directions. The vertical bars mean magnitude. These forces act on different stars, so they cannot balance each other on either star.",
    "=m₁r₁ = m₂r₂     ·     r₁ + r₂ = d",
    "Each mass m times its distance r from the pivot gives the same result. Both distances add up to the separation d. The subscripts tell you which star to follow.",
    "=v² = G(m₁ + m₂) / d     ·     T = 2πd / v",
    "For a circular orbit, the relative speed v depends on the separation d and the sum of the two masses. G is the gravitational constant. Divide the circumference of the relative orbit by that speed to get the time for one turn, the *period* T. Here v = |v⃗₁ − v⃗₂|. Subtract the velocity vectors first, then take the magnitude.",
    ">Try 1 and 2 solar masses, one astronomical unit apart, with the speed factor at 1. Where is the pivot?",
    "One third of the way from the heavier star. Tilt the view. A circle can look oval even while the separation stays constant."
  ],
  "jump": [
    "What happens at the top of a jump?",
    "As soon as your feet leave the ground, the push ends. You keep rising while gravity takes away upward speed. At the top your speed is zero for an instant. Gravity still acts, so you start falling.",
    "For a short vertical jump, we take the acceleration due to gravity g⃗ to be constant and neglect air resistance. Compare jumps with the same initial speed v₀.",
    "=v⃗ = v⃗₀ + g⃗t     ·     v_{z} = v₀ − gt     ·     t↑ = v₀ / g",
    "Take the z axis upwards. At takeoff the vertical component v_{z} equals the initial speed v₀. Gravity points down, so its component is −g. Set v_{z} = 0 to find the time to the top. On the way down v_{z} is negative while the speed |v_{z}| increases.",
    "=h = (v₀ / 2)t↑ = v₀² / (2g)",
    "Speed decreases evenly, so its average is half the starting speed. Multiply by the time going up to find height h.",
    ">Would a 0.50 m jump on Earth clear a metre on Mars?",
    "Yes. Take off at about 3.13 m/s. With Martian gravity of about 3.73 m/s² the height is 1.32 m. The giants have reference levels, not solid ground to jump from."
  ],
  "projectile": [
    "Does a ball stop at the top?",
    "Watch a throw from the side. The ball keeps moving across while it slows down on the way up. These two parts of one velocity are its *components*.",
    "=v₀ₓ = v₀ cos α     ·     v₀ᵧ = v₀ sin α",
    "The arrow v⃗₀ shows the launch velocity. Its magnitude v₀ = |v⃗₀| is the launch speed. Point x to the right and y upwards. Imagine the launch arrow casting shadows onto horizontal and vertical rulers. Cosine and sine give the fractions of launch speed v₀ along each ruler for angle α above the horizontal.",
    "=x = v₀ₓt     ·     y = h₀ + v₀ᵧt − gt²/2",
    "In time t the ball moves x horizontally. Add the upward motion to starting height h₀ and subtract the drop due to gravity g. The downward speed added by gravity grows from zero to gt, averaging gt/2. On the way down vᵧ < 0. The speed v = √(vₓ² + vᵧ²) is always nonnegative.",
    ">Set g to 9.81 m/s² and launch at 20 m/s at 45° above the horizontal. How fast is the ball at the top?",
    "Both components start at 14.14 m/s. About 1.44 seconds later the vertical one vanishes. Without air resistance the horizontal one is still 14.14 m/s. Only a vertical throw brings the ball to a complete stop at the top."
  ],
  "satellite": [
    "How do you fall and keep missing Earth?",
    "Imagine throwing a stone so fast that the ground curves away as quickly as the stone drops. Its path around Earth is an *orbit*. Here the craft already starts high above the ground.",
    "=a⃗_{g} = −GMr⃗ / r³     ·     r = |r⃗|",
    "Draw r⃗ from Earth’s centre to the satellite. Its length to scale gives the distance r. The minus sign points gravitational acceleration back towards the centre. For a circular orbit without drag we can now equate the magnitudes of the accelerations.",
    "=v²/r = GM/r²     →     vₖ = √(GM/r)",
    "Turning at speed v in a circle of radius r requires inward acceleration v²/r. Earth supplies GM/r², where G is the gravitational constant and M its mass. Equate them to find circular speed. At 250 km altitude, use 6621 km from the centre. The circular speed vₖ is a magnitude. The velocity vector v⃗ keeps turning.",
    "=ε = v²/2 − GM/r     ·     v₂ = √2 vₖ",
    "Add kinetic and gravitational potential energy per kilogram to get ε. We take the potential energy to be zero at infinity. For a tangential launch without drag, setting ε to zero gives the escape speed v₂. Negative energy can still mean a path through Earth.",
    ">Switch off drag. Try 7.76, 9 and 11 km/s at 250 km. What changes?",
    "Expect a near circle, an ellipse and escape. Tilt the orbit to change its plane. Change the longitude of the ascending node to rotate the line where the orbital plane meets the equatorial plane. Dragging the scene changes only your view."
  ],
  "transfer": [
    "Where should you aim for Mars?",
    "Throw a ball ahead of a running friend. Mars moves too, and the Sun bends your flight. An ellipse touching both circular orbits lets you coast halfway around the Sun between engine burns. This is a *Hohmann transfer*.",
    "=a = (r₁ + r₂)/2     ·     t = π√(a³/μ)",
    "Average the orbital radii to get half the long axis a. The Sun’s gravitational parameter μ is G times its mass. Kepler’s law gives the travel time t for half an orbit, hence π instead of 2π.",
    "=v² = μ(2/r − 1/a)     ·     Eₖ = mv²/2     ·     Δv = |v⃗₂ − v⃗₁|",
    "Here v = |v⃗| is speed. Subscripts 1 and 2 refer to the instants before and after the manoeuvre. The first equation gives speed v at distance r from the Sun. The second gives the kinetic energy of a craft of mass m in the Sun’s frame. For each burn, subtract the initial velocity vector from the final one. The length of this difference is Δv. Even a change of direction at constant speed costs Δv. Add the magnitudes for the two burns. Fuel use also depends on the craft’s mass and its engine.",
    ">Where should Mars be relative to Earth when you leave for a Hohmann transfer?",
    "The craft travels halfway around the Sun in about 259 days. Mars moves about 136° in that time, so it must start about 180° − 136° = 44° ahead of Earth, measured at the Sun. The craft leaves along the tangent to Earth’s orbit. Try a flyby next. In the planet’s frame the craft can turn while keeping the same speed far before and after the encounter. In the Sun’s frame it can gain or lose speed. This is a *gravity assist*."
  ],
  "pn": [
    "Why does the orbit draw petals?",
    "Mark the direction of closest approach. For an isolated Newtonian pair it points the same way on the next pass. With the relativistic correction it turns slightly. This rotation of the nearest point, the *pericentre*, is called *precession*.",
    "=r_g = GM/c²     ·     ε = r_g/r",
    "Turn total mass M into a length using G and light speed c. Compare this length with separation r. When this ratio and speeds relative to light are small, a first correction to Newton’s model makes sense. It is called *1PN*.",
    "=Δφ ≈ 6πr_g / [a(1 − e²)]",
    "The approximate turn Δφ in radians per orbit depends on half the long axis a and the shape parameter e, or *eccentricity*. A more elongated ellipse at fixed a brings the stars closer together at one end. The angle Δφ and length a are scalars. In the equations of motion below, a⃗ is the relative acceleration and ṙ is the component of relative velocity along the direction from star 2 to star 1.",
    ">Keep the speed factor at 0.85. Compare separations of 250 and 1000 gravitational radii.",
    "The smaller separation gives more turning per orbit. Compare equal numbers of turns. The simulation omits energy loss to gravitational waves, so petals alone do not imply a shrinking orbit."
  ],
  "schwarzschild": [
    "What turns a spacecraft with its engines off?",
    "Release a pencil inside a freely falling ship. It floats beside you, even as your path bends on screen. Your history of positions and times is a *worldline*. A freely falling path through spacetime is a *geodesic*. A clock travelling with the ship measures time along it, hence *timelike*.",
    "=r_g = GM/c²     ·     R = r/r_g",
    "The mass M sets a length through the gravitational constant G and light speed c. R counts these lengths from the centre. At R = 2 lies the horizon of this nonrotating black hole.",
    "=vₖ/c = 1/√(R − 2)     ·     vφ = f vₖ",
    "The circular speed vₖ is a magnitude. The symbol vφ denotes the tangential component of the chosen velocity. An observer hovering at R measures circular speed vₖ. The slider f multiplies this speed along the tangent. The radial component is negative inward. Circular orbits are stable above R = 6. A massive craft can follow a circular geodesic only for R > 3. Between 3 and 6 these orbits are unstable. R = 6 is the boundary of stability.",
    ">Start at R = 12 with no radial motion. Change f from 1 to 0.9.",
    "A circle needs about 0.316 c. At f = 0.9 the ship starts at 0.285 c and plunges towards the horizon. Try f = 0.95 instead. The radius falls to about 8.46 gravitational radii and then rises. Both paths start inward. Watch long enough to tell them apart."
  ],
  "lens": [
    "Why does massless light bend?",
    "Trace two rays arriving from far away with different offsets from the centre of a non-rotating black hole. The closer one can change direction much more. Extend its final direction backwards and the star appears displaced. This is *gravitational lensing*. Light locally travels at c along a path of zero spacetime interval, a *null geodesic*.",
    "=r_g = GM/c²     ·     α ≈ 4r_g/b",
    "Extend the incoming line straight ahead. Its perpendicular distance from the centre is b, the *impact parameter*. G is the gravitational constant and M the mass. Far from the hole the angle α in radians falls roughly as 1/b. The angle α gives the size of the deflection. The diagram shows which way the ray bends.",
    "=bcrit = 3√3 r_g ≈ 5.196 r_g",
    "Near the critical value the small-angle estimate fails. The limiting ray approaches an unstable circle at three gravitational radii. The horizon is at two. Neither radius equals the incoming offset.",
    ">Compare offsets of 5.15 and 5.25 gravitational radii.",
    "The first ray is captured. The second can swing around and escape. A small shift has taken it across the critical value."
  ],
  "clocks": [
    "Can two good clocks disagree?",
    "One clock hovers near a massive body. Another is very far away. Each ticks normally nearby, yet they accumulate different times. What a clock itself records is its *proper time* τ.",
    "=rₛ = 2GM/c²     ·     τ/T = √(1 − rₛ/r)",
    "Mass M, gravitational constant G and light speed c set a length called the Schwarzschild radius. Compare it with distance r from the centre. The square root gives the fraction of distant time T recorded by the hovering clock. Elapsed times and the ratio τ/T are scalars. They have no spatial direction.",
    "=τ = T √(1 − rₛ/r)     ·     Δt = T − τ",
    "Multiply by T, then subtract the reading from T to find the lag. A freely orbiting clock also moves. For a circular orbit replace rₛ/r by 3rₛ/(2r) under the root.",
    ">Set r/rₛ to 5 and distant time to one day. What does a hovering clock near either black hole record?",
    "24 × √0.8 gives about 21.47 hours. At the same radius a freely orbiting clock records 24 × √0.7 ≈ 20.08 hours. Both black holes give the same result for the same radius ratio and type of motion. This location would be inside Earth, where this exterior formula cannot be used."
  ],
  "pendulum": [
    "Where is a swing fastest?",
    "Turn off drag and release a raised swing from rest. The energy stored by lifting it, *potential energy*, becomes energy of motion, *kinetic energy*. Watch the bars as it crosses the bottom.",
    "=h = L(1 − cos θ)     ·     Ep = mgh",
    "A string of length L tilted by θ from vertical reaches down L cos θ. The missing length is the height h above the bottom. Multiply by mass m and gravitational acceleration g to get joules.",
    "=Ek = mv²/2     ·     mgh₀ = mv²/2",
    "With no drag all the initial energy at height h₀ becomes motion at the bottom. Cancel m on both sides to get speed v = √(2gh₀). In the energy equation v = |v⃗| is speed. Without drag the bob can pass the same height in opposite directions with the same speed and kinetic energy.",
    ">Try 2 m, 60° and 1 kg without drag. What speed do you predict?",
    "The cosine of 60° is 0.5. A one-metre drop converts 9.81 J into motion, giving 4.43 m/s. Turn on drag and follow the internal energy bar."
  ],
  "track": [
    "Can the cart climb higher than its start?",
    "Release a cart without pushing. It speeds up downhill and slows uphill. Add the gravitational potential energy and the kinetic energy to get *mechanical energy*.",
    "=Emech = mgh + mv²/2",
    "The cart has mass m, height h and speed v along the track. Gravity g sets the energy gained per metre of height per kilogram. At both turning points v is zero. Without losses the heights match.",
    "=F⃗_{d} = −mγv⃗     ·     P = mγv²",
    "Arrows mark the force and velocity vectors. In the power equation v = |v⃗| is speed. Drag opposes motion, hence the minus sign. The rate γ in inverse seconds sets the strength of this resistance. Multiply force magnitude by speed to find power P transferred to internal energy.",
    ">Start a 2 kg cart at 3 m. What if it converts a third of its initial energy into internal energy before turning?",
    "Initially 2 × 9.81 × 3 = 58.86 J. Two thirds remain, enough for 2 m. At the turning point the cart stops for an instant. Divide its remaining mechanical energy by mg to find the height."
  ],
  "spring": [
    "Why does the block overshoot the middle?",
    "Stretch a spring and release it. At the middle the pull vanishes, but the block is already moving. This position is called *equilibrium*.",
    "=Fₓ = −kx     ·     |F⃗| = k|x|",
    "Take right as positive. When the block is to the right of equilibrium, x > 0 and the spring pulls left, so the force component Fₓ is negative. On the other side both signs reverse. The force magnitude |F⃗| is always nonnegative. The constant k measures the *stiffness* in newtons per metre. This relation is Hooke’s law.",
    "=E_s = (kx/2)x = kx²/2",
    "Stretch the spring slowly from equilibrium without friction. Your force grows from zero to kx. Average force times distance gives the work stored as elastic energy.",
    ">At 40 N/m, double the stretch from 0.20 to 0.40 m. Does the energy double?",
    "It rises from 0.8 to 3.2 J. Both average force and distance double. With no drag a 1 kg block then reaches about 2.53 m/s at the middle."
  ],
  "collision": [
    "If both carts stop, where did the energy go?",
    "Send two equal carts towards each other. Multiply each mass by its velocity vector. The result points along the motion and is called *momentum*. If the external impulse along the track is negligible, the total momentum along the track stays constant.",
    "=p⃗ = m₁v⃗₁ + m₂v⃗₂     ·     pₓ = m₁v_{1x} + m₂v_{2x}",
    "The first equation adds the momentum vectors. The second uses their components along the track. Point x to the right. Rightward velocity has a positive component and leftward velocity a negative one. Equal masses with opposite velocities give pₓ = 0.",
    "=Eₖ = (m₁v₁² + m₂v₂²)/2",
    "Here v₁ and v₂ are speeds. Kinetic energy is a scalar. Both moving carts contribute positive energy even when their total momentum is zero.",
    "=e = (u_{2x} − u_{1x})/(v_{1x} − v_{2x})",
    "Cart 1 starts on the left. Use v before impact and u afterwards. The subscript x means we use signed velocity components. Divide separation speed after impact by approach speed before. The resulting *coefficient of restitution* e is 1 for an elastic impact and 0 when the carts move together.",
    ">Set each cart to 1 kg and their velocities to +2 and −2 m/s. Try “Elastic collision” (e = 1), then choose “Inelastic collision” and set e = 0. Where do the 4 J go?",
    "Each has 2 J. In an elastic impact they exchange velocities. If they stick, both stop and the model counts 4 J as internal energy."
  ],
  "lamp": [
    "Does more light always drain the battery faster?",
    "Imagine a battery holding 1000 J. Each second it pays out a portion. Some becomes visible light and the rest heats the surroundings in this model.",
    "=P = E/t     →     E = Pt",
    "Divide the energy E used by the time t to find the *average power* P. One watt means one joule each second. At steady power multiply by running time to get the energy used. Energy and power are scalars. The direction of the light beam does not enter this energy balance.",
    "=Evis = ηPt     ·     Eheat = (1 − η)Pt",
    "Divide the percentage going into visible light by 100 to get η. Subtract that fraction from one for the heating share. Perceived brightness also depends on colour.",
    ">At 40 W compare 5% and 35% after 10 s.",
    "Both use 400 J. The lamps emit 20 J and 140 J as visible light, leaving 380 J and 260 J for heating, respectively. A 1000 J battery lasts 25 seconds either way."
  ],
  "wave": [
    "What oscillates as light travels through empty space?",
    "Watch one point. A tiny charge there would feel a force changing direction. That reveals an *electric field*. Light also has a magnetic field. The curves show fields, not the path of a particle.",
    "=E⃗ ⟂ B⃗     ·     E⃗ ⟂ k⃗     ·     B⃗ ⟂ k⃗",
    "Look at three directions. The vectors E⃗ and B⃗ describe the electric and magnetic fields. The wave vector k⃗ points along the direction of propagation. For a plane wave in vacuum these directions are mutually perpendicular, written ⟂. The field amplitude E₀ and photon energy Eph below are both scalars.",
    "=c = λν     ·     ν = c/λ",
    "The crest spacing is wavelength λ. The number of crests passing a fixed point each second is the frequency ν. Multiply them for vacuum light speed c. One nanometre is a billionth of a metre.",
    "=Eph = hν = hc/λ     ·     I ∝ E₀²",
    "One packet of light, a *photon*, carries energy equal to Planck’s constant h times frequency. Intensity I measures power per area and scales with the square of peak electric field E₀.",
    "At 800 nm the radiation is infrared, so the colour on screen is a visual aid. At 400 nm the light is visible as violet.",
    ">Halve the wavelength from 800 to 400 nm. Then separately double the field amplitude.",
    "Halving wavelength doubles energy per photon. Doubling amplitude at fixed wavelength gives four times the intensity at unchanged energy per photon."
  ],
  "interference": [
    "How do dots become stripes?",
    "Add one hit, then a thousand. Waves from the two slits can reinforce when crests meet or cancel when a crest meets a trough. This pattern of reinforcement and cancellation is *interference*.",
    "=Δ ≈ d sin θ     ·     Δ = kλ",
    "For a distant screen, the path difference Δ depends on slit separation d and the angle θ from straight ahead. Here crests leave both slits together, or *in phase*. When one path is longer by a whole number k of wavelengths λ, crests meet again. An extra half wavelength makes a crest meet a trough. The waves have the same polarisation, so we can add their field components along one common axis, keeping track of phase. The path difference Δ is a signed length.",
    "=Δx ≈ λL/d",
    "Near the centre, angle in radians is approximately sideways distance divided by screen distance L. This gives the fringe spacing Δx. Individual slit width sets the broader envelope.",
    "A steady phase difference keeps the fringes in place. This is *coherence*. With complete loss of coherence, the fine fringes disappear but the broad pattern from each slit remains.",
    ">Try coherent light at 600 nm, L = 2 m and d = 0.30 mm. Where is the next bright stripe?",
    "Convert lengths to metres. The result is 0.004 m or 4 mm. Double d to get 2 mm. More hits reveal the distribution more clearly."
  ],
  "diffraction": [
    "Why does a narrower slit give a wider spot?",
    "Light from different parts of an opening reaches a distant screen along different paths. This spreading around an opening is *diffraction*.",
    "=(a/2) sin θ = λ/2     →     sin θ = λ/a",
    "Call the slit width a. Pair each point in the upper half with a point a/2 below it. A path difference of half a wavelength λ cancels each pair. The angle θ marks the first dark band.",
    "=sin θ₁ ≈ 1.22λ/D     ·     d sin θ = kλ",
    "A circular hole of diameter D gives a dark ring instead. For a row of slits spaced by d, integer orders k mark the main bright peaks. More slits sharpen them. For a circular opening use the diameter shown as a in the controls for D. Here k counts diffraction orders. In the wave experiment k⃗ with an arrow is the wave vector.",
    ">At 500 nm reduce one slit from 10 to 5 micrometres. Does the first dark band move?",
    "Yes. Divide 0.5 micrometres by each width. The sine rises from 0.05 to 0.10. The angle changes from about 2.87° to 5.74°."
  ],
  "polarization": [
    "Can adding a filter let light through?",
    "Cross two filters at 0° and 90°. Insert a third at 45° between them. The direction of electric field oscillations is part of what we call *polarization*. Each filter selects its own direction.",
    "=Eout = Ein cos θ     ·     Iout = Iin cos² θ",
    "The electric field is a vector E⃗. Ein and Eout are signed components along the incident polarisation axis and the transmission axis, respectively. Intensity is always nonnegative. Project the incoming field E onto the filter axis like a shadow. For linearly polarised light, θ is the angle between its polarisation direction and the filter axis. The signed field component is the incident field times cos θ. Intensity I scales as amplitude squared, giving Malus’s law.",
    "=I₁ = I₀/2     ·     I₃ = I₁ cos² 45° cos² 45°",
    "Unpolarized light has no preferred direction, so half the initial intensity passes the first filter. Use the angle between neighbouring axes for each next step.",
    ">What fraction of unpolarised light passes through filters at 0°, 45° and 90°?",
    "Half, then a quarter, then an eighth or 12.5%. The middle filter changes the direction reaching the last one. Rotate it to zero and the output disappears."
  ],
  "refraction": [
    "Why does a spoon look bent in water?",
    "Light from the submerged part of the spoon speeds up as it passes from water to air. At an angle, one side of a wave crest reaches the air first, so the crest turns. This bending is *refraction*. Your eye traces the outgoing light straight back, making the submerged part appear shifted.",
    "=n = c/v     ·     n₁ sin θ₁ = n₂ sin θ₂",
    "Divide vacuum speed c by wave speed v to get refractive index n. Measure both angles from the line perpendicular to the boundary. Higher index means a smaller angle for the transmitted ray. Here v is the phase speed. Measure both angles from the normal to the boundary.",
    "=sin θcrit = n₂/n₁     (n₁ > n₂)",
    "Going from water to air, set the outgoing angle to 90°. This gives the *critical angle*. Beyond it all the light reflects internally in this ideal model.",
    ">Try 550 nm at 30° entering water. Then try 60° leaving water.",
    "The first angle becomes about 22° because the index is about 1.33. The second exceeds the roughly 49° limit. Try a prism to see how index varies with wavelength."
  ],
  "photoelectric": [
    "Why can bright red light fail to release electrons?",
    "An electron needs a minimum energy to leave a metal. This is the *work function* W. In this model an electron can escape by absorbing a single photon if it carries enough energy. More photons give more attempts.",
    "=Eph = hc/λ     ·     Kₘₐₓ = Eph − W",
    "Planck’s constant h times light speed c divided by wavelength λ gives photon energy. Subtract W to find maximum kinetic energy. A negative difference means no emission. The kinetic energy depends on the electron’s speed. It does not tell us which way the electron travels.",
    "=eUstop = Kₘₐₓ",
    "Raise the opposing voltage until even the fastest electrons can no longer reach the collector. This minimum voltage is the *stopping voltage*. Multiply it by the magnitude e of the electron’s charge to get the energy barrier. An electron gains one electronvolt of energy when accelerated through a potential difference of one volt.",
    ">Try caesium at zero voltage. Compare 700 and 400 nm.",
    "Divide 1240 eV·nm by each wavelength. The first gives 1.77 eV, below 2.14 eV. The second gives 3.10 eV, leaving 0.96 eV. About one volt stops the current."
  ],
  "atom": [
    "Why do atoms produce fine lines of colour?",
    "Imagine steps with only certain heights available. While the electron is bound, only certain energies are possible. We call these *energy levels*. A downward transition can release the energy difference as a photon. The diagram shows energy, not height above a nucleus.",
    "=Eₙ ≈ −13.6 eV / n²     ·     ΔE = Ehigh − Elow",
    "In this hydrogen model, n is a positive integer starting at 1. Zero means separated particles at rest. Bound levels are negative. Subtract the lower energy from the higher one to find photon energy. An energy level is a scalar. The minus sign indicates a bound state. Zero energy corresponds to an electron and proton infinitely far apart with no relative motion.",
    "=λ = hc/ΔE",
    "Divide Planck’s constant h times light speed c by this gap for wavelength λ. Other atoms use tabulated levels.",
    ">Compare the hydrogen transition from 3 to 2 with the reverse.",
    "The gap is about 1.89 eV. Using unrounded values, the model gives a vacuum wavelength of 656.47 nm, the red Hα line. The atom emits a photon going from 3 to 2 and absorbs a photon of the same energy going from 2 to 3."
  ],
  "molecule": [
    "Why does violet light make a solution glow green?",
    "Imagine a glass cell filled with the dye *fluorescein* dissolved in ethanol. Shine a narrow beam of violet light through it. Seen from the side, the beam’s path glows green. Where did that green light come from?",
    "A molecule absorbs a photon and enters a higher energy state. Some energy passes to nearby solvent molecules. As its electronic state changes again, the molecule can emit a new photon. This prompt glow following absorption is called *fluorescence*.",
    "=E = hc/λ",
    "E is photon energy, h is Planck’s constant, c is the speed of light in vacuum and λ is the vacuum wavelength. A lower photon energy means a longer wavelength. In the PhotochemCAD experiment the solution was illuminated at 425 nm, about 2.917 eV per photon.",
    "Look at the graph. A transition can end in different vibrational states. The surroundings affect molecular energies too. Together, many molecules emit a band of wavelengths. The highest measured point here is at 515.5 nm, in the green.",
    "=ΔE = E₁ − E₂",
    "Take a single example. A molecule absorbs a photon of energy E₁ and emits one near the band maximum with E₂ ≈ 2.405 eV. The difference is about 0.512 eV. It goes into the motion of the atoms and the surrounding solvent. This can happen both before and after emission.",
    ">If another molecule absorbs the same energy but emits a photon at 550 nm, does more or less energy reach its surroundings?",
    "More, if the molecule returns to the same initial state. The 550 nm photon carries about 2.254 eV, leaving about 0.663 eV for other motion over the full cycle. Find 550 nm on the graph and compare the intensity with the peak."
  ],
  "sky": [
    "Why is there light away from the star?",
    "Light arriving from another part of the sky has changed direction. Molecules and suspended particles do this through *scattering*. Taking up energy is called absorption.",
    "=Idir / I₀ = exp(−τ)",
    "At each wavelength, absorption and scattering weaken the direct beam along its path. The dimensionless quantity that measures this effect is the *optical depth* τ. Divide its remaining intensity by its starting value. Identical layers each transmit the same fraction. The viewing direction sets the path through the atmosphere. For a chosen ray the intensity ratio is a single number.",
    "At τ = 1 about 37% remains. At τ = 2 roughly 14% remains. The exponential describes repeated multiplication.",
    "On Earth, air molecules scatter shorter visible wavelengths more strongly, which usually makes the daytime sky blue. On Mars, fine dust scatters blue light strongly in the forward direction. At sunset compare the bluish region close to the Sun with the rest of the sky. The colour depends on the amount and properties of the dust.",
    ">Does a weaker direct beam always mean a darker sky everywhere?",
    "Some light can scatter into your line of sight. Keep exposure fixed and compare the distribution of colours in two directions at the same elevation."
  ],
  "blackbody": [
    "Can colour tell us a star’s temperature?",
    "Hot metal glows red, then looks paler as it gets hotter. A graph of power across wavelengths is a *spectrum*. An ideal absorber whose thermal spectrum depends only on temperature is called a *blackbody*.",
    "=λₘₐₓ T ≈ 2 898 000 nm·K",
    "Multiply peak wavelength by temperature T in kelvin for a constant. Doubling T halves the peak wavelength. This is Wien’s law for a spectrum per wavelength.",
    "=L = 4πR² σT⁴",
    "Surface area is 4πR² for radius R. The emitted power per unit area is σT⁴ in W/m², where σ is the Stefan–Boltzmann constant. Their product is total power, or *luminosity* L. Luminosity L is the total power radiated in all directions. It is a scalar.",
    ">Set 5800 K and choose “Calculated blackbody colour”. Why does the star look nearly white when its spectrum peaks near 500 nm?",
    "Look on both sides of the peak. The broad mix reaching our eyes looks nearly white. Doubling radius at fixed temperature quadruples luminosity without moving the peak."
  ]
};
