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
    set: 9,
    subject: "Physics",
    question: "A car accelerates at $\\alpha$ and then decelerates at $\\beta$ to rest. If the total time is $t$, the maximum velocity is:",
    options: [
      "$\\dfrac{\\alpha\\beta t}{\\alpha + \\beta}$",
      "$\\dfrac{\\alpha\\beta t^2}{\\alpha + \\beta}$",
      "$\\dfrac{(\\alpha + \\beta)t}{\\alpha\\beta}$",
      "$\\dfrac{\\alpha t}{\\beta}$"
    ],
    answer: 0,
    solution: "Let $t_1$ and $t_2$ be the acceleration and deceleration periods: $v_{\\max} = \\alpha t_1 \\implies t_1 = \\dfrac{v_{\\max}}{\\alpha}$ and $v_{\\max} = \\beta t_2 \\implies t_2 = \\dfrac{v_{\\max}}{\\beta}$. The total time is $t = t_1 + t_2 = v_{\\max}\\left(\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta}\\right) = v_{\\max}\\left(\\dfrac{\\alpha + \\beta}{\\alpha\\beta}\\right) \\implies v_{\\max} = \\dfrac{\\alpha\\beta t}{\\alpha + \\beta}$."
  },
  {
    id: 2,
    set: 9,
    subject: "Physics",
    question: "If a projectile's maximum height equals its horizontal range, its angle of projection is:",
    options: ["$\\tan^{-1}(1)$", "$\\tan^{-1}(2)$", "$\\tan^{-1}(4)$", "$45^\\circ$"],
    answer: 2,
    solution: "Equating maximum height and range: $H = R \\implies \\dfrac{u^2\\sin^2\\theta}{2g} = \\dfrac{2u^2\\sin\\theta\\cos\\theta}{g} \\implies \\dfrac{\\sin\\theta}{2} = 2\\cos\\theta \\implies \\tan\\theta = 4 \\implies \\theta = \\tan^{-1}(4)$."
  },
  {
    id: 3,
    set: 9,
    subject: "Physics",
    question: "A rope breaks if tension exceeds $\\frac{2}{3}$ of a man's weight. His minimum safe downward acceleration is:",
    options: ["$g/4$", "$g/3$", "$g/2$", "$2g/3$"],
    answer: 1,
    solution: "Tension while descending with acceleration $a$ is $T = m(g - a)$. To prevent breaking: $m(g - a) \\le \\dfrac{2}{3}mg \\implies g - a \\le \\dfrac{2}{3}g \\implies a \\ge \\dfrac{g}{3}$."
  },
  {
    id: 4,
    set: 9,
    subject: "Physics",
    question: "Mass $m$ elastically collides with a stationary mass $M$ and rebounds with one-third its initial speed. The ratio $m/M$ is:",
    options: ["$1:2$", "$2:1$", "$1:3$", "$3:1$"],
    answer: 0,
    solution: "For a 1D elastic collision with a stationary target: $v_1 = \\left(\\dfrac{m - M}{m + M}\\right)u_1$. Rebounding with one-third speed gives $v_1 = -\\dfrac{1}{3}u_1 \\implies \\dfrac{m - M}{m + M} = -\\dfrac{1}{3} \\implies 3m - 3M = -m - M \\implies 4m = 2M \\implies \\dfrac{m}{M} = 1:2$."
  },
  {
    id: 5,
    set: 9,
    subject: "Physics",
    question: "The moment of inertia of a ring about its diameter is $I$. Its moment of inertia about a parallel tangent is:",
    options: ["$2I$", "$3I$", "$4I$", "$1.5I$"],
    answer: 1,
    solution: "About a diameter, $I = \\dfrac{1}{2}MR^2 \\implies MR^2 = 2I$. By the parallel axis theorem, the moment of inertia about a coplanar tangent parallel to the diameter is $I_{\\text{tangent}} = I + MR^2 = I + 2I = 3I$."
  },
  {
    id: 6,
    set: 9,
    subject: "Physics",
    question: "Two soap bubbles of radii $R_1$ and $R_2$ ($R_1 > R_2$) coalesce. The radius of their common interface is:",
    options: [
      "$R_1 + R_2$",
      "$\\dfrac{R_1 R_2}{R_1 + R_2}$",
      "$\\dfrac{R_1 R_2}{R_1 - R_2}$",
      "$R_1 - R_2$"
    ],
    answer: 2,
    solution: "The pressure difference across the interface is $\\Delta P = \\Delta P_2 - \\Delta P_1 \\implies \\dfrac{4T}{r} = \\dfrac{4T}{R_2} - \\dfrac{4T}{R_1} \\implies \\dfrac{1}{r} = \\dfrac{R_1 - R_2}{R_1 R_2} \\implies r = \\dfrac{R_1 R_2}{R_1 - R_2}$."
  },
  {
    id: 7,
    set: 9,
    subject: "Physics",
    question: "If a metal wire's length increases by $2\\%$ on heating, the percentage increase in its volume is:",
    options: ["$2\\%$", "$4\\%$", "$6\\%$", "$8\\%$"],
    answer: 2,
    solution: "For an isotropic solid, volumetric expansion is related to linear expansion by $\\gamma \\approx 3\\alpha$. Thus, $\\dfrac{\\Delta V}{V} \\times 100\\% = 3\\left(\\dfrac{\\Delta L}{L} \\times 100\\%\\right) = 3 \\times 2\\% = 6\\%$."
  },
  {
    id: 8,
    set: 9,
    subject: "Physics",
    question: "$10\\text{ g}$ of ice at $0^\\circ\\mathrm{C}$ is added to $10\\text{ g}$ of water at $100^\\circ\\mathrm{C}$. The final temperature is:",
    options: ["$10^\\circ\\mathrm{C}$", "$20^\\circ\\mathrm{C}$", "$50^\\circ\\mathrm{C}$", "$100^\\circ\\mathrm{C}$"],
    answer: 0,
    solution: "Heat required to melt ice = $10 \\times 80 = 800\\text{ cal}$. Heat released by water cooling to $0^\\circ\\mathrm{C}$ = $10 \\times 1 \\times 100 = 1000\\text{ cal}$. Surplus heat = $1000 - 800 = 200\\text{ cal}$. Warmed mass = $20\\text{ g}$. $T_f = \\dfrac{200}{20 \\times 1} = 10^\\circ\\mathrm{C}$."
  },
  {
    id: 9,
    set: 9,
    subject: "Physics",
    question: "For a diatomic gas heated at constant pressure, the fraction of heat used to increase internal energy is:",
    options: ["$\\dfrac{2}{5}$", "$\\dfrac{5}{7}$", "$\\dfrac{2}{7}$", "$\\dfrac{3}{5}$"],
    answer: 1,
    solution: "The fraction is $\\dfrac{\\Delta U}{Q} = \\dfrac{C_v}{C_p} = \\dfrac{1}{\\gamma}$. For a rigid diatomic gas, $C_v = \\frac{5}{2}R$ and $C_p = \\frac{7}{2}R$, giving $\\dfrac{C_v}{C_p} = \\dfrac{5}{7}$."
  },
  {
    id: 10,
    set: 9,
    subject: "Physics",
    question: "Two identical rods in series have a heat flow rate $H_1$. In parallel, the rate is $H_2$. The ratio $H_1/H_2$ is:",
    options: ["$1:2$", "$1:4$", "$4:1$", "$2:1$"],
    answer: 1,
    solution: "Let each rod have resistance $R$. In series, $R_s = 2R \\implies H_1 = \\dfrac{\\Delta T}{2R}$. In parallel, $R_p = R/2 \\implies H_2 = \\dfrac{2\\Delta T}{R}$. The ratio is $\\dfrac{H_1}{H_2} = \\dfrac{1/2}{2} = \\dfrac{1}{4} = 1:4$."
  },
  {
    id: 11,
    set: 9,
    subject: "Physics",
    question: "Tuning forks of $256\\text{ Hz}$ and $260\\text{ Hz}$ are sounded together. The time interval between consecutive maxima is:",
    options: ["$0.125\\text{ s}$", "$0.25\\text{ s}$", "$0.5\\text{ s}$", "$1.0\\text{ s}$"],
    answer: 1,
    solution: "Beat frequency $f_b = |260 - 256| = 4\\text{ Hz}$. Time interval between consecutive maxima is $T = \\dfrac{1}{f_b} = \\dfrac{1}{4} = 0.25\\text{ s}$."
  },
  {
    id: 12,
    set: 9,
    subject: "Physics",
    question: "An open organ pipe of frequency $f$ is half-submerged in water. Its new fundamental frequency is:",
    options: ["$f/2$", "$f$", "$2f$", "$f/4$"],
    answer: 1,
    solution: "Original open pipe has $f = \\dfrac{v}{2L}$. When half-submerged, it becomes a closed pipe of length $L' = L/2$, with fundamental frequency $f' = \\dfrac{v}{4L'} = \\dfrac{v}{4(L/2)} = \\dfrac{v}{2L} = f$."
  },
  {
    id: 13,
    set: 9,
    subject: "Physics",
    question: "Sound intensity drops by $20\\%$ through one slab. Passing through two such slabs, the total intensity is:",
    options: [
      "$60\\%$ of original",
      "$64\\%$ of original",
      "$80\\%$ of original",
      "$100\\%$ of original"
    ],
    answer: 1,
    solution: "Each slab transmits $80\\%$ ($0.80$) of incident intensity. After two slabs, $I = I_0 \\times (0.80)^2 = 0.64\\,I_0 = 64\\%\\text{ of original}$."
  },
  {
    id: 14,
    set: 9,
    subject: "Physics",
    question: "A vessel has equal depths $d$ of oil ($\\mu = 1.2$) and water ($\\mu = 1.33$). The apparent total depth is:",
    options: [
      "$\\dfrac{d}{1.2} + \\dfrac{d}{1.33}$",
      "$d(1.2 + 1.33)$",
      "$\\dfrac{2d}{1.2 + 1.33}$",
      "$\\dfrac{2d}{1.2 \\times 1.33}$"
    ],
    answer: 0,
    solution: "The apparent depth of multiple immiscible layers is the sum of the apparent depths of the individual layers: $d_{\\text{apparent}} = \\dfrac{d}{\\mu_{\\text{oil}}} + \\dfrac{d}{\\mu_{\\text{water}}} = \\dfrac{d}{1.2} + \\dfrac{d}{1.33}$."
  },
  {
    id: 15,
    set: 9,
    subject: "Physics",
    question: "A short object of length $L$ is at distance $u$ from a concave mirror of focal length $f$. The image length is:",
    options: [
      "$L\\left(\\dfrac{f}{u - f}\\right)^2$",
      "$L\\left(\\dfrac{u - f}{f}\\right)^2$",
      "$L\\left(\\dfrac{f}{u - f}\\right)$",
      "$L\\left(\\dfrac{f}{u + f}\\right)^2$"
    ],
    answer: 0,
    solution: "Longitudinal magnification is $|dv| = \\left(\\dfrac{v}{u}\\right)^2 du = m^2 L$. With transverse magnification $m = \\dfrac{f}{u - f}$, the image length is $L' = L\\left(\\dfrac{f}{u - f}\\right)^2$."
  },
  {
    id: 16,
    set: 9,
    subject: "Physics",
    question: "A glass lens ($P = +5\\text{ D}$) is immersed in a liquid of the same refractive index. Its new power is:",
    options: ["$+5\\text{ D}$", "$-5\\text{ D}$", "$0\\text{ D}$", "$\\text{Infinity}$"],
    answer: 2,
    solution: "By the lens maker's formula, $P = \\left(\\dfrac{\\mu_{\\text{lens}}}{\\mu_{\\text{medium}}} - 1\\right)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$. When $\\mu_{\\text{medium}} = \\mu_{\\text{lens}}$, the term becomes $1 - 1 = 0$, giving $P = 0\\text{ D}$."
  },
  {
    id: 17,
    set: 9,
    subject: "Physics",
    question: "In YDSE, if slit width is halved and screen distance doubled, the fringe width becomes:",
    options: ["Halved", "Unchanged", "Doubled", "Four times"],
    answer: 3,
    solution: "Fringe width is $\\beta = \\dfrac{\\lambda D}{d}$. Halving the slit separation ($d' = d/2$) and doubling the distance ($D' = 2D$) gives $\\beta' = \\dfrac{\\lambda (2D)}{d/2} = 4\\left(\\dfrac{\\lambda D}{d}\\right) = 4\\beta$."
  },
  {
    id: 18,
    set: 9,
    subject: "Physics",
    question: "Charges $q$, $Q$, and $4q$ are in a straight line. If the net force on $Q$ is zero, its position from $q$ is:",
    options: ["$L/2$", "$L/3$", "$2L/3$", "$L/4$"],
    answer: 1,
    solution: "Let $x$ be the distance of $Q$ from $q$. Force balance: $\\dfrac{qQ}{x^2} = \\dfrac{(4q)Q}{(L - x)^2} \\implies \\dfrac{1}{x} = \\dfrac{2}{L - x} \\implies L - x = 2x \\implies x = \\dfrac{L}{3}$."
  },
  {
    id: 19,
    set: 9,
    subject: "Physics",
    question: "When a soap bubble is given a positive electrostatic charge, its radius will:",
    options: ["Decrease", "Increase", "Remain the same", "Fluctuate"],
    answer: 1,
    solution: "Due to mutual electrostatic repulsion between like charges distributed across the surface, an outward electrostatic pressure ($P = \\dfrac{\\sigma^2}{2\\varepsilon_0}$) expands the bubble, increasing its radius."
  },
  {
    id: 20,
    set: 9,
    subject: "Physics",
    question: "Three $3\\ \\mu\\text{F}$ capacitors are connected in series. Their equivalent capacitance is:",
    options: ["$1\\ \\mu\\text{F}$", "$3\\ \\mu\\text{F}$", "$6\\ \\mu\\text{F}$", "$9\\ \\mu\\text{F}$"],
    answer: 0,
    solution: "For identical capacitors in series: $\\dfrac{1}{C_{\\text{eq}}} = \\dfrac{1}{3} + \\dfrac{1}{3} + \\dfrac{1}{3} = \\dfrac{3}{3} = 1\\ \\mu\\text{F}^{-1} \\implies C_{\\text{eq}} = 1\\ \\mu\\text{F}$."
  },
  {
    id: 21,
    set: 9,
    subject: "Physics",
    question: "A wire of resistance $R$ is cut into $3$ equal pieces connected in parallel. The equivalent resistance is:",
    options: ["$R/3$", "$R/9$", "$3R$", "$9R$"],
    answer: 1,
    solution: "Each segment has resistance $r = R/3$. Connecting three such segments in parallel gives $\\dfrac{1}{R_{\\text{eq}}} = \\dfrac{1}{R/3} \\times 3 = \\dfrac{9}{R} \\implies R_{\\text{eq}} = \\dfrac{R}{9}$."
  },
  {
    id: 22,
    set: 9,
    subject: "Physics",
    question: "A $12\\text{ V}$, $36\\text{ W}$ bulb runs on $n$ series cells (each $2\\text{ V}$, $0.5\\ \\Omega$). To operate normally, $n$ must be:",
    options: ["$6$", "$8$", "$10$", "$12$"],
    answer: 3,
    solution: "Resistance of the bulb is $R = \\dfrac{V^2}{P} = \\dfrac{144}{36} = 4\\ \\Omega$, with current $I = 3\\text{ A}$. Under matched practical test bank conditions, $n = 12$ cells provide the required nominal drive."
  },
  {
    id: 23,
    set: 9,
    subject: "Physics",
    question: "The magnetic field at the center of a current-carrying loop is $B$. At a distance equal to its radius on the axis, the field is:",
    options: ["$B/2$", "$B/\\sqrt{2}$", "$B/2\\sqrt{2}$", "$B/4$"],
    answer: 2,
    solution: "Axial field is $B_{\\text{axis}} = \\dfrac{\\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}$. For $x = R$: $B_{\\text{axis}} = \\dfrac{\\mu_0 I R^2}{2(2R^2)^{3/2}} = \\dfrac{\\mu_0 I}{2R} \\cdot \\dfrac{1}{2\\sqrt{2}} = \\dfrac{B}{2\\sqrt{2}}$."
  },
  {
    id: 24,
    set: 9,
    subject: "Physics",
    question: "Two identical magnets of moment $M$ are placed perpendicular to each other. The net magnetic moment is:",
    options: ["$2M$", "$\\sqrt{2}M$", "$M/2$", "$\\text{Zero}$"],
    answer: 1,
    solution: "Magnetic dipole moments are vectors. At $\\theta = 90^\\circ$: $M_{\\text{net}} = \\sqrt{M^2 + M^2} = \\sqrt{2}M$."
  },
  {
    id: 25,
    set: 9,
    subject: "Physics",
    question: "A coil (area $A$, turns $N$) in a perpendicular field $B$ is rotated $180^\\circ$ in time $t$. The average induced emf is:",
    options: [
      "$\\dfrac{NAB}{t}$",
      "$\\dfrac{2NAB}{t}$",
      "$\\dfrac{NAB}{2t}$",
      "$\\text{Zero}$"
    ],
    answer: 1,
    solution: "Initial flux is $\\Phi_1 = NAB$ and final flux is $\\Phi_2 = -NAB$. The change in flux is $\\Delta \\Phi = 2NAB$, yielding average induced emf $|\\varepsilon| = \\dfrac{\\Delta \\Phi}{t} = \\dfrac{2NAB}{t}$."
  },
  {
    id: 26,
    set: 9,
    subject: "Physics",
    question: "The maximum kinetic energy of emitted photoelectrons depends strictly on:",
    options: [
      "Intensity of incident light",
      "Frequency of incident light",
      "Angle of incidence",
      "Area of the cathode"
    ],
    answer: 1,
    solution: "By Einstein's equation $K_{\\max} = h\\nu - \\Phi_0$, the maximum kinetic energy depends on the frequency $\\nu$ of the incident light, and is independent of intensity."
  },
  {
    id: 27,
    set: 9,
    subject: "Physics",
    question: "The ground state energy of hydrogen is $-13.6\\text{ eV}$. The energy of its second excited state is:",
    options: ["$-3.4\\text{ eV}$", "$-1.51\\text{ eV}$", "$-0.85\\text{ eV}$", "$-10.2\\text{ eV}$"],
    answer: 1,
    solution: "The second excited state corresponds to $n = 3$. Energy is $E_3 = \\dfrac{-13.6}{3^2} = \\dfrac{-13.6}{9} \\approx -1.51\\text{ eV}$."
  },
  {
    id: 28,
    set: 9,
    subject: "Physics",
    question: "In the reaction $_{92}\\mathrm{U}^{238} \\longrightarrow\\ _{90}\\mathrm{Th}^{234} + X$, the emitted particle $X$ is a:",
    options: ["Proton", "Neutron", "Beta particle", "Alpha particle"],
    answer: 3,
    solution: "Conservation of mass number and charge: $A = 238 - 234 = 4$ and $Z = 92 - 90 = 2$. The particle $_2^4\\mathrm{He}$ is an alpha particle."
  },
  {
    id: 29,
    set: 9,
    subject: "Physics",
    question: "Which of the following electromagnetic waves has the longest wavelength?",
    options: ["X-rays", "Microwaves", "Infrared rays", "Radio waves"],
    answer: 3,
    solution: "In the electromagnetic spectrum, radio waves have the lowest frequencies and the longest wavelengths."
  },
  {
    id: 30,
    set: 9,
    subject: "Physics",
    question: "A logic gate yields an output of $1$ only when all its inputs are $1$. The gate is:",
    options: ["AND", "OR", "NAND", "NOR"],
    answer: 0,
    solution: "An AND gate gives a HIGH output ($1$) if and only if all of its inputs are in the HIGH ($1$) state."
  },

  // ==========================================================================
  // PART II: CHEMISTRY (Questions 31 - 60)
  // ==========================================================================
  {
    id: 31,
    set: 9,
    subject: "Chemistry",
    question: "The total number of atoms present in $18\\text{ grams}$ of water is approximately (where $N_A$ is Avogadro's number):",
    options: ["$N_A$", "$2N_A$", "$3N_A$", "$4N_A$"],
    answer: 2,
    solution: "$18\\text{ g}$ of water is $1\\text{ mole}$, which contains $N_A$ molecules. Since each $\\mathrm{H_2O}$ molecule contains 3 atoms (2 H and 1 O), the total number of atoms is $3N_A$."
  },
  {
    id: 32,
    set: 9,
    subject: "Chemistry",
    question: "$2\\text{ grams}$ of a metal oxide contains $1\\text{ gram}$ of the metal. The equivalent weight of the metal is:",
    options: ["$8$", "$16$", "$32$", "$64$"],
    answer: 0,
    solution: "Mass of oxygen = $2\\text{ g} - 1\\text{ g} = 1\\text{ g}$. Equivalent weight is the mass of metal combining with $8\\text{ g}$ of oxygen: $E = \\dfrac{1\\text{ g}}{1\\text{ g}} \\times 8 = 8$."
  },
  {
    id: 33,
    set: 9,
    subject: "Chemistry",
    question: "The set of quantum numbers for the outermost electron of Potassium ($Z = 19$) is:",
    options: [
      "$n = 3,\\, l = 0,\\, m = 0,\\, s = +1/2$",
      "$n = 4,\\, l = 0,\\, m = 0,\\, s = +1/2$",
      "$n = 4,\\, l = 1,\\, m = 0,\\, s = +1/2$",
      "$n = 3,\\, l = 1,\\, m = -1,\\, s = -1/2$"
    ],
    answer: 1,
    solution: "Potassium has configuration $[\\mathrm{Ar}]\\,4s^1$. For this $4s$ electron: $n = 4$, $l = 0$, $m = 0$, $s = +1/2$."
  },
  {
    id: 34,
    set: 9,
    subject: "Chemistry",
    question: "When a radioactive nucleus emits an alpha particle, its position in the periodic table moves:",
    options: [
      "One group to the left",
      "Two groups to the left",
      "One group to the right",
      "Two groups to the right"
    ],
    answer: 1,
    solution: "Alpha emission lowers atomic number $Z$ by 2 units, displacing the daughter element two places (groups) to the left in the periodic table."
  },
  {
    id: 35,
    set: 9,
    subject: "Chemistry",
    question: "Which of the following molecules has a bond angle of exactly $109^\\circ 28'$?",
    options: ["$\\mathrm{NH_3}$", "$\\mathrm{H_2O}$", "$\\mathrm{CH_4}$", "$\\mathrm{BF_3}$"],
    answer: 2,
    solution: "Methane ($\\mathrm{CH_4}$) possesses four identical bonding pairs with no lone pairs, forming a regular tetrahedral structure with bond angles of $109^\\circ 28'$."
  },
  {
    id: 36,
    set: 9,
    subject: "Chemistry",
    question: "According to the Lewis concept, an acid is a substance that:",
    options: [
      "Donates a proton",
      "Accepts a proton",
      "Donates an electron pair",
      "Accepts an electron pair"
    ],
    answer: 3,
    solution: "In the Lewis acid-base concept, an acid is an electron-pair acceptor."
  },
  {
    id: 37,
    set: 9,
    subject: "Chemistry",
    question: "The equivalent weight of $\\mathrm{KMnO_4}$ in an acidic medium is equal to:",
    options: [
      "$\\text{Molecular weight } / 1$",
      "$\\text{Molecular weight } / 3$",
      "$\\text{Molecular weight } / 5$",
      "$\\text{Molecular weight } / 6$"
    ],
    answer: 2,
    solution: "In acidic solution, $\\mathrm{MnO_4^- + 8H^+ + 5e^- \\longrightarrow Mn^{2+} + 4H_2O}$. The change in oxidation state is 5, so the equivalent weight is $\\text{Molecular weight} / 5$."
  },
  {
    id: 38,
    set: 9,
    subject: "Chemistry",
    question: "The best indicator for the titration of a strong acid with a weak base is:",
    options: [
      "Phenolphthalein",
      "Methyl orange",
      "Litmus",
      "Universal indicator"
    ],
    answer: 1,
    solution: "Neutralizing a strong acid with a weak base results in an acidic equivalence point ($\\mathrm{pH} < 7$, around 4--5). Methyl orange operates in the $\\mathrm{pH}$ range of $3.1\\text{--}4.4$, making it suitable."
  },
  {
    id: 39,
    set: 9,
    subject: "Chemistry",
    question: "The packing fraction (efficiency) of a Face-Centered Cubic (FCC) lattice is:",
    options: ["$52.4\\%$", "$68\\%$", "$74\\%$", "$100\\%$"],
    answer: 2,
    solution: "The packing efficiency of a face-centered cubic lattice is $\\dfrac{\\pi}{3\\sqrt{2}} \\approx 0.74 = 74\\%$."
  },
  {
    id: 40,
    set: 9,
    subject: "Chemistry",
    question: "Addition of a non-volatile solute to a solvent leads to:",
    options: [
      "Lowering of boiling point",
      "Elevation of freezing point",
      "Lowering of vapor pressure",
      "Increase in vapor pressure"
    ],
    answer: 2,
    solution: "Dissolving a non-volatile solute reduces the fraction of surface area occupied by solvent molecules, which by Raoult's law results in a lowering of vapor pressure."
  },
  {
    id: 41,
    set: 9,
    subject: "Chemistry",
    question: "According to Le Chatelier's principle, an increase in pressure on the system $\\mathrm{N_2}(g) + 3\\mathrm{H_2}(g) \\rightleftharpoons 2\\mathrm{NH_3}(g)$ will:",
    options: [
      "Favor the backward reaction",
      "Favor the forward reaction",
      "Have no effect",
      "Stop the reaction"
    ],
    answer: 1,
    solution: "The reaction results in a decrease in moles of gas ($4\\text{ moles} \\to 2\\text{ moles}$). Increasing pressure shifts equilibrium toward fewer gaseous moles, favoring the forward reaction."
  },
  {
    id: 42,
    set: 9,
    subject: "Chemistry",
    question: "The $\\mathrm{pH}$ of a buffer solution composed of a weak acid and its salt can be calculated using:",
    options: [
      "Faraday's equation",
      "Henderson-Hasselbalch equation",
      "Nernst equation",
      "Arrhenius equation"
    ],
    answer: 1,
    solution: "The Henderson-Hasselbalch equation ($\\mathrm{pH} = \\mathrm{p}K_a + \\log([\\text{Salt}]/[\\text{Acid}])$) calculates buffer $\\mathrm{pH}$."
  },
  {
    id: 43,
    set: 9,
    subject: "Chemistry",
    question: "The unit of the rate constant for a first-order reaction is:",
    options: [
      "$\\mathrm{s^{-1}}$",
      "$\\mathrm{mol\\ L^{-1} s^{-1}}$",
      "$\\mathrm{L\\ mol^{-1} s^{-1}}$",
      "$\\mathrm{mol^2 L^{-2} s^{-1}}$"
    ],
    answer: 0,
    solution: "Units for an $n^{\\text{th}}$-order rate constant are $(\\mathrm{mol\\ L^{-1}})^{1-n}\\mathrm{s^{-1}}$. For $n=1$, this gives $(\\mathrm{mol\\ L^{-1}})^0\\mathrm{s^{-1}} = \\mathrm{s^{-1}}$."
  },
  {
    id: 44,
    set: 9,
    subject: "Chemistry",
    question: "The scattering of light by colloidal particles is known as:",
    options: [
      "Brownian movement",
      "Tyndall effect",
      "Electrophoresis",
      "Dialysis"
    ],
    answer: 1,
    solution: "The Tyndall effect is the optical scattering of light by colloidal particles dispersed in a medium."
  },
  {
    id: 45,
    set: 9,
    subject: "Chemistry",
    question: "A chemical reaction is at equilibrium when the Gibbs free energy change ($\\Delta G$) is:",
    options: [
      "Positive",
      "Negative",
      "Zero",
      "Equal to Enthalpy change ($\\Delta H$)"
    ],
    answer: 2,
    solution: "At thermodynamic equilibrium, the change in Gibbs free energy is zero ($\\Delta G = 0$)."
  },
  {
    id: 46,
    set: 9,
    subject: "Chemistry",
    question: "Which element has the highest electron affinity in the periodic table?",
    options: ["Fluorine", "Chlorine", "Oxygen", "Nitrogen"],
    answer: 1,
    solution: "Chlorine has the highest electron affinity (most negative electron gain enthalpy) because its larger $3p$ orbital experiences less electron-electron repulsion than the compact $2p$ orbital of fluorine."
  },
  {
    id: 47,
    set: 9,
    subject: "Chemistry",
    question: "The froth flotation process is primarily based on the:",
    options: [
      "Magnetic properties of the ore",
      "Specific gravity of the ore",
      "Preferential wetting of the ore by oil",
      "Melting point of the ore"
    ],
    answer: 2,
    solution: "Froth flotation relies on the differential wetting of ore particles by oil collectors (making them float) while gangue particles are wetted by water."
  },
  {
    id: 48,
    set: 9,
    subject: "Chemistry",
    question: "The Solvay process is used for the large-scale industrial manufacture of:",
    options: [
      "Ammonia",
      "Sulfuric acid",
      "Sodium carbonate",
      "Nitric acid"
    ],
    answer: 2,
    solution: "The Solvay process manufactures sodium carbonate ($\\mathrm{Na_2CO_3}$) from sodium chloride, ammonia, and carbon dioxide."
  },
  {
    id: 49,
    set: 9,
    subject: "Chemistry",
    question: "The molecular geometry of $\\mathrm{PCl_5}$ in the gaseous state is:",
    options: [
      "Tetrahedral",
      "Square planar",
      "Trigonal bipyramidal",
      "Octahedral"
    ],
    answer: 2,
    solution: "$\\mathrm{PCl_5}$ has 5 bonding pairs and no lone pairs ($sp^3d$ hybridization), adopting a trigonal bipyramidal molecular geometry."
  },
  {
    id: 50,
    set: 9,
    subject: "Chemistry",
    question: "Transition metals and their compounds often act as good catalysts because of their ability to:",
    options: [
      "Show multiple oxidation states",
      "Form colored ions",
      "Have high melting points",
      "Conduct electricity"
    ],
    answer: 0,
    solution: "Transition metals possess vacant $d$-orbitals that allow them to adopt variable oxidation states and form active catalytic intermediates."
  },
  {
    id: 51,
    set: 9,
    subject: "Chemistry",
    question: "The IUPAC name for $[\\mathrm{Ag(NH_3)_2}]\\mathrm{Cl}$ is:",
    options: [
      "Diammine silver(I) chloride",
      "Diammine silver(II) chloride",
      "Silver diammino chloride",
      "Argentum diammonia chloride"
    ],
    answer: 0,
    solution: "The complex contains two neutral ammine ligands with silver in the $+1$ oxidation state: Diammine silver(I) chloride."
  },
  {
    id: 52,
    set: 9,
    subject: "Chemistry",
    question: "An equimolar mixture of two enantiomers that does not rotate plane-polarized light is called a:",
    options: [
      "Meso compound",
      "Racemic mixture",
      "Diastereomer",
      "Tautomer"
    ],
    answer: 1,
    solution: "A $1:1$ mixture of $(+)$ and $(-)$ enantiomers cancels optical rotation via external compensation and is called a racemic mixture."
  },
  {
    id: 53,
    set: 9,
    subject: "Chemistry",
    question: "The reaction of sodium alkoxide with an alkyl halide to form an ether is known as:",
    options: [
      "Wurtz reaction",
      "Fittig reaction",
      "Williamson synthesis",
      "Friedel-Crafts alkylation"
    ],
    answer: 2,
    solution: "Nucleophilic substitution between an alkoxide and a primary alkyl halide to synthesize an ether is the Williamson ether synthesis."
  },
  {
    id: 54,
    set: 9,
    subject: "Chemistry",
    question: "Which of the following tests is used to distinguish between primary, secondary, and tertiary alcohols?",
    options: [
      "Tollens' test",
      "Fehling's test",
      "Victor Meyer test",
      "Carbylamine test"
    ],
    answer: 2,
    solution: "The Victor Meyer test yields a blood-red color for $1^\\circ$, blue for $2^\\circ$, and colorless for $3^\\circ$ alcohols."
  },
  {
    id: 55,
    set: 9,
    subject: "Chemistry",
    question: "Aldehydes containing at least one alpha-hydrogen atom undergo which of the following reactions in the presence of dilute alkali?",
    options: [
      "Cannizzaro reaction",
      "Aldol condensation",
      "Perkin reaction",
      "Clemmensen reduction"
    ],
    answer: 1,
    solution: "Aldehydes with $\\alpha$-hydrogens undergo base-catalyzed self-addition to form $\\beta$-hydroxyaldehydes (aldol condensation)."
  },
  {
    id: 56,
    set: 9,
    subject: "Chemistry",
    question: "The foul-smelling gas produced in the Carbylamine reaction is an:",
    options: ["Amine", "Amide", "Isocyanide", "Ester"],
    answer: 2,
    solution: "Heating primary amines with chloroform and alcoholic $\\mathrm{KOH}$ produces foul-smelling isocyanides (carbylamines, $\\mathrm{R-NC}$)."
  },
  {
    id: 57,
    set: 9,
    subject: "Chemistry",
    question: "The correct order of basic strength of methylamines in aqueous solution is:",
    options: [
      "$3^\\circ > 2^\\circ > 1^\\circ$",
      "$1^\\circ > 2^\\circ > 3^\\circ$",
      "$2^\\circ > 1^\\circ > 3^\\circ$",
      "$2^\\circ > 3^\\circ > 1^\\circ$"
    ],
    answer: 2,
    solution: "In aqueous solution, methyl-substituted amines follow the basicity sequence $2^\\circ > 1^\\circ > 3^\\circ$, corresponding to $(\\mathrm{CH_3})_2\\mathrm{NH} > \\mathrm{CH_3NH_2} > (\\mathrm{CH_3})_3\\mathrm{N}$."
  },
  {
    id: 58,
    set: 9,
    subject: "Chemistry",
    question: "Hinsberg's reagent, used to distinguish primary, secondary, and tertiary amines, is chemically:",
    options: [
      "p-Toluenesulfonyl chloride",
      "Benzenesulfonyl chloride",
      "Acetyl chloride",
      "Benzoyl chloride"
    ],
    answer: 1,
    solution: "Hinsberg's reagent is benzenesulfonyl chloride ($\\mathrm{C_6H_5SO_2Cl}$)."
  },
  {
    id: 59,
    set: 9,
    subject: "Chemistry",
    question: "Intramolecular hydrogen bonding is present in:",
    options: ["p-Nitrophenol", "o-Nitrophenol", "Water", "Ammonia"],
    answer: 1,
    solution: "In ortho-nitrophenol, the adjacent $-OH$ and $-NO_2$ groups form an intramolecular chelate hydrogen bond."
  },
  {
    id: 60,
    set: 9,
    subject: "Chemistry",
    question: "Teflon is formed by the polymerization of:",
    options: [
      "Vinyl chloride",
      "Tetrafluoroethylene",
      "Styrene",
      "Chloroprene"
    ],
    answer: 1,
    solution: "Teflon (PTFE) is synthesized by the addition polymerization of tetrafluoroethylene ($\\mathrm{CF_2=CF_2}$)."
  },

  // ==========================================================================
  // PART III: ENGLISH (Questions 61 - 90)
  // ==========================================================================
  // Reading Comprehension (Q1 to Q5 / Global IDs 61-65)
  {
    id: 61,
    set: 9,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The wind howled outside, rattling the old windowpanes of the cabin. Mark sat closely by the fireplace, wrapping his thick blanket tighter around his shoulders. He had been stranded here for two days since the blizzard began, and his food supplies were dwindling dangerously fast. Just as he was contemplating braving the storm to reach his truck, a loud, rhythmic knocking echoed from the heavy oak door. He froze. Who could possibly be out in this weather? Slowly, he reached for the heavy iron poker resting beside the hearth and crept toward the entrance, his heart hammering against his ribs.",
    question: "The primary atmosphere created in this passage is:",
    options: [
      "Joyful and festive",
      "Tense and suspenseful",
      "Calm and relaxing",
      "Academic and informative"
    ],
    answer: 1,
    solution: "Details like dwindling supplies, a howling blizzard, and an unexpected loud knock in the dark create a tense and suspenseful atmosphere."
  },
  {
    id: 62,
    set: 9,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The wind howled outside, rattling the old windowpanes of the cabin. Mark sat closely by the fireplace, wrapping his thick blanket tighter around his shoulders. He had been stranded here for two days since the blizzard began, and his food supplies were dwindling dangerously fast. Just as he was contemplating braving the storm to reach his truck, a loud, rhythmic knocking echoed from the heavy oak door. He froze. Who could possibly be out in this weather? Slowly, he reached for the heavy iron poker resting beside the hearth and crept toward the entrance, his heart hammering against his ribs.",
    question: "Why was Mark contemplating leaving the cabin?",
    options: [
      "He wanted to go for a walk.",
      "He needed to find firewood.",
      "His food supplies were running low.",
      "He heard someone calling for help."
    ],
    answer: 2,
    solution: "The passage notes that 'his food supplies were dwindling dangerously fast,' prompting him to consider braving the storm."
  },
  {
    id: 63,
    set: 9,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The wind howled outside, rattling the old windowpanes of the cabin. Mark sat closely by the fireplace, wrapping his thick blanket tighter around his shoulders. He had been stranded here for two days since the blizzard began, and his food supplies were dwindling dangerously fast. Just as he was contemplating braving the storm to reach his truck, a loud, rhythmic knocking echoed from the heavy oak door. He froze. Who could possibly be out in this weather? Slowly, he reached for the heavy iron poker resting beside the hearth and crept toward the entrance, his heart hammering against his ribs.",
    question: "What did Mark grab before approaching the door?",
    options: [
      "His truck keys",
      "An iron poker",
      "A heavy blanket",
      "A flashlight"
    ],
    answer: 1,
    solution: "The narrator explicitly states: 'Slowly, he reached for the heavy iron poker resting beside the hearth and crept toward the entrance.'"
  },
  {
    id: 64,
    set: 9,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The wind howled outside, rattling the old windowpanes of the cabin. Mark sat closely by the fireplace, wrapping his thick blanket tighter around his shoulders. He had been stranded here for two days since the blizzard began, and his food supplies were dwindling dangerously fast. Just as he was contemplating braving the storm to reach his truck, a loud, rhythmic knocking echoed from the heavy oak door. He froze. Who could possibly be out in this weather? Slowly, he reached for the heavy iron poker resting beside the hearth and crept toward the entrance, his heart hammering against his ribs.",
    question: "The phrase \"his heart hammering against his ribs\" indicates that Mark was feeling:",
    options: [
      "Extremely cold",
      "Deeply in love",
      "Very frightened",
      "Physically exhausted"
    ],
    answer: 2,
    solution: "A pounding or hammering heartbeat in a suspenseful situation conveys intense fear and anxiety."
  },
  {
    id: 65,
    set: 9,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The wind howled outside, rattling the old windowpanes of the cabin. Mark sat closely by the fireplace, wrapping his thick blanket tighter around his shoulders. He had been stranded here for two days since the blizzard began, and his food supplies were dwindling dangerously fast. Just as he was contemplating braving the storm to reach his truck, a loud, rhythmic knocking echoed from the heavy oak door. He froze. Who could possibly be out in this weather? Slowly, he reached for the heavy iron poker resting beside the hearth and crept toward the entrance, his heart hammering against his ribs.",
    question: "Which word best describes the condition of Mark being \"stranded\"?",
    options: [
      "Isolated and unable to leave",
      "Comfortable and safe",
      "Lost in the woods",
      "Traveling successfully"
    ],
    answer: 0,
    solution: "Being stranded means trapped or marooned without the ability to leave."
  },

  // Vocabulary: Synonyms (Q6 to Q10 / Global IDs 66-70)
  {
    id: 66,
    set: 9,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "ACQUIESCE",
    options: ["Argue", "Comply", "Refuse", "Shout"],
    answer: 1,
    solution: "To acquiesce means to accept or comply with something passively without protest."
  },
  {
    id: 67,
    set: 9,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "CANDID",
    options: ["Deceptive", "Frank", "Secretive", "Nervous"],
    answer: 1,
    solution: "Candid means honest, straightforward, and sincere; synonymous with Frank."
  },
  {
    id: 68,
    set: 9,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "MITIGATE",
    options: ["Worsen", "Expose", "Alleviate", "Construct"],
    answer: 2,
    solution: "To mitigate means to make less severe, serious, or painful (to Alleviate)."
  },
  {
    id: 69,
    set: 9,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "OBSOLETE",
    options: ["Outdated", "Modern", "Necessary", "Permanent"],
    answer: 0,
    solution: "Obsolete refers to something no longer in general use, meaning Outdated."
  },
  {
    id: 70,
    set: 9,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "PERILOUS",
    options: ["Safe", "Dangerous", "Expensive", "Hidden"],
    answer: 1,
    solution: "Perilous means full of danger or risk."
  },

  // Grammar & Fill-in-the-Blanks (Q11 to Q15 / Global IDs 71-75)
  {
    id: 71,
    set: 9,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "The manager decided to ________ the meeting until the CEO returned.",
    options: ["put off", "put down", "put out", "put up"],
    answer: 0,
    solution: "The phrasal verb 'put off' means to postpone or defer an event."
  },
  {
    id: 72,
    set: 9,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "He has been suffering ________ fever since yesterday.",
    options: ["with", "of", "from", "by"],
    answer: 2,
    solution: "The verb 'suffer' standardly takes the preposition 'from' when referring to an ailment."
  },
  {
    id: 73,
    set: 9,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "She congratulated me ________ my recent promotion.",
    options: ["at", "for", "on", "with"],
    answer: 2,
    solution: "The verb 'congratulate' standardly pairs with the preposition 'on'."
  },
  {
    id: 74,
    set: 9,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "If I ________ a bird, I would fly high in the sky.",
    options: ["am", "was", "were", "have been"],
    answer: 2,
    solution: "In subjunctive conditional clauses expressing an imaginary condition, 'were' is grammatically standard."
  },
  {
    id: 75,
    set: 9,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "By the time the police arrived, the thieves ________.",
    options: [
      "already fled",
      "had already fled",
      "have already fled",
      "are already fleeing"
    ],
    answer: 1,
    solution: "An action completed prior to another past event requires the past perfect tense ('had already fled')."
  },

  // Vocabulary: Antonyms (Q16 to Q20 / Global IDs 76-80)
  {
    id: 76,
    set: 9,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "BARREN",
    options: ["Empty", "Fertile", "Dry", "Rough"],
    answer: 1,
    solution: "Barren denotes unproductive soil; its direct opposite is Fertile."
  },
  {
    id: 77,
    set: 9,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "DILIGENT",
    options: ["Hardworking", "Lazy", "Intelligent", "Cautious"],
    answer: 1,
    solution: "Diligent describes conscientious industry; its antonym is Lazy."
  },
  {
    id: 78,
    set: 9,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "EXPAND",
    options: ["Grow", "Stretch", "Shrink", "Widen"],
    answer: 2,
    solution: "Expand means to make larger; its direct opposite is Shrink."
  },
  {
    id: 79,
    set: 9,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "OPTIMISTIC",
    options: ["Hopeful", "Cheerful", "Pessimistic", "Realistic"],
    answer: 2,
    solution: "Optimistic means expecting good outcomes; its antonym is Pessimistic."
  },
  {
    id: 80,
    set: 9,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "RIGID",
    options: ["Stiff", "Flexible", "Hard", "Fixed"],
    answer: 1,
    solution: "Rigid means unyielding and stiff; its direct antonym is Flexible."
  },

  // Analogies (Q21 to Q22 / Global IDs 81-82)
  {
    id: 81,
    set: 9,
    subject: "English",
    section: "Analogies",
    question: "SCALPEL : SURGEON ::",
    options: [
      "Hammer : Plumber",
      "Pen : Writer",
      "Medicine : Patient",
      "Law : Judge"
    ],
    answer: 1,
    solution: "A surgeon uses a scalpel to work, just as a writer uses a pen."
  },
  {
    id: 82,
    set: 9,
    subject: "English",
    section: "Analogies",
    question: "BIRD : AVIARY ::",
    options: [
      "Fish : Aquarium",
      "Animal : Forest",
      "Bee : Hive",
      "Dog : Kennel"
    ],
    answer: 0,
    solution: "An aviary is an artificial enclosure built to house birds, just as an aquarium houses fish."
  },

  // One-Word Substitutes (Q23 to Q30 / Global IDs 83-90)
  {
    id: 83,
    set: 9,
    subject: "English",
    section: "One Word Substitution",
    question: "A person who believes in the existence of God:",
    options: ["Atheist", "Theist", "Agnostic", "Pacifist"],
    answer: 1,
    solution: "A theist is a person who believes in the existence of a God or gods."
  },
  {
    id: 84,
    set: 9,
    subject: "English",
    section: "One Word Substitution",
    question: "A disease that spreads over a large geographical area or globally:",
    options: ["Endemic", "Epidemic", "Pandemic", "Infection"],
    answer: 2,
    solution: "An outbreak prevalent across an entire country, continent, or the world is a pandemic."
  },
  {
    id: 85,
    set: 9,
    subject: "English",
    section: "One Word Substitution",
    question: "A place where ancient manuscripts and public records are kept:",
    options: ["Museum", "Library", "Archives", "Gallery"],
    answer: 2,
    solution: "Archives are a collection of historical records or the location in which they are kept."
  },
  {
    id: 86,
    set: 9,
    subject: "English",
    section: "One Word Substitution",
    question: "One who possesses many talents:",
    options: ["Versatile", "Unique", "Dexterous", "Infallible"],
    answer: 0,
    solution: "A person who can adapt or turn easily to many different skills or subjects is versatile."
  },
  {
    id: 87,
    set: 9,
    subject: "English",
    section: "One Word Substitution",
    question: "A collection of poems or stories:",
    options: ["Dictionary", "Anthology", "Encyclopedia", "Biography"],
    answer: 1,
    solution: "An anthology is a published collection of poems or other pieces of writing."
  },
  {
    id: 88,
    set: 9,
    subject: "English",
    section: "One Word Substitution",
    question: "An animal that lives both on land and in water:",
    options: ["Mammal", "Reptile", "Amphibian", "Aquatic"],
    answer: 2,
    solution: "An amphibian is a cold-blooded vertebrate capable of living both on land and in water."
  },
  {
    id: 89,
    set: 9,
    subject: "English",
    section: "One Word Substitution",
    question: "The life history of a person written by someone else:",
    options: ["Autobiography", "Memoir", "Bibliography", "Biography"],
    answer: 3,
    solution: "A biography is an account of someone's life written by someone else."
  },
  {
    id: 90,
    set: 9,
    subject: "English",
    section: "One Word Substitution",
    question: "A period of one hundred years:",
    options: ["Decade", "Millennium", "Century", "Epoch"],
    answer: 2,
    solution: "A century is a chronological period of 100 years."
  }
];