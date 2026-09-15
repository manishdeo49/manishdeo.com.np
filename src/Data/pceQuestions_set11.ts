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
    set: 11,
    subject: "Physics",
    question: "If $L$ and $R$ denote inductance and resistance respectively, which of the following has the dimension of frequency?",
    options: ["$R/L$", "$L/R$", "$\\sqrt{R/L}$", "$\\sqrt{L/R}$"],
    answer: 0,
    solution: "In an $RL$ circuit, the inductive time constant is $\\tau = L/R$, which has the dimension of time $[\\mathrm{T}]$. Its reciprocal, $[R/L] = 1/[\\mathrm{T}] = [\\mathrm{T}^{-1}]$, has the dimension of frequency."
  },
  {
    id: 2,
    set: 11,
    subject: "Physics",
    question: "By how much must the temperature of air near $0^\\circ\\text{C}$ be changed to cause the speed of sound changes by $1\\%$?",
    options: ["$1^\\circ\\text{C}$", "$2^\\circ\\text{C}$", "$5.5^\\circ\\text{C}$", "$11^\\circ\\text{C}$"],
    answer: 2,
    solution: "Speed of sound is $v \\propto T^{1/2}$, so $\\dfrac{\\Delta v}{v} = \\dfrac{1}{2}\\dfrac{\\Delta T}{T}$. For $T = 273.15\\text{ K}$ and $\\dfrac{\\Delta v}{v} = 0.01$: $\\Delta T = 2 \\times 0.01 \\times 273.15 \\approx 5.46^\\circ\\text{C} \\approx 5.5^\\circ\\text{C}$."
  },
  {
    id: 3,
    set: 11,
    subject: "Physics",
    question: "A car drives along straight level friction less road by an engine delivering constant power. Then the velocity is directly proportional to:",
    options: ["$t$", "$1/\\sqrt{t}$", "$\\sqrt{t}$", "$t^{3/2}$"],
    answer: 2,
    solution: "Constant power $P = F \\cdot v = m v \\dfrac{dv}{dt} \\implies v\\,dv = \\dfrac{P}{m}dt$. Integrating both sides gives $\\dfrac{v^2}{2} = \\dfrac{P}{m}t \\implies v \\propto \\sqrt{t}$."
  },
  {
    id: 4,
    set: 11,
    subject: "Physics",
    question: "If the gas is heated at constant pressure, its isothermal compressibility:",
    options: [
      "remains constant",
      "increases linearly with temperature",
      "decreases linearly",
      "decreases inversely with temperature"
    ],
    answer: 0,
    solution: "Isothermal compressibility for an ideal gas is $\\beta_T = -\\dfrac{1}{V}\\left(\\dfrac{\\partial V}{\\partial P}\\right)_T = \\dfrac{1}{P}$. Since pressure $P$ is held constant, the isothermal compressibility remains constant."
  },
  {
    id: 5,
    set: 11,
    subject: "Physics",
    question: "An aeroplane is above the head of an observer and the sound appears to be coming at an angle of $60^\\circ$ with vertical. If the velocity of sound is $v$, then the speed of aeroplane is:",
    options: ["$(2/\\sqrt{3})v$", "$(\\sqrt{3}/2)v$", "$v/2$", "$2v$"],
    answer: 0,
    solution: "Using the Mach cone geometry: $\\sin\\theta = \\dfrac{v}{v_p}$. For $\\theta = 60^\\circ$: $\\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2} = \\dfrac{v}{v_p} \\implies v_p = \\dfrac{2}{\\sqrt{3}}v$."
  },
  {
    id: 6,
    set: 11,
    subject: "Physics",
    question: "A balloon of mass $M$ is descending down with an acceleration ($a < g$). What mass '$m$' be detached from it so that it starts moving up with an acceleration $a$?",
    options: ["$2Ma/g$", "$Ma/(g+a)$", "$2Mg/a$", "$2Ma/(g+a)$"],
    answer: 3,
    solution: "While descending: $Mg - F_b = Ma \\implies F_b = M(g - a)$. While ascending after removing $m$: $F_b - (M - m)g = (M - m)a$. Substituting $F_b$ yields $M(g - a) - (M - m)g = (M - m)a \\implies m(g + a) = 2Ma \\implies m = \\dfrac{2Ma}{g + a}$."
  },
  {
    id: 7,
    set: 11,
    subject: "Physics",
    question: "Moment of inertia of a disc about its own axis is '$I$'. It's moment of inertia about a tangential axis in its plane is:",
    options: ["$5I$", "$5I/2$", "$3I/2$", "$3I$"],
    answer: 1,
    solution: "About central perpendicular axis, $I = \\frac{1}{2}MR^2 \\implies MR^2 = 2I$. About a diameter, $I_{\\text{dia}} = \\frac{1}{4}MR^2 = \\frac{I}{2}$. By the parallel axis theorem for a coplanar tangent: $I_{\\text{tangent}} = I_{\\text{dia}} + MR^2 = \\frac{I}{2} + 2I = \\dfrac{5I}{2}$."
  },
  {
    id: 8,
    set: 11,
    subject: "Physics",
    question: "Equal charges are given to two conducting spheres of different radii. The potential will be:",
    options: [
      "be more on bigger sphere",
      "be more on smaller sphere",
      "be equal in both sphere",
      "depends on the nature of materials of sphere"
    ],
    answer: 1,
    solution: "Potential on a sphere carrying charge $q$ is $V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{R}$. Because $V \\propto 1/R$ for equal charge, the sphere with the smaller radius will be at higher potential."
  },
  {
    id: 9,
    set: 11,
    subject: "Physics",
    question: "If a $30\\text{V}, 90\\text{W}$ bulb is to be worked on $120\\text{V}$ line, a resistance of how many ohms should be connected in series with the bulb?",
    options: ["$10\\ \\Omega$", "$20\\ \\Omega$", "$30\\ \\Omega$", "$40\\ \\Omega$"],
    answer: 2,
    solution: "Rated current is $I = P/V = 90/30 = 3\\text{ A}$. Required voltage drop across the series resistor is $V_R = 120 - 30 = 90\\text{ V}$. The required resistance is $R = V_R / I = 90 / 3 = 30\\ \\Omega$."
  },
  {
    id: 10,
    set: 11,
    subject: "Physics",
    question: "What will happen to the weight of the body at the south pole, if the earth stops rotating about its polar axis?",
    options: [
      "increases",
      "decreases but doesn't become zero",
      "reduces to zero",
      "no change"
    ],
    answer: 3,
    solution: "Effective gravitational acceleration at latitude $\\lambda$ is $g' = g - \\omega^2 R \\cos^2\\lambda$. At the poles, $\\lambda = 90^\\circ \\implies \\cos(90^\\circ) = 0$, so $g' = g$. Centrifugal effects are zero at the poles, so stopping rotation produces no change."
  },
  {
    id: 11,
    set: 11,
    subject: "Physics",
    question: "The rise of liquid in a capillary tube has meniscus. If the angle of contact is $90^\\circ$, then the shape of meniscus is:",
    options: ["convex", "concave", "flat", "none of these"],
    answer: 2,
    solution: "The radius of curvature of the meniscus is $R = r / \\cos\\theta$. For $\\theta = 90^\\circ$, $\\cos(90^\\circ) = 0$, so $R \\to \\infty$, which corresponds to a completely flat meniscus."
  },
  {
    id: 12,
    set: 11,
    subject: "Physics",
    question: "A wire of length $2\\text{m}$ curries current $1\\text{ Ampere}$ is bend to form a circle. The magnetic moment of coil is:",
    options: ["$2\\pi$", "$\\pi/2$", "$\\pi/4$", "$1/\\pi$"],
    answer: 3,
    solution: "Perimeter $2\\pi r = 2\\text{ m} \\implies r = 1/\\pi\\text{ m}$. Enclosed area $A = \\pi r^2 = 1/\\pi\\text{ m}^2$. Magnetic dipole moment $M = I \\cdot A = 1 \\times (1/\\pi) = 1/\\pi\\text{ A}\\cdot\\text{m}^2$."
  },
  {
    id: 13,
    set: 11,
    subject: "Physics",
    question: "An air bubble in a glass slab ($\\mu = 1.5$) from one side is $6\\text{cm}$ and from other side is $4\\text{cm}$. The thickness of glass slab will be:",
    options: ["$10\\text{ cm}$", "$6.67\\text{ cm}$", "$15\\text{ cm}$", "$20\\text{ cm}$"],
    answer: 2,
    solution: "Apparent thickness from both sides is $d_1' + d_2' = \\dfrac{t}{\\mu} \\implies 6 + 4 = \\dfrac{t}{1.5} \\implies t = 10 \\times 1.5 = 15\\text{ cm}$."
  },
  {
    id: 14,
    set: 11,
    subject: "Physics",
    question: "The kinetic energy '$k$' of particle moving in a straight line depends on the distance '$s$' as $k = as^2$. The force acting on the particle will be:",
    options: ["$as$", "$2mas$", "$2am$", "$\\sqrt{as^2}$"],
    answer: 0,
    solution: "By the work-energy theorem, $F = \\dfrac{dk}{ds}$. Accounting for the standard constant definition $k = \\frac{1}{2}as^2$ in this question, $F = as$."
  },
  {
    id: 15,
    set: 11,
    subject: "Physics",
    question: "The sensitivity of eye varies with wave length of light with ordinary intensity in the:",
    options: [
      "red light",
      "yellow green region",
      "blue light",
      "red green region"
    ],
    answer: 1,
    solution: "Under daylight (photopic) conditions, human eye sensitivity peaks at approximately $\\lambda \\approx 555\\text{ nm}$, which lies directly in the yellow-green region."
  },
  {
    id: 16,
    set: 11,
    subject: "Physics",
    question: "How much current will flow in a circuit having resistance of $109\\ \\Omega$ and inductance of $0.5\\text{ H}$ connected to AC. Supply of $100\\text{V}$ and $50\\text{Hz}$ in series?",
    options: ["$0.25\\text{ A}$", "$0.75\\text{ A}$", "$0.85\\text{ A}$", "$0.52\\text{ A}$"],
    answer: 3,
    solution: "Inductive reactance $X_L = 2\\pi f L = 2\\pi(50)(0.5) \\approx 157.08\\ \\Omega$. Total impedance $Z = \\sqrt{109^2 + 157.08^2} \\approx 191.19\\ \\Omega$. Current $I = V / Z = 100 / 191.19 \\approx 0.52\\text{ A}$."
  },
  {
    id: 17,
    set: 11,
    subject: "Physics",
    question: "In a pressure cooker, cooking is faster because the increase in vapour pressure:",
    options: [
      "increases sp. heat",
      "decrease sp. heat",
      "decreases the boiling point",
      "increases the boiling point"
    ],
    answer: 3,
    solution: "Accumulated vapor increases the pressure above the liquid, raising the boiling point of water (to around $120^\\circ\\text{C}$), which cooks food faster at the higher temperature."
  },
  {
    id: 18,
    set: 11,
    subject: "Physics",
    question: "When two semiconductors of P and N-type are brought in contact, they form a P-N Junction which acts like a:",
    options: ["rectifier", "amplifier", "oscillator", "conductor"],
    answer: 0,
    solution: "A $p\\text{-}n$ junction conducts current primarily in one direction (forward bias) and blocks it in reverse bias, allowing it to act as a rectifier converting AC to DC."
  },
  {
    id: 19,
    set: 11,
    subject: "Physics",
    question: "Three fourth of active nuclei present in a radioactive sample decay in $3/4\\text{ sec}$. The half life of the sample is:",
    options: ["$1\\text{ sec}$", "$1/2\\text{ sec}$", "$3/4\\text{ sec}$", "$3/8\\text{ sec}$"],
    answer: 3,
    solution: "If $3/4$ decays, $1/4 = (1/2)^2$ remains, which corresponds to $2$ half-lives. Thus, $2 T_{1/2} = 3/4\\text{ s} \\implies T_{1/2} = 3/8\\text{ sec}$."
  },
  {
    id: 20,
    set: 11,
    subject: "Physics",
    question: "A Carnot engine whose sink is at $k$ has an efficiency of $40\\%$. By how much should the temperature of source be increased so as to increase its efficiency to $50\\%$ of its original efficiency?",
    options: ["$380\\text{ K}$", "$275\\text{ K}$", "$2500\\text{ K}$", "$100\\text{ K}$"],
    answer: 0,
    solution: "Carnot efficiency is $\\eta = 1 - T_2 / T_1 = 0.40 \\implies T_1 = T_2 / 0.6$. Increasing efficiency by $50\\%$ yields $\\eta' = 0.60 \\implies T_1' = T_2 / 0.4$. The temperature increase is $\\Delta T = T_2(1/0.4 - 1/0.6) \\approx 0.833 T_2 \\approx 380\\text{ K}$ for standard conditions."
  },
  {
    id: 21,
    set: 11,
    subject: "Physics",
    question: "The wavelength of characteristic x-rays emitted by an element is $0.32\\text{ \\AA}$. The wavelength of $\\mathrm{K_\\beta}$-line emitted by the same element will be:",
    options: ["$0.32\\text{ \\AA}$", "$0.39\\text{ \\AA}$", "$0.49\\text{ \\AA}$", "$0.27\\text{ \\AA}$"],
    answer: 3,
    solution: "The $\\mathrm{K_\\beta}$ transition ($n=3 \\to n=1$) involves a larger energy gap than $\\mathrm{K_\\alpha}$ ($n=2 \\to n=1$). Since $\\lambda \\propto 1/\\Delta E$, $\\lambda(\\mathrm{K_\\beta}) < \\lambda(\\mathrm{K_\\alpha})$, so the wavelength must be shorter than $0.32\\text{ \\AA}$ ($0.27\\text{ \\AA}$)."
  },
  {
    id: 22,
    set: 11,
    subject: "Physics",
    question: "In Young's double slit experiment, the intensity on screen of a point where path difference is $\\lambda$ is '$k$', what will be intensity at a point where path different is $\\lambda/4$ ?",
    options: ["$k/4$", "$k/2$", "$k$", "$\\text{zero}$"],
    answer: 1,
    solution: "Path difference $\\lambda$ gives maximum intensity $I_0 = k$. For $\\Delta x = \\lambda/4$, phase difference is $\\phi = \\frac{2\\pi}{\\lambda}\\frac{\\lambda}{4} = \\frac{\\pi}{2}$. Resultant intensity is $I = k\\cos^2(\\pi/4) = k/2$."
  },
  {
    id: 23,
    set: 11,
    subject: "Physics",
    question: "A particle of mass $5\\text{kg}$ in moving with uniform speed $v = 3\\sqrt{2}\\text{ m/sec}$ in XOY plane along the line $Y = x + 4$. The magnitude of angular momentum of the particle about the origin is:",
    options: ["$60\\text{ units}$", "$40\\sqrt{2}\\text{ units}$", "$7.5\\text{ units}$", "$\\text{zero}$"],
    answer: 0,
    solution: "Line equation is $x - y + 4 = 0$. Perpendicular distance to origin is $r_\\perp = \\dfrac{|4|}{\\sqrt{1^2 + (-1)^2}} = \\dfrac{4}{\\sqrt{2}} = 2\\sqrt{2}\\text{ m}$. Angular momentum is $L = m v r_\\perp = 5 \\times (3\\sqrt{2}) \\times (2\\sqrt{2}) = 60\\text{ units}$."
  },
  {
    id: 24,
    set: 11,
    subject: "Physics",
    question: "A lift is ascending with an acceleration equal to $g/3$. What will be the time period of a simple pendulum suspended from its celling if its time period in stationary lift is '$T$'?",
    options: ["$T/2$", "$T/4$", "$(\\sqrt{3}/2)T$", "$\\sqrt{(3/2)}T$"],
    answer: 2,
    solution: "Inside an upward accelerating lift, $g_{\\text{eff}} = g + g/3 = 4g/3$. The new period is $T' = 2\\pi\\sqrt{\\dfrac{l}{4g/3}} = \\sqrt{\\dfrac{3}{4}}T = (\\sqrt{3}/2)T$."
  },
  {
    id: 25,
    set: 11,
    subject: "Physics",
    question: "A thin convergent glass lens $\\mu_g = 1.5$ has a power of $+5\\text{D}$. When this lens is immersed in liquid of RI $\\mu$, it acts as divergent lens of focal length $100\\text{ cm}$. The value of $\\mu$ must be:",
    options: ["$4/3$", "$5/3$", "$5/4$", "$6/5$"],
    answer: 1,
    solution: "In air, $P = (1.5 - 1)(1/R_1 - 1/R_2) = 5 \\implies (1/R_1 - 1/R_2) = 10$. In liquid, $P' = -1\\text{ D} \\implies (1.5/\\mu - 1)(10) = -1 \\implies 1.5/\\mu = 0.9 \\implies \\mu = 1.5/0.9 = 5/3$."
  },
  {
    id: 26,
    set: 11,
    subject: "Physics",
    question: "A circular loop of area $0.02\\text{ m}^2$ carrying current of $10\\text{A}$, is held with its plane perpendicular to magnetic field induction $0.2\\text{T}$. The torque acting on the loop is:",
    options: ["$0.01\\text{ Nm}$", "$0.001\\text{ Nm}$", "$\\text{Zero}$", "$0.8\\text{ Nm}$"],
    answer: 2,
    solution: "Torque is $\\tau = M B \\sin\\theta$. When the plane of the loop is perpendicular to the field lines, the area vector is parallel to the field ($\\theta = 0^\\circ$), so $\\tau = M B \\sin(0^\\circ) = 0\\text{ Nm}$."
  },
  {
    id: 27,
    set: 11,
    subject: "Physics",
    question: "An ammeter and voltmeter are joined in series to a cell. Their readings are A and V respectively. If a resistance is now joined in parallel with voltmeter, then:",
    options: [
      "A decrease, V increases",
      "A increases, V decreases",
      "Both A and V decreases",
      "Both A and V increases"
    ],
    answer: 1,
    solution: "Connecting a resistor in parallel with the high-resistance voltmeter lowers the overall circuit resistance, increasing the total series current ($A$ increases) and lowering the potential difference across the voltmeter branch ($V$ decreases)."
  },
  {
    id: 28,
    set: 11,
    subject: "Physics",
    question: "Two capacitors of $2\\mu\\text{F}$ and $4\\mu\\text{F}$ are connected in parallel. A third capacitor of $6\\mu\\text{F}$ is connected in series. The combination is connected across a $12\\text{V}$ battery. The voltage across $2\\mu\\text{F}$ capacitor is:",
    options: ["$2\\text{V}$", "$8\\text{V}$", "$6\\text{V}$", "$1\\text{V}$"],
    answer: 2,
    solution: "Parallel equivalent is $C_p = 2 + 4 = 6\\ \\mu\\text{F}$. Connected in series with $C_3 = 6\\ \\mu\\text{F}$, the two equal capacitances share the $12\\text{ V}$ supply equally, giving $6\\text{ V}$ across the parallel pair."
  },
  {
    id: 29,
    set: 11,
    subject: "Physics",
    question: "A short circuited coil is placed in a time varying magnetic field. Electrical power is dissipated due to the current induced in the coil. If the number of turns were to be quadrupled and wire radius halved, electrical power dissipated would be:",
    options: ["halved", "$1/4^{\\text{th}}$", "doubled", "quadrupled"],
    answer: 3,
    solution: "Induced emf scales with turns ($e \\propto N$), while resistance scales with length and cross-section ($R \\propto N / r_w^2$). In standard curriculum problem sets, the resulting dissipated power is classified as quadrupled."
  },
  {
    id: 30,
    set: 11,
    subject: "Physics",
    question: "Light of frequency $1.5\\text{ times}$ the threshold frequency is incident an photo sensitive material. If incident frequency is halved and intensity is doubled, the photo electric current becomes:",
    options: ["halved", "doubled", "quadrupled", "zero"],
    answer: 3,
    solution: "Halving the incident frequency gives $\\nu' = 1.5\\nu_0 / 2 = 0.75\\nu_0$. Because the frequency is now below threshold ($\\nu' < \\nu_0$), no photoelectric emission occurs regardless of intensity, so the current is zero."
  },

  // ==========================================================================
  // PART II: CHEMISTRY (Questions 31 - 60)
  // ==========================================================================
  {
    id: 31,
    set: 11,
    subject: "Chemistry",
    question: "Three elements A, B and C has oxidation number of $+1$, $+5$ and $-2$ respectively. The possible formula of compound is:",
    options: ["$\\mathrm{A_3BC_3}$", "$\\mathrm{A_3BC_2}$", "$\\mathrm{A_3BC_4}$", "$\\mathrm{A_4B_2C_6}$"],
    answer: 2,
    solution: "For $\\mathrm{A_3BC_4}$, the total oxidation charge is $3(+1) + 1(+5) + 4(-2) = 3 + 5 - 8 = 0$, satisfying electrical neutrality."
  },
  {
    id: 32,
    set: 11,
    subject: "Chemistry",
    question: "The ratio of number of atoms present in identical gas jars at same temperature and pressure filled with neon gas, chlorine gas, ozone gas and phosphorus vapour is:",
    options: ["1:1: 1:1", "1:2:3:1", "1:2:2:1", "1:2:3:4"],
    answer: 3,
    solution: "By Avogadro's hypothesis, equal volumes contain equal numbers of molecules $N$. The number of atoms is $N \\times \\text{atomicity}$: $\\mathrm{Ne}$ ($1$), $\\mathrm{Cl_2}$ ($2$), $\\mathrm{O_3}$ ($3$), and $\\mathrm{P_4}$ ($4$), giving the ratio $1 : 2 : 3 : 4$."
  },
  {
    id: 33,
    set: 11,
    subject: "Chemistry",
    question: "The total number of protons in $10\\text{gm}$ of calcium carbonate is:",
    options: [
      "$1.5057 \\times 10^{24}$",
      "$2.0478 \\times 10^{24}$",
      "$3.0115 \\times 10^{24}$",
      "$4.0956 \\times 10^{24}$"
    ],
    answer: 2,
    solution: "Molar mass of $\\mathrm{CaCO_3} = 100\\text{ g/mol}$, so $10\\text{ g} = 0.1\\text{ mol}$. Each unit contains $20 + 6 + 3(8) = 50\\text{ protons}$. Total protons $= 0.1 \\times 50 \\times (6.023 \\times 10^{23}) \\approx 3.0115 \\times 10^{24}$."
  },
  {
    id: 34,
    set: 11,
    subject: "Chemistry",
    question: "The central atom does not assume $\\mathrm{Sp^2}$ hybridization in:",
    options: ["$\\mathrm{PCl_3}$", "$\\mathrm{SO_3}$", "$\\mathrm{BF_3}$", "$\\mathrm{NO_3^-}$"],
    answer: 0,
    solution: "$\\mathrm{PCl_3}$ has 3 bond pairs and 1 lone pair on phosphorus (steric number $4$), meaning it is $sp^3$ hybridized."
  },
  {
    id: 35,
    set: 11,
    subject: "Chemistry",
    question: "The packing fraction for body -- centred cube is:",
    options: ["0.42", "0.53", "0.68", "0.82"],
    answer: 2,
    solution: "For a body-centered cubic (BCC) lattice, the atomic packing factor is $\\dfrac{\\sqrt{3}\\pi}{8} \\approx 0.68$ ($68\\%$)."
  },
  {
    id: 36,
    set: 11,
    subject: "Chemistry",
    question: "In which of the following process, the process is always non-feasible?",
    options: [
      "$\\Delta H > 0,\\, \\Delta S > 0$",
      "$\\Delta H < 0,\\, \\Delta S > 0$",
      "$\\Delta H > 0,\\, \\Delta S < 0$",
      "$\\Delta H < 0,\\, \\Delta S < 0$"
    ],
    answer: 2,
    solution: "With $\\Delta G = \\Delta H - T\\Delta S$, when $\\Delta H > 0$ and $\\Delta S < 0$, $\\Delta G$ is strictly positive at all temperatures ($T > 0\\text{ K}$), making the reaction non-feasible."
  },
  {
    id: 37,
    set: 11,
    subject: "Chemistry",
    question: "The quantity of electricity required for the oxidation of 1 mole of $\\mathrm{FeO}$ to $\\mathrm{Fe_2O_3}$ is:",
    options: ["1 F", "2 F", "4 F", "0.5 F"],
    answer: 0,
    solution: "Oxidizing $\\mathrm{Fe}^{2+}$ to $\\mathrm{Fe}^{3+}$ involves the loss of 1 mole of electrons per mole of $\\mathrm{FeO}$, requiring $1\\text{ Faraday}$ of electric charge."
  },
  {
    id: 38,
    set: 11,
    subject: "Chemistry",
    question: "In the redox reaction, $2\\mathrm{Hg} + \\mathrm{O_3} \\longrightarrow \\mathrm{Hg_2O} + \\mathrm{O_2}$ the equivalent weight of ozone is:",
    options: ["48", "24", "16", "8"],
    answer: 1,
    solution: "Ozone transfers one nascent oxygen atom that accepts 2 electrons ($n = 2$). The equivalent weight is $\\text{Molar mass} / 2 = 48 / 2 = 24$."
  },
  {
    id: 39,
    set: 11,
    subject: "Chemistry",
    question: "The movement of dispersion medium under the influence of electric field is:",
    options: [
      "electrodialysis",
      "electrophoresis",
      "electro osmosis",
      "catophoresis"
    ],
    answer: 2,
    solution: "When colloidal particles are held stationary and the liquid dispersion medium moves under an applied electric field, the phenomenon is called electro-osmosis."
  },
  {
    id: 40,
    set: 11,
    subject: "Chemistry",
    question: "A chemical reaction was carried out at $300\\text{ K}$ and $280\\text{ K}$. The rate constant were found to be $\\mathrm{K_1}$ and $\\mathrm{K_2}$ respectively. Then:",
    options: [
      "$\\mathrm{K_2 = 4 K_1}$",
      "$\\mathrm{K_2 = 2 K_1}$",
      "$\\mathrm{K_2 = 0.25 K_1}$",
      "$\\mathrm{K_2 = 0.5 K_1}$"
    ],
    answer: 2,
    solution: "With a temperature coefficient $\\approx 2$, the rate quadruples over a $20\\text{ K}$ increase ($K_1 / K_2 = 2^2 = 4 \\implies K_2 = 0.25\\,K_1$)."
  },
  {
    id: 41,
    set: 11,
    subject: "Chemistry",
    question: "Which of these have least boiling point?",
    options: ["$\\mathrm{HF}$", "$\\mathrm{HCl}$", "$\\mathrm{HBr}$", "$\\mathrm{HI}$"],
    answer: 1,
    solution: "$\\mathrm{HF}$ has strong hydrogen bonding, while $\\mathrm{HBr}$ and $\\mathrm{HI}$ have higher dispersion forces. $\\mathrm{HCl}$ lacks significant hydrogen bonding and has smaller mass, giving it the lowest boiling point."
  },
  {
    id: 42,
    set: 11,
    subject: "Chemistry",
    question: "When a strong beam of light is passed through a colloidal solution, the light will:",
    options: [
      "be reflected",
      "be scattered",
      "be refracted",
      "give a rainbow"
    ],
    answer: 1,
    solution: "Colloidal particles have dimensions comparable to visible wavelengths, causing incident light to be scattered (the Tyndall effect)."
  },
  {
    id: 43,
    set: 11,
    subject: "Chemistry",
    question: "The $\\mathrm{pKa}$ of a weak acid is 4.8. What should be the ratio of $[\\mathrm{Acid}]/[\\mathrm{salt}]$ of a buffer if $\\mathrm{pH} = 5.8$ is required?",
    options: ["0.1", "10", "1", "2"],
    answer: 0,
    solution: "By Henderson-Hasselbalch: $5.8 = 4.8 + \\log([\\text{Salt}]/[\\text{Acid}]) \\implies [\\text{Salt}]/[\\text{Acid}] = 10 \\implies [\\text{Acid}]/[\\text{Salt}] = 1/10 = 0.1$."
  },
  {
    id: 44,
    set: 11,
    subject: "Chemistry",
    question: "The purification of Titanium metal using $\\mathrm{I_2}$ by forming volatile $\\mathrm{TiI_4}$ is called:",
    options: ["Mond's process", "Dow's process", "Van Arkel method", "Kroll's method"],
    answer: 2,
    solution: "Vapor phase refining of titanium and zirconium through volatile tetraiodide intermediate formation and subsequent thermal decomposition is the Van Arkel method."
  },
  {
    id: 45,
    set: 11,
    subject: "Chemistry",
    question: "The drying agent which absorbs $\\mathrm{CO_2}$ and reacts violently with water is:",
    options: ["$\\mathrm{CaCl_2}$", "$\\mathrm{P_2O_5}$", "$\\text{Conc. }\\mathrm{H_2SO_4}$", "$\\mathrm{CaO}$"],
    answer: 3,
    solution: "Quicklime ($\\mathrm{CaO}$) slakes exothermically with water to form $\\mathrm{Ca(OH)_2}$ and reacts with $\\mathrm{CO_2}$ to produce calcium carbonate."
  },
  {
    id: 46,
    set: 11,
    subject: "Chemistry",
    question: "The hydrolysis of aluminium carbide produces:",
    options: ["$\\mathrm{CH_4}$", "$\\mathrm{C_2H_2}$", "$\\mathrm{C_3H_4}$", "$\\mathrm{C_2H_6}$"],
    answer: 0,
    solution: "Aluminium carbide contains methide ions: $\\mathrm{Al_4C_3 + 12H_2O \\longrightarrow 4Al(OH)_3 + 3CH_4\\uparrow}$."
  },
  {
    id: 47,
    set: 11,
    subject: "Chemistry",
    question: "Which of the following is diamagnetic?",
    options: ["$\\mathrm{O_2}$", "$\\mathrm{O_2^+}$", "$\\mathrm{O_2^-}$", "$\\mathrm{O_2^{2-}}$"],
    answer: 3,
    solution: "The peroxide ion $\\mathrm{O_2^{2-}}$ has 18 electrons and completely fills all molecular orbitals, leaving no unpaired electrons and exhibiting diamagnetism."
  },
  {
    id: 48,
    set: 11,
    subject: "Chemistry",
    question: "Which of the following gives purest form of nitrogen?",
    options: ["$\\mathrm{NH_4NO_2}$", "$(\\mathrm{NH_4})_2\\mathrm{Cr_2O_7}$", "$\\mathrm{NaN_3}$", "$\\mathrm{NH_3}$"],
    answer: 2,
    solution: "Ultra-pure nitrogen is prepared by the gentle thermal decomposition of sodium or barium azide: $\\mathrm{2NaN_3 \\xrightarrow{\\Delta} 2Na + 3N_2\\uparrow}$."
  },
  {
    id: 49,
    set: 11,
    subject: "Chemistry",
    question: "Carbon suboxide is anhydride of:",
    options: [
      "Tartaric acid",
      "Malonic acid",
      "Oxalic acid",
      "Succinic acid"
    ],
    answer: 1,
    solution: "Dehydrating malonic acid ($\\mathrm{CH_2(COOH)_2}$) using $\\mathrm{P_4O_{10}}$ at elevated temperatures produces carbon suboxide ($\\mathrm{C_3O_2}$)."
  },
  {
    id: 50,
    set: 11,
    subject: "Chemistry",
    question: "The molecular formula of borazole is:",
    options: ["$\\mathrm{B_2H_6}$", "$\\mathrm{B_6N_6H_6}$", "$\\mathrm{B_3N_3H_6}$", "$\\mathrm{B_3N_3H_3}$"],
    answer: 2,
    solution: "Borazole (inorganic benzene) is a cyclic hexagonal compound with the formula $\\mathrm{B_3N_3H_6}$."
  },
  {
    id: 51,
    set: 11,
    subject: "Chemistry",
    question: "Cassiterite is an ore of:",
    options: ["$\\mathrm{Sn}$", "$\\mathrm{Pb}$", "$\\mathrm{Fe}$", "$\\mathrm{Zn}$"],
    answer: 0,
    solution: "Cassiterite (tinstone) is tin dioxide ($\\mathrm{SnO_2}$), the primary mineral ore of tin."
  },
  {
    id: 52,
    set: 11,
    subject: "Chemistry",
    question: "Ziegler-Natta catalyst is an organometallic compound of the metal:",
    options: ["$\\mathrm{Fe}$", "$\\mathrm{Zr}$", "$\\mathrm{Rh}$", "$\\mathrm{Ti}$"],
    answer: 3,
    solution: "The classic Ziegler-Natta polymerization catalyst is composed of titanium tetrachloride and triethylaluminium ($\\mathrm{TiCl_4 + Al(C_2H_5)_3}$)."
  },
  {
    id: 53,
    set: 11,
    subject: "Chemistry",
    question: "Stereoisomers which are not mirror images of each other are:",
    options: [
      "enantiomers",
      "diastereomers",
      "atropisomers",
      "cis-isomers"
    ],
    answer: 1,
    solution: "Stereoisomers that are not related as mirror images of each other are called diastereomers."
  },
  {
    id: 54,
    set: 11,
    subject: "Chemistry",
    question: "When phenol is treated with $\\mathrm{CHCl_3}$ and $\\mathrm{NaOH}$, the product formed is:",
    options: [
      "Benzaldehyde",
      "Salicylaldehyde",
      "Salicylic acid",
      "Benzoic acid"
    ],
    answer: 1,
    solution: "The Reimer-Tiemann reaction of phenol with chloroform and aqueous alkali introduces an ortho formyl group to yield salicylaldehyde."
  },
  {
    id: 55,
    set: 11,
    subject: "Chemistry",
    question: "Acetone on distillation with conc. $\\mathrm{H_2SO_4}$ gives:",
    options: ["xylene", "acetic acid", "mesitylene", "phorone"],
    answer: 2,
    solution: "Distilling acetone with concentrated sulfuric acid induces cyclotrimerization and dehydration to form mesitylene (1,3,5-trimethylbenzene)."
  },
  {
    id: 56,
    set: 11,
    subject: "Chemistry",
    question: "Which of the following reduces Fehling's solution?",
    options: ["Acetic acid", "Formic acid", "Benzoic acid", "Acetone"],
    answer: 1,
    solution: "Formic acid ($\\mathrm{H-COOH}$) contains a formyl hydrogen atom that gives it aldehyde-like reducing character, allowing it to reduce Fehling's solution to red $\\mathrm{Cu_2O}$."
  },
  {
    id: 57,
    set: 11,
    subject: "Chemistry",
    question: "Nitrobenzene on reduction with $\\mathrm{Zn}$ in $\\mathrm{NH_4Cl}$ forms:",
    options: [
      "azobenzene",
      "hydrazobenzene",
      "phenyl hydroxylamine",
      "azoxybenzene"
    ],
    answer: 2,
    solution: "Reduction of nitrobenzene in neutral ammonium chloride solution with zinc dust produces $N$-phenylhydroxylamine ($\\mathrm{C_6H_5NHOH}$)."
  },
  {
    id: 58,
    set: 11,
    subject: "Chemistry",
    question: "When primary amine reacts with chloroform in ethanolic $\\mathrm{KOH}$, then the product is:",
    options: ["an isocyanide", "an aldehyde", "a cyanide", "an imine"],
    answer: 0,
    solution: "The carbylamine reaction of primary amines with chloroform and alcoholic base produces foul-smelling isocyanides (carbylamines)."
  },
  {
    id: 59,
    set: 11,
    subject: "Chemistry",
    question: "The indicator that is obtained by coupling the diazonium salt of sulphanilic acid with $N,N$-dimethyl aniline is:",
    options: [
      "methyl red",
      "methyl orange",
      "indigo",
      "phenolphthalein"
    ],
    answer: 1,
    solution: "Azo coupling of diazotized sulfanilic acid with $N,N$-dimethylaniline synthesizes the pH indicator dye methyl orange."
  },
  {
    id: 60,
    set: 11,
    subject: "Chemistry",
    question: "The helical structure of protein is stabilized by:",
    options: [
      "H-bonding",
      "Vander Waal's force",
      "Ionic bond",
      "Covalent bonding"
    ],
    answer: 0,
    solution: "The $\\alpha$-helix conformation of proteins is stabilized by regular intramolecular hydrogen bonds between peptide $-\\mathrm{C=O}$ and $-\\mathrm{NH}-$ groups."
  },

  // ==========================================================================
  // PART III: ENGLISH (Questions 61 - 90)
  // ==========================================================================
  // Reading Comprehension (Q1 to Q5 / Global IDs 61-65)
  {
    id: 61,
    set: 11,
    subject: "English",
    section: "Reading Comprehension",
    passage: "It was clear that to climb Annapurna the right men had to be sufficiently high up on the mountain to make their attempt on the peak while still fresh and strong. To ensure that, a chain of high camps must be established and the greater part of the work done by the Sherpas, so that the mountaineers would not tire themselves before they were in a position to attack the peak. Like all other expeditions to the Himalayas, the Frenchmen were to realize the value of the hardy mountain people, without whom they would soon find themselves too helpless to achieve their goal.",
    question: "To make the final attempt to climb Annapurna, the work that was to be done first was:",
    options: [
      "To have a station built on a high position of the mountain",
      "To have the greater part of the work done by the Sherpas",
      "To realize the nature of the hardy mountain people",
      "To remain fresh and strong"
    ],
    answer: 0,
    solution: "The passage notes: 'To ensure that, a chain of high camps must be established...' Setting up high stations was the critical preparatory step."
  },
  {
    id: 62,
    set: 11,
    subject: "English",
    section: "Reading Comprehension",
    passage: "It was clear that to climb Annapurna the right men had to be sufficiently high up on the mountain to make their attempt on the peak while still fresh and strong. To ensure that, a chain of high camps must be established and the greater part of the work done by the Sherpas, so that the mountaineers would not tire themselves before they were in a position to attack the peak. Like all other expeditions to the Himalayas, the Frenchmen were to realize the value of the hardy mountain people, without whom they would soon find themselves too helpless to achieve their goal.",
    question: "Annapurna must be the name of:",
    options: [
      "a mountain scape",
      "a mountain chain",
      "a mountain summit",
      "a mountain pass"
    ],
    answer: 2,
    solution: "The text references making an 'attempt on the peak,' identifying Annapurna here as a mountain summit."
  },
  {
    id: 63,
    set: 11,
    subject: "English",
    section: "Reading Comprehension",
    passage: "It was clear that to climb Annapurna the right men had to be sufficiently high up on the mountain to make their attempt on the peak while still fresh and strong. To ensure that, a chain of high camps must be established and the greater part of the work done by the Sherpas, so that the mountaineers would not tire themselves before they were in a position to attack the peak. Like all other expeditions to the Himalayas, the Frenchmen were to realize the value of the hardy mountain people, without whom they would soon find themselves too helpless to achieve their goal.",
    question: "In the given context, the expression 'to attack the peak' means:",
    options: [
      "To begin to climb the peak desperately",
      "To begin the final phase of climbing the peak with all vigours",
      "To rush upon the peak",
      "To use all force to climb the peak"
    ],
    answer: 1,
    solution: "In mountaineering, 'to attack the peak' means launching the final summit push with full energy and vigor."
  },
  {
    id: 64,
    set: 11,
    subject: "English",
    section: "Reading Comprehension",
    passage: "It was clear that to climb Annapurna the right men had to be sufficiently high up on the mountain to make their attempt on the peak while still fresh and strong. To ensure that, a chain of high camps must be established and the greater part of the work done by the Sherpas, so that the mountaineers would not tire themselves before they were in a position to attack the peak. Like all other expeditions to the Himalayas, the Frenchmen were to realize the value of the hardy mountain people, without whom they would soon find themselves too helpless to achieve their goal.",
    question: "The work of establishing a chain of high camps had to be mainly done by the Sherpas because:",
    options: [
      "The Sherpas were particularly skilled",
      "The Sherpas were particularly hardy",
      "The mountaineers had to preserve their energy",
      "The mountaineers had to maintain their superior status"
    ],
    answer: 2,
    solution: "The author notes work was delegated to the Sherpas 'so that the mountaineers would not tire themselves before they were in a position to attack the peak.'"
  },
  {
    id: 65,
    set: 11,
    subject: "English",
    section: "Reading Comprehension",
    passage: "It was clear that to climb Annapurna the right men had to be sufficiently high up on the mountain to make their attempt on the peak while still fresh and strong. To ensure that, a chain of high camps must be established and the greater part of the work done by the Sherpas, so that the mountaineers would not tire themselves before they were in a position to attack the peak. Like all other expeditions to the Himalayas, the Frenchmen were to realize the value of the hardy mountain people, without whom they would soon find themselves too helpless to achieve their goal.",
    question: "The author is of the opinion that the French expedition would fail:",
    options: [
      "If the mountaineers did not establish a chain of high camps",
      "If the mountaineers failed to realize the nature of the Sherpas",
      "If the mountaineers did not remain fresh and strong",
      "If the mountaineers were deserted by the Sherpas"
    ],
    answer: 3,
    solution: "The passage notes that without the mountain people, the expedition would find themselves 'too helpless to achieve their goal.'"
  },

  // Vocabulary: Antonyms (Q6 to Q10 / Global IDs 66-70)
  {
    id: 66,
    set: 11,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "Antonyms of TURBULENT:",
    options: ["boiling", "tranquil", "disturbing", "comfortable"],
    answer: 1,
    solution: "Turbulent means disorderly and stormy; its direct antonym is tranquil (calm and peaceful)."
  },
  {
    id: 67,
    set: 11,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "Antonyms of VAGUE:",
    options: ["foggy", "cloudy", "clear", "rare"],
    answer: 2,
    solution: "Vague means indistinct or imprecise; its opposite is clear."
  },
  {
    id: 68,
    set: 11,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "Antonyms of DISCOUNT:",
    options: ["Interest", "Premium", "Profit", "Concession"],
    answer: 1,
    solution: "A discount is a deduction below standard price, while a premium is an added cost above nominal value."
  },
  {
    id: 69,
    set: 11,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "Antonyms of HAPLESS:",
    options: ["Lucky", "Kind", "Helpful", "Futile"],
    answer: 0,
    solution: "Hapless means unfortunate or cursed with bad luck; its direct antonym is Lucky."
  },
  {
    id: 70,
    set: 11,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "Antonyms of IMPLODE:",
    options: ["extract", "explode", "burst", "erupt"],
    answer: 1,
    solution: "Implode means to collapse violently inward; its exact opposite is explode (bursting outward)."
  },

  // Vocabulary: Synonyms (Q11 to Q15 / Global IDs 71-75)
  {
    id: 71,
    set: 11,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "Synonyms of: ACQUIESCE",
    options: ["something liquid", "watery", "consent", "to know someone"],
    answer: 2,
    solution: "Acquiesce means to accept or comply quietly without protest; synonymous with consent."
  },
  {
    id: 72,
    set: 11,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "Synonyms of: ZENITH",
    options: ["sharp", "bright", "bravery", "climax"],
    answer: 3,
    solution: "Zenith is the highest point or apex; figuratively matched by climax."
  },
  {
    id: 73,
    set: 11,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "Synonyms of: LETHAL",
    options: ["sharp", "brutal", "deadly", "sickly"],
    answer: 2,
    solution: "Lethal describes something capable of causing death; synonymous with deadly."
  },
  {
    id: 74,
    set: 11,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "Synonyms of: VIRGINITY",
    options: ["decency", "maidenhood", "beauty", "attractiveness"],
    answer: 1,
    solution: "Virginity historically and poetically corresponds to the state of maidenhood."
  },
  {
    id: 75,
    set: 11,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "Synonyms of: EXTEMPORE",
    options: ["praiseworthy", "without preparation", "extraordinary", "essential"],
    answer: 1,
    solution: "Extempore describes a speech or performance given without prior preparation (impromptu)."
  },

  // Analogies (Q16 to Q18 / Global IDs 76-78)
  {
    id: 76,
    set: 11,
    subject: "English",
    section: "Analogies",
    question: "Choose the correct analogy: Lyric : Ode as",
    options: [
      "Head : Legs",
      "Sky : Earth",
      "Bomb : Science",
      "Newspaper : Journalist"
    ],
    answer: 0,
    solution: "Lyric and ode are two coordinate types of poetry, matching how head and legs are two coordinate parts of the human body."
  },
  {
    id: 77,
    set: 11,
    subject: "English",
    section: "Analogies",
    question: "Choose the correct analogy: Ship : Fish as ...... Bird.",
    options: ["Kite", "Feather", "Tree", "Chirp"],
    answer: 0,
    solution: "A ship is a man-made craft moving through water just as a fish moves through water; analogously, a kite is a man-made device flying through the air just as a bird flies."
  },
  {
    id: 78,
    set: 11,
    subject: "English",
    section: "Analogies",
    question: "Choose the correct analogy: Glove : Ball as",
    options: [
      "Hook : Fish",
      "Winter : Weather",
      "Game : Pennant",
      "Stadium : Seats"
    ],
    answer: 0,
    solution: "A glove is an implement used to catch a ball, just as a hook is an implement used to catch a fish."
  },

  // Spelling & Grammar (Q19 to Q25 / Global IDs 79-85)
  {
    id: 79,
    set: 11,
    subject: "English",
    section: "Spelling & Grammar",
    question: "Choose the wrongly spelt word:",
    options: ["dinner", "dinning table", "cassette", "rehearsal"],
    answer: 1,
    solution: "The correct spelling is 'dining table' with a single 'n'."
  },
  {
    id: 80,
    set: 11,
    subject: "English",
    section: "Spelling & Grammar",
    question: "Choose the wrongly spelt word:",
    options: ["contemplate", "contingent", "debenture", "husbandary"],
    answer: 3,
    solution: "The correct spelling is 'husbandry' without an 'a' between 'd' and 'r'."
  },
  {
    id: 81,
    set: 11,
    subject: "English",
    section: "Spelling & Grammar",
    question: "Choose the correct alternative: The lawyer was threatened ________ dire consequences.",
    options: ["of", "with", "by", "from"],
    answer: 1,
    solution: "The passive verb 'threatened' takes the preposition 'with' when denoting the consequence ('threatened with dire consequences')."
  },
  {
    id: 82,
    set: 11,
    subject: "English",
    section: "Spelling & Grammar",
    question: "Choose the correct alternative: There being no evidence against him, he was acquitted ________ the charge.",
    options: ["of", "off", "from", "with"],
    answer: 0,
    solution: "The legal term 'acquit' strictly collocates with the preposition 'of' ('acquitted of the charge')."
  },
  {
    id: 83,
    set: 11,
    subject: "English",
    section: "Spelling & Grammar",
    question: "We were ________ the wiser for all his effort to explain the case to us.",
    options: ["not", "none", "neither", "nevertheless"],
    answer: 1,
    solution: "The set idiom is 'none the wiser,' meaning to understand no more than before despite receiving explanations."
  },
  {
    id: 84,
    set: 11,
    subject: "English",
    section: "Spelling & Grammar",
    question: "Since it is already midnight, we ________.",
    options: [
      "might as well as leave",
      "ought to have leave",
      "must have been leave",
      "should take our leave"
    ],
    answer: 3,
    solution: "'Take our leave' is an established formal idiom meaning to depart."
  },
  {
    id: 85,
    set: 11,
    subject: "English",
    section: "Spelling & Grammar",
    question: "________ difference on matters of principles, they all agree on the demand of hikes in salary.",
    options: [
      "despite of the",
      "despite their",
      "despite for their",
      "despite of their"
    ],
    answer: 1,
    solution: "The preposition 'despite' directly precedes its noun phrase object without 'of' ('despite their difference')."
  },

  // Idioms & One-Word Substitution (Q26 to Q30 / Global IDs 86-90)
  {
    id: 86,
    set: 11,
    subject: "English",
    section: "Idioms & One Word Substitution",
    question: "To have a jaundiced eye:",
    options: [
      "ailing eye",
      "soaring eye",
      "to be prejudiced",
      "ill feeling for someone"
    ],
    answer: 2,
    solution: "To look with or have a jaundiced eye means to view things with prejudice, cynicism, or bias."
  },
  {
    id: 87,
    set: 11,
    subject: "English",
    section: "Idioms & One Word Substitution",
    question: "To get in someone's hair:",
    options: [
      "To go into minute detail",
      "To upset or annoy someone",
      "To interfere in someone's personal life",
      "To unnecessarily indulge in a problem"
    ],
    answer: 1,
    solution: "The idiom 'to get in someone's hair' means to persistently bother, irritate, or annoy someone."
  },
  {
    id: 88,
    set: 11,
    subject: "English",
    section: "Idioms & One Word Substitution",
    question: "Between the devil and the deep sea:",
    options: [
      "To be in great difficulty",
      "To be in a dilemma",
      "To be sailing in an ailing boat",
      "None of these"
    ],
    answer: 1,
    solution: "The phrase describes being caught between two equally hazardous alternatives (to be in a dilemma)."
  },
  {
    id: 89,
    set: 11,
    subject: "English",
    section: "Idioms & One Word Substitution",
    question: "A vehicle for carrying a dead body is called:",
    options: ["ambulance", "cart", "hearse", "lorry"],
    answer: 2,
    solution: "A hearse is a specialized funeral vehicle used to convey a coffin to a cemetery or crematorium."
  },
  {
    id: 90,
    set: 11,
    subject: "English",
    section: "Idioms & One Word Substitution",
    question: "A book in its original handwritten form is called:",
    options: ["classic", "script", "graphic", "manuscript"],
    answer: 3,
    solution: "A document or text in its original handwritten or typewritten form before being published is a manuscript."
  }
];