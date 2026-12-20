export default {
  "surface": [
    "What would a scale read in a falling lift?",
    "The scale under your feet measures how hard you press on it. This is your *apparent weight*. In free fall you and the scale accelerate together. Nothing compresses the scale, yet Earth still pulls you down.",
    "=g = GM / (R + h)²",
    "Add height h to Earth’s radius R to get the distance from its centre. G is the gravitational constant and M is Earth’s mass. The result g tells you how much speed a falling object gains each second.",
    "=F = mg     ·     N − mg = ma",
    "Multiply by your mass m to get the pull F. Taking up as positive, the upward support force N minus mg gives mass times acceleration a. At rest N equals mg. Falling freely, N is zero.",
    ">Change 50 kg to 100 kg. What doubles?",
    "Near the surface the pull rises from about 491 to 982 newtons. Dividing by twice the mass gives the same acceleration. This model ignores air resistance."
  ],
  "binary": [
    "Where is the pivot between two stars?",
    "Think of a seesaw. A child twice as heavy balances at half the distance from the pivot. Two stars orbit a similar balance point, their *centre of mass*. Their pulls are equal in strength, but the lighter star accelerates more.",
    "=m₁r₁ = m₂r₂     ·     r₁ + r₂ = d",
    "Each mass m times its distance r from the pivot gives the same result. Both distances add up to the separation d. The subscripts tell you which star to follow.",
    "=v² = G(m₁ + m₂) / d     ·     T = 2πd / v",
    "For a circle, the sum of the masses and the gravitational constant G set the relative speed v. Divide the circumference of the relative orbit by that speed to get the time for one turn, the *period* T.",
    ">Try 1 and 2 solar masses, one astronomical unit apart, with the speed factor at 1. Where is the pivot?",
    "One third of the way from the heavier star. Tilt the view. A circle can look oval even while the separation stays constant."
  ],
  "jump": [
    "What happens at the top of a jump?",
    "As soon as your feet leave the ground, the push ends. You keep rising while gravity takes away upward speed. At the top your speed is zero for an instant. Gravity still acts, so you start falling.",
    "=v = v₀ − gt     ·     t↑ = v₀ / g",
    "Each figure leaves with the same speed v₀. Each second the planet takes away g units of upward speed. Set v to zero to find the time to the top.",
    "=h = (v₀ / 2)t↑ = v₀² / (2g)",
    "Speed decreases evenly, so its average is half the starting speed. Multiply by the time going up to find height h.",
    ">Would a 0.50 m jump on Earth clear a metre on Mars?",
    "Yes. Take off at about 3.13 m/s. With Martian gravity of about 3.73 m/s² the height is 1.32 m. The giants have reference levels, not solid ground to jump from."
  ],
  "projectile": [
    "Does a ball stop at the top?",
    "Watch a throw from the side. The ball keeps moving across while it slows down on the way up. These two parts of one velocity are its *components*.",
    "=v₀ₓ = v₀ cos α     ·     v₀ᵧ = v₀ sin α",
    "Imagine the launch arrow casting shadows onto horizontal and vertical rulers. Cosine and sine give the fractions of launch speed v₀ along each ruler for angle α above the horizontal.",
    "=x = v₀ₓt     ·     y = h₀ + v₀ᵧt − gt²/2",
    "In time t the ball moves x horizontally. Add the upward motion to starting height h₀ and subtract the drop due to gravity g. The downward speed added by gravity grows from zero to gt, averaging gt/2.",
    ">Launch at 20 m/s and 45°. How fast is the ball at the top?",
    "Both components start at 14.14 m/s. About 1.44 seconds later the vertical one vanishes. Without air resistance the horizontal one is still 14.14 m/s."
  ],
  "satellite": [
    "How do you fall and keep missing Earth?",
    "Imagine throwing a stone so fast that the ground curves away as quickly as the stone drops. Its path around Earth is an *orbit*. Here the craft already starts high above the ground.",
    "=v²/r = GM/r²     →     vₖ = √(GM/r)",
    "Turning at speed v in a circle of radius r requires inward acceleration v²/r. Earth supplies GM/r², where G is the gravitational constant and M its mass. Equate them to find circular speed. At 250 km altitude, use 6621 km from the centre.",
    "=ε = v²/2 − GM/r     ·     v₂ = √2 vₖ",
    "The energy per kilogram ε adds motion and gravitational interaction. We set the latter to zero infinitely far away. Zero total energy gives escape speed v₂. Negative energy can still mean a path through Earth.",
    ">Switch off drag. Try 7.76, 9 and 11 km/s at 250 km. What changes?",
    "Expect a near circle, an ellipse and escape. Tilt the orbit to change its plane. The node sets where that plane crosses the equator. Dragging the scene changes only your view."
  ],
  "transfer": [
    "Where should you aim for Mars?",
    "Throw a ball ahead of a running friend. Mars moves too, and the Sun bends your flight. An ellipse touching both circular orbits lets you coast halfway around the Sun between engine burns. This is a *Hohmann transfer*.",
    "=a = (r₁ + r₂)/2     ·     t = π√(a³/μ)",
    "Average the orbital radii to get half the long axis a. The Sun’s gravitational parameter μ is G times its mass. Kepler’s law gives the travel time t for half an orbit, hence π instead of 2π.",
    "=v² = μ(2/r − 1/a)     ·     Eₖ = mv²/2",
    "At solar distance r the first relation gives speed v. The second gives kinetic energy for mass m. Subtract the initial energy from the final one to compare boosts in the same direction. Fuel use also depends on the engine.",
    ">Why aim about 44° ahead in the Earth–Mars model?",
    "The trip takes about 259 days. Mars covers about 136° while you cover 180°. During a flyby, a planet turns your velocity. Adding the planet’s motion can then give a different speed relative to the Sun. That is a gravity assist."
  ],
  "pn": [
    "Why does the orbit draw petals?",
    "Mark the direction of closest approach. After another circuit it has turned slightly. This rotation of the nearest point, the *pericentre*, is called *precession*.",
    "=r_g = GM/c²     ·     ε = r_g/r",
    "Turn total mass M into a length using G and light speed c. Compare this length with separation r. When this ratio and speeds relative to light are small, a first correction to Newton’s model makes sense. It is called *1PN*.",
    "=Δφ ≈ 6πr_g / [a(1 − e²)]",
    "The approximate turn Δφ in radians per orbit depends on half the long axis a and the shape parameter e, or *eccentricity*. A more elongated ellipse at fixed a brings the stars closer together at one end.",
    ">Keep the speed factor at 0.85. Compare separations of 250 and 1000 gravitational radii.",
    "The smaller separation gives more turning per orbit. Compare equal numbers of turns. The simulation omits energy loss to gravitational waves, so petals alone do not imply a shrinking orbit."
  ],
  "schwarzschild": [
    "What turns a spacecraft with its engines off?",
    "Release a pencil inside a freely falling ship. It floats beside you, even as your path bends on screen. Your history of positions and times is a *worldline*. A freely falling path through spacetime is a *geodesic*. A clock travelling with the ship measures time along it, hence *timelike*.",
    "=r_g = GM/c²     ·     R = r/r_g",
    "The mass M sets a length through the gravitational constant G and light speed c. R counts these lengths from the centre. At R = 2 lies the horizon of this nonrotating black hole.",
    "=vₖ/c = 1/√(R − 2)     ·     vφ = f vₖ",
    "An observer hovering at R measures circular speed vₖ. The slider f multiplies this speed along the tangent. The radial component is negative inward. Circular orbits are stable above R = 6.",
    ">Start at R = 12 with no radial motion. Change f from 1 to 0.9.",
    "A circle needs about 0.316 c. At f = 0.9 the ship starts at 0.285 c and plunges towards the horizon. Try f = 0.95 instead. The radius falls to about 8.46 gravitational radii and then rises. Both paths start inward. Watch long enough to tell them apart."
  ],
  "lens": [
    "Why does massless light bend?",
    "Trace two incoming rays. The closer one can change direction much more. Extend its final direction backwards and the star appears displaced. This is *gravitational lensing*. Light locally travels at c along a path of zero spacetime interval, a *null geodesic*.",
    "=r_g = GM/c²     ·     α ≈ 4r_g/b",
    "Extend the incoming line straight ahead. Its perpendicular distance from the centre is b, the *impact parameter*. G is the gravitational constant and M the mass. Far from the hole the angle α in radians falls roughly as 1/b.",
    "=bcrit = 3√3 r_g ≈ 5.196 r_g",
    "Near the critical value the small-angle estimate fails. The limiting ray approaches an unstable circle at three gravitational radii. The horizon is at two. Neither radius equals the incoming offset.",
    ">Compare offsets of 5.15 and 5.25 gravitational radii.",
    "The first ray is captured. The second can swing around and escape. A small shift has taken it across the critical value."
  ],
  "clocks": [
    "Can two good clocks disagree?",
    "One clock hovers near a massive body. Another is very far away. Each ticks normally nearby, yet they accumulate different times. What a clock itself records is its *proper time* τ.",
    "=rₛ = 2GM/c²     ·     τ/T = √(1 − rₛ/r)",
    "Mass M, gravitational constant G and light speed c set a length called the Schwarzschild radius. Compare it with distance r from the centre. The square root gives the fraction of distant time T recorded by the hovering clock.",
    "=τ = T √(1 − rₛ/r)     ·     Δt = T − τ",
    "Multiply by T, then subtract the reading from T to find the lag. A freely orbiting clock also moves. For a circular orbit replace rₛ/r by 3rₛ/(2r) under the root.",
    ">Set r/rₛ to 5 and distant time to one day. What does a hovering clock near either black hole record?",
    "24 × √0.8 gives about 21.47 hours. Both holes give the same fraction at equal scaled radii. This location would be inside Earth, where this exterior formula cannot be used."
  ],
  "pendulum": [
    "Where is a swing fastest?",
    "Release a raised swing. The energy stored by lifting it, *potential energy*, becomes energy of motion, *kinetic energy*. Watch the bars as it crosses the bottom.",
    "=h = L(1 − cos θ)     ·     Ep = mgh",
    "A string of length L tilted by θ from vertical reaches down L cos θ. The missing length is the height h above the bottom. Multiply by mass m and gravitational acceleration g to get joules.",
    "=Ek = mv²/2     ·     mgh₀ = mv²/2",
    "With no drag all the initial energy at height h₀ becomes motion at the bottom. Cancel m on both sides to get speed v = √(2gh₀).",
    ">Try 2 m, 60° and 1 kg without drag. What speed do you predict?",
    "Cosine of 60° is 0.5. A one-metre drop converts 9.81 J into motion, giving 4.43 m/s. Turn on drag and follow the internal energy bar."
  ],
  "track": [
    "Can the cart climb higher than its start?",
    "Release a cart without pushing. It speeds up downhill and slows uphill. Add energy of height and motion to get *mechanical energy*.",
    "=Emech = mgh + mv²/2",
    "The cart has mass m, height h and speed v along the track. Gravity g sets the energy gained per metre of height per kilogram. At both turning points v is zero. Without losses the heights match.",
    "=Fd = −mγv     ·     P = mγv²",
    "Drag opposes motion, hence the minus sign. The rate γ in inverse seconds sets the strength of this resistance. Multiply force magnitude by speed to find power P transferred to internal energy.",
    ">Start a 2 kg cart at 3 m. What if it converts a third of its initial energy into internal energy before turning?",
    "Initially 2 × 9.81 × 3 = 58.86 J. Two thirds remain, enough for 2 m. Try dividing your measured remaining mechanical energy by mg."
  ],
  "spring": [
    "Why does the block overshoot the middle?",
    "Stretch a spring and release it. At the middle the pull vanishes, but the block is already moving. This position is called *equilibrium*.",
    "=F = −kx",
    "Displacement x tells you how far and which way. The force F points back, hence the minus sign. Force per metre measures the *stiffness* k.",
    "=Es = (kx/2)x = kx²/2",
    "Stretch slowly. Your force grows from zero to kx. Average force times distance gives the work stored as elastic energy.",
    ">At 40 N/m, double the stretch from 0.20 to 0.40 m. Does the energy double?",
    "It rises from 0.8 to 3.2 J. Both average force and distance double. With no drag a 1 kg block then reaches about 2.53 m/s at the middle."
  ],
  "collision": [
    "If both carts stop, where did the energy go?",
    "Send equal carts toward each other. Count rightward motion as positive. Mass times signed velocity is *momentum*. Without appreciable external impulse the total stays constant.",
    "=p = m₁v₁ + m₂v₂     ·     Ek = (m₁v₁² + m₂v₂²)/2",
    "Opposite velocities v₁ and v₂ can cancel in the momentum sum for equal masses. Squaring them makes both contributions to kinetic energy positive.",
    "=e = (u₂ − u₁)/(v₁ − v₂)",
    "Divide separation speed after impact by approach speed before. The resulting *coefficient of restitution* e is 1 for an elastic impact and 0 when the carts move together.",
    ">Use 1 kg each at +2 and −2 m/s. Compare e = 1 and e = 0.",
    "Each has 2 J. In an elastic impact they exchange velocities. If they stick, both stop and the model counts 4 J as internal energy."
  ],
  "lamp": [
    "Does more light always drain the battery faster?",
    "Imagine a battery holding 1000 J. Each second it pays out a portion. Some becomes visible light and the rest heats the surroundings in this model.",
    "=P = E/t     →     E = Pt",
    "Energy E used per time t is *power* P. One watt means one joule each second. At steady power multiply by running time to get the energy used.",
    "=Evis = ηPt     ·     Eheat = (1 − η)Pt",
    "Divide the percentage going into visible light by 100 to get η. Subtract that fraction from one for the heating share. Perceived brightness also depends on colour.",
    ">At 40 W compare 5% and 35% after 10 s.",
    "Both use 400 J. Light receives 20 or 140 J and heating 380 or 260 J. A 1000 J battery lasts 25 seconds either way."
  ],
  "wave": [
    "What waves in empty space?",
    "Watch one point. A tiny charge there would feel a force changing direction. That reveals an *electric field*. Light also has a magnetic field. The curves show fields, not the path of a particle.",
    "=c = λν     ·     ν = c/λ",
    "The crest spacing is wavelength λ. The number passing each second is frequency ν. Multiply them for vacuum light speed c. One nanometre is a billionth of a metre.",
    "=Eph = hν = hc/λ     ·     I ∝ E₀²",
    "One packet of light, a *photon*, carries energy equal to Planck’s constant h times frequency. Intensity I measures power per area and scales with the square of peak electric field E₀.",
    ">Halve the wavelength from 800 to 400 nm. Then separately double the field amplitude.",
    "Halving wavelength doubles energy per photon. Doubling amplitude at fixed wavelength gives four times the intensity at unchanged energy per photon."
  ],
  "interference": [
    "How do dots become stripes?",
    "Add one hit, then a thousand. Waves from the two slits can reinforce when crests meet or cancel when a crest meets a trough. This pattern of reinforcement and cancellation is *interference*.",
    "=Δ = d sin θ     ·     Δ = kλ",
    "The difference in travel distances Δ depends on slit separation d and viewing angle θ. An integer k of wavelengths λ gives reinforcement.",
    "=Δx ≈ λL/d",
    "Near the centre, angle in radians is approximately sideways distance divided by screen distance L. This gives the fringe spacing Δx. Individual slit width sets the broader envelope.",
    ">Try coherent light at 600 nm, L = 2 m and d = 0.30 mm. Where is the next bright stripe?",
    "Convert lengths to metres. The result is 0.004 m or 4 mm. Double d to get 2 mm. More hits reveal the distribution more clearly."
  ],
  "diffraction": [
    "Why does a narrower slit give a wider spot?",
    "Light from different parts of an opening reaches a distant screen along different paths. This spreading around an opening is *diffraction*.",
    "=(a/2) sin θ = λ/2     →     sin θ = λ/a",
    "Pair each point in one half of the slit with its partner half a width a away. A path difference of half a wavelength λ cancels each pair. The angle θ marks the first dark band.",
    "=sin θ₁ ≈ 1.22λ/D     ·     d sin θ = kλ",
    "A circular hole of diameter D gives a dark ring instead. For a row of slits spaced by d, integer orders k mark the main bright peaks. More slits sharpen them.",
    ">At 500 nm reduce one slit from 10 to 5 micrometres. Does the first dark band move?",
    "Yes. Divide 0.5 micrometres by each width. The sine rises from 0.05 to 0.10. The angle changes from about 2.87° to 5.74°."
  ],
  "polarization": [
    "Can adding a filter let light through?",
    "Cross two filters at 0° and 90°. Insert a third at 45° between them. The direction of electric field oscillations is part of what we call *polarization*. Each filter selects its own direction.",
    "=Eout = Ein cos θ     ·     Iout = Iin cos² θ",
    "Project the incoming field E onto the filter axis like a shadow. The amplitude picks up a cosine of angle θ. Intensity I scales as amplitude squared, giving Malus’s law.",
    "=I₁ = I₀/2     ·     I₃ = I₁ cos² 45° cos² 45°",
    "Unpolarized light has no preferred direction, so half the initial intensity passes the first filter. Use the angle between neighbouring axes for each next step.",
    ">What fraction survives 0°, 45° and 90°?",
    "Half, then a quarter, then an eighth or 12.5%. The middle filter changes the direction reaching the last one. Rotate it to zero and the output disappears."
  ],
  "refraction": [
    "Why does a spoon look bent in water?",
    "One end of a wavefront slows first as it enters water at an angle. The front turns. This change of direction is *refraction*. Your eye traces the last segment straight back.",
    "=n = c/v     ·     n₁ sin θ₁ = n₂ sin θ₂",
    "Divide vacuum speed c by wave speed v to get refractive index n. Measure both angles from the line perpendicular to the boundary. Higher index means a smaller angle for the transmitted ray.",
    "=sin θcrit = n₂/n₁     (n₁ > n₂)",
    "Going from water to air, set the outgoing angle to 90°. This gives the *critical angle*. Beyond it all the light reflects internally in this ideal model.",
    ">Try 550 nm at 30° entering water. Then try 60° leaving water.",
    "The first angle becomes about 22° because the index is about 1.33. The second exceeds the roughly 49° limit. Try a prism to see how index varies with wavelength."
  ],
  "photoelectric": [
    "Why can bright red light fail to release electrons?",
    "An electron needs a minimum energy to leave a metal. This is the *work function* W. In this model each electron gets one photon per attempt. More photons give more attempts.",
    "=Eph = hc/λ     ·     Kₘₐₓ = Eph − W",
    "Planck’s constant h times light speed c divided by wavelength λ gives photon energy. Subtract W to find maximum kinetic energy. A negative difference means no emission.",
    "=eUstop = Kₘₐₓ",
    "A retarding voltage can stop even the fastest electrons. Multiply stopping voltage by charge magnitude e for the energy barrier. One electron crossing one volt exchanges one electronvolt.",
    ">Try caesium at zero voltage. Compare 700 and 400 nm.",
    "Divide 1240 eV·nm by each wavelength. The first gives 1.77 eV, below 2.14 eV. The second gives 3.10 eV, leaving 0.96 eV. About one volt stops the current."
  ],
  "atom": [
    "Why do atoms produce fine lines of colour?",
    "Imagine steps with only certain heights available. Atoms have allowed *energy levels*. The diagram shows energy, not height above a nucleus.",
    "=Eₙ ≈ −13.6 eV / n²     ·     ΔE = Ehigh − Elow",
    "Hydrogen levels are numbered by integers n. Zero means separated particles at rest. Bound levels are negative. Subtract the lower energy from the higher one to find photon energy.",
    "=λ = hc/ΔE",
    "Divide Planck’s constant h times light speed c by this gap for wavelength λ. Other atoms use tabulated levels.",
    ">Compare the hydrogen transition from 3 to 2 with the reverse.",
    "A gap of about 1.89 eV gives 1240/1.89 ≈ 656 nm, a red line. Absorption and emission reverse the energy flow but preserve the gap."
  ],
  "molecule": [
    "How can a molecule store energy?",
    "Picture two balls joined by a spring. Together they can rotate or vibrate. A molecule can also change electronic state. Each kind of motion has allowed energy levels.",
    "=Erot = BJ(J + 1)     ·     ΔErot = 2BJ",
    "J numbers rotational states. The constant B sets their spacing. Subtract the energy at J − 1 from that at J to get 2BJ. Here B is 0.00024 eV.",
    "=Ein = Eout + ΔEother     ·     λ = hc/Eph",
    "A molecule can absorb light, transfer some energy to other motion and emit light. This is *fluorescence*. The outgoing photon has less energy, hence a longer wavelength since hc is constant.",
    ">If 3.10 eV enters and 0.70 eV goes elsewhere, what colour comes out?",
    "The remaining 2.40 eV gives about 517 nm instead of the incoming 400 nm. These values describe the example molecule only."
  ],
  "sky": [
    "Why is there light away from the star?",
    "Light arriving from another part of the sky has changed direction. Molecules and suspended particles do this through *scattering*. Taking up energy is called absorption.",
    "=Idir / I₀ = exp(−τ)",
    "Optical depth τ measures how much the direct beam is weakened along a path. Divide its remaining intensity by its starting value. Identical layers each transmit the same fraction.",
    "At τ = 1 about 37% remains. At τ = 2 roughly 14% remains. The exponential describes repeated multiplication.",
    ">Does a weaker direct beam always mean a darker sky everywhere?",
    "Some light can scatter into your line of sight. Keep exposure fixed and compare the distribution of colours in two directions at the same elevation."
  ],
  "blackbody": [
    "Can colour tell us a star’s temperature?",
    "Hot metal glows red, then looks paler as it gets hotter. A graph of power across wavelengths is a *spectrum*. An ideal absorber whose thermal spectrum depends only on temperature is called a *blackbody*.",
    "=λₘₐₓ T ≈ 2 898 000 nm·K",
    "Multiply peak wavelength by temperature T in kelvin for a constant. Doubling T halves the peak wavelength. This is Wien’s law for a spectrum per wavelength.",
    "=L = 4πR² σT⁴",
    "Surface area is 4πR² for radius R. Each square metre emits power σT⁴, with σ the Stefan–Boltzmann constant. Their product is total power, or *luminosity* L.",
    ">At 5800 K, why is the star not green if the peak is near 500 nm?",
    "Look on both sides of the peak. The broad mix reaching our eyes looks nearly white. Doubling radius at fixed temperature quadruples luminosity without moving the peak."
  ]
};
