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
    set: 3,
    subject: "Physics",
    question: "The correct dimensional formula for impulse is given by:",
    options: [
      "$[\\mathrm{M}\\mathrm{L}^2\\mathrm{T}^{-2}]$",
      "$[\\mathrm{M}\\mathrm{L}\\mathrm{T}^{-1}]$",
      "$[\\mathrm{M}\\mathrm{L}^2\\mathrm{T}^{-1}]$",
      "$[\\mathrm{M}\\mathrm{L}\\mathrm{T}^{-2}]$"
    ],
    answer: 1,
    solution: "Impulse is defined as the product of average force and time: $J = F \\cdot \\Delta t = [\\mathrm{M}\\mathrm{L}\\mathrm{T}^{-2}][\\mathrm{T}] = [\\mathrm{M}\\mathrm{L}\\mathrm{T}^{-1}]$."
  },
  {
    id: 2,
    set: 3,
    subject: "Physics",
    question: "A measuring device has limitations in error due to:",
    options: [
      "human error",
      "problematic error",
      "systematic error",
      "gravity error"
    ],
    answer: 2,
    solution: "Inherent structural flaws, calibration offsets, or zero errors inherent in an instrument cause systematic errors."
  },
  {
    id: 3,
    set: 3,
    subject: "Physics",
    question: "The vectors $\\vec{A}$ and $\\vec{B}$ are such that $|\\vec{A} + \\vec{B}| = |\\vec{A} - \\vec{B}|$. The angle between the two vectors will be:",
    options: ["$0^\\circ$", "$60^\\circ$", "$90^\\circ$", "$45^\\circ$"],
    answer: 2,
    solution: "Squaring both sides: $|\\vec{A} + \\vec{B}|^2 = |\\vec{A} - \\vec{B}|^2 \\implies A^2 + B^2 + 2\\vec{A}\\cdot\\vec{B} = A^2 + B^2 - 2\\vec{A}\\cdot\\vec{B} \\implies 4\\vec{A}\\cdot\\vec{B} = 0 \\implies \\vec{A}\\cdot\\vec{B} = 0 \\implies \\theta = 90^\\circ$."
  },
  {
    id: 4,
    set: 3,
    subject: "Physics",
    question: "The distance travelled by an object along a straight line in time $t$ is given by $s = 3 - 4t + 5t^2$, the initial velocity of the object is:",
    options: ["$3\\text{ unit}$", "$-3\\text{ unit}$", "$4\\text{ unit}$", "$-4\\text{ unit}$"],
    answer: 3,
    solution: "Velocity is the time derivative of position: $v(t) = \\dfrac{ds}{dt} = -4 + 10t$. At $t = 0$, $v(0) = -4\\text{ units}$."
  },
  {
    id: 5,
    set: 3,
    subject: "Physics",
    question: "Force required to move a mass of $1\\text{ kg}$ at rest on a horizontal rough plane ($\\mu = 0.1$ and $g = 9.8\\text{ m/s}^2$) is:",
    options: ["$0.98\\text{ N}$", "$0.49\\text{ N}$", "$9.8\\text{ N}$", "$4.9\\text{ N}$"],
    answer: 0,
    solution: "The force must overcome limiting friction: $F = f_s = \\mu mg = 0.1 \\times 1 \\times 9.8 = 0.98\\text{ N}$."
  },
  {
    id: 6,
    set: 3,
    subject: "Physics",
    question: "A pellet of mass $1\\text{ g}$ is moving with an angular velocity of $1\\text{ rad/s}$ along a circle of radius $1\\text{ m}$. The centrifugal force is:",
    options: ["$0.1\\text{ dyne}$", "$1\\text{ dyne}$", "$10\\text{ dyne}$", "$100\\text{ dyne}$"],
    answer: 3,
    solution: "In CGS units, $m = 1\\text{ g}$, $r = 100\\text{ cm}$, $\\omega = 1\\text{ rad/s}$: $F = m\\omega^2 r = (1\\text{ g})(1\\text{ rad/s})^2(100\\text{ cm}) = 100\\text{ dyne}$."
  },
  {
    id: 7,
    set: 3,
    subject: "Physics",
    question: "Work done for a certain spring when stretched through $1\\text{ mm}$ is $10\\text{ Joule}$. The amount of work that must be done on the spring to stretch it further by $1\\text{ mm}$ is:",
    options: ["$30\\text{ J}$", "$40\\text{ J}$", "$10\\text{ J}$", "$20\\text{ J}$"],
    answer: 0,
    solution: "$W \\propto x^2$: $W_1 = \\frac{1}{2}k(1)^2 = 10\\text{ J}$. For total extension of $2\\text{ mm}$: $W_{\\text{total}} = \\frac{1}{2}k(2)^2 = 4 \\times 10 = 40\\text{ J}$. Additional work: $\\Delta W = 40 - 10 = 30\\text{ J}$."
  },
  {
    id: 8,
    set: 3,
    subject: "Physics",
    question: "If a body of mass $m$ is initially at rest, and it collides elastically with another body of the same mass $m$ moving with velocity $v$, then what will be the velocity of the body which was initially at rest after the collision?",
    options: ["$v$", "$v/2$", "$0$", "$2v$"],
    answer: 0,
    solution: "In a 1D elastic collision between equal masses, velocities are exchanged. Thus, the resting body moves with velocity $v$."
  },
  {
    id: 9,
    set: 3,
    subject: "Physics",
    question: "Two bodies of masses $m_1$ and $m_2$ are separated by a distance $R$. The distance of the centre of mass of the bodies from the mass $m_1$ is:",
    options: [
      "$\\dfrac{m_2 R}{m_1 + m_2}$",
      "$\\dfrac{m_1 R}{m_1 + m_2}$",
      "$\\dfrac{m_1 m_2}{m_1 + m_2}R$",
      "$\\dfrac{m_1 + m_2}{m_1}R$"
    ],
    answer: 0,
    solution: "With $m_1$ at the origin ($x=0$): $r_{\\text{cm}} = \\dfrac{m_1(0) + m_2(R)}{m_1 + m_2} = \\dfrac{m_2 R}{m_1 + m_2}$."
  },
  {
    id: 10,
    set: 3,
    subject: "Physics",
    question: "The radius of gyration of a uniform circular disc of radius $R$, about any diameter of the disc is:",
    options: ["$K = R$", "$K = R/2$", "$K = 2R$", "None of these"],
    answer: 1,
    solution: "About a diameter, $I = \\frac{1}{4}MR^2 = MK^2 \\implies K = \\dfrac{R}{2}$."
  },
  {
    id: 11,
    set: 3,
    subject: "Physics",
    question: "Which of the following substances has the highest elasticity?",
    options: ["steel", "copper", "rubber", "sponge"],
    answer: 0,
    solution: "Elasticity is measured by Young's modulus ($Y$). Steel has the highest value ($Y \\approx 2 \\times 10^{11}\\text{ N/m}^2$)."
  },
  {
    id: 12,
    set: 3,
    subject: "Physics",
    question: "Why does heat transfer between two bodies at temperatures $T_1$ and $T_2$?",
    options: [
      "Both $T_1$ and $T_2$ are the same",
      "$T_1$ and $T_2$ are different",
      "Both are $0\\text{ K}$",
      "Both are $100^\\circ\\mathrm{C}$"
    ],
    answer: 1,
    solution: "Heat transfer requires a non-zero temperature difference ($\\Delta T = T_1 - T_2 \\ne 0$)."
  },
  {
    id: 13,
    set: 3,
    subject: "Physics",
    question: "What does Kelvin's statement of the Second Law of Thermodynamics say?",
    options: [
      "Heat cannot flow from a cold body to a hot body without external work.",
      "No process is possible whose sole result is the absorption of heat from a reservoir and its complete conversion into work.",
      "It is impossible to cool a system below $0\\text{ Kelvin}$.",
      "Work can be completely converted into heat, but not vice versa."
    ],
    answer: 1,
    solution: "The Kelvin-Planck statement asserts that no cyclic process can absorb heat from a single thermal reservoir and convert it entirely into work."
  },
  {
    id: 14,
    set: 3,
    subject: "Physics",
    question: "A simple harmonic pendulum completes $90$ oscillations in $1\\text{ minute}$. What is its frequency?",
    options: ["$0.67\\text{ Hz}$", "$1.5\\text{ Hz}$", "$60\\text{ Hz}$", "$90\\text{ Hz}$"],
    answer: 1,
    solution: "Frequency is defined as the number of oscillations per second: $f = \\dfrac{\\text{Total Oscillations}}{\\text{Time in seconds}} = \\dfrac{90}{60\\text{ s}} = 1.5\\text{ Hz}$."
  },
  {
    id: 15,
    set: 3,
    subject: "Physics",
    question: "A wave is described by the equation $y = 0.02\\sin(\\alpha x - \\beta t)$. The wave propagates in the positive $x$-direction. What is the angular frequency $\\omega$ of the wave?",
    options: ["$\\alpha$", "$\\beta$", "$\\dfrac{1}{\\beta}$", "$\\dfrac{\\beta}{2\\pi}$"],
    answer: 1,
    solution: "Comparing the given equation with the standard progressive wave equation $y = A\\sin(kx - \\omega t)$: $k = \\alpha$ and $\\omega = \\beta$."
  },
  {
    id: 16,
    set: 3,
    subject: "Physics",
    question: "What is the formula for the orbital velocity of a satellite orbiting at a height $h$ above the Earth's surface? ($R = \\text{radius of Earth},\\ M = \\text{mass of Earth},\\ G = \\text{gravitational constant}$)",
    options: [
      "$\\sqrt{\\dfrac{GM}{R+h}}$",
      "$\\sqrt{\\dfrac{2GM}{R+h}}$",
      "$\\dfrac{GM}{(R+h)^2}$",
      "$\\dfrac{GM}{R+h}$"
    ],
    answer: 0,
    solution: "The required centripetal force is provided by the gravitational attraction at orbital radius $r = R + h$: $\\dfrac{m v_0^2}{R + h} = \\dfrac{GMm}{(R + h)^2} \\implies v_0 = \\sqrt{\\dfrac{GM}{R + h}}$."
  },
  {
    id: 17,
    set: 3,
    subject: "Physics",
    question: "In a capillary tube of area of cross-section '$a$' water rises to height '$h$'. To what height will water rise in a capillary tube of area of cross-section $4a$?",
    options: ["$4h$", "$2h$", "$h/2$", "$h/4$"],
    answer: 2,
    solution: "Area of cross-section is $a = \\pi r^2 \\implies r \\propto \\sqrt{a}$. When area is increased to $4a$, the radius becomes $r' = \\sqrt{4}r = 2r$. By Jurin's Law: $h = \\dfrac{2T\\cos\\theta}{r\\rho g} \\implies h \\propto \\dfrac{1}{r} \\implies h' = \\dfrac{r}{2r} h = \\dfrac{h}{2}$."
  },
  {
    id: 18,
    set: 3,
    subject: "Physics",
    question: "Two charges $+q$ and $-q$ are separated by a distance $2a$. What is the magnitude of the electric dipole moment?",
    options: ["$q \\cdot a$", "$2q \\cdot a$", "$q/(2a)$", "$q + 2a$"],
    answer: 1,
    solution: "The electric dipole moment magnitude is defined as the product of either charge and the separation distance between them: $p = q \\times (2a) = 2qa$."
  },
  {
    id: 19,
    set: 3,
    subject: "Physics",
    question: "Kirchhoff's voltage law and current law are based (respectively) on the conservation of:",
    options: [
      "momentum, charge",
      "energy, charge",
      "charge, momentum",
      "charge, energy"
    ],
    answer: 1,
    solution: "Kirchhoff's Voltage Law (KVL) is based on the conservation of energy, while Kirchhoff's Current Law (KCL) is based on the conservation of charge."
  },
  {
    id: 20,
    set: 3,
    subject: "Physics",
    question: "A positive charge $Q$ is situated at the centre of a cube. The electric flux through any face of the cube is (in SI units):",
    options: [
      "$Q/(6\\varepsilon_0)$",
      "$4\\pi Q$",
      "$Q/(4\\pi\\varepsilon_0)$",
      "$Q/(6\\pi\\varepsilon_0)$"
    ],
    answer: 0,
    solution: "By Gauss's Law, the total flux through all 6 symmetrical faces of the cube is $\\Phi_{\\text{total}} = \\dfrac{Q}{\\varepsilon_0}$. Thus, $\\Phi_{\\text{face}} = \\dfrac{\\Phi_{\\text{total}}}{6} = \\dfrac{Q}{6\\varepsilon_0}$."
  },
  {
    id: 21,
    set: 3,
    subject: "Physics",
    question: "A battery of e.m.f. $E$ and internal resistance $r$ is connected to an external resistance $R$. The condition for maximum power transfer is:",
    options: ["$r < R$", "$r > R$", "$r = 1/R$", "$r = R$"],
    answer: 3,
    solution: "Power delivered to load $R$ is $P = I^2 R = \\dfrac{E^2 R}{(R+r)^2}$. Differentiating $P$ with respect to $R$ and equating to zero yields $\\dfrac{dP}{dR} = 0 \\implies R = r$."
  },
  {
    id: 22,
    set: 3,
    subject: "Physics",
    question: "The distance between the two plates of a parallel plate capacitor is doubled and the area of each plate is halved. If $C$ is its initial capacitance, its final capacitance is equal to:",
    options: ["$C/4$", "$2C$", "$C/2$", "$4C$"],
    answer: 0,
    solution: "Initial capacitance is $C = \\dfrac{\\varepsilon_0 A}{d}$. With new area $A' = \\dfrac{A}{2}$ and separation $d' = 2d$: $C' = \\dfrac{\\varepsilon_0 A'}{d'} = \\dfrac{\\varepsilon_0 (A/2)}{2d} = \\dfrac{1}{4}\\left(\\dfrac{\\varepsilon_0 A}{d}\\right) = \\dfrac{C}{4}$."
  },
  {
    id: 23,
    set: 3,
    subject: "Physics",
    question: "The magnetic field due to a current in a straight wire segment of length $L$ at a point on its perpendicular bisector at a distance $r$ ($r \\gg L$):",
    options: [
      "decreases as $1/r$",
      "decreases as $1/r^2$",
      "decreases as $1/r^3$",
      "approaches a finite limit as $r \\to \\infty$"
    ],
    answer: 1,
    solution: "The magnetic field on the perpendicular bisector of a wire of length $L$ is $B = \\dfrac{\\mu_0 I}{4\\pi r} \\dfrac{L}{\\sqrt{r^2 + (L/2)^2}}$. For $r \\gg L$, $\\sqrt{r^2 + (L/2)^2} \\approx r$, so $B \\approx \\dfrac{\\mu_0 I L}{4\\pi r^2} \\propto \\dfrac{1}{r^2}$."
  },
  {
    id: 24,
    set: 3,
    subject: "Physics",
    question: "Lenz's law is based on which law of conservation?",
    options: [
      "Conservation of charge",
      "Conservation of energy",
      "Conservation of momentum",
      "Conservation of mass"
    ],
    answer: 1,
    solution: "Lenz's law dictates that the polarity of induced EMF opposes the mechanical motion producing it. Mechanical work done against this opposing force is converted into electrical energy, satisfying conservation of energy."
  },
  {
    id: 25,
    set: 3,
    subject: "Physics",
    question: "An alternating current is flowing through a series $L$-$C$-$R$ circuit. It is found that the current reaches a value of $1\\text{ mA}$ at both $200\\text{ Hz}$ and $800\\text{ Hz}$ frequency. What is the resonance frequency of the circuit?",
    options: ["$600\\text{ Hz}$", "$300\\text{ Hz}$", "$500\\text{ Hz}$", "$400\\text{ Hz}$"],
    answer: 3,
    solution: "Resonance frequency in an $L$-$C$-$R$ series circuit is the geometric mean of frequencies producing identical circuit response: $f_0 = \\sqrt{f_1 f_2} = \\sqrt{200 \\times 800} = \\sqrt{160000} = 400\\text{ Hz}$."
  },
  {
    id: 26,
    set: 3,
    subject: "Physics",
    question: "What is the condition for total internal reflection?",
    options: [
      "Light goes from lower to higher refractive index.",
      "Angle of incidence $<$ critical angle.",
      "Light goes from higher to lower refractive index and angle of incidence $>$ critical angle.",
      "Angle of incidence $= 0^\\circ$."
    ],
    answer: 2,
    solution: "Total internal reflection occurs when light travels from an optically denser medium to a rarer medium ($\\mu_1 > \\mu_2$) and the angle of incidence in the denser medium exceeds the critical angle ($i > \\theta_c$)."
  },
  {
    id: 27,
    set: 3,
    subject: "Physics",
    question: "In double slit experiment, if wavelength is double then what happens to the Fringe width",
    options: [
      "decreased by 2 times",
      "increased by 2 times",
      "increased by 4 times",
      "remains the same"
    ],
    answer: 1,
    solution: "The fringe width in Young's double-slit experiment is given by $\\beta = \\dfrac{\\lambda D}{d}$. Since $\\beta \\propto \\lambda$, doubling the wavelength doubles the fringe width."
  },
  {
    id: 28,
    set: 3,
    subject: "Physics",
    question: "The minimum wavelength of Lyman series lines is P, then the maximum wavelength of these lines is",
    options: ["4P/3", "2P", "2P/3", "$\\infty$"],
    answer: 0,
    solution: "By the Rydberg formula for the Lyman series ($n_1 = 1$): $\\dfrac{1}{\\lambda} = R\\left(1 - \\dfrac{1}{n_2^2}\\right)$. For minimum wavelength ($n_2 \\to \\infty$), $\\dfrac{1}{\\lambda_{\\min}} = R \\implies P = \\dfrac{1}{R}$. For maximum wavelength ($n_2 = 2$), $\\dfrac{1}{\\lambda_{\\max}} = R\\left(1 - \\dfrac{1}{4}\\right) = \\dfrac{3R}{4} = \\dfrac{3}{4P} \\implies \\lambda_{\\max} = \\dfrac{4P}{3}$."
  },
  {
    id: 29,
    set: 3,
    subject: "Physics",
    question: "What is the photon energy of light with frequency $4 \\times 10^{14}\\text{ Hz}$? (Take Planck's constant $h = 6.62 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$)",
    options: [
      "$2.65 \\times 10^{-19}\\text{ J}$",
      "$1.32 \\times 10^{-19}\\text{ J}$",
      "$3.15 \\times 10^{-20}\\text{ J}$",
      "$2.65 \\times 10^{-48}\\text{ J}$"
    ],
    answer: 0,
    solution: "Energy of a photon is $E = h\\nu = (6.62 \\times 10^{-34}\\text{ J}\\cdot\\text{s}) \\times (4 \\times 10^{14}\\text{ s}^{-1}) = 2.648 \\times 10^{-19}\\text{ J} \\approx 2.65 \\times 10^{-19}\\text{ J}$."
  },
  {
    id: 30,
    set: 3,
    subject: "Physics",
    question: "When a P-N junction is forward-biased, then",
    options: [
      "it's positive terminal connected with p-type and negative terminal connected to n-type",
      "it's positive terminal connected with n-type and negative terminal connected to p-type",
      "positive terminal to only p-type",
      "positive terminal to only n-type"
    ],
    answer: 0,
    solution: "In forward biasing, the positive terminal of the external voltage source is connected to the p-type region and the negative terminal to the n-type region, reducing the barrier potential."
  },

  // ==========================================================================
  // PART II: CHEMISTRY (Questions 31 - 60)
  // ==========================================================================
  {
    id: 31,
    set: 3,
    subject: "Chemistry",
    question: "The maximum number of electrons in an atom in which the last electron filled has the quantum numbers $n = 3$, $l = 2$ and $m = -1$ is:",
    options: ["$17$", "$27$", "$28$", "$30$"],
    answer: 1,
    solution: "The quantum numbers $n = 3, l = 2$ specify the $3d$ subshell with 5 orbitals ($m = -2, -1, 0, +1, +2$). By Hund's rule, single filling places an electron in $m = -1$ at $3d^2$ ($Z = 22$). Pairing starts from $m = -2$ ($3d^6$), and the next electron entering $m = -1$ corresponds to $3d^7$ ($Z = 27$). Subsequent electrons added ($3d^8$ to $3d^{10}$) have different last-filled magnetic quantum numbers. Thus, the maximum number of electrons is $27$."
  },
  {
    id: 32,
    set: 3,
    subject: "Chemistry",
    question: "What is the oxidation number of chlorine ($\\mathrm{Cl}$) in the hypochlorite ion ($\\mathrm{ClO^-}$)?",
    options: ["$-1$", "$0$", "$+1$", "$+3$"],
    answer: 2,
    solution: "Let $x$ be the oxidation state of chlorine. With oxygen at $-2$: $x + (-2) = -1 \\implies x = +1$."
  },
  {
    id: 33,
    set: 3,
    subject: "Chemistry",
    question: "Avogadro's law is valid for:",
    options: [
      "all gases",
      "ideal gases",
      "Vander Waal's gas",
      "real gas"
    ],
    answer: 1,
    solution: "Avogadro's law ($V \\propto n$ at constant temperature and pressure) strictly holds true only for ideal gases where intermolecular forces and finite molecular volumes are completely negligible."
  },
  {
    id: 34,
    set: 3,
    subject: "Chemistry",
    question: "What happens to a chemical reaction when the reaction quotient $Q$ is equal to the equilibrium constant $K$?",
    options: [
      "The reaction proceeds in the forward direction",
      "The reaction proceeds in the backward reaction",
      "The reaction is at equilibrium and no net change occurs",
      "The reaction stops completely"
    ],
    answer: 2,
    solution: "When $Q = K$, the rate of the forward reaction equals the rate of the reverse reaction. The chemical system is in dynamic equilibrium, meaning macroscopic concentrations remain constant and no net reaction occurs."
  },
  {
    id: 35,
    set: 3,
    subject: "Chemistry",
    question: "Boric acid is an acid because its molecule:",
    options: [
      "accepts $\\mathrm{OH^-}$ from water releasing proton",
      "combines with proton from water molecule",
      "contains replaceable $\\mathrm{H^+}$ ion",
      "gives up a proton"
    ],
    answer: 0,
    solution: "Orthoboric acid $\\mathrm{B(OH)_3}$ is not a protonic acid but a monobasic Lewis acid. It completes its octet by accepting an electron pair from the hydroxyl group ($\\mathrm{OH^-}$) of water, releasing a hydronium ion: $\\mathrm{B(OH)_3 + 2H_2O \\rightleftharpoons [B(OH)_4]^- + H_3O^+}$."
  },
  {
    id: 36,
    set: 3,
    subject: "Chemistry",
    question: "$\\mathrm{pH}$ of $10^{-8}\\text{ M}$ $\\mathrm{HCl}$ solution is:",
    options: [
      "$8$",
      "greater than $7$, less than $8$",
      "greater than $8$",
      "greater than $6$, less than $7$"
    ],
    answer: 3,
    solution: "In very dilute acidic solutions, auto-ionization of water must be accounted for: $[\\mathrm{H^+}]_{\\text{total}} = [\\mathrm{H^+}]_{\\mathrm{HCl}} + [\\mathrm{H^+}]_{\\mathrm{H_2O}} = 10^{-8} + 10^{-7} = 1.1 \\times 10^{-7}\\text{ M}$. $\\mathrm{pH} = -\\log_{10}(1.1 \\times 10^{-7}) \\approx 6.96$, which lies between $6$ and $7$."
  },
  {
    id: 37,
    set: 3,
    subject: "Chemistry",
    question: "For a spontaneous reaction at all temperatures which of the following is correct?",
    options: [
      "Both $\\Delta H$ and $\\Delta S$ are positive",
      "$\\Delta H$ is positive and $\\Delta S$ is negative",
      "$\\Delta H$ is negative and $\\Delta S$ is positive",
      "Both $\\Delta H$ and $\\Delta S$ are negative"
    ],
    answer: 2,
    solution: "The Gibbs free energy criterion for spontaneity is $\\Delta G = \\Delta H - T\\Delta S < 0$. If $\\Delta H < 0$ (exothermic) and $\\Delta S > 0$ (increase in disorder), the term $-T\\Delta S$ is negative at all absolute temperatures $T > 0$, keeping $\\Delta G$ strictly negative under all conditions."
  },
  {
    id: 38,
    set: 3,
    subject: "Chemistry",
    question: "If the half-life ($t_{1/2}$) for a first order reaction is $1\\text{ minute}$, then the time required for $99.9\\%$ completion of the reaction is closest to:",
    options: ["$5\\text{ minutes}$", "$10\\text{ minutes}$", "$2\\text{ minutes}$", "$4\\text{ minutes}$"],
    answer: 1,
    solution: "For a first-order reaction, $t_{99.9\\%} = \\dfrac{3}{\\log_{10} 2} t_{1/2} \\approx \\dfrac{3}{0.3010} t_{1/2} \\approx 10 \\times t_{1/2}$. Given $t_{1/2} = 1\\text{ min}$, $t_{99.9\\%} \\approx 10\\text{ minutes}$."
  },
  {
    id: 39,
    set: 3,
    subject: "Chemistry",
    question: "What is the reaction at the anode in a hydrogen peroxide ($\\mathrm{H_2O_2}$) fuel cell?",
    options: [
      "$\\mathrm{H_2O_2 \\rightarrow O_2 + 2H^+ + 2e^-}$",
      "$\\mathrm{H_2O_2 + 2H^+ + 2e^- \\rightarrow 2H_2O}$",
      "$\\mathrm{H_2 \\rightarrow 2H^+ + 2e^-}$",
      "$\\mathrm{O_2 + 4H^+ + 4e^- \\rightarrow 2H_2O}$"
    ],
    answer: 0,
    solution: "Oxidation always occurs at the anode. In $\\mathrm{H_2O_2}$, oxygen in the $-1$ oxidation state is oxidized to elemental oxygen gas ($0$ oxidation state): $\\mathrm{H_2O_2 \\longrightarrow O_2 + 2H^+ + 2e^-}$."
  },
  {
    id: 40,
    set: 3,
    subject: "Chemistry",
    question: "Fog is a colloidal solution of:",
    options: [
      "solid in gas",
      "gas in gas",
      "liquid in gas",
      "gas in liquid"
    ],
    answer: 2,
    solution: "Fog is a liquid aerosol colloid wherein liquid water droplets (dispersed phase) are suspended throughout air (dispersion medium)."
  },
  {
    id: 41,
    set: 3,
    subject: "Chemistry",
    question: "The correct pair of electron affinity order is:",
    options: [
      "$\\mathrm{O > S,\\ F > Cl}$",
      "$\\mathrm{O < S,\\ Cl > F}$",
      "$\\mathrm{S > O,\\ F > Cl}$",
      "$\\mathrm{S < O,\\ Cl > F}$"
    ],
    answer: 1,
    solution: "Due to interelectronic repulsions in the compact $2p$ subshells of $\\mathrm{O}$ and $\\mathrm{F}$, third-period elements $\\mathrm{S}$ and $\\mathrm{Cl}$ have higher negative electron gain enthalpies: $\\mathrm{O < S}$ and $\\mathrm{Cl > F}$."
  },
  {
    id: 42,
    set: 3,
    subject: "Chemistry",
    question: "The species in which nitrogen atom is in a state of $sp$ hybridization is:",
    options: ["$\\mathrm{NO_3^-}$", "$\\mathrm{NO_2}$", "$\\mathrm{NO_2^+}$", "$\\mathrm{NO_2^-}$"],
    answer: 2,
    solution: "$\\mathrm{NO_2^+}$ has a linear geometry $[\\mathrm{O=N=O}]^+$ with 2 sigma bonds and no lone pairs on nitrogen (steric number $2$), indicating $sp$ hybridization."
  },
  {
    id: 43,
    set: 3,
    subject: "Chemistry",
    question: "What is the correct condition required in Dow's Process?",
    options: [
      "Aqueous $\\mathrm{NaOH}$ at $373\\text{ K}$ and $1\\text{ atm}$",
      "Dry $\\mathrm{NaOH}$ at $273\\text{ K}$ and $100\\text{ atm}$",
      "Aqueous $\\mathrm{NaOH}$ at $623\\text{ K}$ and $300\\text{ atm}$",
      "Aqueous $\\mathrm{KOH}$ at $298\\text{ K}$ and $1\\text{ atm}$"
    ],
    answer: 2,
    solution: "In Dow's process, chlorobenzene is converted into phenol by heating with aqueous sodium hydroxide under drastic conditions: $623\\text{ K}$ and $300\\text{ atm}$ pressure, followed by acidification."
  },
  {
    id: 44,
    set: 3,
    subject: "Chemistry",
    question: "Which of the following is radioactive?",
    options: ["Hydrogen", "Deuterium", "Tritium", "none"],
    answer: 2,
    solution: "Tritium ($^3\\mathrm{H}$) has an unstable nucleus of $1$ proton and $2$ neutrons, emitting low-energy $\\beta^-$ particles with a half-life of $12.33\\text{ years}$."
  },
  {
    id: 45,
    set: 3,
    subject: "Chemistry",
    question: "$\\mathrm{Na_2CO_3}$ is prepared by Solvay process but $\\mathrm{K_2CO_3}$ cannot be prepared by the same because:",
    options: [
      "$\\mathrm{K_2CO_3}$ is highly soluble in $\\mathrm{H_2O}$",
      "$\\mathrm{KHCO_3}$ is sparingly soluble",
      "$\\mathrm{KHCO_3}$ is appreciably soluble",
      "$\\mathrm{KHCO_3}$ decomposes"
    ],
    answer: 2,
    solution: "Unlike $\\mathrm{NaHCO_3}$, potassium hydrogen carbonate ($\\mathrm{KHCO_3}$) is appreciably soluble in water and does not precipitate when carbon dioxide is passed through ammoniacal brine."
  },
  {
    id: 46,
    set: 3,
    subject: "Chemistry",
    question: "The correct order of acidity of the following hydra acids is:",
    options: [
      "$\\mathrm{HF > HCl > HBr > HI}$",
      "$\\mathrm{HF < HCl < HBr < HI}$",
      "$\\mathrm{HF < HCl > HBr > HI}$",
      "$\\mathrm{HF > HCl < HBr > HI}$"
    ],
    answer: 1,
    solution: "Down group 17, atomic size increases and $\\mathrm{H-X}$ bond dissociation enthalpy decreases, facilitating easier proton release: $\\mathrm{HF < HCl < HBr < HI}$."
  },
  {
    id: 47,
    set: 3,
    subject: "Chemistry",
    question: "Magnetic moment $2.84\\text{ B.M.}$ is given by ($\\text{At. Nos. } \\mathrm{Ni} = 28,\\ \\mathrm{Ti} = 22,\\ \\mathrm{Cr} = 24,\\ \\mathrm{Co} = 27$):",
    options: ["$\\mathrm{Cr^{2+}}$", "$\\mathrm{Co^{2+}}$", "$\\mathrm{Ni^{2+}}$", "$\\mathrm{Ti^{3+}}$"],
    answer: 2,
    solution: "For $n = 2$ unpaired electrons, $\\mu = \\sqrt{2(2+2)} = \\sqrt{8} \\approx 2.83\\text{--}2.84\\text{ B.M.}$. $\\mathrm{Ni^{2+}}$ has the electronic configuration $[\\mathrm{Ar}]\\,3d^8$, which contains exactly 2 unpaired electrons."
  },
  {
    id: 48,
    set: 3,
    subject: "Chemistry",
    question: "Sodium nitroprusside is:",
    options: [
      "$\\mathrm{Na_4[Fe(CN)_5NO_2]}$",
      "$\\mathrm{Na_2[Fe(CN)_5NO]}$",
      "$\\mathrm{Na_3[Fe(CN)_5NO]}$",
      "$\\mathrm{Na_4[Fe(CN)_5NO_3]}$"
    ],
    answer: 1,
    solution: "Sodium nitroprusside, used in qualitative analysis to test for sulfide ions, is sodium pentacyanonitrosylferrate(II): $\\mathrm{Na_2[Fe(CN)_5NO]}$."
  },
  {
    id: 49,
    set: 3,
    subject: "Chemistry",
    question: "The common name of $\\mathrm{CH_3-O-CH(CH_3)-CH_3}$ is:",
    options: [
      "2--methyl $n$--ethylether",
      "ethylether",
      "methylether",
      "methyl iso--propyl ether"
    ],
    answer: 3,
    solution: "The ether features a methyl group ($-\\mathrm{CH_3}$) and an isopropyl group ($-\\mathrm{CH(CH_3)_2}$) attached to the ether oxygen, giving the common name methyl iso-propyl ether."
  },
  {
    id: 50,
    set: 3,
    subject: "Chemistry",
    question: "The correct order of boiling points of N-ethylethanamine (I), ethoxyethane (II) and butan-2-ol (III) is:",
    options: [
      "$\\mathrm{III < II < I}$",
      "$\\mathrm{II < III < I}$",
      "$\\mathrm{II < I < III}$",
      "$\\mathrm{III < I < II}$"
    ],
    answer: 2,
    solution: "Ethoxyethane (II) has only dipole-dipole interactions; N-ethylethanamine (I) forms $\\mathrm{N-H\\cdots N}$ hydrogen bonds; butan-2-ol (III) forms much stronger $\\mathrm{O-H\\cdots O}$ hydrogen bonds due to higher oxygen electronegativity. Increasing order: $\\mathrm{II < I < III}$."
  },
  {
    id: 51,
    set: 3,
    subject: "Chemistry",
    question: "How many chiral carbon atoms are present in 2-chloro-3,4,5-trimethylhexane?",
    options: ["$4$", "$3$", "$2$", "$1$"],
    answer: 1,
    solution: "Structure: $\\mathrm{CH_3-CH(Cl)-CH(CH_3)-CH(CH_3)-CH(CH_3)-CH_3}$. $\\mathrm{C-2}$, $\\mathrm{C-3}$, and $\\mathrm{C-4}$ are each bonded to four distinct substituents, making them chiral centers. $\\mathrm{C-5}$ is bonded to two identical methyl groups (achiral). Thus, there are 3 chiral carbons."
  },
  {
    id: 52,
    set: 3,
    subject: "Chemistry",
    question: "When a solid is heated, it turns directly into a gas. This process is called:",
    options: ["condensation", "evaporation", "sublimation", "diffusion"],
    answer: 2,
    solution: "Sublimation is the direct phase transition of a substance from solid to gas without entering the intermediate liquid state."
  },
  {
    id: 53,
    set: 3,
    subject: "Chemistry",
    question: "The major products obtained during ozonolysis of 2,3-dimethyl-1-butene and subsequent reductions with $\\mathrm{Zn}$ and $\\mathrm{H_2O}$ are:",
    options: [
      "methanoic acid and 2-methyl-2-butanone",
      "methanol and 3-methyl-2-butanone",
      "methanol and 2,2-dimethyl-3-butanone",
      "methanoic acid and 2-methyl-3-butanone"
    ],
    answer: 1,
    solution: "Ozonolysis of $\\mathrm{H_2C=C(CH_3)-CH(CH_3)_2}$ cleaves the double bond to yield formaldehyde (methanal, printed as methanol in test options) and 3-methylbutan-2-one."
  },
  {
    id: 54,
    set: 3,
    subject: "Chemistry",
    question: "Identify 'A' in the following reaction: A + Acetyl chloride $\\xrightarrow{\\text{anhydrous }\\mathrm{AlCl_3}}$ 2-Chloroacetophenone + 4-Chloroacetophenone",
    options: ["Benzene", "Chlorobenzene", "Toluene", "Phenol"],
    answer: 1,
    solution: "Friedel-Crafts acylation of chlorobenzene with acetyl chloride in the presence of anhydrous $\\mathrm{AlCl_3}$ yields ortho- and para-chloroacetophenone."
  },
  {
    id: 55,
    set: 3,
    subject: "Chemistry",
    question: "What is the common name of Benzene-1,3-diol?",
    options: ["Catechol", "Resorcinol", "Quinol", "Pyrogallol"],
    answer: 1,
    solution: "Benzene-1,2-diol is Catechol, Benzene-1,3-diol is Resorcinol, Benzene-1,4-diol is Quinol, and Benzene-1,2,3-triol is Pyrogallol."
  },
  {
    id: 56,
    set: 3,
    subject: "Chemistry",
    question: "Identify the reagent used for Rosenmund reaction:",
    options: [
      "$\\mathrm{H_2 / Ni}$",
      "$\\mathrm{H_2 / Pd, BaSO_4}$",
      "$\\mathrm{Na-Hg / H_2O}$",
      "$\\mathrm{SnCl_2 - H_2O}$"
    ],
    answer: 1,
    solution: "The Rosenmund reduction selectively converts acyl chlorides to aldehydes using $\\mathrm{H_2}$ over palladium supported on barium sulfate ($\\mathrm{Pd/BaSO_4}$), poisoned with quinoline or sulfur."
  },
  {
    id: 57,
    set: 3,
    subject: "Chemistry",
    question: "Identify correct decreasing order of basic strength of amines from following:",
    options: [
      "$(\\mathrm{CH_3)_3N > (CH_3)_2NH > CH_3NH_2}$",
      "$(\\mathrm{CH_3)_2NH > CH_3NH_2 > (CH_3)_3N}$",
      "$(\\mathrm{CH_3)_2NH > (CH_3)_3N > CH_3NH_2}$",
      "$\\mathrm{CH_3NH_2 > (CH_3)_2NH > (CH_3)_3N}$"
    ],
    answer: 1,
    solution: "In aqueous solution, methyl-substituted amines follow the basicity order governed by inductive, steric, and hydration effects: $2^\\circ > 1^\\circ > 3^\\circ$, i.e., $(\\mathrm{CH_3)_2NH > CH_3NH_2 > (CH_3)_3N}$."
  },
  {
    id: 58,
    set: 3,
    subject: "Chemistry",
    question: "Which one of the following is a condensation polymer?",
    options: ["PVC", "Teflon", "Dacron", "Polystyrene"],
    answer: 2,
    solution: "Dacron (Terylene) is a step-growth polyester formed by the condensation reaction between ethylene glycol and terephthalic acid with the elimination of water molecules."
  },
  {
    id: 59,
    set: 3,
    subject: "Chemistry",
    question: "What type of glycosidic linkages are present in amylose?",
    options: [
      "$\\alpha-1,4$",
      "$\\alpha-1,6$",
      "$\\alpha-1,4 \\text{ and } \\alpha-1,6$",
      "$\\beta-1,4 \\text{ and } \\alpha-1,6$"
    ],
    answer: 0,
    solution: "Amylose is an unbranched, linear polymer composed of $\\alpha$-D-glucose units joined exclusively by $\\alpha-1,4$-glycosidic bonds."
  },
  {
    id: 60,
    set: 3,
    subject: "Chemistry",
    question: "Which of the following is an example of an addition polymer?",
    options: ["PVC", "Nylon-6,6", "Bakelite", "Dacron"],
    answer: 0,
    solution: "Polyvinyl chloride (PVC) is formed by the chain-growth addition polymerization of vinyl chloride monomer units without the elimination of any small byproduct molecules."
  },

  // ==========================================================================
  // PART III: ENGLISH (Questions 61 - 90)
  // ==========================================================================
  // Reading Comprehension (Q1 to Q5 / Global IDs 61-65)
  {
    id: 61,
    set: 3,
    subject: "English",
    section: "Reading Comprehension",
    passage: "There are three main groups of oils-animal vegetable and mineral. Great quantities of animal oil come from whales whose enormous creatures of the sea which are the largest of the animals remaining in the world. To protect the whales from the cold of the Arctic seas nature has provided them with a thick covering of fat called blubber. When the whale is killed the blubber is stripped off and boiled down. It produces a great quantity of oil which can be made into food for human consumption. A few other creatures yield oil but none so much as the whale. The livers of the cod and halibut two kinds of fish yield nourishing oil. Both cod liver oil and halibut oil are given to sick children and other invalids who need certain vitamins. Vegetable oil has been known from very old times. No household can get on without it for it is used in cooking. Perfumes may be made from the oils of certain flowers. Soaps are made from vegetable and animal product and the oils of certain flowers.",
    question: "The main source of animal oil is",
    options: ["fish", "whale", "sea weeds", "plants"],
    answer: 1,
    solution: "The passage explicitly states that great quantities of animal oil come from whales."
  },
  {
    id: 62,
    set: 3,
    subject: "English",
    section: "Reading Comprehension",
    passage: "There are three main groups of oils-animal vegetable and mineral. Great quantities of animal oil come from whales whose enormous creatures of the sea which are the largest of the animals remaining in the world. To protect the whales from the cold of the Arctic seas nature has provided them with a thick covering of fat called blubber. When the whale is killed the blubber is stripped off and boiled down. It produces a great quantity of oil which can be made into food for human consumption. A few other creatures yield oil but none so much as the whale. The livers of the cod and halibut two kinds of fish yield nourishing oil. Both cod liver oil and halibut oil are given to sick children and other invalids who need certain vitamins. Vegetable oil has been known from very old times. No household can get on without it for it is used in cooking. Perfumes may be made from the oils of certain flowers. Soaps are made from vegetable and animal product and the oils of certain flowers.",
    question: "Vegetable oil is mainly used for",
    options: ["eating", "cooking", "frying", "lubricating"],
    answer: 1,
    solution: "The text notes that vegetable oil is indispensable because it is used in cooking."
  },
  {
    id: 63,
    set: 3,
    subject: "English",
    section: "Reading Comprehension",
    passage: "There are three main groups of oils-animal vegetable and mineral. Great quantities of animal oil come from whales whose enormous creatures of the sea which are the largest of the animals remaining in the world. To protect the whales from the cold of the Arctic seas nature has provided them with a thick covering of fat called blubber. When the whale is killed the blubber is stripped off and boiled down. It produces a great quantity of oil which can be made into food for human consumption. A few other creatures yield oil but none so much as the whale. The livers of the cod and halibut two kinds of fish yield nourishing oil. Both cod liver oil and halibut oil are given to sick children and other invalids who need certain vitamins. Vegetable oil has been known from very old times. No household can get on without it for it is used in cooking. Perfumes may be made from the oils of certain flowers. Soaps are made from vegetable and animal product and the oils of certain flowers.",
    question: "The liver of fish yields nourishing oil",
    options: ["liver", "stomach", "eyes", "head"],
    answer: 0,
    solution: "The passage directly mentions that the livers of cod and halibut yield nourishing oil."
  },
  {
    id: 64,
    set: 3,
    subject: "English",
    section: "Reading Comprehension",
    passage: "There are three main groups of oils-animal vegetable and mineral. Great quantities of animal oil come from whales whose enormous creatures of the sea which are the largest of the animals remaining in the world. To protect the whales from the cold of the Arctic seas nature has provided them with a thick covering of fat called blubber. When the whale is killed the blubber is stripped off and boiled down. It produces a great quantity of oil which can be made into food for human consumption. A few other creatures yield oil but none so much as the whale. The livers of the cod and halibut two kinds of fish yield nourishing oil. Both cod liver oil and halibut oil are given to sick children and other invalids who need certain vitamins. Vegetable oil has been known from very old times. No household can get on without it for it is used in cooking. Perfumes may be made from the oils of certain flowers. Soaps are made from vegetable and animal product and the oils of certain flowers.",
    question: "The thick protective covering of fat on a whale is called a",
    options: ["skin", "cells", "blubber", "fins"],
    answer: 2,
    solution: "The passage explains that whales possess a thick covering of insulating fat called blubber."
  },
  {
    id: 65,
    set: 3,
    subject: "English",
    section: "Reading Comprehension",
    passage: "There are three main groups of oils-animal vegetable and mineral. Great quantities of animal oil come from whales whose enormous creatures of the sea which are the largest of the animals remaining in the world. To protect the whales from the cold of the Arctic seas nature has provided them with a thick covering of fat called blubber. When the whale is killed the blubber is stripped off and boiled down. It produces a great quantity of oil which can be made into food for human consumption. A few other creatures yield oil but none so much as the whale. The livers of the cod and halibut two kinds of fish yield nourishing oil. Both cod liver oil and halibut oil are given to sick children and other invalids who need certain vitamins. Vegetable oil has been known from very old times. No household can get on without it for it is used in cooking. Perfumes may be made from the oils of certain flowers. Soaps are made from vegetable and animal product and the oils of certain flowers.",
    question: "......... are made from vegetable animal products and the oils of certain flowers.",
    options: ["Perfumes", "Cosmetics", "Cooking medium", "Soaps"],
    answer: 3,
    solution: "The final line states that soaps are manufactured from vegetable and animal products and flower oils."
  },

  // Vocabulary: Synonyms (Q6 to Q10 / Global IDs 66-70)
  {
    id: 66,
    set: 3,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "SUPERSTITIOUS",
    options: ["pious", "traditional", "irrational", "sacred"],
    answer: 2,
    solution: "Superstitious beliefs are grounded in irrational notions rather than reason or empirical evidence."
  },
  {
    id: 67,
    set: 3,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "MENTOR",
    options: ["guide", "genius", "stylist", "philosopher"],
    answer: 0,
    solution: "A mentor is an experienced and trusted counselor or adviser (guide)."
  },
  {
    id: 68,
    set: 3,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "GARNISH",
    options: ["paint", "adorn", "gamer", "banish"],
    answer: 1,
    solution: "To garnish means to embellish, decorate, or adorn, particularly in culinary contexts."
  },
  {
    id: 69,
    set: 3,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "INFRUCTUOUS",
    options: ["meaningless", "unnecessary", "redundant", "fruitless"],
    answer: 3,
    solution: "Infructuous denotes that which produces no good result, signifying fruitless or unproductive."
  },
  {
    id: 70,
    set: 3,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "FIDELITY",
    options: ["affection", "allegiance", "accuracy", "loyalty"],
    answer: 3,
    solution: "Fidelity denotes steadfast adherence, faithfulness, or continuing loyalty to a person or cause."
  },

  // Grammar & Fill-in-the-Blanks (Q11 to Q15 / Global IDs 71-75)
  {
    id: 71,
    set: 3,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "Only one of the boys ......... not done the home-work given yesterday.",
    options: ["have", "has", "can", "could"],
    answer: 1,
    solution: "The subject is the singular pronoun 'one' in 'one of the boys', requiring the singular auxiliary verb 'has'."
  },
  {
    id: 72,
    set: 3,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "Hopes of a settlement depends on the ......... of the discussion.",
    options: ["findings", "outcomes", "break through", "resolutions"],
    answer: 1,
    solution: "The plural noun 'outcomes' or 'outcome' fits standard collocation for describing the conclusions resulting from a discussion."
  },
  {
    id: 73,
    set: 3,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "We must avail ourselves ......... every opportunity that comes ......... our way.",
    options: ["of in", "on in", "against for", "to in"],
    answer: 0,
    solution: "The reflexive verb takes the fixed preposition 'of' ('avail oneself of') and combines with the idiom 'comes in our way'."
  },
  {
    id: 74,
    set: 3,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "It is time we ......... with determination.",
    options: ["act", "acted", "have acted", "will act"],
    answer: 1,
    solution: "The subjunctive clause structure 'It is time + subject' standardly takes the past simple subjunctive form ('acted')."
  },
  {
    id: 75,
    set: 3,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "When the thief entered the house the inmates ......... in the hall.",
    options: ["were slept", "were sleeping", "slept", "had been sleeping"],
    answer: 1,
    solution: "The past continuous 'were sleeping' denotes an ongoing background action that was interrupted by another event in the past."
  },

  // Vocabulary: Antonyms (Q16 to Q20 / Global IDs 76-80)
  {
    id: 76,
    set: 3,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "INTEGRATION",
    options: ["unity", "synthesis", "linking", "fragmentation"],
    answer: 3,
    solution: "Integration is the act of combining parts into a unified whole; its antonym is fragmentation (breaking into pieces)."
  },
  {
    id: 77,
    set: 3,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "MINIATURE",
    options: ["large", "small", "heavy", "least"],
    answer: 0,
    solution: "Miniature describes something executed on a small scale; its opposite is large."
  },
  {
    id: 78,
    set: 3,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "EXHAUSTS",
    options: ["tires", "empties", "invigorates", "drains"],
    answer: 2,
    solution: "Exhausts means to deplete of vitality or drain strength; its opposite is invigorates (gives life and energy)."
  },
  {
    id: 79,
    set: 3,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "DISTANT",
    options: ["far", "close", "imminent", "along"],
    answer: 1,
    solution: "Distant means separated by a large expanse of space; its direct antonym is close."
  },
  {
    id: 80,
    set: 3,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "TRANSPARENT",
    options: ["clear", "ambiguity", "opaque", "crystal"],
    answer: 2,
    solution: "Transparent materials allow light to pass through clearly; opaque materials prevent light transmission."
  },

  // Idioms and Phrases (Q21 to Q25 / Global IDs 81-85)
  {
    id: 81,
    set: 3,
    subject: "English",
    section: "Idioms & Phrases",
    question: "a dark horse",
    options: [
      "an unforeseen competitor",
      "a black horse",
      "a nightmare",
      "an unknown person"
    ],
    answer: 0,
    solution: "A dark horse is an idiom denoting an obscure competitor who unexpectedly triumphs or emerges to prominence."
  },
  {
    id: 82,
    set: 3,
    subject: "English",
    section: "Idioms & Phrases",
    question: "to run across",
    options: [
      "to have an appointed meeting",
      "to meet by chance",
      "to run in the playground",
      "to run very fast"
    ],
    answer: 1,
    solution: "The idiom 'to run across' someone means to encounter or meet them by chance."
  },
  {
    id: 83,
    set: 3,
    subject: "English",
    section: "Idioms & Phrases",
    question: "to get one's own back",
    options: [
      "to get one's revenge",
      "to get control over someone",
      "to get one's position back",
      "to get hold of someone"
    ],
    answer: 0,
    solution: "The phrase 'to get one's own back' means to retaliate or get one's revenge on someone."
  },
  {
    id: 84,
    set: 3,
    subject: "English",
    section: "Idioms & Phrases",
    question: "to steer clear of",
    options: ["to drive carefully", "avoid", "explain clearly", "escape"],
    answer: 1,
    solution: "The nautical idiom 'to steer clear of' means to keep distance from or avoid someone or something."
  },
  {
    id: 85,
    set: 3,
    subject: "English",
    section: "Idioms & Phrases",
    question: "to beat a retreat",
    options: [
      "to withdraw in defeat or humiliation",
      "to withdraw after scoring a victory",
      "to march back after a ceremonious parade",
      "to run away in fear"
    ],
    answer: 0,
    solution: "To beat a retreat signifies making a hurried withdrawal from a difficult situation, typically in defeat or humiliation."
  },

  // Vocabulary: Word Groups (Q26 to Q30 / Global IDs 86-90)
  {
    id: 86,
    set: 3,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "abolish, terminate, invalidate",
    options: ["nullify", "permit", "restore", "provoke"],
    answer: 0,
    solution: "Abolish, terminate, and invalidate all describe rendering something void or null, matching nullify."
  },
  {
    id: 87,
    set: 3,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "stubborn, obstinate, unyielding",
    options: ["docile", "pliant", "adamant", "cowardly"],
    answer: 2,
    solution: "Stubborn, obstinate, and unyielding describe a person who is inflexible and adamant."
  },
  {
    id: 88,
    set: 3,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "calm, placid, serene",
    options: ["turbulent", "tranquil", "fierce", "noise"],
    answer: 1,
    solution: "Calm, placid, and serene represent states of stillness and peace, aligning directly with tranquil."
  },
  {
    id: 89,
    set: 3,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "lessen, diminish, curtail",
    options: ["expand", "amplify", "alleviate", "revive"],
    answer: 2,
    solution: "Lessen, diminish, and curtail mean reducing intensity or extent, synonymous with alleviate."
  },
  {
    id: 90,
    set: 3,
    subject: "English",
    section: "Vocabulary: Word Groups",
    question: "criticize, blame, reprimand",
    options: ["approve", "commend", "censure", "ignore"],
    answer: 2,
    solution: "Criticize, blame, and reprimand mean expressing strong disapproval, identical in meaning to censure."
  }
];