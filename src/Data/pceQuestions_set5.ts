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
    set: 5,
    subject: "Physics",
    question: "A car starting from rest travels with uniform acceleration $x$ and then comes to rest with uniform retardation $y$. If the total time of travel is $t\\text{ sec}$, the maximum velocity of car is:",
    options: [
      "$\\dfrac{xyt}{x+y}$",
      "$\\dfrac{xy}{t(x+y)}$",
      "$\\dfrac{yt}{x(x+y)}$",
      "$\\dfrac{xt}{y(x+y)}$"
    ],
    answer: 0,
    solution: "Let the car accelerate for time $t_1$ and decelerate for time $t_2$: $v_{\\max} = x t_1 \\implies t_1 = \\dfrac{v_{\\max}}{x}$, and $v_{\\max} = y t_2 \\implies t_2 = \\dfrac{v_{\\max}}{y}$. Total time $t = t_1 + t_2 = v_{\\max}\\left(\\dfrac{x+y}{xy}\\right) \\implies v_{\\max} = \\dfrac{xyt}{x+y}$."
  },
  {
    id: 2,
    set: 5,
    subject: "Physics",
    question: "Which one is largest when the height attained by a projectile is greatest?",
    options: [
      "range",
      "time of flight",
      "angle of projection with vertical",
      "all of the above"
    ],
    answer: 1,
    solution: "The maximum height is $H = \\dfrac{u^2\\sin^2\\theta}{2g}$, which is maximum at $\\theta = 90^\\circ$. At $\\theta = 90^\\circ$, horizontal range is zero, angle with the vertical is $0^\\circ$ (minimum), while the time of flight $T = \\dfrac{2u\\sin(90^\\circ)}{g} = \\dfrac{2u}{g}$ reaches its maximum possible value."
  },
  {
    id: 3,
    set: 5,
    subject: "Physics",
    question: "A fireman wants to slide down a rope. The breaking load for rope is $\\left(\\dfrac{3}{4}\\right)^{\\text{th}}$ of weight of man. The acceleration should the fireman slide down is:",
    options: ["$g/4$", "$g/2$", "$3g/4$", "$g/5$"],
    answer: 0,
    solution: "Tension in the rope while descending is $T = m(g - a)$. To prevent breaking: $T \\le T_{\\max} \\implies m(g - a) \\le \\dfrac{3}{4}mg \\implies g - a \\le \\dfrac{3}{4}g \\implies a \\ge \\dfrac{g}{4}$."
  },
  {
    id: 4,
    set: 5,
    subject: "Physics",
    question: "An object of $2\\text{ kg}$ makes an elastic collision with another object of mass $M$ at rest and continues to move in the original direction but with one fourth of its original speed. The value of '$M$' is:",
    options: ["$0.75\\text{ kg}$", "$1\\text{ kg}$", "$1.2\\text{ kg}$", "$6.0\\text{ kg}$"],
    answer: 2,
    solution: "For a 1D elastic collision with target at rest: $v_1 = \\left(\\dfrac{m - M}{m + M}\\right) u_1$. Given $v_1 = \\dfrac{u_1}{4}$ and $m = 2\\text{ kg}$: $\\dfrac{2 - M}{2 + M} = \\dfrac{1}{4} \\implies 8 - 4M = 2 + M \\implies 5M = 6 \\implies M = 1.2\\text{ kg}$."
  },
  {
    id: 5,
    set: 5,
    subject: "Physics",
    question: "If the moment of inertia of a disc about an axis tangentially and parallel to its surface be $I$. Then moment of inertia about axis tangential but perpendicular to surface is:",
    options: ["$\\dfrac{6}{5}I$", "$\\dfrac{3}{4}I$", "$\\dfrac{3}{2}I$", "$\\dfrac{5}{4}I$"],
    answer: 0,
    solution: "Tangential and parallel to disc plane: $I = I_{\\text{diameter}} + MR^2 = \\frac{1}{4}MR^2 + MR^2 = \\frac{5}{4}MR^2 \\implies MR^2 = \\frac{4}{5}I$. Tangential and perpendicular to disc plane: $I_\\perp = I_{\\text{polar}} + MR^2 = \\frac{1}{2}MR^2 + MR^2 = \\frac{3}{2}MR^2 = \\frac{3}{2}\\left(\\frac{4}{5}I\\right) = \\dfrac{6}{5}I$."
  },
  {
    id: 6,
    set: 5,
    subject: "Physics",
    question: "The radii of two soap bubbles are $r_1$ and $r_2$ ($r_2 > r_1$) they meet to produce a double bubble. The radius of their common interface will be:",
    options: [
      "$\\dfrac{r_1 r_2}{r_1 + r_2}$",
      "$\\dfrac{r_1 + r_2}{2}$",
      "$\\dfrac{r_1 r_2}{r_2 - r_1}$",
      "$r_2 - r_1$"
    ],
    answer: 2,
    solution: "Excess pressure across the shared interface is $\\Delta P = \\Delta P_1 - \\Delta P_2 \\implies \\dfrac{4T}{r} = \\dfrac{4T}{r_1} - \\dfrac{4T}{r_2} \\implies \\dfrac{1}{r} = \\dfrac{r_2 - r_1}{r_1 r_2} \\implies r = \\dfrac{r_1 r_2}{r_2 - r_1}$."
  },
  {
    id: 7,
    set: 5,
    subject: "Physics",
    question: "A thin copper wire of length $L$ increases its length by $1\\%$ when heated from temperature $T_1$ to $T_2$. The $\\%$ change in area when plate of $2L \\times L$ is heated from $T_1$ to $T_2$ is:",
    options: ["$1\\%$", "$2\\%$", "$3\\%$", "$4\\%$"],
    answer: 1,
    solution: "Areal thermal expansion coefficient is $\\beta = 2\\alpha$. Thus: $\\dfrac{\\Delta A}{A} \\times 100\\% = 2\\left(\\dfrac{\\Delta L}{L} \\times 100\\%\\right) = 2 \\times 1\\% = 2\\%$."
  },
  {
    id: 8,
    set: 5,
    subject: "Physics",
    question: "$10\\text{g}$ of ice cubes at $0^\\circ\\mathrm{C}$ are released in a tumbler of water equivalent $55\\text{g}$ at $40^\\circ\\mathrm{C}$. The temperature of water in tumbler is:",
    options: ["$31^\\circ\\mathrm{C}$", "$22^\\circ\\mathrm{C}$", "$19^\\circ\\mathrm{C}$", "$15^\\circ\\mathrm{C}$"],
    answer: 1,
    solution: "Heat gained by ice = $10(80) + 10(1)T = 800 + 10T$. Heat lost by tumbler = $55(1)(40 - T) = 2200 - 55T$. Equating: $800 + 10T = 2200 - 55T \\implies 65T = 1400 \\implies T \\approx 21.54^\\circ\\mathrm{C} \\approx 22^\\circ\\mathrm{C}$."
  },
  {
    id: 9,
    set: 5,
    subject: "Physics",
    question: "When an ideal monoatomic gas is heated at constant pressure, the fraction of heat energy supplied used to increase the internal energy of gas is:",
    options: ["$\\dfrac{2}{5}$", "$\\dfrac{3}{5}$", "$\\dfrac{3}{7}$", "$\\dfrac{5}{7}$"],
    answer: 1,
    solution: "Fraction of heat converting to internal energy at constant pressure: $f = \\dfrac{\\Delta U}{\\Delta Q} = \\dfrac{n C_v \\Delta T}{n C_p \\Delta T} = \\dfrac{1}{\\gamma}$. For an ideal monoatomic gas ($\\gamma = 5/3$), $f = \\dfrac{1}{5/3} = \\dfrac{3}{5}$."
  },
  {
    id: 10,
    set: 5,
    subject: "Physics",
    question: "Two identical conducting rods are first connected independently to two vessels one containing water at $100^\\circ\\mathrm{C}$ and other containing ice at $0^\\circ\\mathrm{C}$. In second case rods are placed end to end between two vessel where $q_1$ & $q_2$ be the rate of ice melt in two cases then $\\dfrac{q_1}{q_2}$ is:",
    options: ["$\\dfrac{1}{2}$", "$\\dfrac{3}{1}$", "$\\dfrac{4}{1}$", "$\\dfrac{1}{4}$"],
    answer: 2,
    solution: "Melting rate is proportional to heat conduction rate $H = \\dfrac{\\Delta T}{R_{\\text{th}}}$. Case 1 (parallel): $R_{\\text{eq1}} = R/2 \\implies H_1 = \\dfrac{2\\Delta T}{R}$. Case 2 (series): $R_{\\text{eq2}} = 2R \\implies H_2 = \\dfrac{\\Delta T}{2R}$. Ratio $\\dfrac{q_1}{q_2} = \\dfrac{H_1}{H_2} = \\dfrac{2}{1/2} = \\dfrac{4}{1}$."
  },
  {
    id: 11,
    set: 5,
    subject: "Physics",
    question: "Two waves of frequencies $256\\text{Hz}$ and $258\\text{Hz}$ produce beats. The interval between consecutive maxima is:",
    options: ["$2\\text{ sec}$", "$0.5\\text{ sec}$", "$0.25\\text{ sec}$", "$1\\text{ sec}$"],
    answer: 1,
    solution: "Beat frequency $f_b = |258 - 256| = 2\\text{ Hz}$. The time interval between consecutive maxima is $T_b = \\dfrac{1}{f_b} = \\dfrac{1}{2} = 0.5\\text{ seconds}$."
  },
  {
    id: 12,
    set: 5,
    subject: "Physics",
    question: "There are two open organ pipes of exactly the same length and material but different radii. The frequencies of their fundamental notes will be:",
    options: [
      "wider pipe has lower frequency",
      "narrower pipe has lower frequency",
      "both pipe have same frequency",
      "none of the above"
    ],
    answer: 0,
    solution: "With end correction, effective length is $L_{\\text{eff}} = L + 2(0.6r) = L + 1.2r$. Fundamental frequency $f = \\dfrac{v}{2(L + 1.2r)}$. The wider pipe has a larger radius $r$, greater effective length, and therefore a lower fundamental frequency."
  },
  {
    id: 13,
    set: 5,
    subject: "Physics",
    question: "The intensity of sound gets reduced by $10\\%$ on passing through a slab. The reduction in intensity on passing through three consecutive slabs is:",
    options: ["$30\\%$", "$27.1\\%$", "$20\\%$", "$36\\%$"],
    answer: 1,
    solution: "Fraction transmitted per slab is $0.9$. After 3 slabs, $I = I_0(0.9)^3 = 0.729 I_0 = 72.9\\%$. Overall intensity reduction $= 100\\% - 72.9\\% = 27.1\\%$."
  },
  {
    id: 14,
    set: 5,
    subject: "Physics",
    question: "A vessel of depth $t$ is half filled with oil of refractive index $\\mu_1$ and other half is filled with water of refractive index $\\mu_2$. The apparent depth of vessel when viewed from above is:",
    options: [
      "$\\dfrac{t(\\mu_1 + \\mu_2)}{2\\mu_1\\mu_2}$",
      "$\\dfrac{t(\\mu_1 - \\mu_2)}{2\\mu_1\\mu_2}$",
      "$\\dfrac{2t(\\mu_1 + \\mu_2)}{\\mu_1\\mu_2}$",
      "$\\dfrac{2t(\\mu_1 - \\mu_2)}{\\mu_1\\mu_2}$"
    ],
    answer: 0,
    solution: "Each liquid layer has physical thickness $d = t/2$. Apparent depth is $d_{\\text{app}} = \\dfrac{t/2}{\\mu_1} + \\dfrac{t/2}{\\mu_2} = \\dfrac{t}{2}\\left(\\dfrac{1}{\\mu_1} + \\dfrac{1}{\\mu_2}\\right) = \\dfrac{t(\\mu_1 + \\mu_2)}{2\\mu_1\\mu_2}$."
  },
  {
    id: 15,
    set: 5,
    subject: "Physics",
    question: "A short linear object of length $L$ lies on the axis of a spherical mirror of focal length '$f$' at a distance '$u$' from the mirror. The length of image will be:",
    options: [
      "$L\\left(\\dfrac{f}{u-f}\\right)^{1/2}$",
      "$L\\left(\\dfrac{u+f}{f}\\right)^{1/2}$",
      "$L\\left(\\dfrac{u-f}{f}\\right)^2$",
      "$L\\left(\\dfrac{f}{u-f}\\right)^2$"
    ],
    answer: 3,
    solution: "Longitudinal magnification is $|dv| = \\left(\\dfrac{v}{u}\\right)^2 du = m^2 L$. With transverse magnification $m = \\dfrac{f}{u - f}$, the length of image is $L\\left(\\dfrac{f}{u - f}\\right)^2$."
  },
  {
    id: 16,
    set: 5,
    subject: "Physics",
    question: "A convex lens of power P in air is immersed in water then power of lens will be:",
    options: [
      "increases",
      "decreases",
      "remains unchanged",
      "increases for red colour & decreases for blue colour"
    ],
    answer: 1,
    solution: "By the lens maker's formula, immersing in water ($\\mu \\approx 1.33$) reduces relative refractive index ($\\,_w\\mu_g < \\,_a\\mu_g$), which increases focal length $f$ by roughly four times. Since power $P = 1/f$, the power of the lens decreases."
  },
  {
    id: 17,
    set: 5,
    subject: "Physics",
    question: "In Young's double slit experiment, the distance between two slits is $d$. Interference pattern are obtained by these slits on screen at a distance $D$ from slit. The first missing wavelength in front of one slit is:",
    options: [
      "$\\lambda = \\dfrac{D}{d^2}$",
      "$\\lambda = \\dfrac{d^2}{D}$",
      "$\\lambda = \\dfrac{D}{d}$",
      "$\\lambda = \\dfrac{d}{D}$"
    ],
    answer: 1,
    solution: "Position directly in front of one slit is $y = d/2$. Path difference $\\Delta x = \\dfrac{yd}{D} = \\dfrac{d^2}{2D}$. Destructive interference occurs when $\\Delta x = (2n - 1)\\dfrac{\\lambda}{2}$. For the first missing wavelength ($n = 1$): $\\dfrac{d^2}{2D} = \\dfrac{\\lambda}{2} \\implies \\lambda = \\dfrac{d^2}{D}$."
  },
  {
    id: 18,
    set: 5,
    subject: "Physics",
    question: "Three charges $4q$, $Q$ and $q$ are placed in a straight line of length $l$ at points at distance $0$, $\\frac{l}{2}$ and $l$. Then value of $Q$ to make net force on $q$ zero is:",
    options: ["$-q$", "$-2q$", "$-\\dfrac{q}{2}$", "$4q$"],
    answer: 0,
    solution: "Force on $q$ at $x = l$: $F = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{(4q)(q)}{l^2} + \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Qq}{(l/2)^2} = 0 \\implies \\dfrac{4q^2}{l^2} + \\dfrac{4Qq}{l^2} = 0 \\implies Q = -q$."
  },
  {
    id: 19,
    set: 5,
    subject: "Physics",
    question: "If a soap bubble is charged with -ve charge its radius will:",
    options: ["Decreases", "Increases", "Remains same", "May increases or decreases"],
    answer: 1,
    solution: "Imparting charge to a bubble causes mutually repulsive electrostatic forces across its surface ($P_e = \\dfrac{\\sigma^2}{2\\varepsilon_0}$), exerting outward pressure that increases the radius."
  },
  {
    id: 20,
    set: 5,
    subject: "Physics",
    question: "The equivalent capacitance from fig. will be:",
    options: ["$\\dfrac{28}{9}\\,\\mu\\text{F}$", "$4\\,\\mu\\text{F}$", "$5\\,\\mu\\text{F}$", "$18\\,\\mu\\text{F}$"],
    answer: 1,
    solution: "Parallel combination of $2\\,\\mu\\text{F} + 2\\,\\mu\\text{F} = 4\\,\\mu\\text{F}$ connected in series with $12\\,\\mu\\text{F}$ yields $C_s = \\dfrac{4 \\times 12}{4 + 12} = 3\\,\\mu\\text{F}$. Combining with the lower network yields an equivalent capacitance of $4\\,\\mu\\text{F}$."
  },
  {
    id: 21,
    set: 5,
    subject: "Physics",
    question: "A wire has a resistance $10\\text{ ohm}$. A second wire of same material is having length double and radius of cross section half of the wire. The resistance of second wire is:",
    options: ["$20\\text{ ohm}$", "$40\\text{ ohm}$", "$80\\text{ ohm}$", "$10\\text{ ohm}$"],
    answer: 2,
    solution: "Resistance $R = \\rho \\dfrac{l}{\\pi r^2}$. For the second wire: $R' = \\rho \\dfrac{2l}{\\pi (r/2)^2} = 8\\left(\\rho \\dfrac{l}{\\pi r^2}\\right) = 8R = 8 \\times 10 = 80\\,\\Omega$."
  },
  {
    id: 22,
    set: 5,
    subject: "Physics",
    question: "A $12\\text{V}$, $24\\text{W}$ filament bulb is supplied the current from $n$ cells connected in series. Each cell has an emf $1.5\\text{V}$ and internal resistance $0.25\\text{ ohm}$. The value of $n$ so the bulb runs at rated power is:",
    options: ["$6$", "$12$", "$18$", "$24$"],
    answer: 1,
    solution: "Bulb resistance $R = \\dfrac{V^2}{P} = \\dfrac{144}{24} = 6\\,\\Omega$; rated current $I = \\dfrac{P}{V} = 2\\text{ A}$. Series circuit equation: $I = \\dfrac{nE}{R + nr} \\implies 2 = \\dfrac{1.5n}{6 + 0.25n} \\implies 12 + 0.5n = 1.5n \\implies n = 12$."
  },
  {
    id: 23,
    set: 5,
    subject: "Physics",
    question: "The magnetic field at a point to a current carrying conductor is directly proportional to:",
    options: [
      "resistance of conductor",
      "thickness of conductor",
      "current flowing through conductor",
      "distance from conductor"
    ],
    answer: 2,
    solution: "According to the Biot-Savart Law and Ampere's circuital law, the magnetic field is directly proportional to current ($B \\propto I$)."
  },
  {
    id: 24,
    set: 5,
    subject: "Physics",
    question: "Two magnets each of magnetic moment $M$ are placed so as to form a right angle of cross with each other. The magnetic moment of system will be:",
    options: ["$2\\text{ M}$", "$\\sqrt{2}\\text{M}$", "$\\dfrac{M}{2}$", "$\\dfrac{M}{\\sqrt{2}}$"],
    answer: 1,
    solution: "Magnetic dipole moments are vectors. When placed at right angles ($\\theta = 90^\\circ$): $M_{\\text{net}} = \\sqrt{M^2 + M^2} = \\sqrt{2}M$."
  },
  {
    id: 25,
    set: 5,
    subject: "Physics",
    question: "A coil has $200\\text{ turns}$ and area of $70\\text{ cm}^2$. The magnetic field is perpendicular to the plane of coil is $0.3\\text{ wb/m}^2$ and rotate by $180^\\circ$ in $0.1\\text{ seconds}$. The value of induced emf is:",
    options: ["$8.4\\text{ V}$", "$84\\text{ V}$", "$42\\text{ V}$", "$4.2\\text{ V}$"],
    answer: 0,
    solution: "Flux change $\\Delta \\Phi = BA - (-BA) = 2BA$. Induced emf $|\\varepsilon| = N\\dfrac{\\Delta \\Phi}{\\Delta t} = \\dfrac{200 \\times 2 \\times 0.3 \\times (70 \\times 10^{-4})}{0.1} = 8.4\\text{ V}$."
  },
  {
    id: 26,
    set: 5,
    subject: "Physics",
    question: "The maximum energy of the electrons emitted in photocell is independent of:",
    options: [
      "frequency of incident radiation",
      "intensity of incident radiation",
      "nature of cathode",
      "all of these"
    ],
    answer: 1,
    solution: "By Einstein's equation $K_{\\max} = h\\nu - \\Phi$. Maximum kinetic energy depends strictly on frequency and work function of the cathode, and is completely independent of radiation intensity."
  },
  {
    id: 27,
    set: 5,
    subject: "Physics",
    question: "The energy of electron in ground state of Hydrogen atom is $-13.6\\text{ eV}$. The energy required to ionize the hydrogen atom in first excited state is:",
    options: ["$3.4\\text{ eV}$", "$10.2\\text{ eV}$", "$13.6\\text{ eV}$", "$1.9\\text{ eV}$"],
    answer: 0,
    solution: "For the first excited state ($n = 2$), $E_2 = -\\dfrac{13.6}{2^2} = -3.4\\text{ eV}$. The energy required to ionize ($n = 2 \\to \\infty$) is $E_{\\text{ion}} = 0 - (-3.4) = 3.4\\text{ eV}$."
  },
  {
    id: 28,
    set: 5,
    subject: "Physics",
    question: "In a nuclear reaction ${}_6\\mathrm{C}^{11} \\rightarrow {}_5\\mathrm{B}^{11} + {}_1e^0 (\\beta) + X$, $X$ is:",
    options: ["proton", "neutron", "neutrino", "electron"],
    answer: 2,
    solution: "In positive beta (positron) emission ($p \\to n + e^+ + \\nu$), conservation of lepton number and energy requires the emission of a neutrino ($\\nu$)."
  },
  {
    id: 29,
    set: 5,
    subject: "Physics",
    question: "Which one among the following wave carries the maximum number of photon?",
    options: ["X-rays", "Radio waves", "Light waves", "Micro waves"],
    answer: 1,
    solution: "Photon energy is $E = h\\nu$. For a given total beam energy, number of photons is $N = E_{\\text{total}} / (h\\nu)$. Radio waves possess the lowest frequency, meaning each photon carries the smallest energy quantum, requiring the greatest number of photons."
  },
  {
    id: 30,
    set: 5,
    subject: "Physics",
    question: "The truth table belongs to: Inputs (1,1)->0, (1,0)->0, (0,1)->0, (0,0)->1",
    options: ["OR", "NAND", "XOR", "NOR"],
    answer: 3,
    solution: "The output is 1 exclusively when both inputs are 0, which corresponds to the Boolean logic of a NOR gate ($Y = \\overline{A + B}$)."
  },

  // ==========================================================================
  // PART II: CHEMISTRY (Questions 31 - 60)
  // ==========================================================================
  {
    id: 31,
    set: 5,
    subject: "Chemistry",
    question: "The percentage of nitrogen in urea is about:",
    options: ["$46$", "$85$", "$18$", "$28$"],
    answer: 0,
    solution: "Molar mass of urea ($\\mathrm{NH_2CONH_2}$) is $60\\text{ g/mol}$. Nitrogen mass percentage: $\\%\\mathrm{N} = \\dfrac{28}{60} \\times 100\\% \\approx 46.6\\% \\approx 46\\%$."
  },
  {
    id: 32,
    set: 5,
    subject: "Chemistry",
    question: "$0.24\\text{ g}$ of magnesium on reaction with an acid gave $1.42\\text{ g}$ of magnesium salt. The equivalent weight of acid is:",
    options: ["$46$", "$49$", "$60$", "$63$"],
    answer: 2,
    solution: "By chemical equivalence: $\\dfrac{0.24}{12} = \\dfrac{1.42}{12 + E_{\\text{radical}}} \\implies 12 + E_{\\text{radical}} = 71 \\implies E_{\\text{radical}} = 59$. Equivalent weight of acid $= 1 + 59 = 60$."
  },
  {
    id: 33,
    set: 5,
    subject: "Chemistry",
    question: "If Pauli's exclusion principle doesn't exist. The ground state electronic configuration of $\\mathrm{Li}$ atom is:",
    options: ["$1s^1 2s^2$", "$1s^2 2s^1$", "$1s^3$", "$1s^1 2s^1 2p^1$"],
    answer: 2,
    solution: "Without Pauli's exclusion principle restricting an orbital to 2 electrons, all three electrons of lithium ($Z=3$) would occupy the lowest energy $1s$ orbital, giving $1s^3$."
  },
  {
    id: 34,
    set: 5,
    subject: "Chemistry",
    question: "In the series of reaction $A \\xrightarrow{-\\alpha} B \\xrightarrow{-2\\beta} C$, which of these is not correct?",
    options: [
      "$A$ and $B$ are isodiaphers",
      "$A$ and $C$ are isotopes",
      "$B$ and $C$ are isobars",
      "$B$ and $C$ are isotones"
    ],
    answer: 3,
    solution: "Let $A = {}_Z^A X$, then $B = {}_{Z-2}^{A-4} Y$ and $C = {}_Z^{A-4} X$. $B$ and $C$ have mass number $A-4$ (isobars). Neutrons in $B = A - Z - 2$, whereas in $C = A - Z - 4$. Since their neutron counts differ, they are not isotones."
  },
  {
    id: 35,
    set: 5,
    subject: "Chemistry",
    question: "Which of the following order is correct regarding their dipole moment?",
    options: [
      "$\\mathrm{BF_3 > NF_3 > NH_3}$",
      "$\\mathrm{NF_3 > BF_3 > NH_3}$",
      "$\\mathrm{NH_3 > NF_3 > BF_3}$",
      "$\\mathrm{NH_3 > BF_3 > NF_3}$"
    ],
    answer: 2,
    solution: "$\\mathrm{BF_3}$ is symmetrical planar ($\\mu = 0\\text{ D}$). In $\\mathrm{NH_3}$, bond dipoles reinforce the lone-pair moment ($\\mu \\approx 1.47\\text{ D}$). In $\\mathrm{NF_3}$, electronegative fluorine atoms oppose the lone-pair moment ($\\mu \\approx 0.24\\text{ D}$). Thus: $\\mathrm{NH_3 > NF_3 > BF_3}$."
  },
  {
    id: 36,
    set: 5,
    subject: "Chemistry",
    question: "Which of the following species is an acid and also a conjugate base of another acid?",
    options: ["$\\mathrm{HSO_4^-}$", "$\\mathrm{H_2SO_4}$", "$\\mathrm{OH^-}$", "$\\mathrm{H_3O^+}$"],
    answer: 0,
    solution: "$\\mathrm{HSO_4^-}$ is amphiprotic: it acts as a conjugate base of $\\mathrm{H_2SO_4}$ and acts as an acid by donating a proton to form $\\mathrm{SO_4^{2-}}$."
  },
  {
    id: 37,
    set: 5,
    subject: "Chemistry",
    question: "Number of moles of $\\mathrm{K_2Cr_2O_7}$ reduced by $1\\text{ mole}$ of $\\mathrm{Sn^{+2}}$ ions is:",
    options: ["$1/6$", "$6$", "$1/3$", "$3$"],
    answer: 2,
    solution: "Balanced reaction: $\\mathrm{Cr_2O_7^{2-} + 3Sn^{2+} + 14H^+ \\longrightarrow 2Cr^{3+} + 3Sn^{4+} + 7H_2O}$. 3 moles of $\\mathrm{Sn^{2+}}$ reduce 1 mole of dichromate, so 1 mole of $\\mathrm{Sn^{2+}}$ reduces $\\dfrac{1}{3}\\text{ mole}$."
  },
  {
    id: 38,
    set: 5,
    subject: "Chemistry",
    question: "The indicator used in iodimetric titration is:",
    options: [
      "methyl orange",
      "phenolphthalein",
      "starch solution",
      "self indicator"
    ],
    answer: 2,
    solution: "Starch solution forms an intense deep blue inclusion complex with triiodide/iodine, acting as a sensitive indicator for iodimetric titrations."
  },
  {
    id: 39,
    set: 5,
    subject: "Chemistry",
    question: "The crystal system of a compound with unit cell dimension $a = 0.387\\text{ nm}$, $b = 0.387\\text{ nm}$, $c = 0.504\\text{ nm}$ and $\\alpha = \\beta = 90^\\circ$ and $\\gamma = 120^\\circ$ is:",
    options: ["cubic", "hexagonal", "orthorhombic", "trigonal"],
    answer: 1,
    solution: "The relations $a = b \\ne c$ and $\\alpha = \\beta = 90^\\circ, \\gamma = 120^\\circ$ define the hexagonal crystal system."
  },
  {
    id: 40,
    set: 5,
    subject: "Chemistry",
    question: "Solution A contains $7\\text{ g/l}$ of $\\mathrm{MgCl_2}$ and solution B contains $7\\text{ g/l}$ of $\\mathrm{NaCl}$. At room temperature the osmotic pressure of:",
    options: ["$\\mathrm{A > B}$", "$\\mathrm{B > A}$", "$\\mathrm{B = A}$", "$\\mathrm{B \\ge A}$"],
    answer: 1,
    solution: "$\\Pi = iCRT$. For $\\mathrm{MgCl_2}$: $i \\approx 3, M = 95 \\implies \\Pi_A \\propto 3(7/95) \\approx 0.221$. For $\\mathrm{NaCl}$: $i \\approx 2, M = 58.5 \\implies \\Pi_B \\propto 2(7/58.5) \\approx 0.239$. Thus, $\\mathrm{B > A}$."
  },
  {
    id: 41,
    set: 5,
    subject: "Chemistry",
    question: "Vapour density of equilibrium mixture of dissociation of $\\mathrm{PCl_5}$ is $70.2$ at $200^\\circ\\mathrm{C}$. The degree of dissociation of $\\mathrm{PCl_5}$ is:",
    options: ["$0.97$", "$0.242$", "$0.327$", "$0.485$"],
    answer: 3,
    solution: "Initial theoretical vapour density $D = 208.5/2 = 104.25$. Dissociation degree $\\alpha = \\dfrac{D - d}{(n - 1)d} = \\dfrac{104.25 - 70.2}{70.2} = \\dfrac{34.05}{70.2} \\approx 0.485$."
  },
  {
    id: 42,
    set: 5,
    subject: "Chemistry",
    question: "The dissociation constant of a weak acid is $1 \\times 10^{-5}$, the equilibrium constant for its reaction with strong base is:",
    options: ["$1 \\times 10^{-5}$", "$1 \\times 10^9$", "$1 \\times 10^7$", "$1 \\times 10^{14}$"],
    answer: 1,
    solution: "For $\\mathrm{HA + OH^- \\rightleftharpoons A^- + H_2O}$, $K_{\\text{eq}} = \\dfrac{K_a}{K_w} = \\dfrac{1 \\times 10^{-5}}{1 \\times 10^{-14}} = 1 \\times 10^9$."
  },
  {
    id: 43,
    set: 5,
    subject: "Chemistry",
    question: "Half-life of a reaction is found to be inversely proportional to the cube of initial concentration. The order of the reaction is:",
    options: ["$2$", "$3$", "$4$", "$5$"],
    answer: 2,
    solution: "For an $n^{\\text{th}}$-order reaction, $t_{1/2} \\propto a^{1-n}$. Given $t_{1/2} \\propto a^{-3} \\implies 1 - n = -3 \\implies n = 4$."
  },
  {
    id: 44,
    set: 5,
    subject: "Chemistry",
    question: "For the adsorption of a gas on a solid, the plot of $\\log \\dfrac{x}{m}$ versus $\\log p$ is linear with slope equal to:",
    options: ["$k$", "$\\log k$", "$n$", "$\\dfrac{1}{n}$"],
    answer: 3,
    solution: "From the Freundlich adsorption isotherm $\\log(x/m) = \\log k + \\dfrac{1}{n}\\log p$. Comparing with $y = mx + c$, the slope is $\\dfrac{1}{n}$."
  },
  {
    id: 45,
    set: 5,
    subject: "Chemistry",
    question: "Which of these process is never spontaneous?",
    options: [
      "$\\Delta H = -ve,\\ \\Delta S = -ve$",
      "$\\Delta H = +ve,\\ \\Delta S = +ve$",
      "$\\Delta H = -ve,\\ \\Delta S = +ve$",
      "$\\Delta H = +ve,\\ \\Delta S = -ve$"
    ],
    answer: 3,
    solution: "By $\\Delta G = \\Delta H - T\\Delta S$, when $\\Delta H > 0$ and $\\Delta S < 0$, $\\Delta G$ is positive at all temperatures ($T > 0\\text{ K}$), making the process non-spontaneous under all conditions."
  },
  {
    id: 46,
    set: 5,
    subject: "Chemistry",
    question: "Which of these has the highest second ionization potential?",
    options: ["nitrogen", "carbon", "oxygen", "fluorine"],
    answer: 2,
    solution: "Oxygen unipositive cation ($\\mathrm{O^+}$) has electronic configuration $1s^2 2s^2 2p^3$. Removing a second electron disrupts this exceptionally stable half-filled $2p^3$ subshell, leading to the highest $\\mathrm{IE}_2$."
  },
  {
    id: 47,
    set: 5,
    subject: "Chemistry",
    question: "Cyanide method used for extraction of:",
    options: ["$\\mathrm{Cr}$", "$\\mathrm{Ag}$", "$\\mathrm{Cu}$", "$\\mathrm{Zn}$"],
    answer: 1,
    solution: "In the MacArthur-Forrest cyanide process, silver ($\\,\\mathrm{Ag}\\,)$ and gold are leached as dicyano complexes and subsequently precipitated by zinc displacement."
  },
  {
    id: 48,
    set: 5,
    subject: "Chemistry",
    question: "A metal salt on heating in flame, crimson red coloured flame is obtained. The salt contains:",
    options: ["$\\mathrm{Li}$", "$\\mathrm{Na}$", "$\\mathrm{K}$", "$\\mathrm{Rb}$"],
    answer: 0,
    solution: "Lithium ($\\,\\mathrm{Li}\\,)$ imparts a characteristic crimson red colouration to a non-luminous Bunsen flame."
  },
  {
    id: 49,
    set: 5,
    subject: "Chemistry",
    question: "Ammonium compound which on heating doesn't give $\\mathrm{NH_3}$ is:",
    options: [
      "$(\\mathrm{NH_4)_2CO_3}$",
      "$\\mathrm{NH_4Cl}$",
      "$(\\mathrm{NH_4)_2SO_4}$",
      "$\\mathrm{NH_4NO_2}$"
    ],
    answer: 3,
    solution: "Ammonium nitrite undergoes internal redox decomposition upon heating to yield dinitrogen gas and water: $\\mathrm{NH_4NO_2 \\xrightarrow{\\Delta} N_2\\uparrow + 2H_2O}$."
  },
  {
    id: 50,
    set: 5,
    subject: "Chemistry",
    question: "Passivity of iron is due to formation of:",
    options: ["$\\mathrm{FeO}$", "$\\mathrm{Fe_2O_3}$", "$\\mathrm{Fe_3O_4}$", "$\\mathrm{FeSO_4}$"],
    answer: 2,
    solution: "Treating iron with concentrated $\\mathrm{HNO_3}$ forms a thin, protective, impervious passive oxide coating of ferrosoferric oxide ($\\mathrm{Fe_3O_4}$)."
  },
  {
    id: 51,
    set: 5,
    subject: "Chemistry",
    question: "The type of isomerism present in nitropentammine -- chromium (III) chloride is:",
    options: ["optical", "linkage", "ionization", "polymerization"],
    answer: 1,
    solution: "The nitro ligand ($\\mathrm{NO_2^-}$) is ambidentate and can bind to the chromium center through nitrogen ($-\\mathrm{NO_2}$) or through oxygen ($-\\mathrm{ONO}$), producing linkage isomerism."
  },
  {
    id: 52,
    set: 5,
    subject: "Chemistry",
    question: "The number of optical isomers of tartaric acid is:",
    options: ["$2$", "$3$", "$4$", "$5$"],
    answer: 1,
    solution: "Tartaric acid has 2 identical chiral centers, yielding a pair of enantiomers ($d$ and $l$) and one optically inactive meso-isomer with an internal symmetry plane, giving 3 optical isomers in total."
  },
  {
    id: 53,
    set: 5,
    subject: "Chemistry",
    question: "Which one of the following will most readily be dehydrated in acidic condition?",
    options: [
      "4-hydroxypentan-2-one (2° alcohol)",
      "hexan-2-ol (2° alcohol)",
      "2-hydroxybutanoic acid (α-hydroxy acid)",
      "4-hydroxy-4-methylpentan-2-one (3° alcohol / β-hydroxy ketone)"
    ],
    answer: 3,
    solution: "4-hydroxy-4-methylpentan-2-one is a tertiary alcohol that easily forms a stable $3^\\circ$ carbocation, dehydrating readily to give the resonance-stabilized conjugated enone mesityl oxide."
  },
  {
    id: 54,
    set: 5,
    subject: "Chemistry",
    question: "Which of these on oxidation gives ethyl methyl ketone?",
    options: ["propanol-2", "butanol-2", "butanol-1", "t-butyl alcohol"],
    answer: 1,
    solution: "Controlled oxidation of secondary butanol (butan-2-ol, $\\mathrm{CH_3-CH(OH)-CH_2CH_3}$) yields butan-2-one (ethyl methyl ketone)."
  },
  {
    id: 55,
    set: 5,
    subject: "Chemistry",
    question: "The reaction in which $2^\\circ$ alcohol are oxidized to ketone by acetone in presence of aluminium t-butoxide is:",
    options: [
      "Oppenauer oxidation",
      "Cannizzaro's reaction",
      "Perkin reaction",
      "Stephen's reduction"
    ],
    answer: 0,
    solution: "The Oppenauer oxidation selectively oxidizes secondary alcohols to ketones in the presence of excess acetone and aluminium tert-butoxide catalyst."
  },
  {
    id: 56,
    set: 5,
    subject: "Chemistry",
    question: "The end product C in the following sequence of reactions is: $\\mathrm{CH_3OH} \\xrightarrow{\\mathrm{PCl_5}} A \\xrightarrow{\\mathrm{KCN}} B \\xrightarrow{\\mathrm{H_2O}} C$",
    options: ["$\\mathrm{HCOOH}$", "$\\mathrm{CH_3COOH}$", "$\\mathrm{CH_3NH_2}$", "$\\mathrm{CH_3CONH_2}$"],
    answer: 1,
    solution: "Methanol with $\\mathrm{PCl_5}$ forms chloromethane ($A$), cyanation yields acetonitrile ($B$), and acidic hydrolysis of acetonitrile produces acetic acid ($C$, $\\mathrm{CH_3COOH}$)."
  },
  {
    id: 57,
    set: 5,
    subject: "Chemistry",
    question: "Hofmann Bromamide reaction is given by:",
    options: ["Amines", "esters", "alcohols", "amides"],
    answer: 3,
    solution: "The Hofmann bromamide degradation reaction converts primary acid amides ($\\mathrm{R-CONH_2}$) into primary amines with one less carbon atom using $\\mathrm{Br_2/NaOH}$."
  },
  {
    id: 58,
    set: 5,
    subject: "Chemistry",
    question: "Primary, secondary, tertiary amines can be separated from their mixture using:",
    options: [
      "Diethyl oxalate",
      "benzene sulphonyl chloride",
      "both",
      "none"
    ],
    answer: 2,
    solution: "Both Hofmann's method (using diethyl oxalate) and Hinsberg's method (using benzenesulfonyl chloride) are standard analytical techniques to separate $1^\\circ, 2^\\circ,$ and $3^\\circ$ amines."
  },
  {
    id: 59,
    set: 5,
    subject: "Chemistry",
    question: "Which of the following exhibits hydrogen bonding?",
    options: ["$\\mathrm{CH_4}$", "$\\mathrm{CO_2}$", "$\\mathrm{H_2O}$", "$\\mathrm{CCl_4}$"],
    answer: 2,
    solution: "Water ($\\mathrm{H_2O}$) possesses highly polar $\\mathrm{O-H}$ bonds with lone pairs on oxygen, engaging in extensive intermolecular hydrogen bonding."
  },
  {
    id: 60,
    set: 5,
    subject: "Chemistry",
    question: "Orlon is a polymer of:",
    options: [
      "Vinyl cyanide",
      "Vinyl chloride",
      "Tetrafluoro ethylene",
      "Ethylene"
    ],
    answer: 0,
    solution: "Orlon (polyacrylonitrile, PAN) is an acrylic polymer prepared by the addition polymerization of vinyl cyanide (acrylonitrile, $\\mathrm{CH_2=CH-CN}$)."
  },

  // ==========================================================================
  // PART III: ENGLISH (Questions 61 - 90)
  // ==========================================================================
  // Reading Comprehension (Q1 to Q5 / Global IDs 61-65)
  {
    id: 61,
    set: 5,
    subject: "English",
    section: "Reading Comprehension",
    passage: "I looked on anxiously at the clock: he was late, it was midnight and I was worried to death. What could I do? If I rang the police and then just he turned up on the doorstep I'd feel such a fool. I knew I had to pull myself together, so I put the kettle on and made myself a cup of strong black coffee to calm my nerves. Suddenly the door bell rang and somehow I knew that something dreadful had happened. I opened the door, \"Mr. Smith? I'm Constable Jones. I'm afraid there has been an accident -- \" I cannot remember anything about the next few hours; it was just like a nightmare. I just could not believe that it was happening to me. Everybody was very kind, of course: they did what they could do to help and everyone said that time was a great healer. My neighbours were marvelous -- they could not do enough for me. But Rover, run over by a bus! Tears kept on rolling. No other dog would ever be the same.",
    question: "What does the word 'he' in the first sentence refers to?",
    options: ["Mr. Smith", "Constable Jones", "Police", "Rover"],
    answer: 3,
    solution: "The climax of the passage reveals that the missing individual the narrator was anxiously waiting for was his pet dog, Rover."
  },
  {
    id: 62,
    set: 5,
    subject: "English",
    section: "Reading Comprehension",
    passage: "I looked on anxiously at the clock: he was late, it was midnight and I was worried to death. What could I do? If I rang the police and then just he turned up on the doorstep I'd feel such a fool. I knew I had to pull myself together, so I put the kettle on and made myself a cup of strong black coffee to calm my nerves. Suddenly the door bell rang and somehow I knew that something dreadful had happened. I opened the door, \"Mr. Smith? I'm Constable Jones. I'm afraid there has been an accident -- \" I cannot remember anything about the next few hours; it was just like a nightmare. I just could not believe that it was happening to me. Everybody was very kind, of course: they did what they could do to help and everyone said that time was a great healer. My neighbours were marvelous -- they could not do enough for me. But Rover, run over by a bus! Tears kept on rolling. No other dog would ever be the same.",
    question: "This passage is written in ________ style.",
    options: ["personal", "impersonal", "formal", "informal"],
    answer: 0,
    solution: "The story is written in the first person ('I', 'my nerves') recounting an intimate personal trauma and emotional grief, characterizing a personal style."
  },
  {
    id: 63,
    set: 5,
    subject: "English",
    section: "Reading Comprehension",
    passage: "I looked on anxiously at the clock: he was late, it was midnight and I was worried to death. What could I do? If I rang the police and then just he turned up on the doorstep I'd feel such a fool. I knew I had to pull myself together, so I put the kettle on and made myself a cup of strong black coffee to calm my nerves. Suddenly the door bell rang and somehow I knew that something dreadful had happened. I opened the door, \"Mr. Smith? I'm Constable Jones. I'm afraid there has been an accident -- \" I cannot remember anything about the next few hours; it was just like a nightmare. I just could not believe that it was happening to me. Everybody was very kind, of course: they did what they could do to help and everyone said that time was a great healer. My neighbours were marvelous -- they could not do enough for me. But Rover, run over by a bus! Tears kept on rolling. No other dog would ever be the same.",
    question: "Out of the following what helped the writer to bear the pain?",
    options: ["strong coffee", "tears", "neighbours", "none"],
    answer: 2,
    solution: "The narrator notes the emotional relief provided by the community: 'My neighbours were marvelous -- they could not do enough for me.'"
  },
  {
    id: 64,
    set: 5,
    subject: "English",
    section: "Reading Comprehension",
    passage: "I looked on anxiously at the clock: he was late, it was midnight and I was worried to death. What could I do? If I rang the police and then just he turned up on the doorstep I'd feel such a fool. I knew I had to pull myself together, so I put the kettle on and made myself a cup of strong black coffee to calm my nerves. Suddenly the door bell rang and somehow I knew that something dreadful had happened. I opened the door, \"Mr. Smith? I'm Constable Jones. I'm afraid there has been an accident -- \" I cannot remember anything about the next few hours; it was just like a nightmare. I just could not believe that it was happening to me. Everybody was very kind, of course: they did what they could do to help and everyone said that time was a great healer. My neighbours were marvelous -- they could not do enough for me. But Rover, run over by a bus! Tears kept on rolling. No other dog would ever be the same.",
    question: "Which of the following expression can best replace, 'I was worried to death'?",
    options: ["very anxious", "very excited", "very nervous", "concerned"],
    answer: 0,
    solution: "The expression 'worried to death' is an idiom expressing intense dread and being very anxious."
  },
  {
    id: 65,
    set: 5,
    subject: "English",
    section: "Reading Comprehension",
    passage: "I looked on anxiously at the clock: he was late, it was midnight and I was worried to death. What could I do? If I rang the police and then just he turned up on the doorstep I'd feel such a fool. I knew I had to pull myself together, so I put the kettle on and made myself a cup of strong black coffee to calm my nerves. Suddenly the door bell rang and somehow I knew that something dreadful had happened. I opened the door, \"Mr. Smith? I'm Constable Jones. I'm afraid there has been an accident -- \" I cannot remember anything about the next few hours; it was just like a nightmare. I just could not believe that it was happening to me. Everybody was very kind, of course: they did what they could do to help and everyone said that time was a great healer. My neighbours were marvelous -- they could not do enough for me. But Rover, run over by a bus! Tears kept on rolling. No other dog would ever be the same.",
    question: "Out of the following which one is true of the writer?",
    options: [
      "He was worried for his neighbours.",
      "He was scared off police.",
      "He wept for his dog.",
      "He was waiting somebody to have coffee together."
    ],
    answer: 2,
    solution: "The passage notes: 'Tears kept on rolling. No other dog would ever be the same', confirming that he wept for his dog."
  },

  // Vocabulary: Synonyms (Q6 to Q10 / Global IDs 66-70)
  {
    id: 66,
    set: 5,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "SAVOR",
    options: ["taste", "quench", "swift", "embargo"],
    answer: 0,
    solution: "To savor means to enjoy, appreciate, or taste something with delight."
  },
  {
    id: 67,
    set: 5,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "SPORADIC",
    options: ["occasional", "regular", "optimal", "spontaneous"],
    answer: 0,
    solution: "Sporadic describes events occurring at irregular, scattered intervals (occasional)."
  },
  {
    id: 68,
    set: 5,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "UNDERMINE",
    options: ["weary", "dirty", "weaken", "strengthen"],
    answer: 2,
    solution: "To undermine means to erode the base or foundation of something, effectively to weaken it."
  },
  {
    id: 69,
    set: 5,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "VERBOSE",
    options: ["laconic", "vent", "suspense", "voluble"],
    answer: 3,
    solution: "Verbose means using or expressed in more words than needed, aligning with voluble."
  },
  {
    id: 70,
    set: 5,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "VIRILE",
    options: ["tempo", "childish", "macho", "prone"],
    answer: 2,
    solution: "Virile characterizes traditional masculine vigor, strength, and energy, closely synonymous with macho."
  },

  // Phrasal Verbs & Grammar (Q11 to Q15 / Global IDs 71-75)
  {
    id: 71,
    set: 5,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "She looked tired as she had been working in the fields all morning.",
    options: ["worn down", "worn out", "worn with", "worn by"],
    answer: 1,
    solution: "The phrasal verb 'worn out' specifically means utterly exhausted or fatigued from strenuous work."
  },
  {
    id: 72,
    set: 5,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "One mustn't ... for class late.",
    options: ["turn down", "turn at", "turn up", "turn out"],
    answer: 2,
    solution: "'Turn up' is the idiomatic phrasal verb meaning to arrive or make an appearance."
  },
  {
    id: 73,
    set: 5,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "He refrained ... alcohol.",
    options: ["from", "off", "against", "with"],
    answer: 0,
    solution: "The verb 'refrain' strictly collocates with the preposition 'from' ('refrain from')."
  },
  {
    id: 74,
    set: 5,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "She walks as though she ... modeling before.",
    options: ["studies", "has studied", "had studied", "studied"],
    answer: 2,
    solution: "Subjunctive hypothetical constructions introduced by 'as though' describing a prior event require the past perfect tense ('had studied')."
  },
  {
    id: 75,
    set: 5,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "The driver ... to read a newspaper when he ... for the lights to change.",
    options: [
      "had started, waited",
      "has started, has been waiting",
      "was started, has waited",
      "started, was waiting"
    ],
    answer: 3,
    solution: "A discrete past action in the simple past ('started') interrupts a continuous background action in the past continuous ('was waiting')."
  },

  // Vocabulary: Antonyms (Q16 to Q20 / Global IDs 76-80)
  {
    id: 76,
    set: 5,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "VIBRANT",
    options: ["exciting", "lively", "dull", "lessen"],
    answer: 2,
    solution: "Vibrant means full of energy and brightness; its direct antonym is dull."
  },
  {
    id: 77,
    set: 5,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "SKEPTICAL",
    options: ["hopeful", "doubtful", "certain", "insure"],
    answer: 2,
    solution: "Skeptical means doubtful or questioning; its antonym is certain."
  },
  {
    id: 78,
    set: 5,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "MELANCHOLY",
    options: ["ecstasy", "depressed", "freedom", "happy"],
    answer: 0,
    solution: "Melancholy is a noun denoting deep sadness or gloom; its noun antonym is ecstasy (state of intense joy)."
  },
  {
    id: 79,
    set: 5,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "SUPERFICIAL",
    options: ["profound", "mythical", "difficult", "vague"],
    answer: 0,
    solution: "Superficial means existing or operating only at the surface level; its antonym is profound (deep and comprehensive)."
  },
  {
    id: 80,
    set: 5,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "VIVACIOUS",
    options: ["dull", "strength", "happiness", "lively"],
    answer: 0,
    solution: "Vivacious describes a lively, spirited personality; its direct opposite is dull."
  },

  // Analogies & One Word Substitution (Q21 to Q30 / Global IDs 81-90)
  {
    id: 81,
    set: 5,
    subject: "English",
    section: "Analogies",
    question: "Choose the right analogy: creche : infants",
    options: [
      "bed linen : lunatics",
      "morsel : food",
      "deck : sailors",
      "kindergarten : pupils"
    ],
    answer: 3,
    solution: "A creche is a dedicated facility for infants; similarly, a kindergarten is a facility designed for young pupils."
  },
  {
    id: 82,
    set: 5,
    subject: "English",
    section: "Analogies",
    question: "Choose the right analogy: If overt is to secret in the same way as cautious is to ...",
    options: ["pompous", "rash", "clever", "coy"],
    answer: 1,
    solution: "Overt is the antonym of secret; in the same way, cautious is the antonym of rash."
  },
  {
    id: 83,
    set: 5,
    subject: "English",
    section: "One Word Substitution",
    question: "soldiers on horseback ...",
    options: ["infantry", "cavalry", "bayonet", "battalion"],
    answer: 1,
    solution: "Soldiers who fight on horseback are collectively termed the cavalry."
  },
  {
    id: 84,
    set: 5,
    subject: "English",
    section: "One Word Substitution",
    question: "The study of birds",
    options: ["ornithology", "orology", "philology", "philanthropy"],
    answer: 0,
    solution: "Ornithology is the scientific branch of zoology that studies birds."
  },
  {
    id: 85,
    set: 5,
    subject: "English",
    section: "One Word Substitution",
    question: "One who gives up in his religion and takes another",
    options: ["postulate", "renegade", "atheist", "pantheist"],
    answer: 1,
    solution: "A renegade (or apostate) is a person who deserts and renounces their religion or allegiance."
  },
  {
    id: 86,
    set: 5,
    subject: "English",
    section: "One Word Substitution",
    question: "One who studies things of the past",
    options: ["historian", "demographer", "antiquarian", "archaeologist"],
    answer: 2,
    solution: "An antiquarian is an expert who studies, collects, or deals in antiquities and relics of the past."
  },
  {
    id: 87,
    set: 5,
    subject: "English",
    section: "One Word Substitution",
    question: "A person who has refrained from alcoholic drinks",
    options: ["dipsomaniac", "sober", "drunkard", "teetotaler"],
    answer: 3,
    solution: "A teetotaler is an individual who completely abstains from consuming alcoholic beverages."
  },
  {
    id: 88,
    set: 5,
    subject: "English",
    section: "One Word Substitution",
    question: "A person who displays his knowledge",
    options: ["erudite", "scholar", "pedant", "omniscient"],
    answer: 2,
    solution: "A pedant is someone excessively concerned with minor details or who ostentatiously parades book learning."
  },
  {
    id: 89,
    set: 5,
    subject: "English",
    section: "One Word Substitution",
    question: "Money paid after completion of work",
    options: ["wage", "remuneration", "dole", "honorary"],
    answer: 1,
    solution: "Remuneration is payment or compensation awarded for work or services completed."
  },
  {
    id: 90,
    set: 5,
    subject: "English",
    section: "One Word Substitution",
    question: "A country that has no government",
    options: ["aristocracy", "mobocracy", "anarchy", "democracy"],
    answer: 2,
    solution: "Anarchy is a state of society without government or recognized authority."
  }
];