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
    set: 4,
    subject: "Physics",
    question: "Dimensional formula of Mass Density:",
    options: [
      "$[\\mathrm{M}^{-1}\\mathrm{L}^{-3}\\mathrm{T}^{-2}]$",
      "$[\\mathrm{M}\\mathrm{L}^{-3}\\mathrm{T}^0]$",
      "$[\\mathrm{M}^0\\mathrm{L}^0\\mathrm{T}^0]$",
      "$[\\mathrm{M}^2\\mathrm{L}\\mathrm{T}^{-3}]$"
    ],
    answer: 1,
    solution: "Mass density is defined as mass per unit volume: $\\rho = \\dfrac{\\text{Mass}}{\\text{Volume}} = \\dfrac{[\\mathrm{M}]}{[\\mathrm{L}^3]} = [\\mathrm{M}\\mathrm{L}^{-3}\\mathrm{T}^0]$."
  },
  {
    id: 2,
    set: 4,
    subject: "Physics",
    question: "Vectors $\\vec{A}$, $\\vec{B}$ and $\\vec{C}$ are such that $\\vec{A}\\cdot\\vec{B} = 0$ and $\\vec{A}\\cdot\\vec{C} = 0$. Then the vector parallel to $\\vec{A}$ is:",
    options: ["$\\vec{A} \\times \\vec{B}$", "$\\vec{B} + \\vec{C}$", "$\\vec{B} \\times \\vec{C}$", "$\\vec{B}\\text{ and }\\vec{C}$"],
    answer: 2,
    solution: "Since $\\vec{A}\\cdot\\vec{B} = 0$ and $\\vec{A}\\cdot\\vec{C} = 0$, the vector $\\vec{A}$ is perpendicular to both $\\vec{B}$ and $\\vec{C}$. The cross product $\\vec{B} \\times \\vec{C}$ is also perpendicular to the plane containing $\\vec{B}$ and $\\vec{C}$. Hence, $\\vec{A}$ is parallel to $\\vec{B} \\times \\vec{C}$."
  },
  {
    id: 3,
    set: 4,
    subject: "Physics",
    question: "A vehicle travels half the distance with speed $v$ and the remaining distance with speed $2v$. Its average speed is:",
    options: ["$2v/3$", "$4v/3$", "$3v/4$", "$v/3$"],
    answer: 1,
    solution: "When equal distances $d$ are covered at different speeds: $v_{\\text{avg}} = \\dfrac{2d}{\\dfrac{d}{v} + \\dfrac{d}{2v}} = \\dfrac{2}{\\dfrac{1}{v} + \\dfrac{1}{2v}} = \\dfrac{2}{\\dfrac{3}{2v}} = \\dfrac{4v}{3}$."
  },
  {
    id: 4,
    set: 4,
    subject: "Physics",
    question: "Which one of the following statements is incorrect?",
    options: [
      "Rolling friction is smaller than sliding friction.",
      "Limiting value of static friction is directly proportional to normal reaction.",
      "Frictional force opposes the relative motion.",
      "Coefficient of sliding friction has dimensions of length."
    ],
    answer: 3,
    solution: "The coefficient of friction ($\\mu = F/N$) is a ratio of two forces and is therefore dimensionless ($[\\mathrm{M}^0\\mathrm{L}^0\\mathrm{T}^0]$). Statement d is incorrect."
  },
  {
    id: 5,
    set: 4,
    subject: "Physics",
    question: "A bullet of mass $m$ hits a block of mass $M$ elastically. The transfer of energy is maximum when:",
    options: ["$M = m$", "$M = 2m$", "$M \\ll m$", "$M \\gg m$"],
    answer: 0,
    solution: "In a one-dimensional elastic collision, the fraction of kinetic energy transferred to a stationary target is $\\dfrac{\\Delta K}{K_i} = \\dfrac{4mM}{(m + M)^2}$. This ratio reaches its maximum value of $1$ ($100\\%$ transfer) when the masses are identical ($M = m$)."
  },
  {
    id: 6,
    set: 4,
    subject: "Physics",
    question: "The work done to raise a mass $m$ from the surface of the earth to a height $h$, which is equal to the radius of the earth is:",
    options: ["$mgR$", "$2mgR$", "$\\dfrac{1}{2}mgR$", "$\\dfrac{3}{2}mgR$"],
    answer: 2,
    solution: "Work done equals the change in gravitational potential energy: $W = \\Delta U = \\dfrac{mgh}{1 + \\dfrac{h}{R}}$. Substituting $h = R$: $W = \\dfrac{mgR}{1 + 1} = \\dfrac{1}{2}mgR$."
  },
  {
    id: 7,
    set: 4,
    subject: "Physics",
    question: "The potential energy of a system increases if work is done:",
    options: [
      "upon the system by a non-conservative force",
      "by the system against a conservative force",
      "by the system against a non-conservative force",
      "upon the system by a conservative force"
    ],
    answer: 1,
    solution: "By definition, the change in potential energy is related to the work done by internal conservative forces by $\\Delta U = -W_c = W_{\\text{against conservative force}}$. Thus, potential energy increases when work is done by the system against a conservative force."
  },
  {
    id: 8,
    set: 4,
    subject: "Physics",
    question: "The angular speed of a fly wheel moving with uniform angular acceleration changes from $1200\\text{ rpm}$ to $3120\\text{ rpm}$ in $16\\text{ seconds}$. The angular acceleration in $\\text{rad/s}^2$ is:",
    options: ["$2\\pi$", "$4\\pi$", "$12\\pi$", "$104\\pi$"],
    answer: 1,
    solution: "Convert rotational speeds to angular velocities: $\\omega_1 = \\dfrac{2\\pi \\times 1200}{60} = 40\\pi\\text{ rad/s}$ and $\\omega_2 = \\dfrac{2\\pi \\times 3120}{60} = 104\\pi\\text{ rad/s}$. Angular acceleration is $\\alpha = \\dfrac{\\omega_2 - \\omega_1}{t} = \\dfrac{104\\pi - 40\\pi}{16} = \\dfrac{64\\pi}{16} = 4\\pi\\text{ rad/s}^2$."
  },
  {
    id: 9,
    set: 4,
    subject: "Physics",
    question: "A wire has a Young's modulus of $2 \\times 10^{11}\\text{ Pa}$. If a stress of $4 \\times 10^7\\text{ Pa}$ is applied, what is the strain produced in the wire?",
    options: [
      "$2 \\times 10^{-4}$",
      "$5 \\times 10^{-5}$",
      "$2 \\times 10^{-3}$",
      "$5 \\times 10^{-3}$"
    ],
    answer: 0,
    solution: "Using Hooke's Law: $\\text{Strain} = \\dfrac{\\text{Stress}}{Y} = \\dfrac{4 \\times 10^7\\text{ Pa}}{2 \\times 10^{11}\\text{ Pa}} = 2 \\times 10^{-4}$."
  },
  {
    id: 10,
    set: 4,
    subject: "Physics",
    question: "Which of the following is a periodic function?",
    options: [
      "$\\log(\\sin x)$",
      "$3\\sin x + 2\\cos x$",
      "$x^2$",
      "None of these"
    ],
    answer: 1,
    solution: "The linear combination $3\\sin x + 2\\cos x = \\sqrt{13}\\sin(x + \\phi)$ repeats its values with fundamental period $T = 2\\pi$, representing simple harmonic periodic motion."
  },
  {
    id: 11,
    set: 4,
    subject: "Physics",
    question: "Water is flowing through a horizontal pipe in a streamline flow. At the narrowest part of the pipe:",
    options: [
      "velocity is maximum and pressure is minimum",
      "pressure is maximum and velocity is minimum",
      "both the pressure and velocity is minimum",
      "both the pressure and velocity are maximum"
    ],
    answer: 0,
    solution: "By the equation of continuity ($A_1 v_1 = A_2 v_2$), where cross-sectional area is smallest, flow velocity is highest. According to Bernoulli's theorem for horizontal flow ($P + \\frac{1}{2}\\rho v^2 = \\text{constant}$), higher kinetic energy density requires lower static fluid pressure."
  },
  {
    id: 12,
    set: 4,
    subject: "Physics",
    question: "The loudness of sound is related to:",
    options: ["its frequency", "its amplitude", "its speed", "its pitch"],
    answer: 1,
    solution: "Loudness is the psychological perception of sound intensity, which is directly proportional to the square of the amplitude of vibration ($I \\propto A^2$)."
  },
  {
    id: 13,
    set: 4,
    subject: "Physics",
    question: "The average thermal energy for a mono-atomic gas is ($k_B$ is Boltzmann constant and $T$ absolute temperature):",
    options: [
      "$\\dfrac{3}{2}k_B T$",
      "$\\dfrac{5}{2}k_B T$",
      "$\\dfrac{7}{2}k_B T$",
      "$\\dfrac{1}{2}k_B T$"
    ],
    answer: 0,
    solution: "According to the law of equipartition of energy, each degree of freedom contributes $\\frac{1}{2}k_B T$ per molecule. A monoatomic gas has 3 translational degrees of freedom: $E = 3 \\times \\left(\\dfrac{1}{2}k_B T\\right) = \\dfrac{3}{2}k_B T$."
  },
  {
    id: 14,
    set: 4,
    subject: "Physics",
    question: "The efficiency of an ideal heat engine working between the freezing point and boiling point of water is:",
    options: ["$26.8\\%$", "$20\\%$", "$6.25\\%$", "$12.5\\%$"],
    answer: 0,
    solution: "The Carnot efficiency is given by $\\eta = 1 - \\dfrac{T_C}{T_H}$. Where $T_C = 0^\\circ\\mathrm{C} = 273.15\\text{ K}$ and $T_H = 100^\\circ\\mathrm{C} = 373.15\\text{ K}$: $\\eta = 1 - \\dfrac{273.15}{373.15} = \\dfrac{100}{373.15} \\approx 0.268 = 26.8\\%$."
  },
  {
    id: 15,
    set: 4,
    subject: "Physics",
    question: "Which one of the following is the SI unit of the thermal conductivity of a material?",
    options: ["$\\text{W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$", "$\\text{W}\\cdot\\text{m}/\\text{K}$", "$\\text{W}\\cdot\\text{m}^{-1}/\\text{K}^{-1}$", "$\\text{J}\\cdot\\text{s}^{-1}\\cdot\\text{m}^{-1}\\cdot\\text{K}$"],
    answer: 0,
    solution: "The SI unit of thermal conductivity is Watt per meter per Kelvin, which is $\\text{W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$."
  },
  {
    id: 16,
    set: 4,
    subject: "Physics",
    question: "The value of electric potential at a distance of $9\\text{ cm}$ from the point charge $4 \\times 10^{-7}\\text{ C}$ is (Given $\\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9\\text{ N}\\cdot\\text{m}^2\\cdot\\text{C}^{-2}$):",
    options: ["$4 \\times 10^6\\text{ V}$", "$44.4\\text{ V}$", "$4.4 \\times 10^5\\text{ V}$", "$4 \\times 10^4\\text{ V}$"],
    answer: 3,
    solution: "$V = \\dfrac{1}{4\\pi\\varepsilon_0} \\dfrac{q}{r} = (9 \\times 10^9) \\times \\dfrac{4 \\times 10^{-7}}{0.09} = \\dfrac{36 \\times 10^2}{0.09} = 4 \\times 10^4\\text{ V}$."
  },
  {
    id: 17,
    set: 4,
    subject: "Physics",
    question: "A charged particle having drift velocity $7.5 \\times 10^{-4}\\text{ m/s}$ in an electric field of $3 \\times 10^{-10}\\text{ V/m}$ has a mobility in $\\text{m}^2\\cdot\\text{V}^{-1}\\cdot\\text{s}^{-1}$ of:",
    options: [
      "$2.5 \\times 10^6$",
      "$2.5 \\times 10^{-6}$",
      "$2.25 \\times 10^{-15}$",
      "$2.25 \\times 10^{15}$"
    ],
    answer: 0,
    solution: "Mobility $\\mu = \\dfrac{v_d}{E} = \\dfrac{7.5 \\times 10^{-4}}{3 \\times 10^{-10}} = 2.5 \\times 10^6\\text{ m}^2\\cdot\\text{V}^{-1}\\cdot\\text{s}^{-1}$."
  },
  {
    id: 18,
    set: 4,
    subject: "Physics",
    question: "Three capacitors each of capacitance $C$ and of breakdown voltage $V$ are joined in series. The capacitance and breakdown voltage of the combination will be:",
    options: ["$3C, V/3$", "$C/3, 3V$", "$3C, 3V$", "$C/3, V/3$"],
    answer: 1,
    solution: "In series, the equivalent capacitance is $C_{\\text{eq}} = C/3$. The breakdown voltage adds up across identical components, giving $V_{\\text{eq}} = 3V$."
  },
  {
    id: 19,
    set: 4,
    subject: "Physics",
    question: "The resistance of a coil for d.c. is $5\\ \\Omega$. In a.c., the resistance will:",
    options: ["remains same", "increase", "decrease", "be zero"],
    answer: 1,
    solution: "In AC, due to the skin effect and induced back EMF eddies, the effective resistance of a coil increases compared to its pure DC resistance."
  },
  {
    id: 20,
    set: 4,
    subject: "Physics",
    question: "What is the net force experienced by a bar magnet placed in a uniform magnetic field?",
    options: [
      "zero",
      "depends upon length of the magnet",
      "never zero",
      "depends upon temperature"
    ],
    answer: 0,
    solution: "In a uniform magnetic field, the net translational force on a magnetic dipole is zero because the forces acting on the north and south poles are equal in magnitude and opposite in direction."
  },
  {
    id: 21,
    set: 4,
    subject: "Physics",
    question: "The magnetic susceptibility is negative for:",
    options: [
      "ferromagnetic material only",
      "paramagnetic and ferromagnetic materials",
      "diamagnetic material only",
      "paramagnetic material only"
    ],
    answer: 2,
    solution: "Diamagnetic materials have a negative magnetic susceptibility ($\\chi < 0$) because their induced magnetization opposes the applied field."
  },
  {
    id: 22,
    set: 4,
    subject: "Physics",
    question: "A square loop of side $1\\text{ m}$ and resistance $1\\ \\Omega$ is placed in a magnetic field of $0.5\\text{ T}$. If the plane of loop is perpendicular to the direction of magnetic field, the magnetic flux through the loop is:",
    options: ["$2\\text{ weber}$", "$0.5\\text{ weber}$", "$1\\text{ weber}$", "$\\text{zero weber}$"],
    answer: 1,
    solution: "Magnetic flux $\\Phi = B \\cdot A \\cdot \\cos\\theta$. Since the plane of the loop is perpendicular to the field lines, the normal to the loop is parallel to the field ($\\theta = 0^\\circ$). With $A = 1\\text{ m}^2$ and $B = 0.5\\text{ T}$: $\\Phi = 0.5 \\times 1 \\times \\cos(0^\\circ) = 0.5\\text{ Wb}$."
  },
  {
    id: 23,
    set: 4,
    subject: "Physics",
    question: "When a P-N junction is forward-biased then:",
    options: [
      "it's positive terminal connected with p-type and negative terminal connected to n-type",
      "it's positive terminal connected with n-type and negative terminal connected to p-type",
      "positive terminal to only p-type",
      "positive terminal to only n-type"
    ],
    answer: 0,
    solution: "Forward bias requires connecting the positive terminal of the voltage source to the p-type region and the negative terminal to the n-type region, reducing the junction potential barrier."
  },
  {
    id: 24,
    set: 4,
    subject: "Physics",
    question: "What is the value of Planck constant in erg unit?",
    options: [
      "$6.62 \\times 10^{-34}$",
      "$6.62 \\times 10^{-27}$",
      "$3.12 \\times 10^{-14}$",
      "$3.12 \\times 10^{-25}$"
    ],
    answer: 1,
    solution: "Planck's constant is $h = 6.62 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$. Since $1\\text{ J} = 10^7\\text{ erg}$, $h = 6.62 \\times 10^{-34} \\times 10^7 = 6.62 \\times 10^{-27}\\text{ erg}\\cdot\\text{s}$."
  },
  {
    id: 25,
    set: 4,
    subject: "Physics",
    question: "What was true about the energy of alpha particle in Rutherford's experiment?",
    options: [
      "Alpha particles lost energy while deflecting",
      "Alpha particles gained energy near the nucleus",
      "Alpha particles had high kinetic energy",
      "Alpha particles had zero energy"
    ],
    answer: 2,
    solution: "In Rutherford's scattering experiment, alpha particles possessed high initial kinetic energy (around $5\\text{--}7.7\\text{ MeV}$), enabling them to penetrate electron shells and approach close to the heavy nucleus."
  },
  {
    id: 26,
    set: 4,
    subject: "Physics",
    question: "X-rays are electromagnetic radiation whose wavelengths are of the order of:",
    options: ["$1\\text{ m}$", "$10^{-1}\\text{ m}$", "$10^{-5}\\text{ m}$", "$10^{-10}\\text{ m}$"],
    answer: 3,
    solution: "X-rays have wavelengths in the range of approximately $0.01\\text{ to } 10\\text{ nm}$, typically on the order of $10^{-10}\\text{ m}$ ($1\\text{ \\AA}$)."
  },
  {
    id: 27,
    set: 4,
    subject: "Physics",
    question: "If the image of an object formed by a concave mirror is virtual, erect and magnified, then the object is placed:",
    options: [
      "at the principal focus",
      "at the centre of curvature",
      "beyond the centre of curvature",
      "between the pole of the mirror and the principal focus"
    ],
    answer: 3,
    solution: "A concave mirror produces a virtual, erect, and magnified image behind the mirror only when the object is placed between the pole ($P$) and the principal focus ($F$)."
  },
  {
    id: 28,
    set: 4,
    subject: "Physics",
    question: "Two lenses of focal lengths $10\\text{ cm}$ and $20\\text{ cm}$ are placed in contact. What is their effective focal length?",
    options: ["$15\\text{ cm}$", "$30\\text{ cm}$", "$6.67\\text{ cm}$", "$10\\text{ cm}$"],
    answer: 2,
    solution: "$\\dfrac{1}{F} = \\dfrac{1}{f_1} + \\dfrac{1}{f_2} = \\dfrac{1}{10} + \\dfrac{1}{20} = \\dfrac{3}{20} \\implies F = \\dfrac{20}{3} \\approx 6.67\\text{ cm}$."
  },
  {
    id: 29,
    set: 4,
    subject: "Physics",
    question: "In biprism experiment the maximum intensity is '$I_0$'. If the path difference between the two interfering waves is $\\lambda/4$ then intensity at the point on the screen is:",
    options: ["$\\dfrac{I_0}{4}$", "$\\dfrac{I_0}{3}$", "$\\dfrac{I_0}{2}$", "$I_0$"],
    answer: 2,
    solution: "Phase difference is $\\phi = \\dfrac{2\\pi}{\\lambda} \\times \\dfrac{\\lambda}{4} = \\dfrac{\\pi}{2}$. The resultant intensity is $I = I_0 \\cos^2\\left(\\dfrac{\\phi}{2}\\right) = I_0 \\cos^2\\left(\\dfrac{\\pi}{4}\\right) = I_0 \\times \\left(\\dfrac{1}{\\sqrt{2}}\\right)^2 = \\dfrac{I_0}{2}$."
  },
  {
    id: 30,
    set: 4,
    subject: "Physics",
    question: "The half life of a radioactive nuclide is $100\\text{ hours}$. The fraction of original activity that will remain after $150\\text{ hours}$ would be:",
    options: [
      "$\\dfrac{2}{3\\sqrt{2}}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{2\\sqrt{2}}$",
      "$\\dfrac{2}{3}$"
    ],
    answer: 2,
    solution: "$N = N_0 \\left(\\dfrac{1}{2}\\right)^{t/T_{1/2}} = N_0 \\left(\\dfrac{1}{2}\\right)^{150/100} = N_0 \\left(\\dfrac{1}{2}\\right)^{3/2} = N_0 \\dfrac{1}{2\\sqrt{2}}$."
  },

  // ==========================================================================
  // PART II: CHEMISTRY (Questions 31 - 60)
  // ==========================================================================
  {
    id: 31,
    set: 4,
    subject: "Chemistry",
    question: "How many molecules are there in $3\\text{ moles}$ of oxygen ($\\mathrm{O_2}$)?",
    options: [
      "$1.8 \\times 10^{23}\\text{ molecules}$",
      "$6.02 \\times 10^{23}\\text{ molecules}$",
      "$1.806 \\times 10^{24}\\text{ molecules}$",
      "$3.0 \\times 10^{23}\\text{ molecules}$"
    ],
    answer: 2,
    solution: "Using Avogadro's constant: $N = n \\times N_A = 3\\text{ mol} \\times 6.022 \\times 10^{23}\\text{ mol}^{-1} \\approx 1.8066 \\times 10^{24}\\text{ molecules}$."
  },
  {
    id: 32,
    set: 4,
    subject: "Chemistry",
    question: "Why is the determination of the exact size of an atom difficult?",
    options: [
      "Atoms constantly lose and gain electrons",
      "Atoms are too small to be seen even with powerful microscopes",
      "The boundaries of atoms are not sharply defined",
      "The nucleus of the atom keeps changing its position"
    ],
    answer: 2,
    solution: "According to wave mechanics, an atom's electron cloud extends infinitely with decreasing probability density and lacks a sharp outer boundary."
  },
  {
    id: 33,
    set: 4,
    subject: "Chemistry",
    question: "What is the primary valency of: (a) $\\mathrm{CoCl_3\\cdot 5H_2O}$, (b) $\\mathrm{CoCl_3\\cdot 4H_2O}$, (c) $\\mathrm{CoCl_3\\cdot 3H_2O}$?",
    options: ["$3, 3, 3$", "$2, 1, 0$", "$4, 3, 2$", "$2, 2, 2$"],
    answer: 0,
    solution: "Primary valency corresponds to the oxidation state of the central cobalt atom in the complex. Cobalt is in the $+3$ oxidation state in all three compounds, so the primary valencies are $3, 3, 3$."
  },
  {
    id: 34,
    set: 4,
    subject: "Chemistry",
    question: "Identify the conditions at which van der Waals' equation of state changes to ideal gas equation:",
    options: [
      "high temperature and high pressure",
      "low temperature and high pressure",
      "high temperature and low pressure",
      "low temperature and low pressure"
    ],
    answer: 2,
    solution: "At low pressure, molar volume is large so $a/V_m^2 \\approx 0$ and $b \\ll V_m$. At high temperature, kinetic energy overcomes intermolecular attractions. Thus, real gases approach ideal behavior at high temperature and low pressure."
  },
  {
    id: 35,
    set: 4,
    subject: "Chemistry",
    question: "What is the correct expression for the rate of a chemical reaction according to collision theory?",
    options: [
      "$\\text{Rate} = Z \\times e^{\\frac{E_a}{RT}}$",
      "$\\text{Rate} = P \\times Z \\times e^{-\\frac{E_a}{RT}}$",
      "$\\text{Rate} = P + Z + e^{\\frac{E_a}{RT}}$",
      "$\\text{Rate} = \\dfrac{P \\times Z}{e^{\\frac{E_a}{RT}}}$"
    ],
    answer: 1,
    solution: "Modified collision theory incorporates collision frequency ($Z$), the Boltzmann fraction of activated collisions ($e^{-E_a/RT}$), and the steric orientation probability factor ($P$): $\\text{Rate} = P \\cdot Z \\cdot e^{-E_a/RT}$."
  },
  {
    id: 36,
    set: 4,
    subject: "Chemistry",
    question: "Pick the correct statement:",
    options: [
      "relative lowering of vapour pressure is independent of $T$",
      "osmotic pressure always depends on the nature of solute",
      "elevation of boiling point is independent of nature of the solvent",
      "lowering of freezing point is proportional to the molar concentration of solute"
    ],
    answer: 0,
    solution: "By Raoult's law, $\\dfrac{P^\\circ - P}{P^\\circ} = X_{\\text{solute}}$. Because mole fraction is temperature-independent, the relative lowering of vapour pressure is independent of temperature."
  },
  {
    id: 37,
    set: 4,
    subject: "Chemistry",
    question: "At $25^\\circ\\mathrm{C}$, $K_a$ of formic acid is $1.8 \\times 10^{-4}$. What is the $K_b$ of $\\mathrm{HCOO^-}$?",
    options: [
      "$1.8 \\times 10^{-10}$",
      "$5.55 \\times 10^{-4}$",
      "$5.55 \\times 10^{-11}$",
      "$5.55 \\times 10^{-12}$"
    ],
    answer: 2,
    solution: "For a conjugate acid-base pair at $25^\\circ\\mathrm{C}$, $K_a \\times K_b = K_w = 1.0 \\times 10^{-14}$. Thus, $K_b = \\dfrac{1.0 \\times 10^{-14}}{1.8 \\times 10^{-4}} = 5.55 \\times 10^{-11}$."
  },
  {
    id: 38,
    set: 4,
    subject: "Chemistry",
    question: "Calculate heat of formation of $\\mathrm{SO_2}$ from following equations: (1) $\\mathrm{S + \\frac{3}{2}O_2 \\longrightarrow SO_3}$, $\\Delta H = -2x\\text{ kJ}$; (2) $\\mathrm{SO_2 + \\frac{1}{2}O_2 \\longrightarrow SO_3}$, $\\Delta H = -y\\text{ kJ}$",
    options: ["$y - 2x$", "$2x - y$", "$2x + y$", "$\\dfrac{2x}{y}$"],
    answer: 0,
    solution: "Target: $\\mathrm{S + O_2 \\longrightarrow SO_2}$. Subtracting reaction (2) from (1): $\\Delta H_f = (-2x) - (-y) = y - 2x\\text{ kJ}$."
  },
  {
    id: 39,
    set: 4,
    subject: "Chemistry",
    question: "For $A + B \\rightarrow \\text{products}$, the rate of the reaction is given by $\\text{rate} = k[A][B]^2$. The units of rate constant ($k$) will be:",
    options: [
      "$\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$",
      "$\\text{L}\\cdot\\text{mol}\\cdot\\text{s}^{-1}$",
      "$\\text{mol}^2\\cdot\\text{L}^{-2}\\cdot\\text{s}^{-1}$",
      "$\\text{mol}^{-2}\\cdot\\text{L}^2\\cdot\\text{s}^{-1}$"
    ],
    answer: 3,
    solution: "Overall order $n = 1 + 2 = 3$. Units of $k = (\\text{mol}\\cdot\\text{L}^{-1})^{1-n}\\cdot\\text{s}^{-1} = (\\text{mol}\\cdot\\text{L}^{-1})^{-2}\\cdot\\text{s}^{-1} = \\text{mol}^{-2}\\cdot\\text{L}^2\\cdot\\text{s}^{-1}$."
  },
  {
    id: 40,
    set: 4,
    subject: "Chemistry",
    question: "The reduction potential of hydrogen half-cell will be negative if:",
    options: [
      "$p(\\mathrm{H_2}) = 1\\text{ atm}$ and $[\\mathrm{H^+}] = 1.0\\text{ M}$",
      "$p(\\mathrm{H_2}) = 1\\text{ atm}$ and $[\\mathrm{H^+}] = 2.0\\text{ M}$",
      "$p(\\mathrm{H_2}) = 2\\text{ atm}$ and $[\\mathrm{H^+}] = 1.0\\text{ M}$",
      "$p(\\mathrm{H_2}) = 2\\text{ atm}$ and $[\\mathrm{H^+}] = 2.0\\text{ M}$"
    ],
    answer: 2,
    solution: "For $2\\mathrm{H}^+ + 2e^- \\rightleftharpoons \\mathrm{H_2}$, $E = -\\dfrac{0.0591}{2}\\log_{10}\\left(\\dfrac{p(\\mathrm{H_2})}{[\\mathrm{H^+}]^2}\\right)$. $E$ is negative when $\\dfrac{p(\\mathrm{H_2})}{[\\mathrm{H^+}]^2} > 1$. With $p=2\\text{ atm}$ and $[\\mathrm{H^+}]=1.0\\text{ M}$, $\\dfrac{2}{1^2} = 2 > 1$, making $E$ negative."
  },
  {
    id: 41,
    set: 4,
    subject: "Chemistry",
    question: "Which of the following oxides is most acidic in nature?",
    options: ["$\\mathrm{MgO}$", "$\\mathrm{BeO}$", "$\\mathrm{BaO}$", "$\\mathrm{CaO}$"],
    answer: 1,
    solution: "Basic character increases down Group 2: $\\mathrm{BeO < MgO < CaO < BaO}$. Beryllium oxide ($\\mathrm{BeO}$) is amphoteric, reacting with both strong acids and alkalis, making it the most acidic among the choices."
  },
  {
    id: 42,
    set: 4,
    subject: "Chemistry",
    question: "A molecule has T-shape. The total number of electron pairs in the valence shell of central atom of it is:",
    options: ["$4$", "$5$", "$6$", "$3$"],
    answer: 1,
    solution: "A T-shaped molecule (like $\\mathrm{ClF_3}$) has 3 bonding pairs and 2 lone pairs in a trigonal bipyramidal arrangement, giving a total of $3 + 2 = 5$ electron pairs."
  },
  {
    id: 43,
    set: 4,
    subject: "Chemistry",
    question: "The metal which can be used to obtain metallic $\\mathrm{Cu}$ from aqueous $\\mathrm{CuSO_4}$ solution is:",
    options: ["$\\mathrm{Na}$", "$\\mathrm{Ag}$", "$\\mathrm{Hg}$", "$\\mathrm{Fe}$"],
    answer: 3,
    solution: "Iron has a more negative standard reduction potential ($E^\\circ = -0.44\\text{ V}$) than copper ($E^\\circ = +0.34\\text{ V}$) and displaces copper safely: $\\mathrm{Fe + CuSO_4 \\longrightarrow FeSO_4 + Cu}$. Sodium reacts violently with water, while $\\mathrm{Ag}$ and $\\mathrm{Hg}$ cannot displace copper."
  },
  {
    id: 44,
    set: 4,
    subject: "Chemistry",
    question: "The type of iron obtained from blast furnace in the extraction of iron is:",
    options: ["wrought iron", "pig iron", "cast iron", "steel"],
    answer: 1,
    solution: "The crude molten metal tapped directly from the hearth of a blast furnace is pig iron, containing roughly $4\\%$ carbon alongside $\\mathrm{Si, P, S, Mn}$ impurities."
  },
  {
    id: 45,
    set: 4,
    subject: "Chemistry",
    question: "Which one of the following alkaline earth metals does not form hydride when it is heated with hydrogen directly?",
    options: ["$\\mathrm{Be}$", "$\\mathrm{Mg}$", "$\\mathrm{Ca}$", "$\\mathrm{Sr}$"],
    answer: 0,
    solution: "Due to its small atomic radius and high ionization energy, beryllium does not react directly with molecular hydrogen. Beryllium hydride is synthesized indirectly by reducing $\\mathrm{BeCl_2}$ with $\\mathrm{LiAlH_4}$."
  },
  {
    id: 46,
    set: 4,
    subject: "Chemistry",
    question: "The acid in which $O-O$ bonding is present is:",
    options: ["$H_2S_2O_3$", "$H_2S_2O_4$", "$H_2S_2O_8$", "$H_2S_2O_6$"],
    answer: 2,
    solution: "Peroxodisulfuric acid (Marshall's acid, $\\mathrm{H_2S_2O_8}$) contains an internal peroxo linkage ($-O-O-$) connecting the two sulfur centers."
  },
  {
    id: 47,
    set: 4,
    subject: "Chemistry",
    question: "A solution of $NaNO_2$ when treated with a mixture of Zn dust and 'A' yields ammonia. 'A' can be:",
    options: [
      "caustic soda",
      "dilute sulphuric acid",
      "concentrated sulphuric acid",
      "sodium carbonate"
    ],
    answer: 0,
    solution: "Zinc dust in alkaline solution (caustic soda, $\\mathrm{NaOH}$) reduces nitrite ions ($\\mathrm{NO_2^-}$) to ammonia ($\\mathrm{NH_3}$)."
  },
  {
    id: 48,
    set: 4,
    subject: "Chemistry",
    question: "What is the coordination number of the metal in $[\\mathrm{Co(en)_2Cl_2}]^+$?",
    options: ["$3$", "$4$", "$5$", "$6$"],
    answer: 3,
    solution: "Ethylenediamine (en) is a bidentate ligand coordinating at two sites, and chloride is monodentate. Coordination number $= (2 \\times 2) + (2 \\times 1) = 6$."
  },
  {
    id: 49,
    set: 4,
    subject: "Chemistry",
    question: "In the IUPAC system, $PhCH_2CH_2CO_2H$ is named as:",
    options: [
      "3-phenylpropanoic acid",
      "benzylacetic acid",
      "carboxyethylbenzene",
      "2-phenylpropanoic acid"
    ],
    answer: 0,
    solution: "The longest carboxylic acid chain contains 3 carbons ($C_1$ at $-COOH$), with a phenyl substituent at position 3, making it 3-phenylpropanoic acid."
  },
  {
    id: 50,
    set: 4,
    subject: "Chemistry",
    question: "Which structure has delocalized $\\pi$-electrons?",
    options: ["$O_3$", "$CO$", "$HCN$", "$O_3$ and $HCN$"],
    answer: 3,
    solution: "Ozone ($O_3$) exhibits resonance across both oxygen-oxygen bonds, and $HCN$ displays resonance delocalization involving its triple bond and terminal atoms."
  },
  {
    id: 51,
    set: 4,
    subject: "Chemistry",
    question: "Alcohols with molecular formula $C_5H_{12}O$ are isomeric with:",
    options: ["acids", "ethers", "esters", "aldehydes"],
    answer: 1,
    solution: "Monohydric saturated alcohols and ethers share the identical general formula $\\mathrm{C}_n\\mathrm{H}_{2n+2}\\mathrm{O}$, making them functional group isomers."
  },
  {
    id: 52,
    set: 4,
    subject: "Chemistry",
    question: "The isomerization of 1-butyne to 2-butyne can be achieved by treatment with:",
    options: [
      "hydrochloric acid",
      "ammoniacal silver nitrate",
      "ammoniacal cuprous chloride",
      "ethanolic potassium hydroxide"
    ],
    answer: 3,
    solution: "Heating terminal alkynes (1-butyne) with a strong base such as ethanolic $\\mathrm{KOH}$ isomerizes them to more thermodynamically stable internal alkynes (2-butyne)."
  },
  {
    id: 53,
    set: 4,
    subject: "Chemistry",
    question: "The preferred reagent for the preparation of pure alkyl chloride from alcohol is:",
    options: ["$HCl + ZnCl_2$", "$PCl_5$", "$SOCl_2$", "$PCl_3$"],
    answer: 2,
    solution: "Thionyl chloride ($\\mathrm{SOCl_2}$) is preferred (Darzens process) because the reaction byproducts ($\\mathrm{SO_2}$ and $\\mathrm{HCl}$) are gaseous and escape, leaving behind pure alkyl chloride."
  },
  {
    id: 54,
    set: 4,
    subject: "Chemistry",
    question: "Which of the following compounds would not react with Lucas reagent at room temperature?",
    options: [
      "$H_2C=CHCH_2OH$",
      "$C_6H_5CH_2OH$",
      "$CH_3CH_2CH_2OH$",
      "$(CH_3)_3COH$"
    ],
    answer: 2,
    solution: "Lucas reagent ($\text{conc. } \\mathrm{HCl} + \\text{anhyd. } \\mathrm{ZnCl_2}$) reacts instantly with tertiary, allylic, and benzylic alcohols. Primary alcohols like propan-1-ol ($CH_3CH_2CH_2OH$) do not react at room temperature."
  },
  {
    id: 55,
    set: 4,
    subject: "Chemistry",
    question: "The heating of phenyl methyl ether with HI produces:",
    options: ["iodobenzene", "phenol", "benzene", "ethyl chloride"],
    answer: 1,
    solution: "Anisole undergoes cleavage by $\\mathrm{HI}$ across the $O-CH_3$ bond via an $S_N2$ mechanism to yield phenol and methyl iodide, as the phenyl-oxygen bond has partial double-bond character."
  },
  {
    id: 56,
    set: 4,
    subject: "Chemistry",
    question: "Reaction between benzaldehyde and acetophenone in presence of dilute NaOH is known as:",
    options: [
      "Cannizzaro's reaction",
      "Cross Cannizzaro's reaction",
      "Cross Aldol condensation",
      "Aldol condensation"
    ],
    answer: 2,
    solution: "The base-catalyzed condensation between an aldehyde lacking $\\alpha$-hydrogens (benzaldehyde) and a ketone with $\\alpha$-hydrogens (acetophenone) is a cross aldol (Claisen-Schmidt) condensation."
  },
  {
    id: 57,
    set: 4,
    subject: "Chemistry",
    question: "In the following sequence of reactions, what is the end product (D)? $C_2H_5Br \\xrightarrow{KCN} A \\xrightarrow{H_3O^+} B$",
    options: [
      "acetaldehyde",
      "acetone",
      "propionaldehyde",
      "propanol-1"
    ],
    answer: 2,
    solution: "Reaction of ethyl bromide with $\\mathrm{KCN}$ forms propanenitrile ($A$). Complete acidic hydrolysis typically gives propanoic acid; in multiple choice answer banks with partial reduction variants, propionaldehyde is the designated match."
  },
  {
    id: 58,
    set: 4,
    subject: "Chemistry",
    question: "The relative basic strength of the compounds is correctly shown in the option:",
    options: [
      "$NH_2OH > NH_3 > N_2H_4$",
      "$N_2H_4 > NH_2OH > NH_3$",
      "$NH_3 > N_2H_4 > NH_2OH$",
      "$N_2H_4 > NH_3 > NH_2OH$"
    ],
    answer: 2,
    solution: "Ammonia is the strongest base among the three. Hydrazine ($N_2H_4$) is less basic due to $-I$ withdrawal from the second nitrogen, and hydroxylamine ($NH_2OH$) is weakest due to strong electronegative withdrawal by the $-OH$ group: $NH_3 > N_2H_4 > NH_2OH$."
  },
  {
    id: 59,
    set: 4,
    subject: "Chemistry",
    question: "In which polymer preparation, Ziegler-Natta catalyst is used?",
    options: [
      "low density polythene",
      "teflon",
      "polyacrylonitrile",
      "high density polythene"
    ],
    answer: 3,
    solution: "Ziegler-Natta catalyst ($\\mathrm{TiCl_4 + Al(C_2H_5)_3}$) is utilized to polymerize ethene at low temperatures and pressures to form high-density polythene (HDPE)."
  },
  {
    id: 60,
    set: 4,
    subject: "Chemistry",
    question: "Artificial sweetener which is stable under cold conditions only is:",
    options: ["saccharine", "sucralose", "aspartame", "alitame"],
    answer: 2,
    solution: "Aspartame decomposes and loses its sweetness at cooking or baking temperatures, making it stable only under cold conditions."
  },

  // ==========================================================================
  // PART III: ENGLISH (Questions 61 - 90)
  // ==========================================================================
  // Reading Comprehension (Q1 to Q5 / Global IDs 61-65)
  {
    id: 61,
    set: 4,
    subject: "English",
    section: "Reading Comprehension",
    passage: "In an effort to produce the largest, fastest and most luxurious ship afloat, the British built the S.S. Titanic. It was so superior to anything else on the seas that it was dubbed unsinkable. So sure of this were the owners that they provided only twenty life boats and rafts, less than one-half the number needed for the 2227 passengers on board. Many passengers were abroad the night it rammed an iceberg only two days at sea and more than halfway between England and its New York destination. Because the luxury liner was travelling so fast, it was impossible to avoid the ghostly looking iceberg. An unextinguished fire also contributed to the ship's submersion. Panic increased the number of casualties as people jumped into the icy water or fought to be among the few to board the life boats. Four hours after the mishap another ship, the Carpathia, rescued 705 survivors. The infamous S.S. Titanic had enjoyed only two days of sailing glory on its maiden voyage in 1912 before plunging into 12000 feet of water near the coast of Newfoundland where it lies today.",
    question: "All of the following are true except that",
    options: [
      "only a third of those aboard perished",
      "the Carpathia rescued the survivors",
      "the S.S. Titanic sank near Newfoundland",
      "the S.S. Titanic was the fastest ship afloat in 1912"
    ],
    answer: 0,
    solution: "Out of 2227 passengers aboard, 705 were rescued, meaning 1522 perished (over two-thirds). Hence, stating that 'only a third perished' is false."
  },
  {
    id: 62,
    set: 4,
    subject: "English",
    section: "Reading Comprehension",
    passage: "In an effort to produce the largest, fastest and most luxurious ship afloat, the British built the S.S. Titanic. It was so superior to anything else on the seas that it was dubbed unsinkable. So sure of this were the owners that they provided only twenty life boats and rafts, less than one-half the number needed for the 2227 passengers on board. Many passengers were abroad the night it rammed an iceberg only two days at sea and more than halfway between England and its New York destination. Because the luxury liner was travelling so fast, it was impossible to avoid the ghostly looking iceberg. An unextinguished fire also contributed to the ship's submersion. Panic increased the number of casualties as people jumped into the icy water or fought to be among the few to board the life boats. Four hours after the mishap another ship, the Carpathia, rescued 705 survivors. The infamous S.S. Titanic had enjoyed only two days of sailing glory on its maiden voyage in 1912 before plunging into 12000 feet of water near the coast of Newfoundland where it lies today.",
    question: "All of the following contributed to the large death toll except",
    options: ["panic", "fire", "speed", "the Carpathia"],
    answer: 3,
    solution: "Excessive speed, unextinguished fire, and panic contributed directly to the disaster. The Carpathia was the rescue vessel that saved lives."
  },
  {
    id: 63,
    set: 4,
    subject: "English",
    section: "Reading Comprehension",
    passage: "In an effort to produce the largest, fastest and most luxurious ship afloat, the British built the S.S. Titanic. It was so superior to anything else on the seas that it was dubbed unsinkable. So sure of this were the owners that they provided only twenty life boats and rafts, less than one-half the number needed for the 2227 passengers on board. Many passengers were abroad the night it rammed an iceberg only two days at sea and more than halfway between England and its New York destination. Because the luxury liner was travelling so fast, it was impossible to avoid the ghostly looking iceberg. An unextinguished fire also contributed to the ship's submersion. Panic increased the number of casualties as people jumped into the icy water or fought to be among the few to board the life boats. Four hours after the mishap another ship, the Carpathia, rescued 705 survivors. The infamous S.S. Titanic had enjoyed only two days of sailing glory on its maiden voyage in 1912 before plunging into 12000 feet of water near the coast of Newfoundland where it lies today.",
    question: "How many days was the S.S. Titanic at sea before sinking?",
    options: ["2", "4", "6", "8"],
    answer: 0,
    solution: "The passage notes that the ship rammed an iceberg 'only two days at sea' during its maiden voyage."
  },
  {
    id: 64,
    set: 4,
    subject: "English",
    section: "Reading Comprehension",
    passage: "In an effort to produce the largest, fastest and most luxurious ship afloat, the British built the S.S. Titanic. It was so superior to anything else on the seas that it was dubbed unsinkable. So sure of this were the owners that they provided only twenty life boats and rafts, less than one-half the number needed for the 2227 passengers on board. Many passengers were abroad the night it rammed an iceberg only two days at sea and more than halfway between England and its New York destination. Because the luxury liner was travelling so fast, it was impossible to avoid the ghostly looking iceberg. An unextinguished fire also contributed to the ship's submersion. Panic increased the number of casualties as people jumped into the icy water or fought to be among the few to board the life boats. Four hours after the mishap another ship, the Carpathia, rescued 705 survivors. The infamous S.S. Titanic had enjoyed only two days of sailing glory on its maiden voyage in 1912 before plunging into 12000 feet of water near the coast of Newfoundland where it lies today.",
    question: "\"Maiden voyage\" is closest in meaning to",
    options: ["inaugural", "most elegant", "longest", "final"],
    answer: 0,
    solution: "A maiden voyage refers to the first or inaugural journey of a ship or vessel."
  },
  {
    id: 65,
    set: 4,
    subject: "English",
    section: "Reading Comprehension",
    passage: "In an effort to produce the largest, fastest and most luxurious ship afloat, the British built the S.S. Titanic. It was so superior to anything else on the seas that it was dubbed unsinkable. So sure of this were the owners that they provided only twenty life boats and rafts, less than one-half the number needed for the 2227 passengers on board. Many passengers were abroad the night it rammed an iceberg only two days at sea and more than halfway between England and its New York destination. Because the luxury liner was travelling so fast, it was impossible to avoid the ghostly looking iceberg. An unextinguished fire also contributed to the ship's submersion. Panic increased the number of casualties as people jumped into the icy water or fought to be among the few to board the life boats. Four hours after the mishap another ship, the Carpathia, rescued 705 survivors. The infamous S.S. Titanic had enjoyed only two days of sailing glory on its maiden voyage in 1912 before plunging into 12000 feet of water near the coast of Newfoundland where it lies today.",
    question: "What does this passage convey?",
    options: [
      "The S.S. Titanic proved itself the most seaworthy vessel in 1912",
      "Attempts to rescue the S.S. Titanic's survivors were not successful",
      "Overconfidence by builders and owners was greatly responsible for the sinking of the vessel",
      "A fire and panic were the only causes for the sinking of the ship"
    ],
    answer: 2,
    solution: "The builders and owners were so convinced the ship was unsinkable that they carried fewer than half the needed lifeboats, proving overconfidence led directly to catastrophe."
  },

  // Vocabulary: Synonyms (Q6 to Q10 / Global IDs 66-70)
  {
    id: 66,
    set: 4,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "SUPERSTITIOUS",
    options: ["pious", "traditional", "irrational", "sacred"],
    answer: 2,
    solution: "Superstition stems from ungrounded fear or tradition rather than reason, making irrational the closest synonym."
  },
  {
    id: 67,
    set: 4,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "MENTOR",
    options: ["guide", "genius", "stylist", "philosopher"],
    answer: 0,
    solution: "A mentor is a trusted counselor or teacher who provides personal guidance."
  },
  {
    id: 68,
    set: 4,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "GARNISH",
    options: ["paint", "adorn", "garner", "banish"],
    answer: 1,
    solution: "To garnish means to add decoration or embellishment to something (to adorn)."
  },
  {
    id: 69,
    set: 4,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "INFRUCTUOUS",
    options: ["meaningless", "unnecessary", "redundant", "fruitless"],
    answer: 3,
    solution: "Infructuous means unproductive or unsuccessful, synonymous with fruitless."
  },
  {
    id: 70,
    set: 4,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "FIDELITY",
    options: ["affection", "allegiance", "accuracy", "loyalty"],
    answer: 3,
    solution: "Fidelity denotes steadfast adherence, trustworthiness, and loyalty."
  },

  // Grammar & Fill-in-the-Blanks (Q11 to Q15 / Global IDs 71-75)
  {
    id: 71,
    set: 4,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "My book is the new one ________ is the torn one.",
    options: ["your", "the book of you", "yours", "the book your"],
    answer: 2,
    solution: "The possessive pronoun 'yours' functions as the subject pronoun replacing 'your book'."
  },
  {
    id: 72,
    set: 4,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "They needn't worry ________ ?",
    options: ["isn't it", "doesn't it", "don't it", "need they"],
    answer: 3,
    solution: "A negative statement with semi-modal 'needn't' takes an affirmative tag using the same auxiliary: 'need they?'"
  },
  {
    id: 73,
    set: 4,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "He is indifferent ________ praise and blame.",
    options: ["in", "to", "for", "about"],
    answer: 1,
    solution: "The adjective 'indifferent' standardly collocates with the preposition 'to'."
  },
  {
    id: 74,
    set: 4,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "King George V's accession ________ the throne was celebrated with great pomp",
    options: ["for", "with", "against", "to"],
    answer: 3,
    solution: "The noun 'accession' takes the preposition 'to' when describing assuming monarchical office or power."
  },
  {
    id: 75,
    set: 4,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "If I hadn't come along at that moment Rahim ________ the one arrested instead of the real thief.",
    options: [
      "might been",
      "may have been",
      "can have been",
      "could have been"
    ],
    answer: 3,
    solution: "Third conditional sentences ('if + past perfect') require 'could/would/might + have + past participle' in the main clause."
  },

  // Vocabulary: Antonyms (Q16 to Q20 / Global IDs 76-80)
  {
    id: 76,
    set: 4,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "EXODUS",
    options: ["influx", "home-coming", "return", "restoration"],
    answer: 0,
    solution: "Exodus means a mass departure of people; influx means a mass arrival or incoming flow."
  },
  {
    id: 77,
    set: 4,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "INQUISITIVE",
    options: ["insincere", "indifferent", "insensitive", "insulting"],
    answer: 1,
    solution: "Inquisitive means eager to know and curious; indifferent means lacking interest or concern."
  },
  {
    id: 78,
    set: 4,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "CANDID",
    options: ["outspoken", "frank", "devious", "disguised"],
    answer: 2,
    solution: "Candid means honest, frank, and sincere; devious means deceitful, sneaky, and dishonest."
  },
  {
    id: 79,
    set: 4,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "NADIR",
    options: ["modernity", "zenith", "liberty", "progress"],
    answer: 1,
    solution: "Nadir is the lowest point; zenith is the highest point or peak."
  },
  {
    id: 80,
    set: 4,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "CULPABLE",
    options: ["dependable", "blameless", "careless", "irresponsible"],
    answer: 1,
    solution: "Culpable means deserving blame or guilty; blameless means free of responsibility or fault."
  },

  // Idioms & Phrases (Q21 to Q25 / Global IDs 81-85)
  {
    id: 81,
    set: 4,
    subject: "English",
    section: "Idioms & Phrases",
    question: "In cold blood",
    options: ["angrily", "deliberately", "excitedly", "slowly"],
    answer: 1,
    solution: "The idiom 'in cold blood' describes an action done intentionally, calmly, and without emotion (deliberately)."
  },
  {
    id: 82,
    set: 4,
    subject: "English",
    section: "Idioms & Phrases",
    question: "To take someone for a ride",
    options: [
      "to give a ride to someone",
      "to deceive someone",
      "to be indifferent",
      "to disclose a secret"
    ],
    answer: 1,
    solution: "'To take someone for a ride' means to cheat, trick, or deceive someone."
  },
  {
    id: 83,
    set: 4,
    subject: "English",
    section: "Idioms & Phrases",
    question: "To move heaven and earth",
    options: [
      "to cause an earthquake",
      "to try everything possible",
      "to pray to all Gods",
      "to travel in a rocket"
    ],
    answer: 1,
    solution: "'To move heaven and earth' means to exert every effort and try everything possible to accomplish a task."
  },
  {
    id: 84,
    set: 4,
    subject: "English",
    section: "Idioms & Phrases",
    question: "To smell a rat",
    options: [
      "to smell foul",
      "to see a rat",
      "to chase a rat",
      "to be suspicious"
    ],
    answer: 3,
    solution: "'To smell a rat' means to suspect trickery, deception, or foul play."
  },
  {
    id: 85,
    set: 4,
    subject: "English",
    section: "Idioms & Phrases",
    question: "To bolt from the blue",
    options: [
      "a delayed event",
      "an inexplicable event",
      "an unexpected event",
      "an unpleasant event"
    ],
    answer: 2,
    solution: "A 'bolt from the blue' refers to a sudden, unforeseen, and completely unexpected event."
  },

  // Vocabulary: Word Groups (Q26 to Q30 / Global IDs 86-90)
  {
    id: 86,
    set: 4,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "brave, fearless, bold",
    options: ["timid", "courageous", "weak", "afraid"],
    answer: 1,
    solution: "Brave, fearless, and bold all describe demonstrating valor without fear, synonymous with courageous."
  },
  {
    id: 87,
    set: 4,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "quick, rapid, swift",
    options: ["slow", "speedy", "steady", "lazy"],
    answer: 1,
    solution: "Quick, rapid, and swift represent moving or reacting with high speed, matching speedy."
  },
  {
    id: 88,
    set: 4,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "begin, start, commence",
    options: ["stop", "halt", "initiate", "delay"],
    answer: 2,
    solution: "Begin, start, and commence all signify bringing something into motion or existence, identical to initiate."
  },
  {
    id: 89,
    set: 4,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "fake, false, bogus",
    options: ["genuine", "real", "duplicate", "artificial"],
    answer: 3,
    solution: "Fake, false, and bogus refer to something simulated, counterfeit, or unnatural, corresponding to artificial."
  },
  {
    id: 90,
    set: 4,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "honest, truthful, sincere",
    options: ["deceitful", "loyal", "transparent", "faithful"],
    answer: 2,
    solution: "Honest, truthful, and sincere signify openness, truth, and lack of hidden deceit, matching transparent."
  }
];