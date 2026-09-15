export interface Question {
  id: number;
  set: number;
  subject: string;
  section?: string;
  passage?: string;
  question: string;
  options: string[];
  answer: number; // 0-based: 0=A, 1=B, 2=C, 3=D
  solution: string;
}

export const pceQuestions: Question[] = [
  // ==========================================================================
  // PART I: PHYSICS (Questions 1 - 30)
  // ==========================================================================
  {
    id: 1,
    set: 6,
    subject: "Physics",
    question: "The number of significant figure in $4.105$ is:",
    options: ["$1$", "$2$", "$3$", "$4$"],
    answer: 3,
    solution: "All non-zero digits are significant, and zeros appearing between non-zero digits are also significant. Therefore, $4.105$ contains four significant figures."
  },
  {
    id: 2,
    set: 6,
    subject: "Physics",
    question: "Two forces $3\\text{ N}$ and $2\\text{ N}$ act at an angle $\\theta$ so that resultant is $R$. If first force is now increased to $6\\text{ N}$ the resultant is $2R$. The value of $\\theta$ is:",
    options: ["$30^\\circ$", "$60^\\circ$", "$90^\\circ$", "$120^\\circ$"],
    answer: 3,
    solution: "Using the law of vector addition: $R^2 = 3^2 + 2^2 + 2(3)(2)\\cos\\theta = 13 + 12\\cos\\theta$. When the first force is increased to $6\\text{ N}$: $(2R)^2 = 4R^2 = 6^2 + 2^2 + 2(6)(2)\\cos\\theta = 40 + 24\\cos\\theta$. Substituting gives $4(13 + 12\\cos\\theta) = 40 + 24\\cos\\theta \\implies 24\\cos\\theta = -12 \\implies \\cos\\theta = -\\frac{1}{2} \\implies \\theta = 120^\\circ$."
  },
  {
    id: 3,
    set: 6,
    subject: "Physics",
    question: "The distance travelled by object is given by $x = 3t^3$, $y = 2t^2 + 8t$ and $z = 6t - 5$ then initial velocity of object is:",
    options: ["$20\\text{ unit}$", "$10\\text{ unit}$", "$5\\text{ unit}$", "$13\\text{ unit}$"],
    answer: 1,
    solution: "Differentiating coordinates with respect to time: $v_x(0) = \\left.\\frac{dx}{dt}\\right|_{t=0} = 0$, $v_y(0) = \\left.\\frac{dy}{dt}\\right|_{t=0} = 8$, and $v_z(0) = \\left.\\frac{dz}{dt}\\right|_{t=0} = 6$. The initial speed is $v_0 = \\sqrt{0^2 + 8^2 + 6^2} = \\sqrt{64 + 36} = 10\\text{ units}$."
  },
  {
    id: 4,
    set: 6,
    subject: "Physics",
    question: "The range $R$ of projectile is same when its maximum height are $h_1$ and $h_2$. The relationship between $R$, $h_1$ and $h_2$ is:",
    options: [
      "$R = \\sqrt{h_1 h_2}$",
      "$R = \\sqrt{2h_1 h_2}$",
      "$R = 2\\sqrt{h_1 h_2}$",
      "$R = 4\\sqrt{h_1 h_2}$"
    ],
    answer: 3,
    solution: "For complementary angles $\\theta$ and $90^\\circ - \\theta$, $h_1 = \\dfrac{u^2\\sin^2\\theta}{2g}$ and $h_2 = \\dfrac{u^2\\cos^2\\theta}{2g}$. Multiplying gives $h_1 h_2 = \\dfrac{(u^2\\sin 2\\theta)^2}{16g^2} = \\dfrac{R^2}{16} \\implies R = 4\\sqrt{h_1 h_2}$."
  },
  {
    id: 5,
    set: 6,
    subject: "Physics",
    question: "A bullet of mass $5\\text{ g}$ is fired the impulse is $200\\text{ N}\\cdot\\text{s}$. If the mass of gun is $10\\text{ kg}$ then recoil velocity of gun is:",
    options: ["$20\\text{ m/s}$", "$2\\text{ m/s}$", "$0.2\\text{ m/s}$", "$0.02\\text{ m/s}$"],
    answer: 0,
    solution: "By momentum conservation, the impulse delivered to the gun equals the bullet's impulse: $J = M_{\\text{gun}} v_{\\text{recoil}} \\implies 200 = 10 \\times v_{\\text{recoil}} \\implies v_{\\text{recoil}} = 20\\text{ m/s}$."
  },
  {
    id: 6,
    set: 6,
    subject: "Physics",
    question: "A car is moving on a road with coefficient of friction $\\mu$. The engine is shut off then maximum retardation produced is:",
    options: ["$g$", "$g/\\mu$", "$\\mu g$", "$\\mu g/2$"],
    answer: 2,
    solution: "Retardation caused by the friction force $f = \\mu mg$ is $a = \\dfrac{f}{m} = \\dfrac{\\mu mg}{m} = \\mu g$."
  },
  {
    id: 7,
    set: 6,
    subject: "Physics",
    question: "A pump deliver water at the rate of $V\\text{ m}^3/\\text{s}$. The factor by which power should be raised to deliver water at the rate of $nV\\text{ m}^3/\\text{s}$:",
    options: ["$\\sqrt{n}$", "$n$", "$n^2$", "$n^3$"],
    answer: 3,
    solution: "Kinetic energy delivered per second is $P = \\frac{1}{2}\\left(\\frac{dm}{dt}\\right)v^2 = \\frac{1}{2}(\\rho V)\\left(\\frac{V}{A}\\right)^2 \\propto V^3$. Increasing the volume discharge rate by factor $n$ scales power by $n^3$."
  },
  {
    id: 8,
    set: 6,
    subject: "Physics",
    question: "A particle cover equal distances around a circular path in equal interval of time. It has uniform non zero rate of change of:",
    options: [
      "Linear displacement",
      "Angular displacement",
      "Linear velocity",
      "Angular velocity"
    ],
    answer: 1,
    solution: "In uniform circular motion, speed is constant, which means angular velocity $\\omega = \\dfrac{d\\theta}{dt}$ is constant and non-zero. Hence, the particle has a uniform non-zero rate of change of angular displacement."
  },
  {
    id: 9,
    set: 6,
    subject: "Physics",
    question: "A solid sphere, hollow sphere and a ring are released from top of an inclined plane so that they slide down the plane. The maximum acceleration down the plane is for:",
    options: [
      "Solid sphere",
      "Hollow sphere",
      "Ring",
      "Equal"
    ],
    answer: 3,
    solution: "Because the objects slide without rolling, rotational inertia does not resist the motion. The linear acceleration along the incline is $a = g\\sin\\theta$ for all bodies regardless of mass or shape."
  },
  {
    id: 10,
    set: 6,
    subject: "Physics",
    question: "The modulus of rigidity of liquid is:",
    options: ["$0$", "$1$", "$\\infty$", "Lies in between $0$ to $\\infty$"],
    answer: 0,
    solution: "Liquids continuously deform under shear stress and have no static shear elasticity, giving a shear modulus of zero ($\\eta = 0$)."
  },
  {
    id: 11,
    set: 6,
    subject: "Physics",
    question: "A cube of side $l$ floats in a liquid of density $3\\text{ times}$ the density of cube. The length of cube that will be outside liquid is:",
    options: ["$\\dfrac{l}{3}$", "$\\dfrac{2l}{3}$", "$\\dfrac{2l}{5}$", "$\\dfrac{l}{5}$"],
    answer: 1,
    solution: "By the law of floatation: $l \\cdot \\rho_{\\text{cube}} = h_{\\text{sub}} \\cdot (3\\rho_{\\text{cube}}) \\implies h_{\\text{sub}} = \\dfrac{l}{3}$. The portion outside the liquid is $h_{\\text{out}} = l - \\dfrac{l}{3} = \\dfrac{2l}{3}$."
  },
  {
    id: 12,
    set: 6,
    subject: "Physics",
    question: "Water flows through a horizontal pipe of radius $1\\text{ cm}$ at a speed of $8\\text{ cm/s}$. The speed of water if radius of pipe is doubled is:",
    options: ["$8\\text{ cm/s}$", "$4\\text{ cm/s}$", "$2\\text{ cm/s}$", "$1\\text{ cm/s}$"],
    answer: 2,
    solution: "Using the continuity equation $r_1^2 v_1 = r_2^2 v_2$: $v_2 = v_1 \\left(\\dfrac{r_1}{2r_1}\\right)^2 = \\dfrac{8}{4} = 2\\text{ cm/s}$."
  },
  {
    id: 13,
    set: 6,
    subject: "Physics",
    question: "The temperature of body increases by $60^\\circ\\mathrm{C}$ then increase in temperature in Fahrenheit scale will be:",
    options: ["$60^\\circ\\mathrm{F}$", "$75^\\circ\\mathrm{F}$", "$108^\\circ\\mathrm{F}$", "$120^\\circ\\mathrm{F}$"],
    answer: 2,
    solution: "For temperature increments: $\\Delta F = \\dfrac{9}{5}\\Delta C = \\dfrac{9}{5}(60^\\circ) = 108^\\circ\\mathrm{F}$."
  },
  {
    id: 14,
    set: 6,
    subject: "Physics",
    question: "A liquid with coefficient of volume expansion $\\gamma$ is filled in a container of a material having coefficient of linear expansion $\\alpha$. If the liquid overflows on heating:",
    options: ["$\\gamma = 3\\alpha$", "$\\gamma > 3\\alpha$", "$\\gamma < 3\\alpha$", "$\\gamma = 2\\alpha$"],
    answer: 1,
    solution: "The volumetric expansion coefficient of the vessel is $\\gamma_{\\text{vessel}} = 3\\alpha$. Liquid will overflow if its actual volume expansion exceeds the capacity expansion of the container: $\\gamma > 3\\alpha$."
  },
  {
    id: 15,
    set: 6,
    subject: "Physics",
    question: "A gas of $\\gamma = 1.5$ is suddenly compressed to $\\left(\\frac{1}{4}\\right)^{\\text{th}}$ of its volume. The ratio of final and initial pressure is:",
    options: ["$1 : 16$", "$1 : 8$", "$1 : 4$", "$8 : 1$"],
    answer: 3,
    solution: "For an adiabatic process: $P_1 V_1^\\gamma = P_2 V_2^\\gamma \\implies \\dfrac{P_2}{P_1} = \\left(\\dfrac{V_1}{V_2}\\right)^\\gamma = (4)^{1.5} = (4)^{3/2} = 8 \\implies 8 : 1$."
  },
  {
    id: 16,
    set: 6,
    subject: "Physics",
    question: "A black body radiate energy at $W/\\text{cm}^2$ at $127^\\circ\\mathrm{C}$. If temperature of body is raised to $527^\\circ\\mathrm{C}$ then rate of energy radiated per $\\text{cm}^2$ is:",
    options: ["$16\\text{ W}$", "$12\\text{ W}$", "$24\\text{ W}$", "$48\\text{ W}$"],
    answer: 0,
    solution: "By Stefan-Boltzmann law $E \\propto T^4$. $T_1 = 127 + 273 = 400\\text{ K}$ and $T_2 = 527 + 273 = 800\\text{ K}$. Ratio: $\\dfrac{E_2}{E_1} = \\left(\\dfrac{800}{400}\\right)^4 = 2^4 = 16 \\implies E_2 = 16\\text{ W}$."
  },
  {
    id: 17,
    set: 6,
    subject: "Physics",
    question: "An air bubble in water behaves as:",
    options: [
      "convex lens",
      "concave lens",
      "concave mirror",
      "plane mirror"
    ],
    answer: 1,
    solution: "Since the refractive index of air ($\\mu_2 = 1.0$) is less than that of the surrounding water medium ($\\mu_1 = 1.33$), by the lens maker's formula the relative index is less than 1, causing light rays to diverge and behaving as a concave lens."
  },
  {
    id: 18,
    set: 6,
    subject: "Physics",
    question: "The angle of prism is $30^\\circ$. A ray incident at $60^\\circ$ on one refracting surface suffer a deviation of $30^\\circ$. The angle of emergence is:",
    options: ["$0^\\circ$", "$15^\\circ$", "$30^\\circ$", "$45^\\circ$"],
    answer: 0,
    solution: "Using the prism relation: $i + e = A + \\delta \\implies 60^\\circ + e = 30^\\circ + 30^\\circ = 60^\\circ \\implies e = 0^\\circ$."
  },
  {
    id: 19,
    set: 6,
    subject: "Physics",
    question: "To correct myopia focal length of concave lens used must be:",
    options: [
      "Equal to far point",
      "Less than far point",
      "Equal to near point",
      "Less than near point"
    ],
    answer: 0,
    solution: "For a myopic eye, the corrective concave lens must form a virtual image of an object at infinity at the person's defective far point ($d$). By the lens formula: $\\frac{1}{f} = \\frac{1}{-d} - \\frac{1}{-\\infty} \\implies |f| = d$."
  },
  {
    id: 20,
    set: 6,
    subject: "Physics",
    question: "A diffraction grating has $400\\text{ lines per mm}$ and is illuminated normally by a monochromatic light of wavelength $6000\\text{ \\AA}$. The maximum no. of orders is:",
    options: ["$2$", "$3$", "$4$", "$5$"],
    answer: 2,
    solution: "Grating spacing is $d = \\dfrac{1\\text{ mm}}{400} = 2.5 \\times 10^{-6}\\text{ m}$. With $\\sin\\theta \\le 1$: $n_{\\max} \\le \\dfrac{d}{\\lambda} = \\dfrac{2.5 \\times 10^{-6}}{6000 \\times 10^{-10}} \\approx 4.16$. Since $n$ must be an integer, $n_{\\max} = 4$."
  },
  {
    id: 21,
    set: 6,
    subject: "Physics",
    question: "Two waves $y_1 = \\cos(4t - 2x)$ and $y_2 = \\sin\\left(4t - 2x + \\frac{\\pi}{4}\\right)$. The phase difference between two waves is:",
    options: ["$\\dfrac{\\pi}{4}$", "$-\\dfrac{\\pi}{4}$", "$\\dfrac{\\pi}{2}$", "$\\dfrac{3\\pi}{2}$"],
    answer: 0,
    solution: "Rewriting in sine: $y_1 = \\sin\\left(4t - 2x + \\dfrac{\\pi}{2}\\right)$. The phase difference is $\\Delta\\phi = \\left(4t - 2x + \\dfrac{\\pi}{2}\\right) - \\left(4t - 2x + \\dfrac{\\pi}{4}\\right) = \\dfrac{\\pi}{2} - \\dfrac{\\pi}{4} = \\dfrac{\\pi}{4}$."
  },
  {
    id: 22,
    set: 6,
    subject: "Physics",
    question: "A cell of emf $2\\text{V}$, when short circuited gives a current of $4\\text{A}$. The internal resistance of cell is:",
    options: ["$0.5\\text{ ohm}$", "$1\\text{ ohm}$", "$2\\text{ ohm}$", "$4\\text{ ohm}$"],
    answer: 0,
    solution: "Under short-circuit conditions ($R = 0$), $I_{\\text{sc}} = \\dfrac{E}{r} \\implies 4 = \\dfrac{2}{r} \\implies r = \\dfrac{2}{4} = 0.5\\ \\Omega$."
  },
  {
    id: 23,
    set: 6,
    subject: "Physics",
    question: "The neutral temperature is $320^\\circ\\mathrm{C}$. If the temperature of cold junction is $30^\\circ\\mathrm{C}$ then temperature of inversion is:",
    options: ["$350^\\circ\\mathrm{C}$", "$640^\\circ\\mathrm{C}$", "$610^\\circ\\mathrm{C}$", "$290^\\circ\\mathrm{C}$"],
    answer: 2,
    solution: "Neutral temperature and inversion temperature are related by $T_n = \\dfrac{T_i + T_c}{2} \\implies T_i = 2T_n - T_c = 2(320) - 30 = 610^\\circ\\mathrm{C}$."
  },
  {
    id: 24,
    set: 6,
    subject: "Physics",
    question: "The Magnetic field of given figure:",
    options: [
      "$\\dfrac{\\mu_0 I}{2\\pi R}(\\pi + 1)$",
      "$\\dfrac{\\mu_0 I}{2\\pi R}(\\pi - 1)$",
      "$\\dfrac{\\mu_0 I}{4\\pi R}(\\pi + 1)$",
      "$\\dfrac{\\mu_0 I}{4\\pi R}(\\pi - 1)$"
    ],
    answer: 2,
    solution: "The net magnetic field at $O$ is the vector sum of the semi-infinite straight conductor ($B_{\\text{straight}} = \\dfrac{\\mu_0 I}{4\\pi R}$) and the circular arc segment ($B_{\\text{arc}} = \\dfrac{\\mu_0 I}{4R}$). Summing yields $B_{\\text{net}} = \\dfrac{\\mu_0 I}{4\\pi R}(\\pi + 1)$."
  },
  {
    id: 25,
    set: 6,
    subject: "Physics",
    question: "A charge $q$ is placed at centre of line joining two charges $Q$. The system will be in equilibrium if $q$ is:",
    options: ["$-\\dfrac{Q}{2}$", "$-\\dfrac{Q}{4}$", "$-4Q$", "$+\\dfrac{Q}{2}$"],
    answer: 1,
    solution: "For the entire system to be in equilibrium, net electrostatic force on either terminal charge $Q$ must vanish: $\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q^2}{r^2} + \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Qq}{(r/2)^2} = 0 \\implies Q + 4q = 0 \\implies q = -\\dfrac{Q}{4}$."
  },
  {
    id: 26,
    set: 6,
    subject: "Physics",
    question: "The induced emf in a coil is proportional to:",
    options: [
      "Magnetic flux linked to coil",
      "Area of coil",
      "Rate of change of magnetic flux",
      "Product of flux and area of coil"
    ],
    answer: 2,
    solution: "According to Faraday's law of electromagnetic induction, the magnitude of induced EMF is directly proportional to the time rate of change of magnetic flux ($|\\varepsilon| \\propto \\dfrac{d\\Phi_B}{dt}$)."
  },
  {
    id: 27,
    set: 6,
    subject: "Physics",
    question: "X-rays are emitted due to:",
    options: [
      "Reflection of electrons",
      "Scattering of electrons",
      "Discharge of electricity through gas",
      "Jumping of electrons from higher energy level to lower"
    ],
    answer: 3,
    solution: "Characteristic X-rays are emitted when an electron in an outer higher energy level drops down (jumps) to fill an inner-shell vacancy created by electron bombardment."
  },
  {
    id: 28,
    set: 6,
    subject: "Physics",
    question: "In photoelectric effect, the stopping potential $V_s$ and frequency of incident light give a graph then slope of line is:",
    options: ["$\\dfrac{h}{e}$", "$\\dfrac{e}{h}$", "$-\\dfrac{\\phi}{e}$", "$\\dfrac{eh}{\\phi}$"],
    answer: 0,
    solution: "From Einstein's photoelectric equation: $eV_s = h\\nu - \\phi \\implies V_s = \\left(\\dfrac{h}{e}\\right)\\nu - \\dfrac{\\phi}{e}$. Comparing with $y = mx + c$, the slope is $\\dfrac{h}{e}$."
  },
  {
    id: 29,
    set: 6,
    subject: "Physics",
    question: "The impurity atom with which pure silicon should be doped to make a p type of semiconductor is:",
    options: ["Phosphorus", "Antimony", "Boron", "Arsenic"],
    answer: 2,
    solution: "Doping Group 14 silicon with a trivalent Group 13 impurity such as Boron introduces electron vacancies (holes), producing a p-type semiconductor."
  },
  {
    id: 30,
    set: 6,
    subject: "Physics",
    question: "The ratio of minimum and maximum wavelength of Balmer series is:",
    options: ["$5 : 9$", "$5 : 36$", "$1/4$", "$3/4$"],
    answer: 0,
    solution: "For the Balmer series: $\\dfrac{1}{\\lambda_{\\min}} = R\\left(\\dfrac{1}{4} - 0\\right) = \\dfrac{R}{4} \\implies \\lambda_{\\min} = \\dfrac{4}{R}$. For the first line ($n = 3$): $\\dfrac{1}{\\lambda_{\\max}} = R\\left(\\dfrac{1}{4} - \\dfrac{1}{9}\\right) = \\dfrac{5R}{36} \\implies \\lambda_{\\max} = \\dfrac{36}{5R}$. Ratio $\\dfrac{\\lambda_{\\min}}{\\lambda_{\\max}} = \\dfrac{4 \\times 5}{36} = \\dfrac{5}{9} \\implies 5 : 9$."
  },

  // ==========================================================================
  // PART II: CHEMISTRY (Questions 31 - 60)
  // ==========================================================================
  {
    id: 31,
    set: 6,
    subject: "Chemistry",
    question: "Which has a triangular planar shape?",
    options: ["$\\mathrm{CH_3^+}$", "$\\mathrm{ClO_2^-}$", "$\\mathrm{H_3O^+}$", "$\\mathrm{ClO_3^-}$"],
    answer: 0,
    solution: "In $\\mathrm{CH_3^+}$, the carbon atom has 3 bonding pairs and zero lone pairs with $sp^2$ hybridization, adopting a symmetric trigonal planar shape."
  },
  {
    id: 32,
    set: 6,
    subject: "Chemistry",
    question: "Among the following, identify the species with an atom in $+6$ oxidation state:",
    options: [
      "$\\mathrm{MnO_4^-}$",
      "$\\mathrm{[Cr(CN)_6]^{3-}}$",
      "$\\mathrm{[NiF_6]^{2-}}$",
      "$\\mathrm{CrO_2Cl_2}$"
    ],
    answer: 3,
    solution: "In chromyl chloride ($\\mathrm{CrO_2Cl_2}$): $x + 2(-2) + 2(-1) = 0 \\implies x = +6$ for Chromium."
  },
  {
    id: 33,
    set: 6,
    subject: "Chemistry",
    question: "Highest viscosity is exhibited by:",
    options: ["Glycerol", "Ethylene glycol", "Ethanol", "Water"],
    answer: 0,
    solution: "Glycerol contains three hydroxyl ($-OH$) groups per molecule, forming an extensive intermolecular hydrogen-bonding network that yields high fluid viscosity."
  },
  {
    id: 34,
    set: 6,
    subject: "Chemistry",
    question: "Addition of $\\mathrm{HI}$ on double bond of propene yields isopropyl iodide as major product. It is because the addition proceeds through:",
    options: [
      "more stable carbocation",
      "more stable carbanion",
      "more stable free radical",
      "homolysis"
    ],
    answer: 0,
    solution: "Protonation of propene yields a secondary carbocation ($\\mathrm{CH_3-\\overset{+}{C}H-CH_3}$) which is more stable than the primary carbocation, directing nucleophilic attack to yield isopropyl iodide."
  },
  {
    id: 35,
    set: 6,
    subject: "Chemistry",
    question: "How will you separate a miscible mixture of $\\mathrm{C_6H_6 + CHCl_3}$?",
    options: ["sublimation", "filtration", "distillation", "crystallization"],
    answer: 2,
    solution: "Benzene (b.p. $\\approx 80^\\circ\\mathrm{C}$) and chloroform (b.p. $\\approx 61^\\circ\\mathrm{C}$) have significantly different boiling points and are separated by distillation."
  },
  {
    id: 36,
    set: 6,
    subject: "Chemistry",
    question: "IUPAC name of $\\mathrm{CH_3CH=CH-C\\equiv CH}$ is:",
    options: [
      "pent-3-en-1-yne",
      "pent-2-en-4-yne",
      "pent-3-yn-1-ene",
      "pent-2-yn-1-ene"
    ],
    answer: 0,
    solution: "Numbering from the right gives locants 1 and 3. By IUPAC rules, the double bond gets the lower locant when numbers are identical from both ends, and '-en' precedes '-yne', yielding pent-3-en-1-yne."
  },
  {
    id: 37,
    set: 6,
    subject: "Chemistry",
    question: "Aniline is:",
    options: [
      "a primary base",
      "a secondary base",
      "a tertiary base",
      "neutral"
    ],
    answer: 0,
    solution: "Aniline ($\\mathrm{C_6H_5NH_2}$) possesses an amino group attached to a single aromatic carbon, functioning as a primary ($1^\\circ$) organic base."
  },
  {
    id: 38,
    set: 6,
    subject: "Chemistry",
    question: "Acetone is obtained by the oxidation of:",
    options: ["2-propanol", "1-propanol", "propanoic acid", "propanal"],
    answer: 0,
    solution: "Controlled oxidation of the secondary alcohol 2-propanol (isopropyl alcohol) yields acetone (propan-2-one)."
  },
  {
    id: 39,
    set: 6,
    subject: "Chemistry",
    question: "Amongst the following compound that is nitrated with difficulty is:",
    options: ["Benzene", "Nitrobenzene", "Toluene", "Phenol"],
    answer: 1,
    solution: "The nitro group in nitrobenzene is strongly electron-withdrawing through both $-M$ and $-I$ effects, deactivating the aromatic ring towards electrophilic nitration."
  },
  {
    id: 40,
    set: 6,
    subject: "Chemistry",
    question: "In the metallurgy of iron, when limestone is added to the blast furnace, the calcium ion ends up in:",
    options: ["slag", "gangue", "metallic calcium", "calcium carbonate"],
    answer: 0,
    solution: "Limestone decomposes to $\\mathrm{CaO}$, which reacts with acidic silica gangue ($\\mathrm{SiO_2}$) to form molten calcium silicate slag ($\\mathrm{CaSiO_3}$)."
  },
  {
    id: 41,
    set: 6,
    subject: "Chemistry",
    question: "Copper does not displaces which of the following metals from their respective salt solution:",
    options: ["$\\mathrm{Ag}$", "$\\mathrm{Au}$", "$\\mathrm{Zn}$", "$\\mathrm{Hg}$"],
    answer: 2,
    solution: "Zinc has a more negative standard reduction potential ($E^\\circ = -0.76\\text{ V}$) than copper ($E^\\circ = +0.34\\text{ V}$), meaning copper cannot displace zinc from its salt solution."
  },
  {
    id: 42,
    set: 6,
    subject: "Chemistry",
    question: "Hydrogen sulphide is dried by using:",
    options: [
      "acidified $\\mathrm{CuSO_4}$",
      "$\\mathrm{conc.\\,H_2SO_4}$",
      "$\\mathrm{dil.\\,H_2SO_4}$",
      "$\\mathrm{P_2O_5}$"
    ],
    answer: 3,
    solution: "$\\mathrm{H_2S}$ is a reducing acidic gas that is oxidized by conc. $\\mathrm{H_2SO_4}$ and precipitates $\\mathrm{CuS}$ with $\\mathrm{CuSO_4}$. It is dried using phosphorus pentoxide ($\\mathrm{P_2O_5}$)."
  },
  {
    id: 43,
    set: 6,
    subject: "Chemistry",
    question: "Ammonia reacts with excess of chlorine to form:",
    options: [
      "$\\mathrm{N_2 + NH_4Cl}$",
      "$\\mathrm{NH_4Cl}$",
      "$\\mathrm{NCl_3 + HCl}$",
      "No reaction"
    ],
    answer: 2,
    solution: "With excess chlorine, ammonia is fully chlorinated to form oily, explosive nitrogen trichloride: $\\mathrm{NH_3 + 3Cl_2 \\longrightarrow NCl_3 + 3HCl}$."
  },
  {
    id: 44,
    set: 6,
    subject: "Chemistry",
    question: "Which of the following electronic configuration is not possible?",
    options: [
      "$n = 3,\\, l = 0,\\, m = 0$",
      "$n = 3,\\, l = 1,\\, m = -1$",
      "$n = 2,\\, l = 0,\\, m = -1$",
      "$n = 2,\\, l = 1,\\, m = 0$"
    ],
    answer: 2,
    solution: "For an $s$-orbital ($l = 0$), the magnetic quantum number $m$ must strictly be 0. Therefore, $n = 2,\\, l = 0,\\, m = -1$ is forbidden."
  },
  {
    id: 45,
    set: 6,
    subject: "Chemistry",
    question: "The number of unpaired electrons in $\\mathrm{Ni}$ (atomic number $= 28$) are:",
    options: ["$0$", "$2$", "$4$", "$8$"],
    answer: 1,
    solution: "Nickel ($Z = 28$) has the ground-state configuration $[\\mathrm{Ar}]\\,3d^8 4s^2$. The $3d^8$ subshell contains three paired orbitals and two orbitals containing one unpaired electron each, giving 2 unpaired electrons."
  },
  {
    id: 46,
    set: 6,
    subject: "Chemistry",
    question: "When $1\\text{ mole}$ of $\\mathrm{O_2}$ and $1\\text{ mole}$ of ammonia are made to react in the reaction: $4\\mathrm{NH_3}(g) + 5\\mathrm{O_2}(g) \\longrightarrow 4\\mathrm{NO}(g) + 6\\mathrm{H_2O}(g)$",
    options: [
      "$\\mathrm{NH_3}$ is the limiting reagent",
      "$1.0\\text{ mole}$ of $\\mathrm{NO}$ will be produced",
      "$6\\text{ moles}$ of $\\mathrm{H_2O}$ will be produced",
      "Oxygen is the limiting reagent"
    ],
    answer: 3,
    solution: "Stoichiometry requires $1\\text{ mole of }\\mathrm{NH_3}$ to react with $1.25\\text{ moles of }\\mathrm{O_2}$. Since only $1\\text{ mole of }\\mathrm{O_2}$ is present, oxygen is completely consumed first and acts as the limiting reagent."
  },
  {
    id: 47,
    set: 6,
    subject: "Chemistry",
    question: "The passivity of iron is due to formation of:",
    options: ["$\\mathrm{FeO}$", "$\\mathrm{Fe_2O_3}$", "$\\mathrm{Fe_3O_4}$", "$\\mathrm{Fe(NO_3)_3}$"],
    answer: 2,
    solution: "Treating iron with concentrated $\\mathrm{HNO_3}$ forms a thin, protective, impervious oxide film of ferrosoferric oxide ($\\mathrm{Fe_3O_4}$)."
  },
  {
    id: 48,
    set: 6,
    subject: "Chemistry",
    question: "In the reaction: $2\\mathrm{Ag} + 2\\mathrm{H_2SO_4}\\,(\\text{conc.}) \\xrightarrow{\\Delta} \\mathrm{Ag_2SO_4} + 2\\mathrm{H_2O} + \\mathrm{SO_2}$, $\\mathrm{H_2SO_4}$ acts as:",
    options: [
      "Reducing agent",
      "Oxidizing agent",
      "Catalytic agent",
      "Dehydrating agent"
    ],
    answer: 1,
    solution: "Sulfur in sulfuric acid is reduced from an oxidation state of $+6$ to $+4$ in $\\mathrm{SO_2}$ while oxidizing silver from $0$ to $+1$, functioning as an oxidizing agent."
  },
  {
    id: 49,
    set: 6,
    subject: "Chemistry",
    question: "Chlorination of methane is:",
    options: [
      "Free radical addition",
      "Nucleophilic substitution",
      "Electrophilic substitution",
      "Free radical substitution"
    ],
    answer: 3,
    solution: "Photochemical chlorination of methane proceeds via homolytic cleavage of $\\mathrm{Cl_2}$ and successive radical chain reactions, classifying it as free radical substitution."
  },
  {
    id: 50,
    set: 6,
    subject: "Chemistry",
    question: "When $100\\text{ ml}$ of $1\\text{ M }\\mathrm{NaOH}$ solution and $10\\text{ ml}$ of $10\\text{ N }\\mathrm{H_2SO_4}$ solution are mixed together, the resulting solution will be:",
    options: ["alkaline", "acidic", "strongly acidic", "neutral"],
    answer: 3,
    solution: "Milliequivalents of $\\mathrm{NaOH} = 100 \\times 1 = 100\\text{ meq}$. Milliequivalents of $\\mathrm{H_2SO_4} = 10 \\times 10 = 100\\text{ meq}$. Complete neutralization occurs, resulting in a neutral solution ($\\mathrm{pH} = 7$)."
  },
  {
    id: 51,
    set: 6,
    subject: "Chemistry",
    question: "Which of the following is weak electrolyte?",
    options: ["$\\mathrm{NH_4Cl}$", "$\\mathrm{NH_4OH}$", "$\\mathrm{NaOH}$", "$\\mathrm{HCl}$"],
    answer: 1,
    solution: "Ammonium hydroxide ($\\mathrm{NH_4OH}$) only partially dissociates into ions in aqueous solution, characterizing it as a weak electrolyte."
  },
  {
    id: 52,
    set: 6,
    subject: "Chemistry",
    question: "Which one of the following is not an element?",
    options: ["Diamond", "Graphite", "Silica", "Ozone"],
    answer: 2,
    solution: "Diamond and graphite are allotropes of carbon, and ozone is an allotrope of oxygen. Silica is a chemical compound consisting of silicon dioxide ($\\mathrm{SiO_2}$)."
  },
  {
    id: 53,
    set: 6,
    subject: "Chemistry",
    question: "With increase in temperature, ionic product of water:",
    options: ["decreases", "increases", "remains same", "may increase or decrease"],
    answer: 1,
    solution: "The auto-ionization of water is an endothermic process. According to Le Chatelier's principle, increasing temperature shifts the equilibrium forward, increasing $K_w$."
  },
  {
    id: 54,
    set: 6,
    subject: "Chemistry",
    question: "The $\\mathrm{pH}$ value of $10^{-3}\\text{M}$ aqueous solution of $\\mathrm{NaCl}$ is:",
    options: ["$7$", "$3$", "$11$", "$14$"],
    answer: 0,
    solution: "$\\mathrm{NaCl}$ is a salt of a strong acid and strong base that does not undergo hydrolysis in water, leaving the neutral $\\mathrm{pH}$ of water at 7."
  },
  {
    id: 55,
    set: 6,
    subject: "Chemistry",
    question: "The bond formation occurs when the:",
    options: [
      "Attractive force is greater than repulsive force",
      "Attractive force is less than repulsive force",
      "Attractive force is equal to repulsive force",
      "All of the above"
    ],
    answer: 0,
    solution: "Chemical bond formation occurs when net attractive forces between approaching atoms exceed repulsive forces, lowering the potential energy to an equilibrium minimum."
  },
  {
    id: 56,
    set: 6,
    subject: "Chemistry",
    question: "Phenol on distillation with zinc dust gives:",
    options: ["Benzene", "Toluene", "Benzaldehyde", "Benzoic acid"],
    answer: 0,
    solution: "Distilling phenol with zinc dust reduces the phenolic $-OH$ group, yielding benzene: $\\mathrm{C_6H_5OH + Zn \\xrightarrow{\\Delta} C_6H_6 + ZnO}$."
  },
  {
    id: 57,
    set: 6,
    subject: "Chemistry",
    question: "Benzene is converted into toluene by:",
    options: [
      "Friedel-Crafts reaction",
      "Wurtz reaction",
      "Grignard reaction",
      "Perkin reaction"
    ],
    answer: 0,
    solution: "Alkylation of benzene with methyl chloride in the presence of anhydrous $\\mathrm{AlCl_3}$ yields toluene via the Friedel-Crafts reaction."
  },
  {
    id: 58,
    set: 6,
    subject: "Chemistry",
    question: "How many moles of hydrogen atom are present in one mole of aluminium hydroxide?",
    options: ["One mole", "Two moles", "Three moles", "Four moles"],
    answer: 2,
    solution: "The chemical formula of aluminium hydroxide is $\\mathrm{Al(OH)_3}$. Each mole contains 3 moles of hydroxide groups, containing 3 moles of hydrogen atoms."
  },
  {
    id: 59,
    set: 6,
    subject: "Chemistry",
    question: "Rutherford's $\\alpha$-particle scattering experiment was responsible for the discovery of:",
    options: ["electron", "proton", "nucleus", "helium"],
    answer: 2,
    solution: "Rutherford observed large-angle $\\alpha$-particle deflections from thin gold foil, deducing that atomic positive charge and mass are concentrated in a central atomic nucleus."
  },
  {
    id: 60,
    set: 6,
    subject: "Chemistry",
    question: "Which one given below is a non-reducing sugar?",
    options: ["Glucose", "Sucrose", "Maltose", "Lactose"],
    answer: 1,
    solution: "In sucrose, the glycosidic linkage involves the reducing anomeric carbons of both glucose and fructose, preventing mutarotation and making it a non-reducing sugar."
  },

  // ==========================================================================
  // PART III: ENGLISH (Questions 61 - 90)
  // ==========================================================================
  // Reading Comprehension (Q1 to Q5 / Global IDs 61-65)
  {
    id: 61,
    set: 6,
    subject: "English",
    section: "Reading Comprehension",
    passage: "Among the natural resources which can be called upon in national plan for development possibly the most important is human labour without productive labour force including effective leadership and intelligent middle management no amount of foreign assistance or natural wealth can ensure successful development and modernization. One essential factor is usually overlooked or ignored. The forgotten factor is the role of women. Development will be handicapped as long as women remain second-class citizens uneducated without any voice in family or community decisions without legal or economic status married when they are still practically children and thenceforth producing one baby after another often only to see half of them die before they are of school age. We can enhance development by improving woman power by giving women opportunity to develop themselves.",
    question: "The most important natural resource for national development is:",
    options: [
      "human labour",
      "effective leadership",
      "intelligent middle management",
      "foreign assistance"
    ],
    answer: 0,
    solution: "The opening sentence explicitly identifies human labour as the most important natural resource called upon in development."
  },
  {
    id: 62,
    set: 6,
    subject: "English",
    section: "Reading Comprehension",
    passage: "Among the natural resources which can be called upon in national plan for development possibly the most important is human labour without productive labour force including effective leadership and intelligent middle management no amount of foreign assistance or natural wealth can ensure successful development and modernization. One essential factor is usually overlooked or ignored. The forgotten factor is the role of women. Development will be handicapped as long as women remain second-class citizens uneducated without any voice in family or community decisions without legal or economic status married when they are still practically children and thenceforth producing one baby after another often only to see half of them die before they are of school age. We can enhance development by improving woman power by giving women opportunity to develop themselves.",
    question: "Human power means:",
    options: [
      "only men",
      "only women",
      "people including children",
      "both men and women"
    ],
    answer: 3,
    solution: "Human power encompasses the adult productive workforce across society, comprising both men and women."
  },
  {
    id: 63,
    set: 6,
    subject: "English",
    section: "Reading Comprehension",
    passage: "Among the natural resources which can be called upon in national plan for development possibly the most important is human labour without productive labour force including effective leadership and intelligent middle management no amount of foreign assistance or natural wealth can ensure successful development and modernization. One essential factor is usually overlooked or ignored. The forgotten factor is the role of women. Development will be handicapped as long as women remain second-class citizens uneducated without any voice in family or community decisions without legal or economic status married when they are still practically children and thenceforth producing one baby after another often only to see half of them die before they are of school age. We can enhance development by improving woman power by giving women opportunity to develop themselves.",
    question: "The ignored and overlooked factor in the development of the nation is:",
    options: [
      "role of women",
      "role of middle management",
      "role of child labour",
      "role of foreign assistance"
    ],
    answer: 0,
    solution: "The passage notes: 'One essential factor is usually overlooked or ignored. The forgotten factor is the role of women.'"
  },
  {
    id: 64,
    set: 6,
    subject: "English",
    section: "Reading Comprehension",
    passage: "Among the natural resources which can be called upon in national plan for development possibly the most important is human labour without productive labour force including effective leadership and intelligent middle management no amount of foreign assistance or natural wealth can ensure successful development and modernization. One essential factor is usually overlooked or ignored. The forgotten factor is the role of women. Development will be handicapped as long as women remain second-class citizens uneducated without any voice in family or community decisions without legal or economic status married when they are still practically children and thenceforth producing one baby after another often only to see half of them die before they are of school age. We can enhance development by improving woman power by giving women opportunity to develop themselves.",
    question: "Women have hardly:",
    options: [
      "any voice in family or community decisions",
      "any economic or legal status",
      "any voice in family or community decision or legal or economic status",
      "any voice to decide about themselves"
    ],
    answer: 2,
    solution: "The passage notes that development is hindered as long as women exist without voice in family/community decisions or legal/economic status."
  },
  {
    id: 65,
    set: 6,
    subject: "English",
    section: "Reading Comprehension",
    passage: "Among the natural resources which can be called upon in national plan for development possibly the most important is human labour without productive labour force including effective leadership and intelligent middle management no amount of foreign assistance or natural wealth can ensure successful development and modernization. One essential factor is usually overlooked or ignored. The forgotten factor is the role of women. Development will be handicapped as long as women remain second-class citizens uneducated without any voice in family or community decisions without legal or economic status married when they are still practically children and thenceforth producing one baby after another often only to see half of them die before they are of school age. We can enhance development by improving woman power by giving women opportunity to develop themselves.",
    question: "Woman power is:",
    options: [
      "an essential power in the development of the nation",
      "an essential power in child production",
      "an essential power in marriages",
      "an essential power in the death of children"
    ],
    answer: 0,
    solution: "The author concludes that national development is enhanced through woman power by granting women opportunities to develop themselves."
  },

  // Vocabulary: Synonyms (Q6 to Q10 / Global IDs 66-70)
  {
    id: 66,
    set: 6,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "EXACERBATE",
    options: ["improve", "worsen", "reduce", "calm"],
    answer: 1,
    solution: "To exacerbate means to make a problem, situation, or negative feeling worse."
  },
  {
    id: 67,
    set: 6,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "STRINGENT",
    options: ["flexible", "lenient", "strict", "casual"],
    answer: 2,
    solution: "Stringent means strict, precise, and demanding exact adherence to rules."
  },
  {
    id: 68,
    set: 6,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "AMICABLE",
    options: ["hostile", "friendly", "angry", "violent"],
    answer: 1,
    solution: "Amicable describes relations characterized by friendliness and goodwill."
  },
  {
    id: 69,
    set: 6,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "LOATHE",
    options: ["love", "like", "hate", "enjoy"],
    answer: 2,
    solution: "To loathe means to feel intense disgust, hatred, or aversion for someone or something."
  },
  {
    id: 70,
    set: 6,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "SCINTILLATING",
    options: ["dull", "boring", "sparkling", "quiet"],
    answer: 2,
    solution: "Scintillating means sparkling, shining brightly, or brilliantly animated."
  },

  // Grammar & Fill-in-the-Blanks (Q11 to Q15 / Global IDs 71-75)
  {
    id: 71,
    set: 6,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "If you work hard without distraction, then say yes to ... opportunity.",
    options: ["few", "many", "several", "any"],
    answer: 3,
    solution: "The singular countable noun 'opportunity' pairs with the determiner 'any'."
  },
  {
    id: 72,
    set: 6,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "She was vexed ... the same food.",
    options: ["for", "at", "of", "from"],
    answer: 1,
    solution: "One is vexed with a person, but vexed at or by an inanimate circumstance or event."
  },
  {
    id: 73,
    set: 6,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "Let us go out, ...?",
    options: ["shall we", "can we", "could we", "would we"],
    answer: 0,
    solution: "Proposals or suggestions introduced by 'Let us' take the conventional question tag 'shall we?'."
  },
  {
    id: 74,
    set: 6,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "We plan to ... the class earlier than expected.",
    options: ["wind out", "wind up", "wind in", "wind over"],
    answer: 1,
    solution: "The phrasal verb 'wind up' means to conclude or bring an activity to a close."
  },
  {
    id: 75,
    set: 6,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "I as well as the members of the band, ... going out.",
    options: ["am", "is", "are", "have"],
    answer: 0,
    solution: "When subjects are joined by 'as well as', the verb agrees with the first subject ('I' -> 'am')."
  },

  // Vocabulary: Antonyms (Q16 to Q20 / Global IDs 76-80)
  {
    id: 76,
    set: 6,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "VIBRANT",
    options: ["energetic", "bright", "lively", "dull"],
    answer: 3,
    solution: "Vibrant denotes lively energy and brightness; its direct antonym is dull."
  },
  {
    id: 77,
    set: 6,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "MOTTO",
    options: ["principle", "belief", "aimlessness", "slogan"],
    answer: 2,
    solution: "A motto represents purpose and direction; its conceptual opposite is aimlessness."
  },
  {
    id: 78,
    set: 6,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "SCINTILLATING",
    options: ["shining", "bright", "dull", "attractive"],
    answer: 2,
    solution: "Scintillating describes brilliance and sparkle; its antonym is dull."
  },
  {
    id: 79,
    set: 6,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "AMICABLE",
    options: ["friendly", "polite", "hostile", "calm"],
    answer: 2,
    solution: "Amicable means characterized by friendly goodwill; its opposite is hostile."
  },
  {
    id: 80,
    set: 6,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "STRINGENT",
    options: ["strict", "rigid", "lenient", "harsh"],
    answer: 2,
    solution: "Stringent means severe and strict; its direct opposite is lenient."
  },

  // Idioms & Phrases (Q21 to Q25 / Global IDs 81-85)
  {
    id: 81,
    set: 6,
    subject: "English",
    section: "Idioms & Phrases",
    question: "Red-letter day:",
    options: [
      "colourful day",
      "fatal day",
      "happy and significant day",
      "hapless day"
    ],
    answer: 2,
    solution: "A red-letter day is an idiom denoting an auspicious, memorable, and significant day."
  },
  {
    id: 82,
    set: 6,
    subject: "English",
    section: "Idioms & Phrases",
    question: "Turn a deaf ear:",
    options: ["disregard", "defy", "disobey", "dismiss"],
    answer: 0,
    solution: "To turn a deaf ear means to refuse to listen or take notice of someone (to disregard)."
  },
  {
    id: 83,
    set: 6,
    subject: "English",
    section: "Idioms & Phrases",
    question: "To smell a rat:",
    options: [
      "to experience bad smell",
      "to misunderstand",
      "to see a hidden meaning",
      "to suspect a trick"
    ],
    answer: 3,
    solution: "To smell a rat means to sense deception, suspicion, or dishonest activity."
  },
  {
    id: 84,
    set: 6,
    subject: "English",
    section: "Idioms & Phrases",
    question: "Ramesh takes after his father:",
    options: ["follows", "imitates", "obeys", "resembles"],
    answer: 3,
    solution: "The phrasal verb 'takes after' means to resemble an older family member in appearance or traits."
  },
  {
    id: 85,
    set: 6,
    subject: "English",
    section: "Idioms & Phrases",
    question: "She goes to her mother's house off and on:",
    options: ["frequently", "rarely", "occasionally", "sometimes"],
    answer: 2,
    solution: "The phrase 'off and on' means intermittently, periodically, or occasionally."
  },

  // Analogies & One Word Substitution (Q26 to Q30 / Global IDs 86-90)
  {
    id: 86,
    set: 6,
    subject: "English",
    section: "Analogies",
    question: "Revolver : Holster",
    options: [
      "Cave : Lion",
      "Apiary : Birds",
      "Bunch : Flower",
      "Government records : Archives"
    ],
    answer: 3,
    solution: "A holster is the designated storage case for a revolver; similarly, archives are the designated repository for government records."
  },
  {
    id: 87,
    set: 6,
    subject: "English",
    section: "Analogies",
    question: "Cobbler : Shoes",
    options: [
      "Fish : Sea",
      "Student : Hostel",
      "Farmer : Crops",
      "Chalk : Teacher"
    ],
    answer: 2,
    solution: "A cobbler produces shoes, just as a farmer produces crops."
  },
  {
    id: 88,
    set: 6,
    subject: "English",
    section: "One Word Substitution",
    question: "A person who is unable to pay his debts:",
    options: ["Solvent", "Banker", "Insolvent", "Lender"],
    answer: 2,
    solution: "A person legally declared unable to repay outstanding debts is insolvent."
  },
  {
    id: 89,
    set: 6,
    subject: "English",
    section: "One Word Substitution",
    question: "Anything which is no longer in use:",
    options: ["Obscure", "Obsolete", "Pristine", "Lapsed"],
    answer: 1,
    solution: "A word, machine, or practice that is discarded and no longer used is obsolete."
  },
  {
    id: 90,
    set: 6,
    subject: "English",
    section: "One Word Substitution",
    question: "A person coming to a foreign land to settle there:",
    options: ["Immigrant", "Emigrant", "Tourist", "Settler"],
    answer: 0,
    solution: "An immigrant is a person who moves into a foreign country to settle permanently."
  }
];