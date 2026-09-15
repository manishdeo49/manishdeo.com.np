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
    set: 8,
    subject: "Physics",
    question: "The dimensional formula for $\\dfrac{L}{R}$ (where $L$ is inductance and $R$ is resistance) is same as that of:",
    options: ["Frequency", "Time", "Energy", "Current"],
    answer: 1,
    solution: "In an $RL$ circuit, the inductive time constant is defined as $\\tau = \\dfrac{L}{R}$. Dimensionally, $[L] = [\\mathrm{M L^2 T^{-2} A^{-2}}]$ and $[R] = [\\mathrm{M L^2 T^{-3} A^{-2}}]$, giving $\\left[\\dfrac{L}{R}\\right] = [\\mathrm{T}] = [\\mathrm{M^0 L^0 T^1}]$. Thus, $L/R$ has the dimensions of time."
  },
  {
    id: 2,
    set: 8,
    subject: "Physics",
    question: "The displacement of a particle is given by $x = t^3 - 3t^2 + 2$. The acceleration of the particle when its velocity is zero is:",
    options: ["$0\\text{ m/s}^2$", "$6\\text{ m/s}^2$", "$12\\text{ m/s}^2$", "$-6\\text{ m/s}^2$"],
    answer: 1,
    solution: "Differentiating displacement gives velocity $v = \\dfrac{dx}{dt} = 3t^2 - 6t$. Setting $v = 0$ yields $3t(t - 2) = 0 \\implies t = 2\\text{ s}$ (after motion begins). Differentiating velocity gives acceleration $a = \\dfrac{dv}{dt} = 6t - 6$. At $t = 2\\text{ s}$, $a(2) = 6(2) - 6 = 6\\text{ m/s}^2$."
  },
  {
    id: 3,
    set: 8,
    subject: "Physics",
    question: "A car of mass $1000\\text{ kg}$ is moving on a circular unbanked track of radius $40\\text{ m}$. If the coefficient of friction is $0.4$, the maximum safe speed is ($g = 10\\text{ m/s}^2$):",
    options: ["$10\\text{ m/s}$", "$12.6\\text{ m/s}$", "$16\\text{ m/s}$", "$20\\text{ m/s}$"],
    answer: 1,
    solution: "On an unbanked track, centripetal force is supplied by static friction: $\\dfrac{m v_{\\max}^2}{r} \\le \\mu mg \\implies v_{\\max} = \\sqrt{\\mu r g} = \\sqrt{0.4 \\times 40 \\times 10} = \\sqrt{160} \\approx 12.65\\text{ m/s} \\approx 12.6\\text{ m/s}$."
  },
  {
    id: 4,
    set: 8,
    subject: "Physics",
    question: "A force $F = (5 + 2x)$ acts on a particle in the x-direction. The work done by this force during a displacement from $x = 0$ to $x = 2\\text{ m}$ is:",
    options: ["$10\\text{ J}$", "$14\\text{ J}$", "$18\\text{ J}$", "$20\\text{ J}$"],
    answer: 1,
    solution: "Work done by a variable force is $W = \\int_{0}^{2} (5 + 2x)\\,dx = \\left[ 5x + x^2 \\right]_{0}^{2} = (5(2) + 2^2) - 0 = 10 + 4 = 14\\text{ J}$."
  },
  {
    id: 5,
    set: 8,
    subject: "Physics",
    question: "A ball of mass $0.2\\text{ kg}$ strikes a wall normally with a speed of $15\\text{ m/s}$ and rebounds with a speed of $10\\text{ m/s}$. The impulse of the force exerted by the wall is:",
    options: ["$1\\text{ N}\\cdot\\text{s}$", "$5\\text{ N}\\cdot\\text{s}$", "$3\\text{ N}\\cdot\\text{s}$", "$2.5\\text{ N}\\cdot\\text{s}$"],
    answer: 1,
    solution: "Taking the rebound direction as positive: $u = -15\\text{ m/s}$ and $v = +10\\text{ m/s}$. Impulse is the change in momentum: $J = m(v - u) = 0.2 \\times [10 - (-15)] = 0.2 \\times 25 = 5\\text{ N}\\cdot\\text{s}$."
  },
  {
    id: 6,
    set: 8,
    subject: "Physics",
    question: "If a wire is stretched to increase its length by $10\\%$, its resistance will increase by approximately:",
    options: ["$10\\%$", "$21\\%$", "$100\\%$", "$20\\%$"],
    answer: 1,
    solution: "Since volume is constant ($V = A \\cdot l$), $R = \\rho \\dfrac{l^2}{V} \\implies R \\propto l^2$. A $10\\%$ increase in length gives $l' = 1.10\\,l$, so $R' = (1.10)^2 R = 1.21\\,R$. The percentage increase is $(1.21 - 1) \\times 100\\% = 21\\%$."
  },
  {
    id: 7,
    set: 8,
    subject: "Physics",
    question: "A cyclist taking a turn on a circular track of radius $r$ at a velocity $v$ leans inward by an angle $\\theta$ given by:",
    options: [
      "$\\tan\\theta = \\dfrac{v^2}{rg}$",
      "$\\tan\\theta = \\dfrac{rg}{v^2}$",
      "$\\sin\\theta = \\dfrac{v^2}{rg}$",
      "$\\cos\\theta = \\dfrac{v^2}{rg}$"
    ],
    answer: 0,
    solution: "Let $\\theta$ be the inclination angle with the vertical. The balance of vertical and horizontal forces gives $N\\cos\\theta = mg$ and $N\\sin\\theta = \\dfrac{mv^2}{r}$. Dividing the two equations gives $\\tan\\theta = \\dfrac{v^2}{rg}$."
  },
  {
    id: 8,
    set: 8,
    subject: "Physics",
    question: "The escape velocity of a body from the earth depends on the angle of projection $\\theta$ as:",
    options: ["$\\theta$", "$\\theta^2$", "$\\theta^0$", "$\\sin\\theta$"],
    answer: 2,
    solution: "Escape velocity from Earth is $v_e = \\sqrt{\\dfrac{2GM}{R}} = \\sqrt{2gR}$. Because it is determined from total mechanical energy conservation, it is completely independent of the launch angle $\\theta$, corresponding to $\\theta^0$."
  },
  {
    id: 9,
    set: 8,
    subject: "Physics",
    question: "For a particle executing SHM, the kinetic energy is maximum at:",
    options: [
      "Extreme positions",
      "Mean position",
      "Half of the amplitude",
      "One third of the amplitude"
    ],
    answer: 1,
    solution: "Kinetic energy of a simple harmonic oscillator is $K = \\frac{1}{2}m\\omega^2(A^2 - x^2)$. This attains its maximum value when displacement $x = 0$, which corresponds to the mean position."
  },
  {
    id: 10,
    set: 8,
    subject: "Physics",
    question: "Two liquids of densities $\\rho_1$ and $\\rho_2$ are mixed in equal masses. The density of the mixture is:",
    options: [
      "$\\dfrac{\\rho_1 + \\rho_2}{2}$",
      "$\\sqrt{\\rho_1 \\rho_2}$",
      "$\\dfrac{2\\rho_1 \\rho_2}{\\rho_1 + \\rho_2}$",
      "$\\dfrac{\\rho_1}{\\rho_2}$"
    ],
    answer: 2,
    solution: "Let each liquid have mass $m$. Total mass is $2m$, and total volume is $V = \\dfrac{m}{\\rho_1} + \\dfrac{m}{\\rho_2} = m\\left(\\dfrac{\\rho_1 + \\rho_2}{\\rho_1 \\rho_2}\\right)$. Density of the mixture is $\\rho_{\\text{mix}} = \\dfrac{2m}{V} = \\dfrac{2\\rho_1 \\rho_2}{\\rho_1 + \\rho_2}$."
  },
  {
    id: 11,
    set: 8,
    subject: "Physics",
    question: "$50\\text{ g}$ of ice at $0^\\circ\\mathrm{C}$ is added to $50\\text{ g}$ of water at $80^\\circ\\mathrm{C}$. The final temperature of the mixture is (Latent heat of ice $= 80\\text{ cal/g}$):",
    options: ["$0^\\circ\\mathrm{C}$", "$10^\\circ\\mathrm{C}$", "$20^\\circ\\mathrm{C}$", "$40^\\circ\\mathrm{C}$"],
    answer: 0,
    solution: "Heat needed to melt all ice is $Q_{\\text{req}} = 50 \\times 80 = 4000\\text{ cal}$. Heat lost by cooling water to $0^\\circ\\mathrm{C}$ is $Q_{\\text{avail}} = 50 \\times 1 \\times 80 = 4000\\text{ cal}$. Since $Q_{\\text{avail}} = Q_{\\text{req}}$, all ice melts into water at $0^\\circ\\mathrm{C}$ with no further temperature rise."
  },
  {
    id: 12,
    set: 8,
    subject: "Physics",
    question: "When $n$ identical cells each of emf $E$ and internal resistance $r$ are connected in parallel across an external resistance $R$, the current is:",
    options: [
      "$\\dfrac{nE}{R + nr}$",
      "$\\dfrac{E}{R + \\dfrac{r}{n}}$",
      "$\\dfrac{nE}{nR + r}$",
      "$\\dfrac{E}{R + r}$"
    ],
    answer: 1,
    solution: "For $n$ identical cells in parallel, equivalent emf is $E_{\\text{eq}} = E$ and equivalent internal resistance is $r_{\\text{eq}} = \\dfrac{r}{n}$. Total circuit resistance is $R + \\dfrac{r}{n}$, giving current $I = \\dfrac{E}{R + \\dfrac{r}{n}}$."
  },
  {
    id: 13,
    set: 8,
    subject: "Physics",
    question: "At what temperature will the RMS speed of oxygen molecules be double its value at $27^\\circ\\mathrm{C}$?",
    options: ["$54^\\circ\\mathrm{C}$", "$327^\\circ\\mathrm{C}$", "$927^\\circ\\mathrm{C}$", "$1200^\\circ\\mathrm{C}$"],
    answer: 2,
    solution: "$v_{\\text{rms}} \\propto \\sqrt{T}$. $T_1 = 27 + 273 = 300\\text{ K}$. Doubling RMS speed gives $\\dfrac{v_2}{v_1} = 2 = \\sqrt{\\dfrac{T_2}{300}} \\implies 4 = \\dfrac{T_2}{300} \\implies T_2 = 1200\\text{ K} = (1200 - 273)^\\circ\\mathrm{C} = 927^\\circ\\mathrm{C}$."
  },
  {
    id: 14,
    set: 8,
    subject: "Physics",
    question: "In an isothermal expansion of an ideal gas, the work done is equal to:",
    options: [
      "Heat rejected",
      "Heat absorbed",
      "Change in internal energy",
      "Zero"
    ],
    answer: 1,
    solution: "For an ideal gas, internal energy depends only on temperature: $\\Delta U = n C_v \\Delta T$. In an isothermal process, $\\Delta T = 0 \\implies \\Delta U = 0$. By the first law of thermodynamics, $Q = \\Delta U + W = 0 + W \\implies W = Q$. Thus, work done equals heat absorbed."
  },
  {
    id: 15,
    set: 8,
    subject: "Physics",
    question: "A parallel plate capacitor has a capacitance $C$. A dielectric slab of constant $K$ is fully inserted between the plates. The new capacitance is:",
    options: ["$\\dfrac{C}{K}$", "$KC$", "$C(K - 1)$", "$C$"],
    answer: 1,
    solution: "Capacitance in air is $C = \\dfrac{\\varepsilon_0 A}{d}$. When filled completely with a dielectric medium of constant $K$, permittivity becomes $K\\varepsilon_0$, so the new capacitance is $C' = \\dfrac{K\\varepsilon_0 A}{d} = KC$."
  },
  {
    id: 16,
    set: 8,
    subject: "Physics",
    question: "Three resistances of $2\\ \\Omega$, $3\\ \\Omega$, and $6\\ \\Omega$ are connected in parallel. Their equivalent resistance is:",
    options: ["$11\\ \\Omega$", "$1\\ \\Omega$", "$2\\ \\Omega$", "$1.5\\ \\Omega$"],
    answer: 1,
    solution: "$\\dfrac{1}{R_{\\text{eq}}} = \\dfrac{1}{2} + \\dfrac{1}{3} + \\dfrac{1}{6} = \\dfrac{3 + 2 + 1}{6} = \\dfrac{6}{6} = 1\\ \\Omega^{-1} \\implies R_{\\text{eq}} = 1\\ \\Omega$."
  },
  {
    id: 17,
    set: 8,
    subject: "Physics",
    question: "The equation of a wave is $y = 2\\sin(\\pi(0.5x - 200t))$. The velocity of the wave is:",
    options: ["$400\\text{ m/s}$", "$200\\text{ m/s}$", "$100\\text{ m/s}$", "$50\\text{ m/s}$"],
    answer: 0,
    solution: "Comparing $y = 2\\sin(0.5\\pi x - 200\\pi t)$ with $y = A\\sin(kx - \\omega t)$, we have $k = 0.5\\pi\\text{ rad/m}$ and $\\omega = 200\\pi\\text{ rad/s}$. Wave velocity is $v = \\dfrac{\\omega}{k} = \\dfrac{200\\pi}{0.5\\pi} = 400\\text{ m/s}$."
  },
  {
    id: 18,
    set: 8,
    subject: "Physics",
    question: "For a thin prism, the angle of minimum deviation is given by:",
    options: ["$(\\mu - 1)A$", "$(\\mu + 1)A$", "$\\dfrac{A}{\\mu - 1}$", "$\\dfrac{\\mu - 1}{A}$"],
    answer: 0,
    solution: "From the prism formula $\\mu = \\dfrac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}$, applying the small-angle approximation $\\sin\\theta \\approx \\theta$ gives $\\mu \\approx \\dfrac{A + \\delta_m}{A} = 1 + \\dfrac{\\delta_m}{A} \\implies \\delta_m = (\\mu - 1)A$."
  },
  {
    id: 19,
    set: 8,
    subject: "Physics",
    question: "Two thin lenses of power $+5\\text{ D}$ and $-2\\text{ D}$ are placed in contact. The focal length of the combination is:",
    options: ["$+33.3\\text{ cm}$", "$-33.3\\text{ cm}$", "$+50\\text{ cm}$", "$-50\\text{ cm}$"],
    answer: 0,
    solution: "Total optical power is $P = P_1 + P_2 = +5\\text{ D} - 2\\text{ D} = +3\\text{ D}$. Equivalent focal length is $F = \\dfrac{1}{P} = \\dfrac{1}{3}\\text{ m} = \\dfrac{100}{3}\\text{ cm} \\approx +33.3\\text{ cm}$."
  },
  {
    id: 20,
    set: 8,
    subject: "Physics",
    question: "In Young's double slit experiment, if the amplitude ratio of the interfering waves is $2:1$, the ratio of maximum to minimum intensity is:",
    options: ["$4:1$", "$9:1$", "$2:1$", "$3:1$"],
    answer: 1,
    solution: "$\\dfrac{I_{\\max}}{I_{\\min}} = \\left(\\dfrac{A_1 + A_2}{A_1 - A_2}\\right)^2 = \\left(\\dfrac{2 + 1}{2 - 1}\\right)^2 = \\left(\\dfrac{3}{1}\\right)^2 = 9:1$."
  },
  {
    id: 21,
    set: 8,
    subject: "Physics",
    question: "A charge $q$ is placed at the center of the open end of a cylindrical vessel. The flux of the electric field through the surface of the vessel is:",
    options: ["$\\dfrac{q}{\\varepsilon_0}$", "$\\dfrac{q}{2\\varepsilon_0}$", "$\\dfrac{2q}{\\varepsilon_0}$", "$\\text{Zero}$"],
    answer: 1,
    solution: "Constructing a symmetric closed cylinder with an identical inverted vessel places charge $q$ at the center. Total flux is $q/\\varepsilon_0$. By symmetry, half the flux passes through the lower vessel: $\\Phi = \\dfrac{q}{2\\varepsilon_0}$."
  },
  {
    id: 22,
    set: 8,
    subject: "Physics",
    question: "An alpha particle and a proton enter a uniform magnetic field with the same velocity perpendicular to the field. The ratio of the radii of their circular paths is:",
    options: ["$1:1$", "$2:1$", "$1:2$", "$4:1$"],
    answer: 1,
    solution: "Orbital radius is $r = \\dfrac{mv}{qB} \\implies r \\propto \\dfrac{m}{q}$. For an $\\alpha$-particle ($m = 4m_p, q = 2e$) and a proton ($m_p, e$), the ratio is $\\dfrac{r_\\alpha}{r_p} = \\left(\\dfrac{4}{1}\\right)\\left(\\dfrac{1}{2}\\right) = 2:1$."
  },
  {
    id: 23,
    set: 8,
    subject: "Physics",
    question: "Two coils have self-inductances $L_1$ and $L_2$. If the coupling coefficient is $k$, their mutual inductance $M$ is:",
    options: ["$k\\sqrt{L_1 L_2}$", "$k(L_1 + L_2)$", "$\\dfrac{L_1 L_2}{k}$", "$\\sqrt{\\dfrac{L_1 L_2}{k}}$"],
    answer: 0,
    solution: "The magnetic coupling coefficient $k$ is defined by $k = \\dfrac{M}{\\sqrt{L_1 L_2}}$, which gives mutual inductance $M = k\\sqrt{L_1 L_2}$."
  },
  {
    id: 24,
    set: 8,
    subject: "Physics",
    question: "The power factor of an LCR series circuit at resonance is:",
    options: ["$0$", "$0.5$", "$1$", "$\\text{Infinity}$"],
    answer: 2,
    solution: "At resonance, $X_L = X_C$, so impedance is purely resistive ($Z = R$). The power factor is $\\cos\\phi = \\dfrac{R}{Z} = \\dfrac{R}{R} = 1$."
  },
  {
    id: 25,
    set: 8,
    subject: "Physics",
    question: "A closed organ pipe and an open organ pipe have the same fundamental frequency. The ratio of their lengths is:",
    options: ["$1:2$", "$2:1$", "$1:4$", "$4:1$"],
    answer: 0,
    solution: "Fundamental frequencies: $f_{\\text{closed}} = \\dfrac{v}{4L_c}$ and $f_{\\text{open}} = \\dfrac{v}{2L_o}$. Setting them equal gives $\\dfrac{v}{4L_c} = \\dfrac{v}{2L_o} \\implies \\dfrac{L_c}{L_o} = \\dfrac{2}{4} = 1:2$."
  },
  {
    id: 26,
    set: 8,
    subject: "Physics",
    question: "In a nuclear reactor, heavy water is used as a:",
    options: [
      "Coolant only",
      "Moderator only",
      "Both coolant and moderator",
      "Fuel"
    ],
    answer: 2,
    solution: "In pressurized heavy water reactors (such as CANDU reactors), heavy water ($\\mathrm{D_2O}$) serves as both a neutron moderator to thermalize fission neutrons and a primary circulating coolant to extract heat."
  },
  {
    id: 27,
    set: 8,
    subject: "Physics",
    question: "The half-life of a radioactive substance is $10\\text{ days}$. The time taken for $75\\%$ of the sample to decay is:",
    options: ["$10\\text{ days}$", "$20\\text{ days}$", "$30\\text{ days}$", "$40\\text{ days}$"],
    answer: 1,
    solution: "When $75\\%$ decays, $25\\%$ ($1/4$) remains: $\\dfrac{N}{N_0} = \\left(\\dfrac{1}{2}\\right)^2$. This takes $n = 2$ half-life cycles: $t = 2 \\times 10 = 20\\text{ days}$."
  },
  {
    id: 28,
    set: 8,
    subject: "Physics",
    question: "The momentum of a photon of wavelength $\\lambda$ is:",
    options: ["$\\dfrac{h}{\\lambda}$", "$\\dfrac{hc}{\\lambda}$", "$\\dfrac{\\lambda}{h}$", "$\\dfrac{h\\lambda}{c}$"],
    answer: 0,
    solution: "By de Broglie's relation, momentum of a photon is $p = \\dfrac{h}{\\lambda}$."
  },
  {
    id: 29,
    set: 8,
    subject: "Physics",
    question: "According to Curie's law, the magnetic susceptibility of a paramagnetic substance is:",
    options: [
      "Directly proportional to absolute temperature",
      "Inversely proportional to absolute temperature",
      "Independent of temperature",
      "Inversely proportional to the square of temperature"
    ],
    answer: 1,
    solution: "Curie's law states that magnetic susceptibility $\\chi_m$ of a paramagnetic material is inversely proportional to absolute thermodynamic temperature: $\\chi_m = \\dfrac{C}{T} \\implies \\chi_m \\propto \\dfrac{1}{T}$."
  },
  {
    id: 30,
    set: 8,
    subject: "Physics",
    question: "A long straight wire carries a current of $10\\text{ A}$. The magnetic field at a distance of $0.1\\text{ m}$ from it is:",
    options: [
      "$2 \\times 10^{-5}\\text{ T}$",
      "$4 \\times 10^{-5}\\text{ T}$",
      "$10^{-5}\\text{ T}$",
      "$5 \\times 10^{-5}\\text{ T}$"
    ],
    answer: 0,
    solution: "For an infinitely long straight wire: $B = \\dfrac{\\mu_0 I}{2\\pi r} = \\dfrac{(4\\pi \\times 10^{-7}) \\times 10}{2\\pi \\times 0.1} = \\dfrac{2 \\times 10^{-6}}{0.1} = 2 \\times 10^{-5}\\text{ T}$."
  },

  // ==========================================================================
  // PART II: CHEMISTRY (Questions 31 - 60)
  // ==========================================================================
  {
    id: 31,
    set: 8,
    subject: "Chemistry",
    question: "Molarity is defined as the number of moles of solute dissolved in:",
    options: [
      "$1\\text{ kg}$ of solvent",
      "$1\\text{ Liter}$ of solution",
      "$1\\text{ Liter}$ of solvent",
      "$100\\text{ grams}$ of solvent"
    ],
    answer: 1,
    solution: "Molarity ($M$) is defined as the number of moles of solute dissolved per liter of the total final solution."
  },
  {
    id: 32,
    set: 8,
    subject: "Chemistry",
    question: "Which of the following acids is commonly found in vinegar?",
    options: ["Nitric acid", "Sulfuric acid", "Acetic acid", "Hydrochloric acid"],
    answer: 2,
    solution: "Vinegar is an aqueous solution consisting of approximately $4\\%\\text{--}8\\%$ acetic acid (ethanoic acid, $\\mathrm{CH_3COOH}$)."
  },
  {
    id: 33,
    set: 8,
    subject: "Chemistry",
    question: "The Williamson synthesis is a widely used method for the preparation of:",
    options: ["Alcohols", "Ethers", "Aldehydes", "Ketones"],
    answer: 1,
    solution: "Williamson ether synthesis involves nucleophilic substitution of an alkyl halide with an alkoxide/phenoxide to synthesize ethers: $\\mathrm{R-X + R'-O^-Na^+ \\longrightarrow R-O-R' + NaX}$."
  },
  {
    id: 34,
    set: 8,
    subject: "Chemistry",
    question: "If the empirical formula of a compound is $\\mathrm{CH_2O}$ and its molar mass is $60\\text{ g/mol}$, its molecular formula is:",
    options: ["$\\mathrm{CH_2O}$", "$\\mathrm{C_2H_4O_2}$", "$\\mathrm{C_3H_6O_3}$", "$\\mathrm{C_2H_6O}$"],
    answer: 1,
    solution: "Empirical formula mass of $\\mathrm{CH_2O} = 12 + 2(1) + 16 = 30\\text{ g/mol}$. Factor $n = 60 / 30 = 2$. Molecular formula $= (\\mathrm{CH_2O})_2 = \\mathrm{C_2H_4O_2}$."
  },
  {
    id: 35,
    set: 8,
    subject: "Chemistry",
    question: "What is the maximum number of electrons that can be accommodated in a p-subshell?",
    options: ["$2$", "$6$", "$10$", "$14$"],
    answer: 1,
    solution: "A $p$-subshell ($l = 1$) contains $2l + 1 = 3$ degenerate orbitals ($p_x, p_y, p_z$). Each holds up to 2 electrons, giving a maximum capacity of $3 \\times 2 = 6$ electrons."
  },
  {
    id: 36,
    set: 8,
    subject: "Chemistry",
    question: "In an exothermic chemical reaction, heat is:",
    options: [
      "Absorbed from the surroundings",
      "Released into the surroundings",
      "Unchanged",
      "Converted entirely into light"
    ],
    answer: 1,
    solution: "In exothermic reactions, enthalpy change is negative ($\\Delta H < 0$), meaning heat is liberated/released into the surroundings."
  },
  {
    id: 37,
    set: 8,
    subject: "Chemistry",
    question: "If the equilibrium constant ($K_c$) for a reaction is much greater than $1$, it indicates that at equilibrium:",
    options: [
      "The reaction favors the reactants",
      "The reaction favors the products",
      "The concentrations of reactants and products are equal",
      "The reaction has stopped completely"
    ],
    answer: 1,
    solution: "Since $K_c = [\\text{Products}] / [\\text{Reactants}]$, $K_c \\gg 1$ implies that the equilibrium mixture is dominated by products, favoring forward completion."
  },
  {
    id: 38,
    set: 8,
    subject: "Chemistry",
    question: "Which of the following is an example of a colligative property?",
    options: ["Density", "Surface tension", "Osmotic pressure", "Refractive index"],
    answer: 2,
    solution: "Colligative properties depend solely on the number of solute particles present in solution. Osmotic pressure ($\\Pi = iCRT$) is one of the four colligative properties."
  },
  {
    id: 39,
    set: 8,
    subject: "Chemistry",
    question: "What is the standard oxidation state of Sodium ($\\mathrm{Na}$) in its compounds, such as $\\mathrm{NaCl}$?",
    options: ["$-1$", "$0$", "$+1$", "$+2$"],
    answer: 2,
    solution: "Sodium is an alkali metal (Group 1) that loses its single valence electron to achieve a noble gas octet, exhibiting an invariant oxidation state of $+1$ in compounds."
  },
  {
    id: 40,
    set: 8,
    subject: "Chemistry",
    question: "The SI unit of electric charge is the:",
    options: ["Ampere", "Volt", "Ohm", "Coulomb"],
    answer: 3,
    solution: "In the SI system, electric charge is measured in Coulombs ($\\mathrm{C}$), where $1\\text{ C} = 1\\text{ A}\\cdot\\text{s}$."
  },
  {
    id: 41,
    set: 8,
    subject: "Chemistry",
    question: "The \"half-life\" of a chemical reaction is the time required for the concentration of a reactant to decrease by:",
    options: ["$25\\%$", "$50\\%$", "$75\\%$", "$100\\%$"],
    answer: 1,
    solution: "Half-life ($t_{1/2}$) is defined as the time interval required for the reactant concentration to decrease to half ($50\\%$) of its initial value."
  },
  {
    id: 42,
    set: 8,
    subject: "Chemistry",
    question: "Which element in the periodic table is the most electronegative?",
    options: ["Oxygen", "Chlorine", "Fluorine", "Nitrogen"],
    answer: 2,
    solution: "Fluorine has the highest effective nuclear charge relative to its small valence radius, possessing the highest electronegativity ($4.0$) on the Pauling scale."
  },
  {
    id: 43,
    set: 8,
    subject: "Chemistry",
    question: "According to VSEPR theory, the molecular shape of a water ($\\mathrm{H_2O}$) molecule is:",
    options: [
      "Linear",
      "Bent (V-shaped)",
      "Tetrahedral",
      "Trigonal planar"
    ],
    answer: 1,
    solution: "Oxygen in $\\mathrm{H_2O}$ has 2 bond pairs and 2 lone pairs ($sp^3$ steric number 4). Strong lone-pair repulsions compress the bond angle to $\\approx 104.5^\\circ$, producing a bent (V-shaped) geometry."
  },
  {
    id: 44,
    set: 8,
    subject: "Chemistry",
    question: "In a molecule of methane ($\\mathrm{CH_4}$), the carbon atom undergoes which type of hybridization?",
    options: ["$sp$", "$sp^2$", "$sp^3$", "$sp^3d$"],
    answer: 2,
    solution: "The carbon atom forms 4 equivalent $\\sigma$-bonds with hydrogen atoms with no lone pairs, corresponding to $sp^3$ hybridization with tetrahedral geometry."
  },
  {
    id: 45,
    set: 8,
    subject: "Chemistry",
    question: "The froth flotation process is a metallurgical method primarily used to concentrate:",
    options: ["Oxide ores", "Carbonate ores", "Sulphide ores", "Nitrate ores"],
    answer: 2,
    solution: "Froth flotation relies on the hydrophobic wetting of sulphide minerals (like $\\mathrm{PbS, ZnS, CuFeS_2}$) by pine oils/collectors, allowing them to rise with froth."
  },
  {
    id: 46,
    set: 8,
    subject: "Chemistry",
    question: "What is the chemical formula for hydrogen peroxide?",
    options: ["$\\mathrm{H_2O}$", "$\\mathrm{HO}$", "$\\mathrm{H_2O_2}$", "$\\mathrm{H_3O^+}$"],
    answer: 2,
    solution: "Hydrogen peroxide is composed of two hydrogen atoms and two oxygen atoms with a peroxide bond, giving formula $\\mathrm{H_2O_2}$."
  },
  {
    id: 47,
    set: 8,
    subject: "Chemistry",
    question: "Which of the following gases is essential for combustion and human respiration?",
    options: [
      "Nitrogen ($\\mathrm{N_2}$)",
      "Carbon dioxide ($\\mathrm{CO_2}$)",
      "Oxygen ($\\mathrm{O_2}$)",
      "Hydrogen ($\\mathrm{H_2}$)"
    ],
    answer: 2,
    solution: "Diatomic oxygen ($\\mathrm{O_2}$) acts as the primary oxidizer supporting combustion and serves as the terminal electron acceptor in aerobic cellular respiration."
  },
  {
    id: 48,
    set: 8,
    subject: "Chemistry",
    question: "Zinc oxide ($\\mathrm{ZnO}$) can react with both acids and bases. Therefore, it is classified as:",
    options: [
      "An acidic oxide",
      "A basic oxide",
      "A neutral oxide",
      "An amphoteric oxide"
    ],
    answer: 3,
    solution: "Oxides that react with both acids (forming zinc salts) and strong alkalis (forming zincates) are amphoteric oxides."
  },
  {
    id: 49,
    set: 8,
    subject: "Chemistry",
    question: "What is the oxidation state of Hydrogen in Hydrochloric acid ($\\mathrm{HCl}$)?",
    options: ["$-1$", "$0$", "$+1$", "$+2$"],
    answer: 2,
    solution: "Chlorine is more electronegative than hydrogen and assumes the $-1$ state, giving hydrogen an oxidation state of $+1$ ($x - 1 = 0 \\implies x = +1$)."
  },
  {
    id: 50,
    set: 8,
    subject: "Chemistry",
    question: "Which of the following elements is classified as a transition metal (d-block)?",
    options: [
      "Sodium ($\\mathrm{Na}$)",
      "Calcium ($\\mathrm{Ca}$)",
      "Iron ($\\mathrm{Fe}$)",
      "Aluminum ($\\mathrm{Al}$)"
    ],
    answer: 2,
    solution: "Iron ($\\mathrm{Fe}$, $Z=26$) has a partially filled $d$-subshell ($[\\mathrm{Ar}]\\,3d^6 4s^2$), placing it in the $d$-block transition series."
  },
  {
    id: 51,
    set: 8,
    subject: "Chemistry",
    question: "In the complex ion $[\\mathrm{Cu(NH_3)_4}]^{2+}$, what is the coordination number of the central Copper ion?",
    options: ["$2$", "$4$", "$6$", "$8$"],
    answer: 1,
    solution: "Ammonia is a monodentate ligand that donates one lone pair. Four coordinating $\\mathrm{NH_3}$ ligands give copper a coordination number of 4."
  },
  {
    id: 52,
    set: 8,
    subject: "Chemistry",
    question: "A Grignard reagent is an organometallic compound commonly represented by the general formula:",
    options: ["$\\mathrm{R{-}Mg{-}X}$", "$\\mathrm{R{-}Na}$", "$\\mathrm{R{-}Li}$", "$\\mathrm{R{-}Cu{-}X}$"],
    answer: 0,
    solution: "Grignard reagents are alkyl- or arylmagnesium halides represented by the formula $\\mathrm{R-Mg-X}$."
  },
  {
    id: 53,
    set: 8,
    subject: "Chemistry",
    question: "Which of the following is considered a primary greenhouse gas responsible for global warming?",
    options: [
      "Oxygen ($\\mathrm{O_2}$)",
      "Nitrogen ($\\mathrm{N_2}$)",
      "Carbon dioxide ($\\mathrm{CO_2}$)",
      "Argon ($\\mathrm{Ar}$)"
    ],
    answer: 2,
    solution: "Carbon dioxide ($\\mathrm{CO_2}$) absorbs infrared terrestrial radiation through asymmetric vibrational stretching, acting as a primary greenhouse gas."
  },
  {
    id: 54,
    set: 8,
    subject: "Chemistry",
    question: "Aqueous solutions of pure, simple alcohols (like ethanol) are generally:",
    options: [
      "Strongly acidic",
      "Weakly acidic",
      "Neutral",
      "Strongly basic"
    ],
    answer: 2,
    solution: "In water, ethanol does not ionize significantly ($K_a \\sim 10^{-16}$, comparable to water), so its pure aqueous solution tests neutral ($\\mathrm{pH} \\approx 7$)."
  },
  {
    id: 55,
    set: 8,
    subject: "Chemistry",
    question: "Sodium hydroxide ($\\mathrm{NaOH}$) is a very common laboratory chemical. It is a:",
    options: ["Strong acid", "Weak acid", "Strong base", "Weak base"],
    answer: 2,
    solution: "$\\mathrm{NaOH}$ dissociates completely in water into $\\mathrm{Na^+}$ and $\\mathrm{OH^-}$ ions, defining it as a strong Arrhenius base."
  },
  {
    id: 56,
    set: 8,
    subject: "Chemistry",
    question: "The general chemical formula for non-cyclic alkanes is:",
    options: [
      "$\\mathrm{C_n H_{2n}}$",
      "$\\mathrm{C_n H_{2n+2}}$",
      "$\\mathrm{C_n H_{2n-2}}$",
      "$\\mathrm{C_n H_n}$"
    ],
    answer: 1,
    solution: "Open-chain saturated hydrocarbons (alkanes) contain only single bonds and adhere to the homologous formula $\\mathrm{C_n H_{2n+2}}$."
  },
  {
    id: 57,
    set: 8,
    subject: "Chemistry",
    question: "The characteristic functional group of an aldehyde is:",
    options: [
      "$-\\mathrm{OH}$ (Hydroxyl)",
      "$-\\mathrm{COOH}$ (Carboxyl)",
      "$-\\mathrm{CHO}$ (Carbonyl at the end of a chain)",
      "$-\\mathrm{NH_2}$ (Amino)"
    ],
    answer: 2,
    solution: "Aldehydes possess a formyl group ($-\\mathrm{CHO}$) situated at the terminal end of a carbon chain."
  },
  {
    id: 58,
    set: 8,
    subject: "Chemistry",
    question: "Plaster of Paris, widely used in medicine and construction, is manufactured by heating:",
    options: ["Limestone", "Gypsum", "Bauxite", "Silica"],
    answer: 1,
    solution: "Plaster of Paris ($\\mathrm{CaSO_4 \\cdot \\frac{1}{2}H_2O}$) is produced by calcining gypsum ($\\mathrm{CaSO_4 \\cdot 2H_2O}$) at $393\\text{ K}$."
  },
  {
    id: 59,
    set: 8,
    subject: "Chemistry",
    question: "The gas commonly known as \"laughing gas\" is:",
    options: [
      "Nitric oxide ($\\mathrm{NO}$)",
      "Nitrogen dioxide ($\\mathrm{NO_2}$)",
      "Nitrous oxide ($\\mathrm{N_2O}$)",
      "Dinitrogen pentoxide ($\\mathrm{N_2O_5}$)"
    ],
    answer: 2,
    solution: "Dinitrogen monoxide ($\\mathrm{N_2O}$, nitrous oxide) is known as laughing gas due to its mild euphoric effects when inhaled."
  },
  {
    id: 60,
    set: 8,
    subject: "Chemistry",
    question: "A solution with a $\\mathrm{pH}$ value of $2$ is considered:",
    options: [
      "Strongly acidic",
      "Weakly acidic",
      "Neutral",
      "Strongly basic"
    ],
    answer: 0,
    solution: "On the logarithmic $\\mathrm{pH}$ scale, a $\\mathrm{pH}$ of 2 indicates a high hydronium concentration of $[\\mathrm{H^+}] = 10^{-2}\\text{ M} = 0.01\\text{ M}$, categorizing it as strongly acidic."
  },

  // ==========================================================================
  // PART III: ENGLISH (Questions 61 - 90)
  // ==========================================================================
  // Reading Comprehension (Q1 to Q5 / Global IDs 61-65)
  {
    id: 61,
    set: 8,
    subject: "English",
    section: "Reading Comprehension",
    passage: "Space exploration has always captured the human imagination. From the early days of stargazing to the monumental Apollo moon landings, the quest to understand the cosmos has driven technological innovation. Today, the focus has shifted towards deep space missions, with Mars being the primary target for future colonization. Private companies have entered the fray, drastically reducing the cost of space travel through reusable rockets. While some argue that the billions spent on space could be better utilized to solve terrestrial problems like poverty and climate change, proponents believe that becoming a multi-planetary species is essential for the long-term survival of humanity.",
    question: "The primary focus of modern space exploration according to the passage is:",
    options: [
      "Returning to the moon",
      "Deep space missions and Mars colonization",
      "Building more powerful telescopes",
      "Exploring the ocean depths"
    ],
    answer: 1,
    solution: "The text states: 'Today, the focus has shifted towards deep space missions, with Mars being the primary target for future colonization.'"
  },
  {
    id: 62,
    set: 8,
    subject: "English",
    section: "Reading Comprehension",
    passage: "Space exploration has always captured the human imagination. From the early days of stargazing to the monumental Apollo moon landings, the quest to understand the cosmos has driven technological innovation. Today, the focus has shifted towards deep space missions, with Mars being the primary target for future colonization. Private companies have entered the fray, drastically reducing the cost of space travel through reusable rockets. While some argue that the billions spent on space could be better utilized to solve terrestrial problems like poverty and climate change, proponents believe that becoming a multi-planetary species is essential for the long-term survival of humanity.",
    question: "How have private companies impacted space travel?",
    options: [
      "They have made it more dangerous",
      "They have reduced costs using reusable rockets",
      "They have stopped government funding",
      "They focus only on satellite repair"
    ],
    answer: 1,
    solution: "The passage notes: 'Private companies have entered the fray, drastically reducing the cost of space travel through reusable rockets.'"
  },
  {
    id: 63,
    set: 8,
    subject: "English",
    section: "Reading Comprehension",
    passage: "Space exploration has always captured the human imagination. From the early days of stargazing to the monumental Apollo moon landings, the quest to understand the cosmos has driven technological innovation. Today, the focus has shifted towards deep space missions, with Mars being the primary target for future colonization. Private companies have entered the fray, drastically reducing the cost of space travel through reusable rockets. While some argue that the billions spent on space could be better utilized to solve terrestrial problems like poverty and climate change, proponents believe that becoming a multi-planetary species is essential for the long-term survival of humanity.",
    question: "What is a major criticism against space exploration mentioned in the text?",
    options: [
      "It causes climate change",
      "The technology is too primitive",
      "The funds should be used for Earth's problems",
      "It limits human imagination"
    ],
    answer: 2,
    solution: "Critics argue that 'the billions spent on space could be better utilized to solve terrestrial problems like poverty and climate change.'"
  },
  {
    id: 64,
    set: 8,
    subject: "English",
    section: "Reading Comprehension",
    passage: "Space exploration has always captured the human imagination. From the early days of stargazing to the monumental Apollo moon landings, the quest to understand the cosmos has driven technological innovation. Today, the focus has shifted towards deep space missions, with Mars being the primary target for future colonization. Private companies have entered the fray, drastically reducing the cost of space travel through reusable rockets. While some argue that the billions spent on space could be better utilized to solve terrestrial problems like poverty and climate change, proponents believe that becoming a multi-planetary species is essential for the long-term survival of humanity.",
    question: "Proponents of space exploration argue that it is necessary for:",
    options: [
      "Immediate financial gain",
      "Discovering new alien languages",
      "The long-term survival of humanity",
      "Fixing Earth's climate"
    ],
    answer: 2,
    solution: "Proponents assert that 'becoming a multi-planetary species is essential for the long-term survival of humanity.'"
  },
  {
    id: 65,
    set: 8,
    subject: "English",
    section: "Reading Comprehension",
    passage: "Space exploration has always captured the human imagination. From the early days of stargazing to the monumental Apollo moon landings, the quest to understand the cosmos has driven technological innovation. Today, the focus has shifted towards deep space missions, with Mars being the primary target for future colonization. Private companies have entered the fray, drastically reducing the cost of space travel through reusable rockets. While some argue that the billions spent on space could be better utilized to solve terrestrial problems like poverty and climate change, proponents believe that becoming a multi-planetary species is essential for the long-term survival of humanity.",
    question: "The word \"monumental\" in the passage most closely means:",
    options: [
      "Disappointing",
      "Historic and highly significant",
      "Made of stone",
      "Tiny"
    ],
    answer: 1,
    solution: "In this context, 'monumental' describes achievements of historic scale, greatness, and significance."
  },

  // Vocabulary: Synonyms (Q6 to Q10 / Global IDs 66-70)
  {
    id: 66,
    set: 8,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "CANDID",
    options: ["Deceptive", "Frank", "Shy", "Anxious"],
    answer: 1,
    solution: "Candid means open, sincere, and straightforward in speech; synonymous with Frank."
  },
  {
    id: 67,
    set: 8,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "DILIGENT",
    options: ["Lazy", "Hardworking", "Intelligent", "Careless"],
    answer: 1,
    solution: "Diligent describes conscientious, persevering effort; synonymous with Hardworking."
  },
  {
    id: 68,
    set: 8,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "EPHEMERAL",
    options: ["Eternal", "Transient", "Beautiful", "Heavy"],
    answer: 1,
    solution: "Ephemeral means lasting for only a short period of time; synonymous with Transient."
  },
  {
    id: 69,
    set: 8,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "VINDICATE",
    options: ["Condemn", "Justify", "Destroy", "Steal"],
    answer: 1,
    solution: "To vindicate means to clear of suspicion, substantiate, or show to be right (to Justify)."
  },
  {
    id: 70,
    set: 8,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "LUCID",
    options: ["Confusing", "Dark", "Clear", "Thick"],
    answer: 2,
    solution: "Lucid means expressed clearly and easy to understand; synonymous with Clear."
  },

  // Grammar & Fill-in-the-Blanks (Q11 to Q15 / Global IDs 71-75)
  {
    id: 71,
    set: 8,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "She has been living in this city ________ 2015.",
    options: ["for", "since", "from", "until"],
    answer: 1,
    solution: "In present perfect continuous constructions, 'since' designates a specific point in time (such as 2015)."
  },
  {
    id: 72,
    set: 8,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "If I ________ rich, I would travel the world.",
    options: ["am", "was", "were", "have been"],
    answer: 2,
    solution: "In unreal/hypothetical conditional clauses (second conditional), the subjunctive form 'were' is grammatically standard."
  },
  {
    id: 73,
    set: 8,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "He insisted ________ paying the bill.",
    options: ["on", "for", "in", "at"],
    answer: 0,
    solution: "The verb 'insist' takes the fixed preposition 'on' followed by a gerund ('insisted on paying')."
  },
  {
    id: 74,
    set: 8,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "The committee ________ divided in their opinion.",
    options: ["is", "are", "has", "have"],
    answer: 1,
    solution: "When members of a collective noun act discordant or individually (emphasized by 'their opinion'), the plural verb 'are' is used."
  },
  {
    id: 75,
    set: 8,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "You had better ________ a doctor immediately.",
    options: ["to consult", "consulting", "consult", "consulted"],
    answer: 2,
    solution: "The modal expression 'had better' is followed directly by a bare infinitive ('consult')."
  },

  // Vocabulary: Antonyms (Q16 to Q20 / Global IDs 76-80)
  {
    id: 76,
    set: 8,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "AMBIGUOUS",
    options: ["Vague", "Explicit", "Strange", "Hidden"],
    answer: 1,
    solution: "Ambiguous means open to more than one interpretation or unclear; its antonym is Explicit."
  },
  {
    id: 77,
    set: 8,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "BARREN",
    options: ["Empty", "Fertile", "Dry", "Rocky"],
    answer: 1,
    solution: "Barren refers to unproductive or unfruitful land; its direct antonym is Fertile."
  },
  {
    id: 78,
    set: 8,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "BENIGN",
    options: ["Kind", "Malignant", "Gentle", "Soft"],
    answer: 1,
    solution: "Benign denotes harmless or gentle; its medical and linguistic antonym is Malignant."
  },
  {
    id: 79,
    set: 8,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "EXPAND",
    options: ["Widen", "Shrink", "Grow", "Stretch"],
    answer: 1,
    solution: "Expand means to increase in size or volume; its antonym is Shrink."
  },
  {
    id: 80,
    set: 8,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "REVEAL",
    options: ["Show", "Conceal", "Explain", "Open"],
    answer: 1,
    solution: "Reveal means to uncover or make known; its antonym is Conceal."
  },

  // Idioms & Phrases (Q21 to Q25 / Global IDs 81-85)
  {
    id: 81,
    set: 8,
    subject: "English",
    section: "Idioms & Phrases",
    question: "Once in a blue moon:",
    options: [
      "Very frequently",
      "Very rarely",
      "At night time",
      "During an eclipse"
    ],
    answer: 1,
    solution: "The idiom 'once in a blue moon' denotes an occurrence that happens very rarely."
  },
  {
    id: 82,
    set: 8,
    subject: "English",
    section: "Idioms & Phrases",
    question: "Break the ice:",
    options: [
      "Destroy something fragile",
      "Start a conversation in an awkward situation",
      "Feel very cold",
      "Win a competition"
    ],
    answer: 1,
    solution: "'Break the ice' means to relieve initial social awkwardness and initiate a friendly conversation."
  },
  {
    id: 83,
    set: 8,
    subject: "English",
    section: "Idioms & Phrases",
    question: "A piece of cake:",
    options: [
      "A sweet dessert",
      "A very difficult task",
      "A very easy task",
      "A small portion"
    ],
    answer: 2,
    solution: "The idiom 'a piece of cake' refers to something that is simple or a very easy task."
  },
  {
    id: 84,
    set: 8,
    subject: "English",
    section: "Idioms & Phrases",
    question: "Under the weather:",
    options: [
      "Feeling sick",
      "Standing in the rain",
      "Feeling happy",
      "Checking the forecast"
    ],
    answer: 0,
    solution: "Being 'under the weather' means feeling unwell or sick."
  },
  {
    id: 85,
    set: 8,
    subject: "English",
    section: "Idioms & Phrases",
    question: "Hit the nail on the head:",
    options: [
      "Make a mistake",
      "Build a house",
      "Say or do exactly the right thing",
      "Hurt oneself physically"
    ],
    answer: 2,
    solution: "To 'hit the nail on the head' means to describe a situation with exact accuracy (say or do exactly the right thing)."
  },

  // Odd One Out (Q26 to Q30 / Global IDs 86-90)
  {
    id: 86,
    set: 8,
    subject: "English",
    section: "Vocabulary: Odd One Out",
    question: "Choose the odd word out:",
    options: ["Joyful", "Ecstatic", "Elated", "Miserable"],
    answer: 3,
    solution: "Joyful, Ecstatic, and Elated express extreme happiness, whereas Miserable denotes wretched unhappiness."
  },
  {
    id: 87,
    set: 8,
    subject: "English",
    section: "Vocabulary: Odd One Out",
    question: "Choose the odd word out:",
    options: ["Enlarge", "Magnify", "Diminish", "Expand"],
    answer: 2,
    solution: "Enlarge, Magnify, and Expand all mean to make larger, while Diminish means to make smaller."
  },
  {
    id: 88,
    set: 8,
    subject: "English",
    section: "Vocabulary: Odd One Out",
    question: "Choose the odd word out:",
    options: ["Courageous", "Timid", "Brave", "Fearless"],
    answer: 1,
    solution: "Courageous, Brave, and Fearless are synonyms indicating boldness, while Timid means fearful and shy."
  },
  {
    id: 89,
    set: 8,
    subject: "English",
    section: "Vocabulary: Odd One Out",
    question: "Choose the odd word out:",
    options: ["Baffle", "Clarify", "Confuse", "Perplex"],
    answer: 1,
    solution: "Baffle, Confuse, and Perplex mean to bewilder, whereas Clarify means to make understandable and clear."
  },
  {
    id: 90,
    set: 8,
    subject: "English",
    section: "Vocabulary: Odd One Out",
    question: "Choose the odd word out:",
    options: ["Construct", "Build", "Assemble", "Demolish"],
    answer: 3,
    solution: "Construct, Build, and Assemble refer to creating or putting together, while Demolish means to destroy or tear down."
  }
];