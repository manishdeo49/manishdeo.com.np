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
    set: 2,
    subject: "Physics",
    question: "If $L$ and $C$ are inductance and capacitance respectively, then the dimensional formula of $(LC)^{-\\frac{1}{2}}$ is:",
    options: [
      "$[\\mathrm{M}^0 \\mathrm{L}^0 \\mathrm{T}^{-1}]$",
      "$[\\mathrm{M}^1 \\mathrm{L}^1 \\mathrm{T}^{-1}]$",
      "$[\\mathrm{M}^0 \\mathrm{L}^1 \\mathrm{T}^1]$",
      "$[\\mathrm{M}^0 \\mathrm{L}^0 \\mathrm{T}^{-2}]$"
    ],
    answer: 0,
    solution: "The angular resonant frequency of an $LC$ circuit is $\\omega = \\dfrac{1}{\\sqrt{LC}} = (LC)^{-\\frac{1}{2}}$. Since angular frequency has unit $\\text{rad/s}$ and dimension $[\\mathrm{T}^{-1}]$, the dimensional formula is $[\\mathrm{M}^0 \\mathrm{L}^0 \\mathrm{T}^{-1}]$."
  },
  {
    id: 2,
    set: 2,
    subject: "Physics",
    question: "Pressure is a scalar quantity because:",
    options: [
      "It is the ratio of force to area and both force and area are vectors",
      "It is the ratio of magnitude of force to area",
      "It is the ratio of component of force (normal to area) to area",
      "None of the above"
    ],
    answer: 2,
    solution: "Hydrostatic pressure is defined as $P = \\dfrac{F_\\perp}{A}$, where $F_\\perp$ is the component of force acting normal to the surface area. Because this normal force per unit area acts isotropically in all directions at a given point in a static fluid, pressure has no directional preference and is a scalar quantity."
  },
  {
    id: 3,
    set: 2,
    subject: "Physics",
    question: "If the component of the vector $\\vec{A}$ along the vector $\\vec{B}$ is twice the component of $\\vec{B}$ along $\\vec{A}$, then the ratio of magnitudes of vectors $\\vec{A}$ and $\\vec{B}$ is:",
    options: ["$1:2$", "$3:2$", "$2:1$", "$3:1$"],
    answer: 2,
    solution: "The scalar projection of $\\vec{A}$ on $\\vec{B}$ is $A\\cos\\theta$, and that of $\\vec{B}$ on $\\vec{A}$ is $B\\cos\\theta$. $A\\cos\\theta = 2(B\\cos\\theta) \\implies A = 2B \\implies \\dfrac{A}{B} = \\dfrac{2}{1} = 2:1$."
  },
  {
    id: 4,
    set: 2,
    subject: "Physics",
    question: "The ratio of time taken by a freely body to travel first $5\\text{ m}$, second $5\\text{ m}$, third $5\\text{ m}$ distances is:",
    options: [
      "$1 : \\sqrt{2} : \\sqrt{3}$",
      "$\\sqrt{2}-1 : \\sqrt{3}-2 : 1$",
      "$1 : \\sqrt{3} : \\sqrt{5}$",
      "$1 : (\\sqrt{2}-1) : (\\sqrt{3}-\\sqrt{2})$"
    ],
    answer: 3,
    solution: "For free fall from rest ($u = 0$), $s = \\frac{1}{2}gt^2 \\implies t = \\sqrt{\\dfrac{2s}{g}}$. Time for first $5\\text{ m}$: $t_1 = \\sqrt{\\dfrac{10}{g}}$. Time for first $10\\text{ m}$: $T_2 = \\sqrt{2}\\sqrt{\\dfrac{10}{g}} \\implies t_2 = (\\sqrt{2}-1)\\sqrt{\\dfrac{10}{g}}$. Time for first $15\\text{ m}$: $T_3 = \\sqrt{3}\\sqrt{\\dfrac{10}{g}} \\implies t_3 = (\\sqrt{3}-\\sqrt{2})\\sqrt{\\dfrac{10}{g}}$. Thus, $t_1 : t_2 : t_3 = 1 : (\\sqrt{2}-1) : (\\sqrt{3}-\\sqrt{2})$."
  },
  {
    id: 5,
    set: 2,
    subject: "Physics",
    question: "The sphere $A$ of mass $m$ moving with a constant velocity hits another sphere $B$ of mass $2m$ at rest. If the coefficient of restitution is $0.4$, the ratio of the velocities of the spheres $A$ and $B$ after collision is:",
    options: ["$3:1$", "$1:5$", "$1:7$", "$4:1$"],
    answer: 2,
    solution: "Conservation of momentum: $mu = mv_A + 2mv_B \\implies v_A + 2v_B = u$. Coefficient of restitution: $v_B - v_A = 0.4u$. Adding gives $3v_B = 1.4u \\implies v_B = \\dfrac{1.4u}{3}$. Then $v_A = u - 2v_B = \\dfrac{0.2u}{3}$. Ratio $\\dfrac{v_A}{v_B} = \\dfrac{0.2}{1.4} = \\dfrac{1}{7} = 1:7$."
  },
  {
    id: 6,
    set: 2,
    subject: "Physics",
    question: "Two bodies of masses $1\\text{ g}$ and $4\\text{ g}$ are moving with equal kinetic energies. The ratio of the magnitudes of their linear momenta is:",
    options: ["$4:1$", "$\\sqrt{2}:1$", "$1:2$", "$1:16$"],
    answer: 2,
    solution: "Linear momentum $p = \\sqrt{2mK}$. For identical kinetic energy $K$: $\\dfrac{p_1}{p_2} = \\sqrt{\\dfrac{m_1}{m_2}} = \\sqrt{\\dfrac{1\\text{ g}}{4\\text{ g}}} = \\dfrac{1}{2} = 1:2$."
  },
  {
    id: 7,
    set: 2,
    subject: "Physics",
    question: "The angular speed of a particle moving in a circular path is doubled. Then, the centripetal acceleration of the particle is:",
    options: [
      "$4$ times the initial acceleration",
      "halved",
      "doubled",
      "unchanged"
    ],
    answer: 0,
    solution: "Centripetal acceleration is $a_c = \\omega^2 r$. For a fixed radius $r$, when $\\omega' = 2\\omega$: $a_c' = (2\\omega)^2 r = 4\\omega^2 r = 4a_c$."
  },
  {
    id: 8,
    set: 2,
    subject: "Physics",
    question: "The ratio of the radii of two planets is $r$ and the ratio of accelerations due to gravity on the planets is $x$. Then the ratio of the escape velocities from the planets is:",
    options: ["$xr$", "$\\sqrt{\\dfrac{r}{x}}$", "$\\sqrt{xr}$", "$\\sqrt{\\dfrac{x}{r}}$"],
    answer: 2,
    solution: "Escape velocity is given by $v_e = \\sqrt{2gR}$. Therefore, $\\dfrac{v_{e1}}{v_{e2}} = \\sqrt{\\dfrac{g_1}{g_2} \\times \\dfrac{R_1}{R_2}} = \\sqrt{x \\cdot r} = \\sqrt{xr}$."
  },
  {
    id: 9,
    set: 2,
    subject: "Physics",
    question: "If the length of a string is $P$ when the tension in it is $6\\text{ N}$ and its length is $Q$ when the tension is $8\\text{ N}$, the original length of the string is:",
    options: ["$3P+Q$", "$3P-4Q$", "$4P+3Q$", "$4P-3Q$"],
    answer: 3,
    solution: "By Hooke's Law, $l = L_0 + kT$. Thus $P = L_0 + 6k \\implies 4P = 4L_0 + 24k$, and $Q = L_0 + 8k \\implies 3Q = 3L_0 + 24k$. Subtracting gives $4P - 3Q = L_0$."
  },
  {
    id: 10,
    set: 2,
    subject: "Physics",
    question: "In a time $t$ amplitude of vibrations of a damped oscillator becomes half of its initial value, then the mechanical energy of the oscillator decreases by:",
    options: ["$40\\%$", "$20\\%$", "$75\\%$", "$50\\%$"],
    answer: 2,
    solution: "Mechanical energy is proportional to the square of amplitude: $E \\propto A^2$. When amplitude becomes $A' = \\dfrac{A}{2}$, $E' = \\dfrac{E}{4} = 0.25E$. The energy decreases by $\\dfrac{\\Delta E}{E} = \\dfrac{E - 0.25E}{E} = 0.75 = 75\\%$."
  },
  {
    id: 11,
    set: 2,
    subject: "Physics",
    question: "If the work done in blowing a soap bubble of radius $R$ is $W$, then the work done in blowing the soap bubble of radius $2R$ is:",
    options: ["$6\\text{ W}$", "$12\\text{ W}$", "$4\\text{ W}$", "$2\\text{ W}$"],
    answer: 2,
    solution: "A soap bubble has two free surfaces: $W = 2 \\times (4\\pi R^2) \\times T = 8\\pi R^2 T \\propto R^2$. When the radius is doubled to $2R$, $W' = 8\\pi (2R)^2 T = 4W$."
  },
  {
    id: 12,
    set: 2,
    subject: "Physics",
    question: "A thin uniform wire of mass $m$ and linear mass density $\\rho$ is bent in the form of a circular loop. The moment of inertia of the loop about its diameter is:",
    options: [
      "$\\dfrac{m^2}{4\\pi^2\\rho^2}$",
      "$\\dfrac{m^2}{4\\rho^2}$",
      "$\\dfrac{m^3}{8\\pi^2\\rho^2}$",
      "$\\dfrac{m^2}{8\\rho^2}$"
    ],
    answer: 2,
    solution: "Wire length is $L = \\dfrac{m}{\\rho}$, so radius is $R = \\dfrac{L}{2\\pi} = \\dfrac{m}{2\\pi\\rho}$. The moment of inertia about a diameter is $I = \\dfrac{1}{2}mR^2 = \\dfrac{1}{2}m \\left(\\dfrac{m}{2\\pi\\rho}\\right)^2 = \\dfrac{m^3}{8\\pi^2\\rho^2}$."
  },
  {
    id: 13,
    set: 2,
    subject: "Physics",
    question: "If we plot a graph between volume $V$ and inverse of pressure $p$ (i.e. $\\frac{1}{p}$) for an ideal gas at constant temperature $T$, the curve so obtained is:",
    options: ["straight line", "circle", "parabola", "hyperbola"],
    answer: 0,
    solution: "By Boyle's Law ($PV = k$), $V = k \\cdot \\left(\\dfrac{1}{p}\\right)$. This is of the form $y = mx$ with slope $m = k$, representing a straight line passing through the origin."
  },
  {
    id: 14,
    set: 2,
    subject: "Physics",
    question: "A big liquid drop splits into $n$ similar drops under isothermal conditions, then in the process:",
    options: [
      "volume decreases",
      "total surface area decrease",
      "energy is absorbed",
      "energy is liberated"
    ],
    answer: 2,
    solution: "Splitting a large drop into $n$ smaller droplets increases total surface area ($A_f = n^{1/3}A_i > A_i$). Since surface energy increases ($\\Delta U = T\\Delta A > 0$), work must be done on the system, meaning energy is absorbed."
  },
  {
    id: 15,
    set: 2,
    subject: "Physics",
    question: "When the temperature of a wire is increased from $303\\text{ K}$ to $356\\text{ K}$, the resistance of the wire increases by $10\\%$. The temperature coefficient of resistance of the material of the wire is:",
    options: [
      "$2 \\times 10^{-3}\\ ^\\circ\\mathrm{C}^{-1}$",
      "$2 \\times 10^{-4}\\ ^\\circ\\mathrm{C}^{-1}$",
      "$1.1 \\times 10^{-3}\\ ^\\circ\\mathrm{C}^{-1}$",
      "$11 \\times 10^{-4}\\ ^\\circ\\mathrm{C}^{-1}$"
    ],
    answer: 0,
    solution: "Temperature rise $\\Delta T = 356\\text{ K} - 303\\text{ K} = 53\\text{ K} = 53^\\circ\\text{C}$. Using $\\dfrac{\\Delta R}{R_0} = \\alpha \\Delta T \\implies 0.10 = \\alpha \\times 53 \\implies \\alpha = \\dfrac{0.10}{53} \\approx 1.887 \\times 10^{-3}\\ ^\\circ\\mathrm{C}^{-1} \\approx 2 \\times 10^{-3}\\ ^\\circ\\mathrm{C}^{-1}$."
  },
  {
    id: 16,
    set: 2,
    subject: "Physics",
    question: "The electric field of an electromagnetic wave is given by $\\vec{E}(x,t) = E_0 \\hat{z}\\cos(ax + bt)$. If $c$ is the speed of light, then the value of $b$ is:",
    options: ["$ac$", "$2\\pi ac$", "$\\sqrt{2}ac$", "$\\dfrac{ac}{2\\pi}$"],
    answer: 0,
    solution: "Comparing with $E = E_0\\cos(kx + \\omega t)$, the propagation constant is $k = a$ and angular frequency is $\\omega = b$. The wave speed is $c = \\dfrac{\\omega}{k} = \\dfrac{b}{a} \\implies b = ac$."
  },
  {
    id: 17,
    set: 2,
    subject: "Physics",
    question: "The electric flux due to an electric field $\\vec{E} = (8\\hat{i} + 13\\hat{j})\\text{ N}\\cdot\\text{C}^{-1}$ through an area $3\\text{ m}^2$ lying in the $XZ$-plane is:",
    options: ["$39\\text{ Wb}$", "$24\\text{ Wb}$", "$63\\text{ Wb}$", "$15\\text{ Wb}$"],
    answer: 0,
    solution: "The area vector normal to the $XZ$-plane points along the $y$-axis: $\\vec{A} = 3\\hat{j}\\text{ m}^2$. The electric flux is $\\Phi = \\vec{E} \\cdot \\vec{A} = (8\\hat{i} + 13\\hat{j}) \\cdot (3\\hat{j}) = 39\\text{ N}\\cdot\\text{m}^2/\\text{C}$."
  },
  {
    id: 18,
    set: 2,
    subject: "Physics",
    question: "Three capacitors of capacitance $10\\,\\mu\\text{F}$, $5\\,\\mu\\text{F}$ and $20\\,\\mu\\text{F}$ are connected in series with a $14\\text{ V}$ DC supply. The charge on $5\\,\\mu\\text{F}$ capacitor is:",
    options: ["$20\\,\\mu\\text{C}$", "$40\\,\\mu\\text{C}$", "$70\\,\\mu\\text{C}$", "$2.8\\,\\mu\\text{C}$"],
    answer: 1,
    solution: "In a series connection, every capacitor carries the exact same charge $Q = C_{\\text{eq}}V$. $\\dfrac{1}{C_{\\text{eq}}} = \\dfrac{1}{10} + \\dfrac{1}{5} + \\dfrac{1}{20} = \\dfrac{7}{20}\\,\\mu\\text{F}^{-1} \\implies C_{\\text{eq}} = \\dfrac{20}{7}\\,\\mu\\text{F}$. Charge $Q = \\left(\\dfrac{20}{7}\\,\\mu\\text{F}\\right) \\times 14\\text{ V} = 40\\,\\mu\\text{C}$."
  },
  {
    id: 19,
    set: 2,
    subject: "Physics",
    question: "A straight wire of length $20\\text{ cm}$ carrying a current of $\\dfrac{3}{\\pi^2}\\text{ A}$ is bent in the form of a circle. The magnetic field at the centre of the circle is:",
    options: ["$3 \\times 10^{-6}\\text{ T}$", "$8 \\times 10^{-6}\\text{ T}$", "$12 \\times 10^{-6}\\text{ T}$", "$6 \\times 10^{-6}\\text{ T}$"],
    answer: 3,
    solution: "Circumference $2\\pi R = 0.2\\text{ m} \\implies R = \\dfrac{0.1}{\\pi}\\text{ m}$. Magnetic field at the center is $B = \\dfrac{\\mu_0 I}{2R} = \\dfrac{(4\\pi \\times 10^{-7}) \\times (3/\\pi^2)}{2 \\times (0.1/\\pi)} = \\dfrac{12 \\times 10^{-7}}{0.2} = 6 \\times 10^{-6}\\text{ T}$."
  },
  {
    id: 20,
    set: 2,
    subject: "Physics",
    question: "The magnetic susceptibility of ferromagnetic materials is:",
    options: ["$< 0$", "$> 1$", "$1$", "$0$"],
    answer: 1,
    solution: "Ferromagnetic substances possess spontaneously magnetized domains, giving them very large and positive magnetic susceptibilities ($\\chi \\gg 1$, typically between $10^2$ and $10^5$)."
  },
  {
    id: 21,
    set: 2,
    subject: "Physics",
    question: "The energy stored in a coil of inductance $80\\text{ mH}$ carrying a current of $2.5\\text{ A}$ is:",
    options: ["$1.25\\text{ J}$", "$0.75\\text{ J}$", "$0.25\\text{ J}$", "$0.50\\text{ J}$"],
    answer: 2,
    solution: "Energy stored in an inductor is $U = \\dfrac{1}{2} L I^2 = \\dfrac{1}{2} \\times (80 \\times 10^{-3}\\text{ H}) \\times (2.5\\text{ A})^2 = (40 \\times 10^{-3}) \\times 6.25 = 0.25\\text{ J}$."
  },
  {
    id: 22,
    set: 2,
    subject: "Physics",
    question: "An inductor of inductive reactance $R$, a capacitor of capacitive reactance $2R$ and a resistor of resistance $R$ are connected in series to an AC source. The power factor of the series $L$-$C$-$R$ circuit is:",
    options: ["$\\dfrac{1}{\\sqrt{2}}$", "$\\dfrac{1}{\\sqrt{3}}$", "$\\dfrac{1}{4}$", "$\\dfrac{\\sqrt{3}}{2}$"],
    answer: 0,
    solution: "Net reactance $X = |X_L - X_C| = |R - 2R| = R$. Circuit impedance $Z = \\sqrt{R^2 + X^2} = \\sqrt{R^2 + R^2} = R\\sqrt{2}$. Power factor $\\cos\\phi = \\dfrac{R}{Z} = \\dfrac{R}{R\\sqrt{2}} = \\dfrac{1}{\\sqrt{2}}$."
  },
  {
    id: 23,
    set: 2,
    subject: "Physics",
    question: "The correct statement among the following is:",
    options: [
      "Electromagnetic waves cannot travel in vacuum",
      "Electromagnetic waves are longitudinal waves",
      "Electromagnetic waves are produced by charges moving with uniform velocity",
      "Electromagnetic waves carry both energy and momentum as they propagate through space"
    ],
    answer: 3,
    solution: "Electromagnetic waves are transverse waves capable of propagating through vacuum that transport both energy density ($u$) and linear momentum ($p = E/c$)."
  },
  {
    id: 24,
    set: 2,
    subject: "Physics",
    question: "A person is unable to read a newspaper without his glasses. He is most probably suffering from:",
    options: ["myopia", "presbyopia", "astigmatism", "hypermetropia"],
    answer: 3,
    solution: "The inability to see nearby reading materials clearly while distant vision remains relatively distinct indicates hypermetropia (farsightedness)."
  },
  {
    id: 25,
    set: 2,
    subject: "Physics",
    question: "The brightness of a star depends on its:",
    options: [
      "size and temperature",
      "size and distance from the earth",
      "size, temperature and mass",
      "size, temperature and distance from the earth"
    ],
    answer: 3,
    solution: "Intrinsic luminosity depends on surface area (size) and surface temperature ($L = 4\\pi R^2 \\sigma T^4$). Apparent brightness on Earth follows the inverse-square law ($b = \\dfrac{L}{4\\pi d^2}$), which depends on size, temperature, and distance from Earth."
  },
  {
    id: 26,
    set: 2,
    subject: "Physics",
    question: "The refractive index of the material of a small angled prism is $1.6$. If the angle of minimum deviation is $4.2^\\circ$, the angle of the prism is:",
    options: ["$4.2^\\circ$", "$7^\\circ$", "$4.8^\\circ$", "$9^\\circ$"],
    answer: 1,
    solution: "For a thin prism, $\\delta = (\\mu - 1)A \\implies 4.2^\\circ = (1.6 - 1)A = 0.6A \\implies A = \\dfrac{4.2^\\circ}{0.6} = 7^\\circ$."
  },
  {
    id: 27,
    set: 2,
    subject: "Physics",
    question: "In Young's double slit experiment with light of wavelength $\\lambda$, the intensity of light at a point on the screen where the path difference becomes $\\dfrac{\\lambda}{3}$ is ($I$ is intensity of the central bright fringe):",
    options: ["$I$", "$\\dfrac{I}{2}$", "$\\dfrac{I}{3}$", "$\\dfrac{I}{4}$"],
    answer: 3,
    solution: "Phase difference $\\phi = \\dfrac{2\\pi}{\\lambda}\\Delta x = \\dfrac{2\\pi}{\\lambda}\\left(\\dfrac{\\lambda}{3}\\right) = \\dfrac{2\\pi}{3} = 120^\\circ$. The intensity is $I' = I\\cos^2\\left(\\dfrac{\\phi}{2}\\right) = I\\cos^2(60^\\circ) = I\\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{I}{4}$."
  },
  {
    id: 28,
    set: 2,
    subject: "Physics",
    question: "The additional energy that should be given to an electron to reduce its de-Broglie wavelength from $1\\text{ nm}$ to $0.5\\text{ nm}$ is:",
    options: [
      "four times initial energy",
      "thrice the initial energy",
      "equal to the initial energy",
      "twice the initial energy"
    ],
    answer: 1,
    solution: "De-Broglie wavelength is $\\lambda = \\dfrac{h}{\\sqrt{2mE}} \\implies E \\propto \\dfrac{1}{\\lambda^2}$. When wavelength is halved, final energy becomes $E_f = 4E_i$. The additional energy required is $\\Delta E = E_f - E_i = 4E_i - E_i = 3E_i$ (thrice the initial energy)."
  },
  {
    id: 29,
    set: 2,
    subject: "Physics",
    question: "If the output of a NAND gate is given as input to a NOT gate, the resultant gate is:",
    options: ["AND", "OR", "NOR", "NOT"],
    answer: 0,
    solution: "The output of a NAND gate is $\\overline{A \\cdot B}$. Passing this inverted signal into a NOT gate yields $\\overline{\\overline{A \\cdot B}} = A \\cdot B$, which is an AND gate."
  },
  {
    id: 30,
    set: 2,
    subject: "Physics",
    question: "After the decay of a single $\\beta$-particle, the parent and daughter nuclei are:",
    options: ["isotopes", "isobars", "isomers", "isotones"],
    answer: 1,
    solution: "In standard beta decay (${}_Z^A X \\longrightarrow {}_{Z+1}^A Y + e^- + \\bar{\\nu}_e$), the mass number $A$ remains unchanged while the atomic number $Z$ changes by $+1$. Nuclei with identical mass numbers are isobars."
  },

  // ==========================================================================
  // PART II: CHEMISTRY (Questions 31 - 60)
  // ==========================================================================
  {
    id: 31,
    set: 2,
    subject: "Chemistry",
    question: "What would be the molarity of one litre solution of $22.2\\text{ g}$ of $\\mathrm{CaCl_2}$?",
    options: ["$0.2\\text{ M}$", "$0.4\\text{ M}$", "$0.6\\text{ M}$", "$0.8\\text{ M}$"],
    answer: 0,
    solution: "Molar mass of $\\mathrm{CaCl_2} = 40 + 2(35.5) = 111\\text{ g/mol}$. Moles $= \\dfrac{22.2\\text{ g}}{111\\text{ g/mol}} = 0.2\\text{ mol}$. Molarity $= \\dfrac{0.2\\text{ mol}}{1\\text{ L}} = 0.2\\text{ M}$."
  },
  {
    id: 32,
    set: 2,
    subject: "Chemistry",
    question: "Ammonia ($\\mathrm{NH_3}$) obtained from different sources always has same proportion of nitrogen and hydrogen. It proves the validity the law of:",
    options: [
      "reciprocal proportion",
      "constant proportion",
      "multiple proportions",
      "None of the above"
    ],
    answer: 1,
    solution: "The Law of Constant (or Definite) Proportions states that a given chemical compound always contains its constituent elements in a fixed ratio by mass, regardless of its source or method of preparation."
  },
  {
    id: 33,
    set: 2,
    subject: "Chemistry",
    question: "Which one of the following has different number of molecules? (All are kept at normal temperature and pressure)",
    options: [
      "$3\\text{ g}$ of hydrogen",
      "$48\\text{ g}$ of oxygen",
      "$42\\text{ g}$ of nitrogen",
      "$2\\text{ g}$ of carbon"
    ],
    answer: 3,
    solution: "$3\\text{ g } \\mathrm{H_2} = 1.5\\text{ mol}$; $48\\text{ g } \\mathrm{O_2} = 1.5\\text{ mol}$; $42\\text{ g } \\mathrm{N_2} = 1.5\\text{ mol}$. However, $2\\text{ g Carbon} = \\frac{2}{12} = \\frac{1}{6}\\text{ mol}$ of atoms, which represents an entirely different particle count."
  },
  {
    id: 34,
    set: 2,
    subject: "Chemistry",
    question: "Combination of one volume of nitrogen with three volumes of hydrogen produces:",
    options: [
      "one volume of ammonia",
      "two volumes of ammonia",
      "three volumes of ammonia",
      "one and a half volumes of ammonia"
    ],
    answer: 1,
    solution: "By Gay-Lussac's Law of Combining Volumes: $\\mathrm{N_2}(g) + 3\\mathrm{H_2}(g) \\longrightarrow 2\\mathrm{NH_3}(g)$. Hence, $1\\text{ volume } \\mathrm{N_2}$ reacts with $3\\text{ volumes } \\mathrm{H_2}$ to yield $2\\text{ volumes of ammonia}$."
  },
  {
    id: 35,
    set: 2,
    subject: "Chemistry",
    question: "Which one of the following species is not capable of showing disproportionation reaction?",
    options: ["$\\mathrm{ClO^-}$", "$\\mathrm{ClO_2^-}$", "$\\mathrm{ClO_3^-}$", "$\\mathrm{ClO_4^-}$"],
    answer: 3,
    solution: "A species can disproportionate only if the central atom exists in an intermediate oxidation state. In $\\mathrm{ClO_4^-}$, chlorine is in its maximum oxidation state of $+7$ and cannot undergo further oxidation."
  },
  {
    id: 36,
    set: 2,
    subject: "Chemistry",
    question: "Which one of the following is a reduction reaction?",
    options: [
      "$2\\mathrm{Mg}(s) + \\mathrm{O_2}(g) \\rightarrow 2\\mathrm{MgO}(s)$",
      "$\\mathrm{S}(s) + \\mathrm{O_2}(g) \\rightarrow \\mathrm{SO_2}(g)$",
      "$2\\mathrm{HgO}(s) \\xrightarrow{\\text{Heat}} 2\\mathrm{Hg}(l) + \\mathrm{O_2}(g)$",
      "$\\mathrm{Mg}(s) + \\mathrm{S}(s) \\rightarrow \\mathrm{MgS}(s)$"
    ],
    answer: 2,
    solution: "In the thermal decomposition $2\\mathrm{HgO} \\rightarrow 2\\mathrm{Hg} + \\mathrm{O_2}$, mercury is reduced from an oxidation state of $+2$ in $\\mathrm{HgO}$ to $0$ in elemental mercury $\\mathrm{Hg}(l)$."
  },
  {
    id: 37,
    set: 2,
    subject: "Chemistry",
    question: "The desirable range of $\\mathrm{pH}$ for drinking water is:",
    options: [
      "$6.5\\text{ to } 8.5$",
      "$5.0\\text{ to } 6.5$",
      "$6.5\\text{ to } 7.0$",
      "$7.0\\text{ to } 8.5$"
    ],
    answer: 0,
    solution: "According to WHO standards and drinking water regulatory guidelines, the safe and desirable $\\mathrm{pH}$ range for drinking water is $6.5\\text{ to } 8.5$."
  },
  {
    id: 38,
    set: 2,
    subject: "Chemistry",
    question: "Electrolysis of aqueous copper (II) sulphate between $\\mathrm{Pt}$ electrodes gives '$X$' at anode and '$Y$' at cathode. $X$ and $Y$ are respectively:",
    options: [
      "$\\mathrm{Cu},\\ \\mathrm{O_2}$",
      "$\\mathrm{O_2},\\ \\mathrm{Cu}$",
      "$\\mathrm{SO_2},\\ \\mathrm{H_2}$",
      "$\\mathrm{O_2},\\ \\mathrm{H_2}$"
    ],
    answer: 1,
    solution: "At the cathode, $\\mathrm{Cu}^{2+} + 2e^- \\to \\mathrm{Cu}$ occurs preferentially due to its higher reduction potential. At the inert $\\mathrm{Pt}$ anode, water is oxidized: $2\\mathrm{H_2O} \\to \\mathrm{O_2} + 4\\mathrm{H}^+ + 4e^-$. Thus, $X = \\mathrm{O_2}$ (anode) and $Y = \\mathrm{Cu}$ (cathode)."
  },
  {
    id: 39,
    set: 2,
    subject: "Chemistry",
    question: "The number of lone pairs of electrons on central atom of $\\mathrm{ClF_3}$, $\\mathrm{NF_3}$, $\\mathrm{SF_4}$, $\\mathrm{XeF_4}$ respectively are:",
    options: [
      "$0,\\ 1,\\ 0,\\ 2$",
      "$2,\\ 1,\\ 0,\\ 0$",
      "$2,\\ 1,\\ 1,\\ 2$",
      "$2,\\ 1,\\ 1,\\ 0$"
    ],
    answer: 2,
    solution: "$\\mathrm{ClF_3}$: $7 - 3 = 4$ non-bonding electrons $\\implies 2$ lone pairs. $\\mathrm{NF_3}$: $5 - 3 = 2$ electrons $\\implies 1$ lone pair. $\\mathrm{SF_4}$: $6 - 4 = 2$ electrons $\\implies 1$ lone pair. $\\mathrm{XeF_4}$: $8 - 4 = 4$ electrons $\\implies 2$ lone pairs. Sequence is $2,\\ 1,\\ 1,\\ 2$."
  },
  {
    id: 40,
    set: 2,
    subject: "Chemistry",
    question: "Xenon hexafluoride on partial hydrolysis gives '$X$' and $\\mathrm{HF}$. The shape of '$X$' is:",
    options: [
      "Square pyramidal",
      "Distorted octahedral",
      "Tetrahedral",
      "Planar"
    ],
    answer: 0,
    solution: "Partial hydrolysis gives $\\mathrm{XeF_6 + H_2O \\longrightarrow XeOF_4 + 2HF}$. $\\mathrm{XeOF_4}$ contains $5$ bond pairs and $1$ lone pair on $\\mathrm{Xe}$ (steric number $6$), yielding a square pyramidal geometry."
  },
  {
    id: 41,
    set: 2,
    subject: "Chemistry",
    question: "Which one of the following elements will not react with dilute $\\mathrm{HCl}$ to produce $\\mathrm{H_2}$?",
    options: ["$\\mathrm{Hg}$", "$\\mathrm{Al}$", "$\\mathrm{Mg}$", "$\\mathrm{Fe}$"],
    answer: 0,
    solution: "Mercury ($\\mathrm{Hg}$) has a positive standard reduction potential ($E^\\circ = +0.85\\text{ V}$), placing it below hydrogen in the electrochemical series; therefore, it cannot displace hydrogen from dilute acids."
  },
  {
    id: 42,
    set: 2,
    subject: "Chemistry",
    question: "At $61\\text{ K}$, one mole of an ideal gas of $1.0\\text{ L}$ volume expands isothermally and reversibly to a final volume of $10.0\\text{ L}$. What is the work done in the expansion?",
    options: [
      "$-11.52\\text{ L}\\cdot\\text{atm}$",
      "$-23.04\\text{ L}\\cdot\\text{atm}$",
      "$-46.08\\text{ L}\\cdot\\text{atm}$",
      "$-5.76\\text{ L}\\cdot\\text{atm}$"
    ],
    answer: 0,
    solution: "$W = -2.303\\,nRT \\log_{10}\\left(\\dfrac{V_2}{V_1}\\right) = -2.303 \\times (1) \\times (0.0821) \\times (61) \\times \\log_{10}(10) \\approx -11.53\\text{ L}\\cdot\\text{atm}$."
  },
  {
    id: 43,
    set: 2,
    subject: "Chemistry",
    question: "Graphite is a much better conductor of heat and electricity than diamond. This is due to the fact that each carbon atom in graphite:",
    options: [
      "undergoes $sp^2$ hybridisation and forms three sigma bonds with three neighbouring carbon atoms",
      "undergoes $sp^3$ hybridisation",
      "is tetrahedrally bonded",
      "is free from vanderwaal's force"
    ],
    answer: 0,
    solution: "In graphite, carbon atoms are $sp^2$ hybridized, each forming three covalent bonds in planar hexagonal sheets. The fourth electron in the unhybridized $p$-orbital is delocalized across layers, allowing electrical conduction."
  },
  {
    id: 44,
    set: 2,
    subject: "Chemistry",
    question: "Which one of the following is water gas?",
    options: [
      "Mixture of carbon monoxide and hydrogen",
      "Mixture of carbon monoxide and nitrogen",
      "Mixture of carbon dioxide and water vapour",
      "Mixture of carbon monoxide and water vapour"
    ],
    answer: 0,
    solution: "Water gas is a synthesis gas mixture consisting primarily of carbon monoxide and hydrogen ($\\mathrm{CO + H_2}$) produced by passing steam over incandescent coke."
  },
  {
    id: 45,
    set: 2,
    subject: "Chemistry",
    question: "The hydroxide of which of the following metal reacts with both acid and alkali?",
    options: ["$\\mathrm{Mg}$", "$\\mathrm{Na}$", "$\\mathrm{Be}$", "$\\mathrm{Ca}$"],
    answer: 2,
    solution: "Due to its high charge density and polarizing power, beryllium hydroxide $\\mathrm{Be(OH)_2}$ is amphoteric, reacting with both acids (forming $\\mathrm{Be^{2+}}$ salts) and alkalis (forming beryllate ions $[\\mathrm{Be(OH)_4}]^{2-}$)."
  },
  {
    id: 46,
    set: 2,
    subject: "Chemistry",
    question: "Carbon on reaction with hot conc. $\\mathrm{H_2SO_4}$, gives two oxides along with $\\mathrm{H_2O}$. What is the nature of these two oxides?",
    options: [
      "Both are acidic",
      "Both are basic",
      "Both are neutral",
      "Both are amphoteric"
    ],
    answer: 0,
    solution: "$\\mathrm{C + 2H_2SO_4 \\longrightarrow CO_2\\uparrow + 2SO_2\\uparrow + 2H_2O}$. Both carbon dioxide and sulfur dioxide are acidic non-metal oxides that dissolve in water to produce oxyacids."
  },
  {
    id: 47,
    set: 2,
    subject: "Chemistry",
    question: "The set of elements which obey the general electronic configuration $(n-1)d^{1-10}ns^2$ is:",
    options: [
      "$\\mathrm{Bh, Eu, Po}$",
      "$\\mathrm{Ho, Er, Lu}$",
      "$\\mathrm{Hs, Hg, W}$",
      "$\\mathrm{K, Bi, Ba}$"
    ],
    answer: 2,
    solution: "Hassium ($\\mathrm{Hs}$), Mercury ($\\mathrm{Hg}$), and Tungsten ($\\mathrm{W}$) are transition elements whose ground-state electronic configurations conform to the standard $d$-block valence pattern $(n-1)d^{1-10}ns^2$."
  },
  {
    id: 48,
    set: 2,
    subject: "Chemistry",
    question: "Identify the element for which $+1$ oxidation state is more stable than $+3$ oxidation state:",
    options: ["$\\mathrm{Ga}$", "$\\mathrm{Sn}$", "$\\mathrm{Tl}$", "$\\mathrm{Ge}$"],
    answer: 2,
    solution: "Due to the inert pair effect, the stability of the lower oxidation state increases down Group 13. For Thallium ($\\mathrm{Tl}$), the $+1$ oxidation state is thermodynamically more stable than the $+3$ oxidation state."
  },
  {
    id: 49,
    set: 2,
    subject: "Chemistry",
    question: "Copper matte is a mixture of:",
    options: [
      "oxides of $\\mathrm{Cu}$ and $\\mathrm{Fe}$",
      "carbonates of $\\mathrm{Cu}$ and $\\mathrm{Fe}$",
      "sulphides of $\\mathrm{Cu}$ and $\\mathrm{Fe}$",
      "silicates of $\\mathrm{Cu}$ and $\\mathrm{Fe}$"
    ],
    answer: 2,
    solution: "In pyrometallurgy, copper matte obtained from the smelting of roasted copper pyrites in a reverberatory furnace is composed of cuprous sulfide ($\\mathrm{Cu_2S}$) and ferrous sulfide ($\\mathrm{FeS}$)."
  },
  {
    id: 50,
    set: 2,
    subject: "Chemistry",
    question: "In which of the following ions the spin only magnetic moment is lowest?",
    options: [
      "$[\\mathrm{Ti(H_2O)_6}]^{3+}$",
      "$[\\mathrm{Mn(H_2O)_6}]^{2+}$",
      "$[\\mathrm{Ni(H_2O)_6}]^{2+}$",
      "$[\\mathrm{Co(H_2O)_6}]^{2+}$"
    ],
    answer: 0,
    solution: "With weak-field ligand $\\mathrm{H_2O}$: $\\mathrm{Ti}^{3+}$ has $d^1$ ($n=1$, $\\mu \\approx 1.73\\text{ BM}$); $\\mathrm{Mn}^{2+}$ has $d^5$ ($n=5$, $\\mu \\approx 5.92\\text{ BM}$); $\\mathrm{Ni}^{2+}$ has $d^8$ ($n=2$, $\\mu \\approx 2.83\\text{ BM}$); $\\mathrm{Co}^{2+}$ has $d^7$ ($n=3$, $\\mu \\approx 3.87\\text{ BM}$). $[\\mathrm{Ti(H_2O)_6}]^{3+}$ has the lowest magnetic moment."
  },
  {
    id: 51,
    set: 2,
    subject: "Chemistry",
    question: "The main constituent of vinegar is:",
    options: [
      "acetic acid",
      "ascorbic acid",
      "citric acid",
      "tartaric acid"
    ],
    answer: 0,
    solution: "Vinegar is an aqueous solution containing typically $5\\text{--}8\\%$ acetic acid ($\\mathrm{CH_3COOH}$) produced by the fermentation of ethanol."
  },
  {
    id: 52,
    set: 2,
    subject: "Chemistry",
    question: "An alkene $X$ on ozonolysis gives a mixture of simplest ketone ($Y$) and 3-pentanone. The IUPAC name of the alkene $X$ is:",
    options: [
      "2, 3-dimethylbut-2-ene",
      "3-ethyl-4-methylpent-3-ene",
      "3-ethyl-2-methylpent-2-ene",
      "2-methyl-3-ethylpent-2-ene"
    ],
    answer: 2,
    solution: "The simplest ketone is acetone $\\mathrm{(CH_3)_2C=O}$ and 3-pentanone is $\\mathrm{O=C(CH_2CH_3)_2}$. Combining them across the double bond yields $\\mathrm{(CH_3)_2C=C(CH_2CH_3)_2}$, whose IUPAC name is 3-ethyl-2-methylpent-2-ene."
  },
  {
    id: 53,
    set: 2,
    subject: "Chemistry",
    question: "The increasing order of boiling points of the following is: (I) $\\mathrm{CH_3{-}O{-}CH_3}$, (II) $\\mathrm{CH_3CHO}$, (III) $\\mathrm{CH_3CH_2CH_3}$, (IV) $\\mathrm{CH_3CH_2OH}$",
    options: [
      "$\\text{I} < \\text{III} < \\text{II} < \\text{IV}$",
      "$\\text{III} < \\text{I} < \\text{II} < \\text{IV}$",
      "$\\text{I} < \\text{IV} < \\text{III} < \\text{II}$",
      "$\\text{III} < \\text{I} < \\text{IV} < \\text{II}$"
    ],
    answer: 1,
    solution: "Propane (III, non-polar) has the weakest dispersion forces; dimethyl ether (I) has weak dipole moments; acetaldehyde (II) has strong dipole-dipole attractions; ethanol (IV) exhibits extensive intermolecular hydrogen bonding. Thus, $\\text{III} < \\text{I} < \\text{II} < \\text{IV}$."
  },
  {
    id: 54,
    set: 2,
    subject: "Chemistry",
    question: "Consider the reaction sequence: $\\mathrm{CH_3CHO} \\xrightarrow[\\text{ii. } \\mathrm{H_2O/H^+}]{\\text{i. } \\mathrm{CH_3MgBr}} (A) \\xrightarrow{\\mathrm{H_2SO_4},\\, \\Delta} (B) \\xrightarrow[\\text{ii. } \\mathrm{H_2O_2/OH^-}]{\\text{i. } \\mathrm{B_2H_6}} (C)$. (A) and (C) are:",
    options: [
      "functional isomers",
      "metamers",
      "optical isomers",
      "position isomers"
    ],
    answer: 3,
    solution: "(A) is propan-2-ol ($\\mathrm{CH_3CH(OH)CH_3}$). Dehydration yields propene (B), which under hydroboration-oxidation gives anti-Markovnikov alcohol propan-1-ol (C). Propan-2-ol and propan-1-ol are position isomers."
  },
  {
    id: 55,
    set: 2,
    subject: "Chemistry",
    question: "The correct acidity order of phenol (I), 4-hydroxybenzaldehyde (II) and 3-hydroxybenzaldehyde (III) is:",
    options: [
      "$\\text{I} < \\text{II} < \\text{III}$",
      "$\\text{I} < \\text{III} < \\text{II}$",
      "$\\text{II} < \\text{III} < \\text{I}$",
      "$\\text{III} < \\text{II} < \\text{I}$"
    ],
    answer: 1,
    solution: "The para $-\\mathrm{CHO}$ group in (II) withdraws electrons strongly through both $-M$ and $-I$ effects. The meta $-\\mathrm{CHO}$ group in (III) operates only via $-I$ withdrawal. Unsubstituted phenol (I) has no electron-withdrawing groups. Order: $\\text{I} < \\text{III} < \\text{II}$."
  },
  {
    id: 56,
    set: 2,
    subject: "Chemistry",
    question: "The reactivity order of the following molecules towards $S_N1$ reaction is: (I) Allyl chloride, (II) Chlorobenzene, (III) Ethyl chloride",
    options: [
      "$\\text{I} > \\text{II} > \\text{III}$",
      "$\\text{I} > \\text{III} > \\text{II}$",
      "$\\text{II} > \\text{I} > \\text{III}$",
      "$\\text{III} > \\text{I} > \\text{II}$"
    ],
    answer: 1,
    solution: "Allyl chloride generates a resonance-stabilized allylic carbocation (fastest). Ethyl chloride gives an unstable primary carbocation. Chlorobenzene has partial double bond character in the $\\mathrm{C-Cl}$ bond, making phenyl cation formation highly unfavorable. Order: $\\text{I} > \\text{III} > \\text{II}$."
  },
  {
    id: 57,
    set: 2,
    subject: "Chemistry",
    question: "Cyclopentanol on reaction with $\\mathrm{NaH}$ followed by $\\mathrm{CS_2}$ and $\\mathrm{CH_3I}$ produces a/an:",
    options: ["ketone", "alkene", "ether", "xanthate"],
    answer: 3,
    solution: "Alkoxide generated with $\\mathrm{NaH}$ attacks $\\mathrm{CS_2}$ to form a dithiocarbonate salt, which on $S$-methylation with $\\mathrm{CH_3I}$ yields a xanthate ester ($S$-methyl $O$-cyclopentyl dithiocarbonate)."
  },
  {
    id: 58,
    set: 2,
    subject: "Chemistry",
    question: "If aniline is treated with conc. $\\mathrm{H_2SO_4}$ and heated at $200^\\circ\\mathrm{C}$, the product is:",
    options: [
      "anilinium sulphate",
      "benzenesulphonic acid",
      "$m$-aminobenzenesulphonic acid",
      "sulphanilic acid"
    ],
    answer: 3,
    solution: "Aniline reacts with concentrated sulfuric acid to form anilinium hydrogen sulfate, which upon heating at $180\\text{--}200^\\circ\\mathrm{C}$ undergoes thermal rearrangement to yield sulphanilic acid ($p$-aminobenzenesulfonic acid)."
  },
  {
    id: 59,
    set: 2,
    subject: "Chemistry",
    question: "Among the following compounds, which one is not primarily responsible for depletion of ozone layer in stratosphere?",
    options: ["$\\mathrm{NO}$", "$\\mathrm{CF_2Cl_2}$", "$\\mathrm{CH_4}$", "$\\mathrm{Cl_2}$"],
    answer: 2,
    solution: "CFCs, chlorine radicals, and nitric oxide directly catalyze ozone destruction. Methane ($\\mathrm{CH_4}$) acts as a sink in the stratosphere by scavenging active chlorine radicals ($\\mathrm{Cl^\\bullet + CH_4 \\to HCl + ^\\bullet CH_3}$)."
  },
  {
    id: 60,
    set: 2,
    subject: "Chemistry",
    question: "$\\mathrm{ADP}$ and $\\mathrm{ATP}$ differ in the number of:",
    options: [
      "phosphate units",
      "ribose units",
      "adenine base",
      "nitrogen atom"
    ],
    answer: 0,
    solution: "Adenosine Diphosphate ($\\mathrm{ADP}$) contains two phosphate groups, whereas Adenosine Triphosphate ($\\mathrm{ATP}$) contains three phosphate groups; both contain identical adenine and ribose moieties."
  },

  // ==========================================================================
  // PART III: ENGLISH (Questions 61 - 90)
  // ==========================================================================
  // Reading Comprehension (Q1 to Q5 / Global IDs 61-65)
  {
    id: 61,
    set: 2,
    subject: "English",
    section: "Reading Comprehension",
    passage: "\"Science cannot reduce the magic of a sunset to arithmetic nor can it express friendship with a formula,\" observed the eminent medical researcher Dr. Louis Orr. He added, \"Also beyond science's mastery of nature are love and laughter, pain and loneliness, and insights into truth and beauty.\" This distancing of science from the human condition perhaps explains why most foreign tourists visiting Britain flock predictably to see the hallowed homes of playwrights, writers, and poets, but choose to ignore the habitations where its eminent scientists lived and worked.",
    question: "Why is it that science cannot express friendship with a formula?",
    options: [
      "Science and friendship cannot co-exist",
      "It is an abstract term which cannot be grappled by science",
      "Friendship is beyond science's mastery",
      "Friendship is unknown to scientists"
    ],
    answer: 1,
    solution: "Friendship is an abstract, subjective human emotional bond that cannot be quantified, measured, or formulated through arithmetic principles."
  },
  {
    id: 62,
    set: 2,
    subject: "English",
    section: "Reading Comprehension",
    passage: "\"Science cannot reduce the magic of a sunset to arithmetic nor can it express friendship with a formula,\" observed the eminent medical researcher Dr. Louis Orr. He added, \"Also beyond science's mastery of nature are love and laughter, pain and loneliness, and insights into truth and beauty.\" This distancing of science from the human condition perhaps explains why most foreign tourists visiting Britain flock predictably to see the hallowed homes of playwrights, writers, and poets, but choose to ignore the habitations where its eminent scientists lived and worked.",
    question: "The word \"magic\" refers to:",
    options: [
      "evening dusk",
      "the sunrise",
      "solar and lunar eclipse",
      "setting of the sun with all its beauty"
    ],
    answer: 3,
    solution: "In the context of \"magic of a sunset,\" the word metaphorically highlights the enchanting aesthetic spectacle and sublime beauty of the setting sun."
  },
  {
    id: 63,
    set: 2,
    subject: "English",
    section: "Reading Comprehension",
    passage: "\"Science cannot reduce the magic of a sunset to arithmetic nor can it express friendship with a formula,\" observed the eminent medical researcher Dr. Louis Orr. He added, \"Also beyond science's mastery of nature are love and laughter, pain and loneliness, and insights into truth and beauty.\" This distancing of science from the human condition perhaps explains why most foreign tourists visiting Britain flock predictably to see the hallowed homes of playwrights, writers, and poets, but choose to ignore the habitations where its eminent scientists lived and worked.",
    question: "Which of the following are beyond science's reach according to the passage?",
    options: [
      "love and laughter, pain and loneliness",
      "derivation of a formula",
      "complexity of time and tide",
      "work of the mind"
    ],
    answer: 0,
    solution: "Dr. Louis Orr states verbatim: \"Also beyond science's mastery of nature are love and laughter, pain and loneliness...\""
  },
  {
    id: 64,
    set: 2,
    subject: "English",
    section: "Reading Comprehension",
    passage: "\"Science cannot reduce the magic of a sunset to arithmetic nor can it express friendship with a formula,\" observed the eminent medical researcher Dr. Louis Orr. He added, \"Also beyond science's mastery of nature are love and laughter, pain and loneliness, and insights into truth and beauty.\" This distancing of science from the human condition perhaps explains why most foreign tourists visiting Britain flock predictably to see the hallowed homes of playwrights, writers, and poets, but choose to ignore the habitations where its eminent scientists lived and worked.",
    question: "The verb \"flock\" refers to:",
    options: [
      "tourists in Britain",
      "local people",
      "large number of foreign tourists visiting homes of playwrights, writers, and poets",
      "Indian tourists"
    ],
    answer: 2,
    solution: "To flock means to gather or travel in large numbers, used specifically to describe crowds of tourists visiting the homes of renowned writers and poets."
  },
  {
    id: 65,
    set: 2,
    subject: "English",
    section: "Reading Comprehension",
    passage: "\"Science cannot reduce the magic of a sunset to arithmetic nor can it express friendship with a formula,\" observed the eminent medical researcher Dr. Louis Orr. He added, \"Also beyond science's mastery of nature are love and laughter, pain and loneliness, and insights into truth and beauty.\" This distancing of science from the human condition perhaps explains why most foreign tourists visiting Britain flock predictably to see the hallowed homes of playwrights, writers, and poets, but choose to ignore the habitations where its eminent scientists lived and worked.",
    question: "Why according to the author do tourists prefer to visit hallowed homes of playwrights, writers, and poets rather than visiting the habitation of eminent scientists?",
    options: [
      "The houses of playwrights and writers are well-decorated and are full of splendour",
      "Science cannot explain human emotions. Hence people have a soft corner for those who produce a splendid display of emotions in their work",
      "Scientists are loathsome",
      "Houses of scientists are untidy and not well-preserved"
    ],
    answer: 1,
    solution: "The passage notes that science distances itself from human emotions, while literature explores and displays the emotional condition of humanity."
  },

  // Vocabulary: Synonyms (Q6 to Q10 / Global IDs 66-70)
  {
    id: 66,
    set: 2,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "OBNOXIOUS",
    options: ["depressing", "disgusting", "arrogant", "filthy"],
    answer: 1,
    solution: "Obnoxious describes something repulsive, extremely offensive, or disgusting."
  },
  {
    id: 67,
    set: 2,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "COVENANT",
    options: ["case", "coupon", "contract", "settlement"],
    answer: 2,
    solution: "A covenant is a formal, solemn, and legally binding pledge or contract."
  },
  {
    id: 68,
    set: 2,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "DEFERENCE",
    options: ["indifference", "sympathy", "respect", "flattery"],
    answer: 2,
    solution: "Deference means polite submission and courteous regard shown toward another (respect)."
  },
  {
    id: 69,
    set: 2,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "ABROGATE",
    options: ["repeal", "destroy", "delay", "dismiss"],
    answer: 0,
    solution: "To abrogate a law, rule, or treaty means to officially annul or repeal it."
  },
  {
    id: 70,
    set: 2,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "INTREPID",
    options: ["ambitious", "determined", "talkative", "fearless"],
    answer: 3,
    solution: "Intrepid describes a person who is dauntless, adventurous, and completely fearless."
  },

  // Grammar & Usage (Q11 to Q15 / Global IDs 71-75)
  {
    id: 71,
    set: 2,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "The police sprayed teargas ________ on the protesters.",
    options: ["indirectly", "intensively", "indifferently", "indiscriminately"],
    answer: 3,
    solution: "Indiscriminately means done at random and without distinction, suited for crowd-dispersal operations."
  },
  {
    id: 72,
    set: 2,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "We are happy to ________ the receipt of your order No. 1 dated...",
    options: ["admit", "accept", "acknowledge", "respond"],
    answer: 2,
    solution: "In professional correspondence, the established formal phrase is to acknowledge the receipt of goods or communications."
  },
  {
    id: 73,
    set: 2,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "All jobs are respectable ________ of their nature.",
    options: ["irrelevant", "immaterial", "irresponsible", "irrespective"],
    answer: 3,
    solution: "The preposition of forms the established compound prepositional phrase irrespective of (meaning regardless of)."
  },
  {
    id: 74,
    set: 2,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "Nadheeka was musing ________ memories of the past.",
    options: ["over", "about", "on", "from"],
    answer: 0,
    solution: "The verb muse standardly collocates with over when referring to reflective or contemplative thought (musing over memories)."
  },
  {
    id: 75,
    set: 2,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "The lame boy tried to climb up the staircase without ________ help.",
    options: ["little", "any", "some", "many"],
    answer: 1,
    solution: "Following prepositions with negative import such as without, the non-assertive determiner any is grammatically required."
  },

  // Vocabulary: Antonyms (Q16 to Q20 / Global IDs 76-80)
  {
    id: 76,
    set: 2,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "OSTRACISE",
    options: ["amuse", "welcome", "entertain", "host"],
    answer: 1,
    solution: "Ostracise means to banish, shun, or exclude from a society; its direct opposite is to welcome."
  },
  {
    id: 77,
    set: 2,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "DENSE",
    options: ["scarce", "slim", "sparse", "lean"],
    answer: 2,
    solution: "Dense means crowded and tightly packed; sparse means thinly scattered or dispersed."
  },
  {
    id: 78,
    set: 2,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "FETTER",
    options: ["restore", "liberate", "exonerate", "distract"],
    answer: 1,
    solution: "To fetter means to bind in chains or restrict freedom; the antonym is to liberate (set free)."
  },
  {
    id: 79,
    set: 2,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "HARMONY",
    options: ["strife", "annoyance", "cruelty", "mischief"],
    answer: 0,
    solution: "Harmony denotes peaceful agreement and unity; its opposite is strife (conflict, friction, discord)."
  },
  {
    id: 80,
    set: 2,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "MYTH",
    options: ["truth", "fact", "falsehood", "story"],
    answer: 1,
    solution: "A myth is an unverified traditional narrative or fiction; its direct concrete opposite is a verified fact."
  },

  // Idioms and Phrases (Q21 to Q25 / Global IDs 81-85)
  {
    id: 81,
    set: 2,
    subject: "English",
    section: "Idioms & Phrases",
    question: "under a cloud",
    options: [
      "experiencing cloudy weather",
      "enjoying favourable luck",
      "under suspicion",
      "under observation"
    ],
    answer: 2,
    solution: "The idiom under a cloud means to be viewed with distrust or held under suspicion."
  },
  {
    id: 82,
    set: 2,
    subject: "English",
    section: "Idioms & Phrases",
    question: "face the music",
    options: [
      "get finished",
      "get reprimanded",
      "feel sorry",
      "listen to the music"
    ],
    answer: 1,
    solution: "To face the music means to accept the unpleasant consequences or criticism of one's actions (to get reprimanded)."
  },
  {
    id: 83,
    set: 2,
    subject: "English",
    section: "Idioms & Phrases",
    question: "all at sea",
    options: ["happy", "sad", "puzzled", "triumphant"],
    answer: 2,
    solution: "The idiom all at sea describes a state of complete confusion, disorientation, or being puzzled."
  },
  {
    id: 84,
    set: 2,
    subject: "English",
    section: "Idioms & Phrases",
    question: "The story does not hold water.",
    options: [
      "does not deserve appreciation",
      "does not fulfill the requirements",
      "cannot be believed",
      "cannot be valued"
    ],
    answer: 2,
    solution: "If an explanation does not hold water, it lacks logical validity and therefore cannot be believed."
  },
  {
    id: 85,
    set: 2,
    subject: "English",
    section: "Idioms & Phrases",
    question: "His statement is an out-and-out lie.",
    options: ["totally", "simply", "merely", "slightly"],
    answer: 0,
    solution: "The expression out-and-out functions as an intensifier meaning complete, absolute, or totally."
  },

  // Vocabulary: Word Groups (Q26 to Q30 / Global IDs 86-90)
  {
    id: 86,
    set: 2,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "hate, detest, loathe",
    options: ["like", "abhor", "admire", "disagree"],
    answer: 1,
    solution: "Abhor means to hate or loathe intensely, sharing the same semantic field as hate, detest, and loathe."
  },
  {
    id: 87,
    set: 2,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "decorate, beautify, adorn",
    options: ["smear", "embellish", "simplify", "remove"],
    answer: 1,
    solution: "Embellish means to enhance the appearance of something by adding ornament, synonymous with decorate and adorn."
  },
  {
    id: 88,
    set: 2,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "support, strengthen, reinforce",
    options: ["attack", "bolster", "ignore", "push"],
    answer: 1,
    solution: "Bolster means to prop up, support, or fortify, aligning with support, strengthen, and reinforce."
  },
  {
    id: 89,
    set: 2,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "reduce, shrink, lessen",
    options: ["diminish", "increase", "stretch", "magnify"],
    answer: 0,
    solution: "Diminish means to make or become smaller or less, matching reduce, shrink, and lessen."
  },
  {
    id: 90,
    set: 2,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "confuse, puzzle, baffle",
    options: ["perplex", "clarify", "guide", "correct"],
    answer: 0,
    solution: "Perplex means to complicate or make someone feel baffled, matching confuse and puzzle."
  }
];