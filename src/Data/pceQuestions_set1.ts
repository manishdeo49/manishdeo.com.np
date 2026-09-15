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
    set: 1,
    subject: "Physics",
    question: "The dimension of $\\dfrac{\\text{Planck's Constant}}{\\text{Angular Momentum}}$ is the same as that of:",
    options: ["Energy", "Wavelength", "Frequency", "Angle"],
    answer: 3,
    solution: "Planck's constant $h$ and angular momentum $L$ both have the SI unit $\\text{J}\\cdot\\text{s}$ and dimension $[\\text{M}\\text{L}^2\\text{T}^{-1}]$. Their ratio is dimensionless ($[\\text{M}^0\\text{L}^0\\text{T}^0]$), which matches the dimension of an angle."
  },
  {
    id: 2,
    set: 1,
    subject: "Physics",
    question: "The position of an object is given by $x = 2t^2 + 3t$. Its motion would be:",
    options: ["Uniform", "Non-Uniform", "Partial Uniform", "None"],
    answer: 1,
    solution: "Differentiating position with respect to time gives velocity $v = \\dfrac{dx}{dt} = 4t + 3$. Since velocity is time-dependent (acceleration $a = 4\\text{ m/s}^2 \\ne 0$), the motion is non-uniform."
  },
  {
    id: 3,
    set: 1,
    subject: "Physics",
    question: "An athlete completes one round of a circular track of diameter $100\\text{ m}$ in $20\\text{ s}$. What will be the displacement after $1\\text{ minute}$ and $10\\text{ seconds}$ respectively?",
    options: [
      "$0\\text{ m},\\ 50\\text{ m}$",
      "$300\\text{ m},\\ 100\\text{ m}$",
      "$300\\text{ m},\\ 50\\text{ m}$",
      "$0\\text{ m},\\ 100\\text{ m}$"
    ],
    answer: 3,
    solution: "In $1\\text{ minute} = 60\\text{ s}$, the athlete completes $\\frac{60}{20} = 3$ full rounds. The athlete returns to the start, so displacement $= 0\\text{ m}$. In $10\\text{ seconds}$, the athlete completes $\\frac{10}{20} = 0.5$ round, reaching the diametrically opposite point. Displacement equals the diameter $= 100\\text{ m}$."
  },
  {
    id: 4,
    set: 1,
    subject: "Physics",
    question: "Work is said to be $1\\text{ Joule}$ when a force of:",
    options: [
      "$4\\text{ N}$ moves an object by $25\\text{ cm}$.",
      "$2\\text{ N}$ moves an object by $1\\text{ m}$.",
      "$1\\text{ N}$ moves an object by $1\\text{ cm}$.",
      "$1\\text{ N}$ moves an object by $50\\text{ cm}$."
    ],
    answer: 0,
    solution: "$W = F \\cdot d$. For option (a), $W = 4\\text{ N} \\times 0.25\\text{ m} = 1\\text{ J}$."
  },
  {
    id: 5,
    set: 1,
    subject: "Physics",
    question: "Sand falls vertically on a conveyor belt at a rate of $0.1\\text{ kg/s}$. In order to keep the belt moving at a uniform speed of $2\\text{ m/s}$, the force required to be applied on the belt is:",
    options: ["$0\\text{ N}$", "$0.2\\text{ N}$", "$1\\text{ N}$", "$2\\text{ N}$"],
    answer: 1,
    solution: "Force required to maintain constant velocity under variable mass influx is $F = v\\dfrac{dm}{dt} = 2\\text{ m/s} \\times 0.1\\text{ kg/s} = 0.2\\text{ N}$."
  },
  {
    id: 6,
    set: 1,
    subject: "Physics",
    question: "We are given three copper wires of different lengths and different areas of cross-section. Which one of the following would have highest resistivity?",
    options: [
      "Copper wire of $50\\text{ cm}$ length and $1\\text{ mm}$ diameter",
      "Copper wire of $25\\text{ cm}$ length and $0.5\\text{ mm}$ diameter",
      "Copper wire of $10\\text{ cm}$ length and $2.0\\text{ mm}$ diameter",
      "All the wires would have same resistivity"
    ],
    answer: 3,
    solution: "Resistivity is an intrinsic property of the material and temperature, independent of wire geometry (length and cross-sectional area)."
  },
  {
    id: 7,
    set: 1,
    subject: "Physics",
    question: "Consider a truck of mass $500\\text{ kg}$ taking a turn around a banked frictionless road of radius $40\\text{ m}$. If the maximum velocity the truck can achieve is $20\\text{ m/s}$, the angle of banking should be:",
    options: ["$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$25^\\circ$"],
    answer: 1,
    solution: "$\\tan\\theta = \\dfrac{v^2}{rg} = \\dfrac{20^2}{40 \\times 10} = \\dfrac{400}{400} = 1 \\implies \\theta = 45^\\circ$."
  },
  {
    id: 8,
    set: 1,
    subject: "Physics",
    question: "A geostationary satellite is orbiting the earth at a height of $7R$ above the surface of the earth, $R$ being the radius of the earth. The time period of another satellite at a height of $3R$ from the surface of the earth is:",
    options: ["$6\\text{ hours}$", "$6\\sqrt{2}\\text{ hours}$", "$8\\sqrt{2}\\text{ hours}$", "$8\\text{ hours}$"],
    answer: 1,
    solution: "Orbital radii from the Earth's center are $r_1 = R + 7R = 8R$ and $r_2 = R + 3R = 4R$. A geostationary orbit has $T_1 = 24\\text{ h}$. By Kepler's third law: $\\dfrac{T_2}{T_1} = \\left(\\dfrac{r_2}{r_1}\\right)^{3/2} = \\left(\\dfrac{4R}{8R}\\right)^{3/2} = \\left(\\dfrac{1}{2}\\right)^{3/2} = \\dfrac{1}{2\\sqrt{2}} \\implies T_2 = \\dfrac{24}{2\\sqrt{2}} = 6\\sqrt{2}\\text{ hours}$."
  },
  {
    id: 9,
    set: 1,
    subject: "Physics",
    question: "A particle is executing SHM of amplitude $A$ along the $x$-axis about $x=0$. When its potential energy is equal to kinetic energy, the position of the particle will be:",
    options: ["$A/2$", "$A/\\sqrt{2}$", "$A/(2\\sqrt{2})$", "$A$"],
    answer: 1,
    solution: "$\\text{PE} = \\text{KE} \\implies \\frac{1}{2}kx^2 = \\frac{1}{2}k(A^2 - x^2) \\implies 2x^2 = A^2 \\implies x = \\dfrac{A}{\\sqrt{2}}$."
  },
  {
    id: 10,
    set: 1,
    subject: "Physics",
    question: "Two substances of densities $\\rho_1$ and $\\rho_2$ are mixed in equal volumes and their relative density is $4$. When they are mixed in equal masses, the relative density is $3$. The values of $\\rho_1$ and $\\rho_2$ respectively are:",
    options: ["$6,\\ 2$", "$3,\\ 5$", "$12,\\ 4$", "$9,\\ 3$"],
    answer: 0,
    solution: "Equal volumes: $\\dfrac{\\rho_1 + \\rho_2}{2} = 4 \\implies \\rho_1 + \\rho_2 = 8$. Equal masses: $\\dfrac{2\\rho_1\\rho_2}{\\rho_1 + \\rho_2} = 3 \\implies \\dfrac{2\\rho_1\\rho_2}{8} = 3 \\implies \\rho_1\\rho_2 = 12$. Solving gives $\\rho_1 = 6$ and $\\rho_2 = 2$."
  },
  {
    id: 11,
    set: 1,
    subject: "Physics",
    question: "$10\\text{ g}$ of ice at $-10^\\circ\\text{C}$ is mixed with $10\\text{ g}$ of water at $0^\\circ\\text{C}$. The amount of heat required to raise the temperature of the mixture to $10^\\circ\\text{C}$ is:",
    options: ["$400\\text{ cal}$", "$550\\text{ cal}$", "$1050\\text{ cal}$", "$1200\\text{ cal}$"],
    answer: 2,
    solution: "i. Heating ice to $0^\\circ\\text{C}$: $Q_1 = 10 \\times 0.5 \\times 10 = 50\\text{ cal}$. ii. Melting ice at $0^\\circ\\text{C}$: $Q_2 = 10 \\times 80 = 800\\text{ cal}$. iii. Heating total water ($20\\text{ g}$) from $0^\\circ\\text{C}$ to $10^\\circ\\text{C}$: $Q_3 = 20 \\times 1 \\times 10 = 200\\text{ cal}$. Total heat $Q = 50 + 800 + 200 = 1050\\text{ cal}$."
  },
  {
    id: 12,
    set: 1,
    subject: "Physics",
    question: "When a short circuit condition occurs, the current in the circuit:",
    options: ["Becomes zero", "Remains constant", "Increases substantially", "Keeps on changing randomly"],
    answer: 2,
    solution: "A short circuit reduces circuit resistance almost to zero, leading to an immediate and substantial surge in current ($I = V/R \\to \\infty$)."
  },
  {
    id: 13,
    set: 1,
    subject: "Physics",
    question: "The RMS speed of oxygen at room temperature is about $500\\text{ m/s}$. The RMS speed of hydrogen at the same temperature is:",
    options: ["$125\\text{ m/s}$", "$2000\\text{ m/s}$", "$8000\\text{ m/s}$", "$31\\text{ m/s}$"],
    answer: 1,
    solution: "$v_{\\text{rms}} \\propto \\dfrac{1}{\\sqrt{M}}$. Therefore, $\\dfrac{v_{\\text{H}_2}}{v_{\\text{O}_2}} = \\sqrt{\\dfrac{M_{\\text{O}_2}}{M_{\\text{H}_2}}} = \\sqrt{\\dfrac{32}{2}} = 4 \\implies v_{\\text{H}_2} = 4 \\times 500\\text{ m/s} = 2000\\text{ m/s}$."
  },
  {
    id: 14,
    set: 1,
    subject: "Physics",
    question: "The ratio of specific heats in terms of degrees of freedom ($n$) is given by:",
    options: ["$1 + \\dfrac{n}{3}$", "$1 + \\dfrac{2}{n}$", "$1 + \\dfrac{n}{2}$", "$1 + \\dfrac{1}{n}$"],
    answer: 1,
    solution: "For an ideal gas with $n$ degrees of freedom, $C_v = \\frac{n}{2}R$ and $C_p = \\left(\\frac{n}{2}+1\\right)R$. Hence, $\\gamma = \\dfrac{C_p}{C_v} = 1 + \\dfrac{2}{n}$."
  },
  {
    id: 15,
    set: 1,
    subject: "Physics",
    question: "A dielectric of dielectric constant $K$ is introduced such that half of the area of a capacitor of capacitance $C$ is occupied by it. The new capacitance is:",
    options: ["$2C$", "$\\dfrac{C}{2}$", "$\\dfrac{(1+K)C}{2}$", "$2C(1+K)$"],
    answer: 2,
    solution: "Dividing plate area forms two capacitors connected in parallel: $C' = C_1 + C_2 = \\dfrac{K\\varepsilon_0(A/2)}{d} + \\dfrac{\\varepsilon_0(A/2)}{d} = \\dfrac{(1+K)C}{2}$."
  },
  {
    id: 16,
    set: 1,
    subject: "Physics",
    question: "A thin wire of resistance $4\\,\\Omega$ is bent to form a circle. The resistance across any diameter is:",
    options: ["$4\\,\\Omega$", "$1\\,\\Omega$", "$2\\,\\Omega$", "$8\\,\\Omega$"],
    answer: 1,
    solution: "Across the diameter, the ring divides into two semicircles in parallel, each having resistance $R_1 = R_2 = \\dfrac{4\\,\\Omega}{2} = 2\\,\\Omega$. $R_{\\text{eq}} = \\dfrac{2 \\times 2}{2 + 2} = 1\\,\\Omega$."
  },
  {
    id: 17,
    set: 1,
    subject: "Physics",
    question: "Four resistors, $100\\,\\Omega, 200\\,\\Omega, 300\\,\\Omega$ and $400\\,\\Omega$ are connected to form the four sides of a square. The resistors can be connected in any order. What is the maximum possible equivalent resistance across the diagonal of the square?",
    options: ["$210\\,\\Omega$", "$230\\,\\Omega$", "$250\\,\\Omega$", "$240\\,\\Omega$"],
    answer: 2,
    solution: "Across a diagonal, two pairs of resistors form two parallel paths with total sum $R_{\\text{total}} = 1000\\,\\Omega$. Equivalent resistance $R_{\\text{eq}} = \\dfrac{S_1 S_2}{S_1 + S_2}$ is maximized when $S_1 = S_2 = 500\\,\\Omega$. Arranging $(100 + 400) = 500\\,\\Omega$ and $(200 + 300) = 500\\,\\Omega$ gives: $R_{\\text{eq, max}} = \\dfrac{500 \\times 500}{500 + 500} = 250\\,\\Omega$."
  },
  {
    id: 18,
    set: 1,
    subject: "Physics",
    question: "The equation of a progressive wave is given by $y = 15\\sin(660\\pi t - 0.02\\pi x)\\text{ cm}$. The frequency of the wave is:",
    options: ["$332\\text{ Hz}$", "$330\\text{ Hz}$", "$365\\text{ Hz}$", "$660\\text{ Hz}$"],
    answer: 1,
    solution: "Comparing with $y = A\\sin(\\omega t - kx)$, angular frequency $\\omega = 660\\pi = 2\\pi f \\implies f = \\dfrac{660\\pi}{2\\pi} = 330\\text{ Hz}$."
  },
  {
    id: 19,
    set: 1,
    subject: "Physics",
    question: "A spherical convex surface of power $5\\text{ D}$ separates object and image space of refractive indices $1.0$ and $4/3$ respectively. The radius of curvature of the surface is:",
    options: ["$20\\text{ cm}$", "$1\\text{ cm}$", "$4\\text{ cm}$", "$5\\text{ cm}$"],
    answer: 3,
    solution: "Second focal length $f_2 = \\dfrac{1}{P} = \\dfrac{1}{5}\\text{ m} = 20\\text{ cm}$. Using the single surface refraction formula: $f_2 = \\dfrac{\\mu_2 R}{\\mu_2 - \\mu_1} \\implies 20 = \\dfrac{\\frac{4}{3}R}{\\frac{4}{3} - 1} = 4R \\implies R = 5\\text{ cm}$."
  },
  {
    id: 20,
    set: 1,
    subject: "Physics",
    question: "An interference pattern is obtained with two coherent sources of intensity ratio $n:1$. The ratio $\\dfrac{I_{\\max} - I_{\\min}}{I_{\\max} + I_{\\min}}$ will be maximum if:",
    options: ["$n = 1$", "$n = 2$", "$n = 3$", "$n = 4$"],
    answer: 0,
    solution: "Since $I \\propto A^2$, $I_{\\max} = (\\sqrt{n}+1)^2 I_0$ and $I_{\\min} = (\\sqrt{n}-1)^2 I_0$. Fringe visibility is: $V = \\dfrac{I_{\\max} - I_{\\min}}{I_{\\max} + I_{\\min}} = \\dfrac{2\\sqrt{n}}{n+1}$. By the AM-GM inequality, $\\dfrac{2\\sqrt{n}}{n+1} \\le 1$, reaching its maximum of $1$ when $n = 1$ (complete constructive and destructive interference)."
  },
  {
    id: 21,
    set: 1,
    subject: "Physics",
    question: "A positive charge $Q$ is situated at the centre of a cube. The electric flux through any face of the cube is (in SI units):",
    options: ["$\\dfrac{Q}{4\\pi\\varepsilon_0}$", "$\\dfrac{Q}{6\\varepsilon_0}$", "$\\dfrac{2Q}{\\varepsilon_0}$", "$4\\pi\\varepsilon_0$"],
    answer: 1,
    solution: "According to Gauss's Law, the total electric flux passing through the entire closed surface of the cube is $\\Phi_{\\text{total}} = \\dfrac{Q}{\\varepsilon_0}$. By cubic symmetry, the flux is equally shared across all 6 faces: $\\Phi_{\\text{face}} = \\dfrac{\\Phi_{\\text{total}}}{6} = \\dfrac{Q}{6\\varepsilon_0}$."
  },
  {
    id: 22,
    set: 1,
    subject: "Physics",
    question: "A proton of mass $m$ moving with a speed $v$ ($v \\ll c$, velocity of light in vacuum) completes a circular orbit in time $T$ in a uniform magnetic field. If the speed of the proton is increased to $\\sqrt{2}\\,v$, what will be the time needed to complete the circular orbit?",
    options: ["$\\sqrt{2}\\,T$", "$T$", "$\\dfrac{T}{\\sqrt{2}}$", "$\\dfrac{T}{2}$"],
    answer: 1,
    solution: "The orbital period of a charged particle moving perpendicular to a uniform magnetic field is $T = \\dfrac{2\\pi m}{qB}$. The time period depends only on the charge-to-mass ratio and the magnetic field strength, making it completely independent of speed $v$. Thus, the time period remains $T$."
  },
  {
    id: 23,
    set: 1,
    subject: "Physics",
    question: "Two coils of self-inductances $6\\text{ mH}$ and $8\\text{ mH}$ are connected in series and are adjusted for highest coefficient of coupling. Equivalent self-inductance $L$ for the assembly is approximately:",
    options: ["$50\\text{ mH}$", "$28\\text{ mH}$", "$36\\text{ mH}$", "$18\\text{ mH}$"],
    answer: 1,
    solution: "The highest coefficient of coupling corresponds to $k = 1$. The mutual inductance is $M = k\\sqrt{L_1 L_2} = 1 \\times \\sqrt{6 \\times 8} = \\sqrt{48} \\approx 6.93\\text{ mH}$. In series aiding configuration, the maximum equivalent inductance is $L_{\\text{eq}} = L_1 + L_2 + 2M = 6 + 8 + 2(6.93) \\approx 27.86\\text{ mH} \\approx 28\\text{ mH}$."
  },
  {
    id: 24,
    set: 1,
    subject: "Physics",
    question: "An alternating current is flowing through a series $L$-$C$-$R$ circuit. It is found that the current reaches a value of $1\\text{ mA}$ at both $200\\text{ Hz}$ and $800\\text{ Hz}$ frequency. What is the resonance frequency of the circuit?",
    options: ["$600\\text{ Hz}$", "$300\\text{ Hz}$", "$500\\text{ Hz}$", "$400\\text{ Hz}$"],
    answer: 3,
    solution: "In a series $L$-$C$-$R$ circuit, the resonance curve plotted on a linear scale has geometric symmetry with respect to frequency. Equal current values occur at frequencies $f_1$ and $f_2$ related by $f_0 = \\sqrt{f_1 f_2} = \\sqrt{200 \\times 800} = \\sqrt{160000} = 400\\text{ Hz}$."
  },
  {
    id: 25,
    set: 1,
    subject: "Physics",
    question: "A hollow cylinder with both sides open generates a frequency $f$ in air. When the cylinder is vertically immersed into water by half its length, the frequency will be:",
    options: ["$2f$", "$f$", "$\\dfrac{3f}{2}$", "$\\dfrac{2f}{3}$"],
    answer: 1,
    solution: "For an open-ended pipe of length $L$: fundamental frequency $f = \\dfrac{v}{2L}$. When immersed by half its length, the remaining vibrating air column is of length $L' = \\dfrac{L}{2}$ with one end closed by water. Its fundamental frequency is $f' = \\dfrac{v}{4L'} = \\dfrac{v}{4(L/2)} = \\dfrac{v}{2L} = f$."
  },
  {
    id: 26,
    set: 1,
    subject: "Physics",
    question: "For nuclei with mass numbers close to $119$ and $238$, the binding energies per nucleon are approximately $7.6\\text{ MeV}$ and $8.6\\text{ MeV}$, respectively. If a nucleus of mass number $238$ breaks into two nuclei of nearly equal masses, what will be the approximate amount of energy released in the process of fission?",
    options: ["$119\\text{ MeV}$", "$238\\text{ MeV}$", "$2047\\text{ MeV}$", "$1142\\text{ MeV}$"],
    answer: 1,
    solution: "Total initial binding energy: $E_1 = 238 \\times 8.6\\text{ MeV}$. Total final binding energy: $E_2 = 2 \\times (119 \\times 7.6) = 238 \\times 7.6\\text{ MeV}$. The change in binding energy magnitude is $\\Delta E = 238 \\times |8.6 - 7.6|\\text{ MeV} = 238 \\times 1.0\\text{ MeV} = 238\\text{ MeV}$."
  },
  {
    id: 27,
    set: 1,
    subject: "Physics",
    question: "If the half-life of a radioactive nucleus is $3\\text{ days}$, nearly what fraction of the initial number of nuclei will decay on the third day? (Given: $\\sqrt[3]{0.25} \\approx 0.63$)",
    options: ["$0.63$", "$0.5$", "$0.37$", "$0.13$"],
    answer: 3,
    solution: "Number of nuclei remaining at time $t$ is $N(t) = N_0 \\left(\\frac{1}{2}\\right)^{t/T_{1/2}}$. At the end of day 2 ($t = 2\\text{ d}$): $N(2) = N_0 (2)^{-2/3} = N_0 (4^{-1/3}) = N_0 \\sqrt[3]{0.25} \\approx 0.63\\,N_0$. At the end of day 3 ($t = 3\\text{ d}$): $N(3) = N_0 (2)^{-3/3} = 0.5\\,N_0$. The fraction decaying during the 3rd day is $\\dfrac{\\Delta N}{N_0} = \\dfrac{N(2) - N(3)}{N_0} = 0.63 - 0.50 = 0.13$."
  },
  {
    id: 28,
    set: 1,
    subject: "Physics",
    question: "$10^{20}$ photons of wavelength $660\\text{ nm}$ are emitted per second from a lamp. The wattage of the lamp is ($h = 6.6 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$):",
    options: ["$60\\text{ W}$", "$30\\text{ W}$", "$120\\text{ W}$", "$150\\text{ W}$"],
    answer: 1,
    solution: "Power (wattage) is the energy emitted per second: $P = n\\left(\\dfrac{hc}{\\lambda}\\right) = 10^{20} \\times \\dfrac{6.6 \\times 10^{-34} \\times 3 \\times 10^8}{660 \\times 10^{-9}} = \\dfrac{1.98 \\times 10^{-5}}{6.6 \\times 10^{-7}} = 30\\text{ W}$."
  },
  {
    id: 29,
    set: 1,
    subject: "Physics",
    question: "The Curie temperatures of cobalt and iron are $1400\\text{ K}$ and $1000\\text{ K}$ respectively. At $T = 1600\\text{ K}$, the ratio of magnetic susceptibility of cobalt to that of iron is:",
    options: ["$1/3$", "$3$", "$7/5$", "$5/7$"],
    answer: 1,
    solution: "By the Curie-Weiss law for ferromagnetic materials above their Curie points: $\\chi \\propto \\dfrac{1}{T - T_c}$. Evaluating the ratio at $T = 1600\\text{ K}$: $\\dfrac{\\chi_{\\text{Co}}}{\\chi_{\\text{Fe}}} = \\dfrac{T - T_{c,\\text{Fe}}}{T - T_{c,\\text{Co}}} = \\dfrac{1600 - 1000}{1600 - 1400} = \\dfrac{600}{200} = 3$."
  },
  {
    id: 30,
    set: 1,
    subject: "Physics",
    question: "A coil having $9\\text{ turns}$ carrying a current produces magnetic field $B_1$ at the centre. Now the coil is rewounded into $3\\text{ turns}$ carrying same current. Then, the magnetic field at the centre $B_2 =$",
    options: ["$B_1/3$", "$3B_1$", "$9B_1$", "$B_1/9$"],
    answer: 3,
    solution: "For a circular coil of wire of fixed length $L$, the radius is $r = \\dfrac{L}{2\\pi N}$, meaning $r \\propto \\dfrac{1}{N}$. The magnetic field at the center is $B = \\dfrac{\\mu_0 N I}{2r} \\propto \\dfrac{N}{r} \\propto N^2$. Taking the ratio for turns changing from $N_1 = 9$ to $N_2 = 3$: $\\dfrac{B_2}{B_1} = \\left(\\dfrac{N_2}{N_1}\\right)^2 = \\left(\\dfrac{3}{9}\\right)^2 = \\dfrac{1}{9} \\implies B_2 = \\dfrac{B_1}{9}$."
  },

  // ==========================================================================
  // PART II: CHEMISTRY (Questions 31 - 60)
  // ==========================================================================
  {
    id: 31,
    set: 1,
    subject: "Chemistry",
    question: "Dissolving $120\\text{ g}$ of urea in $1000\\text{ g}$ of water gave a solution of density $1.15\\text{ g/mL}$. The molarity of the solution is:",
    options: ["$1.78\\text{ M}$", "$2\\text{ M}$", "$2.05\\text{ M}$", "$2.22\\text{ M}$"],
    answer: 2,
    solution: "Molar mass of urea ($\\mathrm{NH_2CONH_2}$) $= 60\\text{ g/mol}$. Moles of urea $= \\dfrac{120}{60} = 2\\text{ mol}$. Total mass of solution $= 120\\text{ g} + 1000\\text{ g} = 1120\\text{ g}$. Volume of solution $= \\dfrac{\\text{Mass}}{\\text{Density}} = \\dfrac{1120\\text{ g}}{1.15\\text{ g/mL}} = 973.91\\text{ mL} = 0.9739\\text{ L}$. $\\text{Molarity} = \\dfrac{\\text{Moles}}{\\text{Volume in Litres}} = \\dfrac{2\\text{ mol}}{0.9739\\text{ L}} \\approx 2.05\\text{ M}$."
  },
  {
    id: 32,
    set: 1,
    subject: "Chemistry",
    question: "Among the following, which is least acidic?",
    options: ["Phenol", "$o$-Cresol", "$p$-Nitrophenol", "$p$-Chlorophenol"],
    answer: 1,
    solution: "Electron-withdrawing groups ($-\\mathrm{NO_2}$, $-\\mathrm{Cl}$) stabilize the phenoxide ion and increase acidity. Electron-donating methyl groups ($-\\mathrm{CH_3}$) destabilize the phenoxide ion through $+I$ and hyperconjugation, decreasing acidity below that of unsubstituted phenol. Thus, $o$-cresol is the least acidic."
  },
  {
    id: 33,
    set: 1,
    subject: "Chemistry",
    question: "Anisole can be prepared by the action of methyl iodide on sodium phenate. The reaction is called:",
    options: ["Wurtz reaction", "Williamson's reaction", "Fittig's reaction", "Étard's reaction"],
    answer: 1,
    solution: "The nucleophilic substitution of an alkyl halide by an alkoxide/phenoxide ion to form an ether is Williamson's ether synthesis: $\\mathrm{C_6H_5O^-Na^+ + CH_3I \\longrightarrow C_6H_5OCH_3 + NaI}$."
  },
  {
    id: 34,
    set: 1,
    subject: "Chemistry",
    question: "$0.48\\text{ g}$ of an organic compound on complete combustion produced $0.22\\text{ g}$ of $\\mathrm{CO_2}$. The percentage of $\\mathrm{C}$ in the given organic compound is:",
    options: ["$25\\%$", "$50\\%$", "$12.5\\%$", "$87.5\\%$"],
    answer: 2,
    solution: "$\\text{Mass of Carbon} = \\dfrac{12}{44} \\times 0.22\\text{ g} = 0.06\\text{ g}$. $\\%\\,\\mathrm{C} = \\dfrac{\\text{Mass of C}}{\\text{Total mass}} \\times 100 = \\dfrac{0.06}{0.48} \\times 100 = 12.5\\%$."
  },
  {
    id: 35,
    set: 1,
    subject: "Chemistry",
    question: "The number of orbitals associated with the 'N' shell of an atom is:",
    options: ["$16$", "$32$", "$3$", "$4$"],
    answer: 0,
    solution: "The number of orbitals in a principal shell $n$ is $n^2$. For the 'N' shell ($n = 4$): $\\text{Number of orbitals} = 4^2 = 16$ ($1\\times 4s,\\ 3\\times 4p,\\ 5\\times 4d,\\ 7\\times 4f$)."
  },
  {
    id: 36,
    set: 1,
    subject: "Chemistry",
    question: "When the same quantity of heat is absorbed by the system at two different temperatures $T_1$ and $T_2$, such that $T_1 > T_2$, change in entropies are $\\Delta S_1$ and $\\Delta S_2$ respectively. Then:",
    options: ["$\\Delta S_1 < \\Delta S_2$", "$\\Delta S_1 = \\Delta S_2$", "$S_1 > S_2$", "$\\Delta S_2 < \\Delta S_1$"],
    answer: 0,
    solution: "Entropy change is $\\Delta S = \\dfrac{q_{\\text{rev}}}{T}$. Since $q$ is constant and $T_1 > T_2$, it follows that $\\Delta S_1 < \\Delta S_2$."
  },
  {
    id: 37,
    set: 1,
    subject: "Chemistry",
    question: "$1\\text{ mole}$ of $\\mathrm{HI}$ is heated in a closed container of capacity $2\\text{ L}$. At equilibrium, half a mole of $\\mathrm{HI}$ is dissociated. The equilibrium constant of the reaction is:",
    options: ["$0.5$", "$0.25$", "$0.35$", "$1$"],
    answer: 1,
    solution: "$2\\mathrm{HI}(g) \\rightleftharpoons \\mathrm{H_2}(g) + \\mathrm{I_2}(g)$. Remaining $\\mathrm{HI} = 1 - 0.5 = 0.5\\text{ mol}$. Produced moles: $n_{\\mathrm{H_2}} = n_{\\mathrm{I_2}} = \\dfrac{0.5}{2} = 0.25\\text{ mol}$. $K_c = \\dfrac{[\\mathrm{H_2}][\\mathrm{I_2}]}{[\\mathrm{HI}]^2} = \\dfrac{(0.25)^2}{(0.5)^2} = 0.25$."
  },
  {
    id: 38,
    set: 1,
    subject: "Chemistry",
    question: "A mixture of phenol and aniline shows negative deviation from Raoult's law. This is due to the formation of:",
    options: [
      "Polar covalent bond",
      "Non-polar covalent bond",
      "Intermolecular hydrogen bond",
      "Intramolecular hydrogen bond"
    ],
    answer: 2,
    solution: "The phenolic $-\\mathrm{OH}$ group forms strong intermolecular hydrogen bonds with the lone pair on the $-\\mathrm{NH_2}$ nitrogen of aniline ($\\mathrm{-O-H\\cdots N-}$). This lowers the vapor pressure below ideal behavior, causing negative deviation."
  },
  {
    id: 39,
    set: 1,
    subject: "Chemistry",
    question: "In which of the following compounds, an element exhibits two different oxidation states?",
    options: ["$\\mathrm{NH_4NO_3}$", "$\\mathrm{N_2H_4}$", "$\\mathrm{N_3H}$", "$\\mathrm{NH_2CONH_2}$"],
    answer: 0,
    solution: "In $\\mathrm{NH_4NO_3}$, the ammonium cation ($\\mathrm{NH_4^+}$) has nitrogen in the $-3$ oxidation state, while the nitrate anion ($\\mathrm{NO_3^-}$) has nitrogen in the $+5$ oxidation state."
  },
  {
    id: 40,
    set: 1,
    subject: "Chemistry",
    question: "How many coulombs are required to oxidise $0.1\\text{ mole}$ of $\\mathrm{H_2O}$ to oxygen?",
    options: ["$1.93 \\times 10^5\\text{ C}$", "$1.93 \\times 10^4\\text{ C}$", "$3.86 \\times 10^4\\text{ C}$", "$9.65 \\times 10^3\\text{ C}$"],
    answer: 1,
    solution: "The reaction is $\\mathrm{H_2O \\longrightarrow \\frac{1}{2}O_2 + 2H^+ + 2e^-}$. Oxidizing $1\\text{ mol}$ of $\\mathrm{H_2O}$ requires $2\\text{ F}$ of charge: $Q = 0.1 \\times 2 \\times 96500\\text{ C} = 1.93 \\times 10^4\\text{ C}$."
  },
  {
    id: 41,
    set: 1,
    subject: "Chemistry",
    question: "For $n^{\\text{th}}$ order of reaction, half-life is directly proportional to:",
    options: ["$\\dfrac{1}{a^{1-n}}$", "$a^{n-1}$", "$a^{1-n}$", "$\\dfrac{2}{a^{n-1}}$"],
    answer: 2,
    solution: "The relationship between half-life and initial concentration $a$ for an $n^{\\text{th}}$-order reaction is $t_{1/2} \\propto \\dfrac{1}{a^{n-1}} = a^{1-n}$."
  },
  {
    id: 42,
    set: 1,
    subject: "Chemistry",
    question: "The property of halogens which is not correctly matched is:",
    options: [
      "$\\mathrm{F > Cl > Br > I}$ (Electronegativity)",
      "$\\mathrm{I > Br > Cl > F}$ (Density)",
      "$\\mathrm{F > Cl > Br > I}$ (Electron gain enthalpy)",
      "$\\mathrm{F > Cl > Br > I}$ (Ionization enthalpy)"
    ],
    answer: 2,
    solution: "The correct order of negative electron gain enthalpy is $\\mathrm{Cl > F > Br > I}$. Due to high electron-electron repulsion in the compact $2p$ shell of fluorine, chlorine has a higher electron affinity than fluorine."
  },
  {
    id: 43,
    set: 1,
    subject: "Chemistry",
    question: "The formal charge on the central oxygen atom in ozone is:",
    options: ["$-1$", "$0$", "$+2$", "$+1$"],
    answer: 3,
    solution: "In ozone ($\\mathrm{O = \\overset{\\oplus}{O} - O^\\ominus}$), the central oxygen has 6 valence electrons, 2 non-bonding electrons (one lone pair), and 6 bonding electrons (3 bonds): $\\text{Formal Charge} = 6 - 2 - \\dfrac{6}{2} = +1$."
  },
  {
    id: 44,
    set: 1,
    subject: "Chemistry",
    question: "The state of hybrid orbitals of carbon in $\\mathrm{CO_2}$, $\\mathrm{CH_4}$ and $\\mathrm{CO_3^{2-}}$ respectively is:",
    options: ["$sp^3$, $sp^2$ and $sp$", "$sp^3$, $sp$ and $sp^2$", "$sp$, $sp^3$ and $sp^2$", "$sp^2$, $sp^3$ and $sp$"],
    answer: 2,
    solution: "$\\mathrm{CO_2}$ has $2\\ \\sigma$ bonds ($sp$), $\\mathrm{CH_4}$ has $4\\ \\sigma$ bonds ($sp^3$), and $\\mathrm{CO_3^{2-}}$ has $3\\ \\sigma$ bonds ($sp^2$)."
  },
  {
    id: 45,
    set: 1,
    subject: "Chemistry",
    question: "Copper is extracted from copper pyrites by:",
    options: ["Thermal decomposition", "Reduction by coke", "Electrometallurgy", "Auto reduction"],
    answer: 3,
    solution: "Extraction involves auto-reduction (self-reduction) in the converter: $\\mathrm{2Cu_2O + Cu_2S \\longrightarrow 6Cu + SO_2\\uparrow}$."
  },
  {
    id: 46,
    set: 1,
    subject: "Chemistry",
    question: "The function of potassium ethyl xanthate in froth floatation process is to make the ore:",
    options: ["Lighter", "Hydrophobic", "Hydrophilic", "Heavier"],
    answer: 1,
    solution: "Xanthate acts as a collector by coating the mineral surface with a non-polar hydrocarbon layer, making the ore hydrophobic (water-repellent) so it floats with the froth."
  },
  {
    id: 47,
    set: 1,
    subject: "Chemistry",
    question: "$\\mathrm{H_2O_2}$ is:",
    options: [
      "An oxidising agent",
      "A reducing agent",
      "Both oxidising agent & reducing agent",
      "Neither oxidising nor reducing agent"
    ],
    answer: 2,
    solution: "Oxygen in $\\mathrm{H_2O_2}$ has an intermediate oxidation state of $-1$, allowing it to act as both an oxidant (reducing to $-2$ in $\\mathrm{H_2O}$) and a reductant (oxidizing to $0$ in $\\mathrm{O_2}$)."
  },
  {
    id: 48,
    set: 1,
    subject: "Chemistry",
    question: "Which of the following metallic oxide exhibits amphoteric nature?",
    options: ["$\\mathrm{CaO}$", "$\\mathrm{Al_2O_3}$", "$\\mathrm{Na_2O}$", "$\\mathrm{BaO}$"],
    answer: 1,
    solution: "$\\mathrm{Al_2O_3}$ reacts with both acids and bases to yield salts, demonstrating amphoteric behavior. The others are strictly basic oxides."
  },
  {
    id: 49,
    set: 1,
    subject: "Chemistry",
    question: "What is the oxidation number of $\\mathrm{S}$ in $\\mathrm{H_2S_2O_8}$?",
    options: ["$+5$", "$+4$", "$+7$", "$+6$"],
    answer: 3,
    solution: "Marshall's acid contains one peroxo linkage ($-\\mathrm{O-O}-$): $2(+1) + 2(x) + 6(-2) + 2(-1) = 0 \\implies 2x = 12 \\implies x = +6$."
  },
  {
    id: 50,
    set: 1,
    subject: "Chemistry",
    question: "What will be the value of $x$ in $\\mathrm{Fe}^{x+}$, if the magnetic moment $\\mu = \\sqrt{24}\\text{ BM}$?",
    options: ["$+3$", "$0$", "$+1$", "$+2$"],
    answer: 3,
    solution: "$\\mu = \\sqrt{n(n+2)} = \\sqrt{24} \\implies n = 4$ unpaired electrons. $\\mathrm{Fe}^{2+}$ has configuration $[\\mathrm{Ar}]\\,3d^6$, which contains 4 unpaired electrons. Hence, $x = +2$."
  },
  {
    id: 51,
    set: 1,
    subject: "Chemistry",
    question: "In the complex ion $[\\mathrm{Fe(C_2O_4)_3}]^{3-}$, the co-ordination number of $\\mathrm{Fe}$ is:",
    options: ["$4$", "$5$", "$6$", "$3$"],
    answer: 2,
    solution: "Oxalate ($\\mathrm{C_2O_4^{2-}}$) is a bidentate ligand. With 3 oxalate ions, the coordination number is $3 \\times 2 = 6$."
  },
  {
    id: 52,
    set: 1,
    subject: "Chemistry",
    question: "Which of the following is an organometallic compound?",
    options: ["$\\mathrm{CH_3COONa}$", "$\\mathrm{CH_3CH_2MgBr}$", "$(\\mathrm{CH_3COO})_2\\mathrm{Ca}$", "$\\mathrm{CH_3ONa}$"],
    answer: 1,
    solution: "Ethylmagnesium bromide ($\\mathrm{CH_3CH_2-Mg-Br}$) is a Grignard reagent containing a direct metal-to-carbon bond ($\\mathrm{C-Mg}$)."
  },
  {
    id: 53,
    set: 1,
    subject: "Chemistry",
    question: "Which of the following is not a green house gas?",
    options: ["$\\mathrm{CFC}$", "$\\mathrm{CO_2}$", "$\\mathrm{O_2}$", "$\\mathrm{NO_2}$"],
    answer: 2,
    solution: "Homonuclear diatomic molecules such as $\\mathrm{O_2}$ lack dipole moments and do not absorb infrared radiation."
  },
  {
    id: 54,
    set: 1,
    subject: "Chemistry",
    question: "Arrange benzene, $n$-hexane and ethyne in decreasing order of their acidic behavior:",
    options: [
      "$\\text{Benzene} > n\\text{-hexane} > \\text{Ethyne}$",
      "$\\text{Ethyne} > n\\text{-hexane} > \\text{Benzene}$",
      "$\\text{Ethyne} > \\text{Benzene} > n\\text{-hexane}$",
      "$n\\text{-hexane} > \\text{Benzene} > \\text{Ethyne}$"
    ],
    answer: 2,
    solution: "Acidic strength tracks hybridization $s$-character: Ethyne ($sp, 50\\%$) $>$ Benzene ($sp^2, 33.3\\%$) $>$ $n$-hexane ($sp^3, 25\\%$)."
  },
  {
    id: 55,
    set: 1,
    subject: "Chemistry",
    question: "Which of the following is the strongest base?",
    options: ["$\\mathrm{CH_3COO^-}$", "$\\mathrm{Cl^-}$", "$\\mathrm{OH^-}$", "$\\mathrm{CH_3O^-}$"],
    answer: 3,
    solution: "The $+I$ inductive effect of the methyl group increases electron density on the oxygen in methoxide ($\\mathrm{CH_3O^-}$), making it more basic than hydroxide ($\\mathrm{OH^-}$)."
  },
  {
    id: 56,
    set: 1,
    subject: "Chemistry",
    question: "The hydrocarbon which can react with sodium in liquid ammonia is:",
    options: ["Styrene", "Acetylene", "Propylene", "Pentane"],
    answer: 1,
    solution: "Terminal alkynes have weakly acidic $sp$ $\\mathrm{C-H}$ bonds. Acetylene reacts with $\\mathrm{Na}$ in liquid $\\mathrm{NH_3}$ to evolve hydrogen gas: $\\mathrm{HC\\equiv CH + 2Na \\xrightarrow{\\text{liq. } NH_3} NaC\\equiv CNa + H_2\\uparrow}$."
  },
  {
    id: 57,
    set: 1,
    subject: "Chemistry",
    question: "Hydrolysis of a cyanohydrin derivative produces:",
    options: ["Carboxylic acid", "Alcohols", "Aldehydes", "Ketones"],
    answer: 0,
    solution: "Hydrolysis of the nitrile group ($-\\mathrm{CN}$) converts it into a carboxylic acid group ($-\\mathrm{COOH}$), forming an $\\alpha$-hydroxy carboxylic acid."
  },
  {
    id: 58,
    set: 1,
    subject: "Chemistry",
    question: "The setting time of cement is lowered by adding:",
    options: ["Oxides of aluminium", "Gypsum", "Oxides of magnesium", "Silica"],
    answer: 0,
    solution: "Alumina ($\\mathrm{Al_2O_3}$) accelerates hydration through tricalcium aluminate formation, shortening setting time. Gypsum retards setting time."
  },
  {
    id: 59,
    set: 1,
    subject: "Chemistry",
    question: "Which one of the following oxides of nitrogen is known as the 'anhydride' of nitric acid?",
    options: ["$\\mathrm{N_2O}$", "$\\mathrm{N_2O_3}$", "$\\mathrm{NO_2}$", "$\\mathrm{N_2O_5}$"],
    answer: 3,
    solution: "Hydration of dinitrogen pentoxide yields nitric acid with nitrogen retaining its $+5$ oxidation state: $\\mathrm{N_2O_5 + H_2O \\longrightarrow 2HNO_3}$."
  },
  {
    id: 60,
    set: 1,
    subject: "Chemistry",
    question: "The $\\text{pH}$ of $0.01\\text{ N}$ lime water is:",
    options: ["$13.09$", "$12$", "$12.3$", "$9.8$"],
    answer: 1,
    solution: "For fully dissociated $\\mathrm{Ca(OH)_2}$: $[\\mathrm{OH^-}] = \\text{Normality} = 0.01\\text{ N} = 10^{-2}\\text{ M}$. $\\text{pOH} = -\\log_{10}(10^{-2}) = 2 \\implies \\text{pH} = 14 - 2 = 12$."
  },

  // ==========================================================================
  // PART III: ENGLISH (Questions 61 - 90)
  // ==========================================================================
  // Reading Comprehension (Q1 to Q5 / Global IDs 61-65)
  {
    id: 61,
    set: 1,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The achievement of science in the twentieth century has been very great. Its influence can be felt in every sphere of life. From the small pins and needles to the huge iron sheets and joints most of the things we require for our everyday use come out of factories where scientific principles are utilized for practical ends. Science has enabled man to bring forces of nature under control and to use them for his own advantage. It has brought the distant parts of the world close together. Our knowledge of the universe has been much widened on account of the untiring efforts of the astronomers like Jeans and Eddington. Remarkable cures of human diseases have been possible owing to the discovery of some wonderful medicines.",
    question: "The main idea of the passage is:",
    options: [
      "The impact of science can be felt in every sphere of life",
      "Science is an anathema",
      "Nothing is beyond the purview of science",
      "Science can work miracles"
    ],
    answer: 0,
    solution: "The text explicitly opens with: \"Its influence can be felt in every sphere of life,\" which serves as the central premise illustrated by practical tools, medicine, transport, and astronomy."
  },
  {
    id: 62,
    set: 1,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The achievement of science in the twentieth century has been very great. Its influence can be felt in every sphere of life. From the small pins and needles to the huge iron sheets and joints most of the things we require for our everyday use come out of factories where scientific principles are utilized for practical ends. Science has enabled man to bring forces of nature under control and to use them for his own advantage. It has brought the distant parts of the world close together. Our knowledge of the universe has been much widened on account of the untiring efforts of the astronomers like Jeans and Eddington. Remarkable cures of human diseases have been possible owing to the discovery of some wonderful medicines.",
    question: "The mode of approach is:",
    options: ["Logical", "Anatomical", "Descriptive", "Expository"],
    answer: 3,
    solution: "An expository piece informs, explains, and provides factual illustrations without taking an argumentative stance or narrating a personal story."
  },
  {
    id: 63,
    set: 1,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The achievement of science in the twentieth century has been very great. Its influence can be felt in every sphere of life. From the small pins and needles to the huge iron sheets and joints most of the things we require for our everyday use come out of factories where scientific principles are utilized for practical ends. Science has enabled man to bring forces of nature under control and to use them for his own advantage. It has brought the distant parts of the world close together. Our knowledge of the universe has been much widened on account of the untiring efforts of the astronomers like Jeans and Eddington. Remarkable cures of human diseases have been possible owing to the discovery of some wonderful medicines.",
    question: "What has enabled man to harness the forces of nature to the advantage of mankind?",
    options: ["Arts", "Oratory", "Bravery", "Science"],
    answer: 3,
    solution: "Directly stated in the fourth sentence: \"Science has enabled man to bring forces of nature under control and to use them for his own advantage.\""
  },
  {
    id: 64,
    set: 1,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The achievement of science in the twentieth century has been very great. Its influence can be felt in every sphere of life. From the small pins and needles to the huge iron sheets and joints most of the things we require for our everyday use come out of factories where scientific principles are utilized for practical ends. Science has enabled man to bring forces of nature under control and to use them for his own advantage. It has brought the distant parts of the world close together. Our knowledge of the universe has been much widened on account of the untiring efforts of the astronomers like Jeans and Eddington. Remarkable cures of human diseases have been possible owing to the discovery of some wonderful medicines.",
    question: "Science has proved a great boon for:",
    options: ["Scientists", "Artists", "Explorers", "Mankind"],
    answer: 3,
    solution: "The practical applications mentioned—manufacturing, medicine, connecting distant lands—benefit humanity (mankind) as a whole."
  },
  {
    id: 65,
    set: 1,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The achievement of science in the twentieth century has been very great. Its influence can be felt in every sphere of life. From the small pins and needles to the huge iron sheets and joints most of the things we require for our everyday use come out of factories where scientific principles are utilized for practical ends. Science has enabled man to bring forces of nature under control and to use them for his own advantage. It has brought the distant parts of the world close together. Our knowledge of the universe has been much widened on account of the untiring efforts of the astronomers like Jeans and Eddington. Remarkable cures of human diseases have been possible owing to the discovery of some wonderful medicines.",
    question: "The most appropriate title for the passage will be:",
    options: ["Science is a curse", "Science a great boon", "Achievements of science", "None of these"],
    answer: 2,
    solution: "The entire text centers around the first line: \"The achievement of science in the twentieth century has been very great.\" Hence, \"Achievements of science\" is the most fitting title."
  },

  // Vocabulary: Synonyms (Q6 to Q10 / Global IDs 66-70)
  {
    id: 66,
    set: 1,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "OBNOXIOUS",
    options: ["Depressing", "Disgusting", "Arrogant", "Filthy"],
    answer: 1,
    solution: "Obnoxious describes something offensive, repulsive, or highly unpleasant; disgusting is the closest synonym."
  },
  {
    id: 67,
    set: 1,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "DEFERENCE",
    options: ["Indifference", "Sympathy", "Respect", "Flattery"],
    answer: 2,
    solution: "Deference means polite submission and courteous regard shown to an elder or superior (respect)."
  },
  {
    id: 68,
    set: 1,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "ABROGATE",
    options: ["Repeal", "Destroy", "Delay", "Dismiss"],
    answer: 0,
    solution: "To abrogate an official law, statute, or treaty means to formally annul or repeal it."
  },
  {
    id: 69,
    set: 1,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "PARADOX",
    options: ["Paradise", "Question", "Puzzle", "Challenge"],
    answer: 2,
    solution: "A paradox is a seemingly self-contradictory statement or proposition that presents an enigma or puzzle."
  },
  {
    id: 70,
    set: 1,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "CENSURE",
    options: ["Criticize", "Appreciate", "Blame", "Abuse"],
    answer: 0,
    solution: "Censure denotes formal expression of severe disapproval, meaning to criticize sternly."
  },

  // Grammar & Fill-in-the-Blanks (Q11 to Q15 / Global IDs 71-75)
  {
    id: 71,
    set: 1,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "The flash of the torch ________ a cobra.",
    options: ["Exposed", "Displayed", "Disclosed", "Revealed"],
    answer: 3,
    solution: "Revealed is the idiomatic fit for sudden illumination bringing an unseen object into plain sight."
  },
  {
    id: 72,
    set: 1,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "He held ________ to the books passionately.",
    options: ["On", "In", "Off", "Away"],
    answer: 0,
    solution: "The phrasal verb hold on to means to grip firmly or cling to something with tenacity."
  },
  {
    id: 73,
    set: 1,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "She stood ________ the crowd quite amazed.",
    options: ["in", "within", "among", "into"],
    answer: 2,
    solution: "The preposition among is used when referring to being surrounded by a collective, indistinct group of multiple entities or people."
  },
  {
    id: 74,
    set: 1,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "He was caught red-handed and could not ________ the charges.",
    options: ["refute", "refuse", "rebuke", "revoke"],
    answer: 0,
    solution: "To refute means to prove a statement, accusation, or charge to be wrong or false."
  },
  {
    id: 75,
    set: 1,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "It'll rain soon, ________?",
    options: ["won't it", "bought it", "isn't it", "may it"],
    answer: 0,
    solution: "The sentence starts with the affirmative future auxiliary \"It will\" (It'll), which takes the negative question tag won't it?."
  },

  // Vocabulary: Antonyms (Q16 to Q20 / Global IDs 76-80)
  {
    id: 76,
    set: 1,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "OSTRACISE",
    options: ["amuse", "welcome", "entertain", "host"],
    answer: 1,
    solution: "Ostracise means to exclude, banish, or shun someone from a group; its direct opposite is to welcome."
  },
  {
    id: 77,
    set: 1,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "DENSE",
    options: ["scarce", "slim", "sparse", "lean"],
    answer: 2,
    solution: "Dense describes something tightly packed or concentrated, whereas sparse means thinly dispersed or scattered."
  },
  {
    id: 78,
    set: 1,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "FETTER",
    options: ["restore", "liberate", "exonerate", "distract"],
    answer: 1,
    solution: "To fetter means to shackle, chain, or confine; the antonym is to liberate (set free)."
  },
  {
    id: 79,
    set: 1,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "HARMONY",
    options: ["strife", "annoyance", "cruelty", "mischief"],
    answer: 0,
    solution: "Harmony signifies peaceful agreement, unity, or accord; its opposite is strife (conflict, discord, or bitter contention)."
  },
  {
    id: 80,
    set: 1,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "MYTH",
    options: ["truth", "fact", "falsehood", "story"],
    answer: 1,
    solution: "A myth is an invented, traditional narrative or widely held false notion; its concrete and objective antonym is a verified fact."
  },

  // Idioms and Phrases (Q21 to Q25 / Global IDs 81-85)
  {
    id: 81,
    set: 1,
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
    solution: "The idiomatic expression under a cloud means to be distrusted or regarded with suspicion."
  },
  {
    id: 82,
    set: 1,
    subject: "English",
    section: "Idioms & Phrases",
    question: "face the music",
    options: ["get finished", "get reprimanded", "feel sorry", "listen to the music"],
    answer: 1,
    solution: "To face the music means to confront the unpleasant results or criticism of one's actions, which corresponds to receiving a reprimand."
  },
  {
    id: 83,
    set: 1,
    subject: "English",
    section: "Idioms & Phrases",
    question: "all at sea",
    options: ["happy", "sad", "puzzled", "triumphant"],
    answer: 2,
    solution: "All at sea is an idiom meaning completely confused, perplexed, or puzzled."
  },
  {
    id: 84,
    set: 1,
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
    solution: "An argument or statement that does not hold water is not logically sound or credible, meaning it cannot be believed."
  },
  {
    id: 85,
    set: 1,
    subject: "English",
    section: "Idioms & Phrases",
    question: "His statement is an out-and-out lie.",
    options: ["totally", "simply", "merely", "slightly"],
    answer: 0,
    solution: "The phrase out-and-out (rendered with a typographical error as \"not and out\" in the original test sheet) functions as an adjective meaning absolute, complete, or totally."
  },

  // Vocabulary: Word Groups (Q26 to Q30 / Global IDs 86-90)
  {
    id: 86,
    set: 1,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "hate, detest, loathe",
    options: ["like", "abhor", "admire", "disagree"],
    answer: 1,
    solution: "Abhor means to regard with extreme repugnance or hatred, matching hate, detest, and loathe."
  },
  {
    id: 87,
    set: 1,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "decorate, beautify, adorn",
    options: ["smear", "embellish", "simplify", "remove"],
    answer: 1,
    solution: "Embellish means to make something more attractive by adding decorative details, aligning directly with decorate, beautify, and adorn."
  },
  {
    id: 88,
    set: 1,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "support, strengthen, reinforce",
    options: ["attack", "bolster", "ignore", "push"],
    answer: 1,
    solution: "Bolster means to prop up, support, or strengthen."
  },
  {
    id: 89,
    set: 1,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "reduce, shrink, lessen",
    options: ["diminish", "increase", "stretch", "magnify"],
    answer: 0,
    solution: "Diminish means to make or become less, synonymous with reduce, shrink, and lessen."
  },
  {
    id: 90,
    set: 1,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "confuse, puzzle, baffle",
    options: ["perplex", "clarify", "guide", "correct"],
    answer: 0,
    solution: "Perplex means to cause someone to feel completely baffled or puzzled."
  }
];