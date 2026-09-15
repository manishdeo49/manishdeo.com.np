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
    set: 7,
    subject: "Physics",
    question: "The dimensional formula of Planck's constant is identical to that of:",
    options: [
      "Angular momentum",
      "Linear momentum",
      "Work",
      "Force"
    ],
    answer: 0,
    solution: "Planck's constant is $h = \\dfrac{E}{\\nu} = \\dfrac{[\\mathrm{M L^2 T^{-2}}]}{[\\mathrm{T^{-1}}]} = [\\mathrm{M L^2 T^{-1}}]$. Angular momentum is $L = mvr = [\\mathrm{M}][\\mathrm{L T^{-1}}][\\mathrm{L}] = [\\mathrm{M L^2 T^{-1}}]$. Both have identical dimensions."
  },
  {
    id: 2,
    set: 7,
    subject: "Physics",
    question: "Two vectors of magnitudes $3$ and $4$ give a resultant of magnitude $1$[cite: 1]. What must be the angle between them?[cite: 1]",
    options: ["$0^\\circ$", "$90^\\circ$", "$180^\\circ$", "$60^\\circ$"],
    answer: 2,
    solution: "Resultant $R^2 = A^2 + B^2 + 2AB\\cos\\theta$[cite: 1]. Given $1^2 = 3^2 + 4^2 + 2(3)(4)\\cos\\theta \\implies 1 = 25 + 24\\cos\\theta \\implies 24\\cos\\theta = -24 \\implies \\cos\\theta = -1 \\implies \\theta = 180^\\circ$[cite: 1]."
  },
  {
    id: 3,
    set: 7,
    subject: "Physics",
    question: "The angle of projection for a projectile to have maximum horizontal range is:",
    options: ["$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$90^\\circ$"],
    answer: 1,
    solution: "Horizontal range is $R = \\dfrac{u^2\\sin 2\\theta}{g}$. For maximum range, $\\sin 2\\theta = 1 \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$."
  },
  {
    id: 4,
    set: 7,
    subject: "Physics",
    question: "The centripetal force required to keep a body of mass '$m$' moving in a circular path of radius '$r$' with velocity '$v$' is:",
    options: ["$mv^2/r$", "$mv/r$", "$mr^2/v$", "$mv/r^2$"],
    answer: 0,
    solution: "Centripetal acceleration is $a_c = \\dfrac{v^2}{r}$. By Newton's second law, centripetal force is $F_c = m a_c = \\dfrac{mv^2}{r}$."
  },
  {
    id: 5,
    set: 7,
    subject: "Physics",
    question: "If the momentum of a body is doubled, its kinetic energy will become:",
    options: ["$2\\text{ times}$", "$4\\text{ times}$", "Half", "Unchanged"],
    answer: 1,
    solution: "Kinetic energy is $K = \\dfrac{p^2}{2m}$. If momentum is doubled ($p' = 2p$), then $K' = \\dfrac{(2p)^2}{2m} = 4\\left(\\dfrac{p^2}{2m}\\right) = 4K$."
  },
  {
    id: 6,
    set: 7,
    subject: "Physics",
    question: "The escape velocity from the surface of the Earth is approximately:",
    options: ["$11.2\\text{ km/s}$", "$11.2\\text{ m/s}$", "$8\\text{ km/s}$", "$9.8\\text{ m/s}$"],
    answer: 0,
    solution: "Escape velocity is $v_e = \\sqrt{2gR_E} \\approx \\sqrt{2 \\times 9.8 \\times 6.4 \\times 10^6} \\approx 1.12 \\times 10^4\\text{ m/s} = 11.2\\text{ km/s}$."
  },
  {
    id: 7,
    set: 7,
    subject: "Physics",
    question: "The moment of inertia of a solid sphere of mass $M$ and radius $R$ about its diameter is:",
    options: [
      "$(2/5)MR^2$",
      "$(2/3)MR^2$",
      "$MR^2$",
      "$(1/2)MR^2$"
    ],
    answer: 0,
    solution: "For a solid sphere of mass $M$ and radius $R$, the moment of inertia about any diameter is $I = \\dfrac{2}{5}MR^2$."
  },
  {
    id: 8,
    set: 7,
    subject: "Physics",
    question: "Hooke's law is valid up to:",
    options: [
      "Yield point",
      "Breaking point",
      "Elastic limit",
      "Plastic limit"
    ],
    answer: 2,
    solution: "Hooke's law states that within the elastic limit, stress is directly proportional to strain."
  },
  {
    id: 9,
    set: 7,
    subject: "Physics",
    question: "The time period of a simple pendulum on the surface of the moon, compared to Earth, will:",
    options: [
      "Increase",
      "Decrease",
      "Remain the same",
      "Become zero"
    ],
    answer: 0,
    solution: "The period is $T = 2\\pi\\sqrt{\\dfrac{l}{g}} \\propto \\dfrac{1}{\\sqrt{g}}$. Since the acceleration due to gravity on the Moon is roughly one-sixth of that on Earth ($g_m \\approx g/6$), the time period increases."
  },
  {
    id: 10,
    set: 7,
    subject: "Physics",
    question: "In an isothermal process, which of the following remains constant?",
    options: ["Pressure", "Volume", "Temperature", "Heat"],
    answer: 2,
    solution: "An isothermal process occurs under constant temperature conditions throughout ($\\Delta T = 0$)."
  },
  {
    id: 11,
    set: 7,
    subject: "Physics",
    question: "A Carnot engine operates between temperatures $600\\text{ K}$ and $300\\text{ K}$. Its efficiency is:",
    options: ["$25\\%$", "$50\\%$", "$75\\%$", "$100\\%$"],
    answer: 1,
    solution: "Efficiency $\\eta = 1 - \\dfrac{T_C}{T_H} = 1 - \\dfrac{300}{600} = 1 - 0.5 = 0.5 \\implies 50\\%$."
  },
  {
    id: 12,
    set: 7,
    subject: "Physics",
    question: "The speed of sound is maximum in:",
    options: ["Solids", "Liquids", "Gases", "Vacuum"],
    answer: 0,
    solution: "Speed of sound is $v = \\sqrt{E/\\rho}$. Because solids have much larger elastic moduli, sound travels fastest in solids ($v_{\\text{solid}} > v_{\\text{liquid}} > v_{\\text{gas}}$)."
  },
  {
    id: 13,
    set: 7,
    subject: "Physics",
    question: "The phenomenon of sound that explains the change in frequency due to relative motion is:",
    options: [
      "Interference",
      "Diffraction",
      "Doppler effect",
      "Polarization"
    ],
    answer: 2,
    solution: "The Doppler effect is the perceived frequency shift of a wave caused by relative motion between the wave source and the observer."
  },
  {
    id: 14,
    set: 7,
    subject: "Physics",
    question: "Two point charges $+q$ and $-q$ are separated by a distance $d$. The dipole moment is:",
    options: ["$q/d$", "$qd$", "$q^2/d$", "$2qd$"],
    answer: 1,
    solution: "The magnitude of the electric dipole moment equals the charge magnitude multiplied by the distance between charges: $p = q \\cdot d$."
  },
  {
    id: 15,
    set: 7,
    subject: "Physics",
    question: "Three capacitors of $3\\ \\mu\\text{F}$ each are connected in parallel. Their equivalent capacitance is:",
    options: ["$1\\ \\mu\\text{F}$", "$3\\ \\mu\\text{F}$", "$6\\ \\mu\\text{F}$", "$9\\ \\mu\\text{F}$"],
    answer: 3,
    solution: "In parallel, equivalent capacitance is the algebraic sum: $C_{\\text{eq}} = 3 + 3 + 3 = 9\\ \\mu\\text{F}$."
  },
  {
    id: 16,
    set: 7,
    subject: "Physics",
    question: "Kirchhoff's first law (Junction rule) is based on the conservation of:",
    options: ["Energy", "Momentum", "Charge", "Mass"],
    answer: 2,
    solution: "Kirchhoff's Junction Rule states that the net current entering a node equals the current leaving it ($\\sum I = 0$), which represents conservation of charge."
  },
  {
    id: 17,
    set: 7,
    subject: "Physics",
    question: "The magnetic field at the center of a circular coil of radius $r$ carrying current $I$ is proportional to:",
    options: ["$I/r$", "$Ir$", "$I/r^2$", "$I^2/r$"],
    answer: 0,
    solution: "At the center of a circular coil, $B = \\dfrac{\\mu_0 I}{2r} \\implies B \\propto \\dfrac{I}{r}$."
  },
  {
    id: 18,
    set: 7,
    subject: "Physics",
    question: "A charged particle moving parallel to a uniform magnetic field experiences a force of:",
    options: ["$qvB$", "$qvB/2$", "Zero", "$qE$"],
    answer: 2,
    solution: "Magnetic force is $F = qvB\\sin\\theta$. When moving parallel to the field, $\\theta = 0^\\circ$, so $F = qvB\\sin(0^\\circ) = 0$."
  },
  {
    id: 19,
    set: 7,
    subject: "Physics",
    question: "According to Faraday's law, the induced emf in a circuit is equal to the rate of change of:",
    options: [
      "Magnetic flux",
      "Electric flux",
      "Current",
      "Voltage"
    ],
    answer: 0,
    solution: "Faraday's law states that induced EMF is equal to the negative time rate of change of magnetic flux: $\\varepsilon = -\\dfrac{d\\Phi_B}{dt}$."
  },
  {
    id: 20,
    set: 7,
    subject: "Physics",
    question: "In an AC circuit containing only a capacitor, the current:",
    options: [
      "Lags the voltage by $90^\\circ$",
      "Leads the voltage by $90^\\circ$",
      "Is in phase with voltage",
      "Lags by $180^\\circ$"
    ],
    answer: 1,
    solution: "In a purely capacitive circuit, the alternating current leads the alternating voltage by a phase angle of $90^\\circ$ ($\\pi/2\\text{ rad}$)."
  },
  {
    id: 21,
    set: 7,
    subject: "Physics",
    question: "The critical angle for total internal reflection is minimum for:",
    options: ["Red light", "Yellow light", "Blue light", "Violet light"],
    answer: 3,
    solution: "Critical angle satisfies $\\sin C = 1/\\mu$. Violet light has the shortest wavelength and largest refractive index ($\\mu_{\\text{violet}} > \\mu_{\\text{red}}$), resulting in the smallest critical angle."
  },
  {
    id: 22,
    set: 7,
    subject: "Physics",
    question: "In Young's double-slit experiment, if the distance between the slits is halved, the fringe width will:",
    options: ["Halve", "Double", "Quadruple", "Remain unchanged"],
    answer: 1,
    solution: "Fringe width is $\\beta = \\dfrac{\\lambda D}{d}$. If slit separation is halved ($d' = d/2$), then $\\beta' = \\dfrac{\\lambda D}{d/2} = 2\\beta$ (doubles)."
  },
  {
    id: 23,
    set: 7,
    subject: "Physics",
    question: "The energy of a photon of wavelength $\\lambda$ is given by:",
    options: ["$hc/\\lambda$", "$h\\lambda/c$", "$h\\lambda$", "$hc\\lambda$"],
    answer: 0,
    solution: "By the Planck-Einstein relation, photon energy is $E = h\\nu = \\dfrac{hc}{\\lambda}$."
  },
  {
    id: 24,
    set: 7,
    subject: "Physics",
    question: "The maximum kinetic energy of emitted photoelectrons depends on:",
    options: [
      "Intensity of light",
      "Frequency of light",
      "Time of illumination",
      "Area of the surface"
    ],
    answer: 1,
    solution: "From $K_{\\max} = h\\nu - \\Phi$, the maximum kinetic energy depends solely on the frequency of the incident radiation and the cathode work function, not on light intensity."
  },
  {
    id: 25,
    set: 7,
    subject: "Physics",
    question: "In the Bohr model of the hydrogen atom, the angular momentum of an electron in the nth orbit is:",
    options: ["$nh/2\\pi$", "$nh/\\pi$", "$n^2h/2\\pi$", "$h/2\\pi n$"],
    answer: 0,
    solution: "Bohr's quantization postulate dictates that angular momentum is quantized in integer units of $h/2\\pi$: $L = mvr = \\dfrac{nh}{2\\pi}$."
  },
  {
    id: 26,
    set: 7,
    subject: "Physics",
    question: "The half-life of a radioactive substance is $10\\text{ days}$. The fraction remaining after $30\\text{ days}$ is:",
    options: ["$1/2$", "$1/4$", "$1/8$", "$1/16$"],
    answer: 2,
    solution: "Number of half-lives $n = 30 / 10 = 3$. Remaining fraction is $(1/2)^3 = 1/8$."
  },
  {
    id: 27,
    set: 7,
    subject: "Physics",
    question: "Isotopes are atoms of the same element that have different:",
    options: [
      "Atomic numbers",
      "Numbers of protons",
      "Numbers of electrons",
      "Mass numbers"
    ],
    answer: 3,
    solution: "Isotopes have the same atomic number $Z$ (same number of protons and electrons), but differ in the number of neutrons, leading to different mass numbers $A$."
  },
  {
    id: 28,
    set: 7,
    subject: "Physics",
    question: "A p-type semiconductor is formed by doping silicon with:",
    options: ["Phosphorus", "Arsenic", "Boron", "Antimony"],
    answer: 2,
    solution: "Doping tetravalent silicon with trivalent Group 13 elements like Boron introduces electron holes, producing a p-type semiconductor."
  },
  {
    id: 29,
    set: 7,
    subject: "Physics",
    question: "The logic gate that gives a HIGH output only when all inputs are HIGH is:",
    options: ["OR gate", "AND gate", "NAND gate", "NOR gate"],
    answer: 1,
    solution: "An AND gate gives a HIGH output ($1$) exclusively when all of its input terminals are HIGH ($1$)."
  },
  {
    id: 30,
    set: 7,
    subject: "Physics",
    question: "X-rays can be deflected by:",
    options: [
      "Electric fields",
      "Magnetic fields",
      "Both electric and magnetic fields",
      "Neither electric nor magnetic fields"
    ],
    answer: 3,
    solution: "X-rays are neutral, uncharged electromagnetic photons ($q = 0$), so they experience zero force from electric or magnetic fields and cannot be deflected by them."
  },

  // ==========================================================================
  // PART II: CHEMISTRY (Questions 31 - 60)
  // ==========================================================================
  {
    id: 31,
    set: 7,
    subject: "Chemistry",
    question: "The number of moles in $44\\text{g}$ of $\\mathrm{CO_2}$ is:",
    options: ["$0.5$", "$1.0$", "$1.5$", "$2.0$"],
    answer: 1,
    solution: "Molar mass of $\\mathrm{CO_2} = 12 + 2(16) = 44\\text{ g/mol}$. Moles $n = \\dfrac{44\\text{ g}}{44\\text{ g/mol}} = 1.0\\text{ mole}$."
  },
  {
    id: 32,
    set: 7,
    subject: "Chemistry",
    question: "The maximum number of electrons that can be accommodated in the 'd' subshell is:",
    options: ["$2$", "$6$", "$10$", "$14$"],
    answer: 2,
    solution: "For the $d$-subshell ($l = 2$), there are $2l + 1 = 5$ orbitals. Each orbital accommodates 2 electrons with opposing spins, so the maximum number of electrons is $2 \\times 5 = 10$."
  },
  {
    id: 33,
    set: 7,
    subject: "Chemistry",
    question: "Which of the following principles states that no two electrons in an atom can have the same four quantum numbers?",
    options: [
      "Aufbau Principle",
      "Pauli Exclusion Principle",
      "Hund's Rule",
      "Heisenberg's Principle"
    ],
    answer: 1,
    solution: "The Pauli Exclusion Principle states that no two electrons in an atom can possess an identical set of all four quantum numbers ($n, l, m_l, m_s$)."
  },
  {
    id: 34,
    set: 7,
    subject: "Chemistry",
    question: "At STP, the volume occupied by $1\\text{ mole}$ of an ideal gas is:",
    options: ["$11.2\\text{ L}$", "$22.4\\text{ L}$", "$24.0\\text{ L}$", "$44.8\\text{ L}$"],
    answer: 1,
    solution: "At standard temperature and pressure ($273.15\\text{ K}, 1\\text{ atm}$), one mole of an ideal gas occupies approximately $22.4\\text{ L}$."
  },
  {
    id: 35,
    set: 7,
    subject: "Chemistry",
    question: "The heat of neutralization of a strong acid and a strong base is approximately:",
    options: [
      "$-13.7\\text{ kcal}$",
      "$-57.1\\text{ kcal}$",
      "Both a and b",
      "Neither a nor b"
    ],
    answer: 0,
    solution: "Enthalpy of neutralization between strong acid and strong base is $-57.1\\text{ kJ/mol}$ or $-13.7\\text{ kcal/mol}$. Option b gives the kJ numerical value with kcal units, making option a the correct answer."
  },
  {
    id: 36,
    set: 7,
    subject: "Chemistry",
    question: "If the rate of reaction is independent of the concentration of reactants, the reaction is of:",
    options: ["Zero order", "First order", "Second order", "Third order"],
    answer: 0,
    solution: "When the reaction rate is independent of reactant concentration, $\\text{Rate} = k [A]^0 = k$, which defines a zero-order reaction."
  },
  {
    id: 37,
    set: 7,
    subject: "Chemistry",
    question: "An increase in temperature increases the rate of reaction primarily by:",
    options: [
      "Decreasing activation energy",
      "Increasing collision frequency",
      "Increasing the number of effective collisions",
      "Decreasing the enthalpy of reaction"
    ],
    answer: 2,
    solution: "Raising temperature increases the kinetic energy of reactant molecules, dramatically expanding the fraction of molecules with energy exceeding the activation energy ($E \\ge E_a$), thereby increasing the number of effective collisions."
  },
  {
    id: 38,
    set: 7,
    subject: "Chemistry",
    question: "According to Le Chatelier's principle, an increase in pressure on the system $\\mathrm{N_2}(g) + 3\\mathrm{H_2}(g) \\rightleftharpoons 2\\mathrm{NH_3}(g)$ will:",
    options: [
      "Shift the equilibrium backward",
      "Shift the equilibrium forward",
      "Have no effect",
      "Stop the reaction"
    ],
    answer: 1,
    solution: "The reaction proceeds with a decrease in gaseous moles ($4\\text{ moles} \\to 2\\text{ moles}$, $\\Delta n_g = -2$). Increasing pressure shifts the equilibrium in the direction of fewer gaseous moles, which is the forward direction."
  },
  {
    id: 39,
    set: 7,
    subject: "Chemistry",
    question: "The $\\mathrm{pH}$ of a $10^{-3}\\text{ M }\\mathrm{HCl}$ solution is:",
    options: ["$1$", "$2$", "$3$", "$4$"],
    answer: 2,
    solution: "Strong acid $\\mathrm{HCl}$ dissociates completely: $[\\mathrm{H^+}] = 10^{-3}\\text{ M}$. $\\mathrm{pH} = -\\log_{10}(10^{-3}) = 3$."
  },
  {
    id: 40,
    set: 7,
    subject: "Chemistry",
    question: "The oxidation number of Chromium ($\\mathrm{Cr}$) in $\\mathrm{K_2Cr_2O_7}$ is:",
    options: ["$+2$", "$+4$", "$+6$", "$+7$"],
    answer: 2,
    solution: "In $\\mathrm{K_2Cr_2O_7}$: $2(+1) + 2x + 7(-2) = 0 \\implies 2x = 12 \\implies x = +6$."
  },
  {
    id: 41,
    set: 7,
    subject: "Chemistry",
    question: "In a galvanic cell, oxidation occurs at the:",
    options: ["Cathode", "Anode", "Salt bridge", "Electrolyte"],
    answer: 1,
    solution: "In all electrochemical cells, oxidation (electron loss) occurs at the anode, while reduction (electron gain) takes place at the cathode."
  },
  {
    id: 42,
    set: 7,
    subject: "Chemistry",
    question: "Which of the following elements has the highest electronegativity?",
    options: ["Oxygen", "Nitrogen", "Fluorine", "Chlorine"],
    answer: 2,
    solution: "Fluorine has the highest electronegativity on the Pauling scale ($4.0$) due to its compact size and high effective nuclear charge."
  },
  {
    id: 43,
    set: 7,
    subject: "Chemistry",
    question: "The shape of a water molecule ($\\mathrm{H_2O}$) according to VSEPR theory is:",
    options: ["Linear", "Trigonal planar", "Tetrahedral", "Bent (V-shaped)"],
    answer: 3,
    solution: "The central oxygen atom has 2 bonding pairs and 2 lone pairs ($sp^3$ steric number 4). Lone-pair repulsions distort the geometry into a bent or V-shaped molecular structure ($104.5^\\circ$)."
  },
  {
    id: 44,
    set: 7,
    subject: "Chemistry",
    question: "The hybridization of Carbon in Ethene ($\\mathrm{C_2H_4}$) is:",
    options: ["$sp$", "$sp^2$", "$sp^3$", "$sp^3d$"],
    answer: 1,
    solution: "In ethene ($\\mathrm{H_2C=CH_2}$), each carbon atom forms 3 $\\sigma$-bonds and 1 $\\pi$-bond (steric number $3$), giving $sp^2$ hybridization with planar geometry."
  },
  {
    id: 45,
    set: 7,
    subject: "Chemistry",
    question: "Hydrogen bonding is strongest in:",
    options: ["$\\mathrm{H_2O}$", "$\\mathrm{NH_3}$", "$\\mathrm{HF}$", "$\\mathrm{HCl}$"],
    answer: 2,
    solution: "Because fluorine is the most electronegative atom, the individual dipole moment and bond polarity of $\\mathrm{H-F}$ are highest, resulting in the strongest individual hydrogen bonds."
  },
  {
    id: 46,
    set: 7,
    subject: "Chemistry",
    question: "The IUPAC name of $\\mathrm{K_4[Fe(CN)_6]}$ is:",
    options: [
      "Potassium hexacyanoferrate(II)",
      "Potassium hexacyanoferrate(III)",
      "Potassium iron(II) cyanide",
      "Tetrapotassium hexacyanoiron"
    ],
    answer: 0,
    solution: "In $\\mathrm{K_4[Fe(CN)_6]}$, the complex anion $[\\mathrm{Fe(CN)_6}]^{4-}$ has iron in the $+2$ oxidation state ($x - 6 = -4 \\implies x = +2$), named Potassium hexacyanoferrate(II)."
  },
  {
    id: 47,
    set: 7,
    subject: "Chemistry",
    question: "Bauxite is an ore of:",
    options: ["Iron", "Copper", "Aluminum", "Zinc"],
    answer: 2,
    solution: "Bauxite (hydrated aluminium oxide, $\\mathrm{Al_2O_3 \\cdot 2H_2O}$) is the primary ore used industrially to extract aluminium."
  },
  {
    id: 48,
    set: 7,
    subject: "Chemistry",
    question: "Which of the following compounds exhibits functional isomerism with ethanol?",
    options: [
      "Propanol",
      "Dimethyl ether",
      "Acetaldehyde",
      "Ethanoic acid"
    ],
    answer: 1,
    solution: "Ethanol ($\\mathrm{CH_3CH_2OH}$) and dimethyl ether ($\\mathrm{CH_3OCH_3}$) share the molecular formula $\\mathrm{C_2H_6O}$, representing alcohol and ether functional isomers."
  },
  {
    id: 49,
    set: 7,
    subject: "Chemistry",
    question: "Addition of $\\mathrm{HBr}$ to propene yields primarily:",
    options: [
      "1-Bromopropane",
      "2-Bromopropane",
      "1,2-Dibromopropane",
      "Propane"
    ],
    answer: 1,
    solution: "According to Markovnikov's rule, electrophilic addition of $\\mathrm{HBr}$ to propene forms the more stable secondary carbocation, giving 2-bromopropane as the major product."
  },
  {
    id: 50,
    set: 7,
    subject: "Chemistry",
    question: "$\\mathrm{S_N2}$ reactions are fastest in:",
    options: [
      "Primary alkyl halides",
      "Secondary alkyl halides",
      "Tertiary alkyl halides",
      "Aryl halides"
    ],
    answer: 0,
    solution: "$\\mathrm{S_N2}$ substitution proceeds via single-step backside attack. Steric hindrance slows the rate: $\\text{Primary} > \\text{Secondary} \\gg \\text{Tertiary}$. It is fastest in primary alkyl halides."
  },
  {
    id: 51,
    set: 7,
    subject: "Chemistry",
    question: "The reaction of benzene with methyl chloride in the presence of anhydrous $\\mathrm{AlCl_3}$ is called:",
    options: [
      "Wurtz reaction",
      "Friedel-Crafts alkylation",
      "Cannizzaro reaction",
      "Aldol condensation"
    ],
    answer: 1,
    solution: "The electrophilic substitution of an alkyl group onto an aromatic ring using an alkyl halide and a Lewis acid catalyst is Friedel-Crafts alkylation."
  },
  {
    id: 52,
    set: 7,
    subject: "Chemistry",
    question: "Which of the following is a test for aldehydes?",
    options: ["Lucas test", "Tollen's test", "Hinsberg test", "Iodoform test"],
    answer: 1,
    solution: "Tollen's reagent (ammoniacal silver nitrate) is reduced by aldehydes to metallic silver, creating a characteristic silver mirror."
  },
  {
    id: 53,
    set: 7,
    subject: "Chemistry",
    question: "Esters are characterized by their:",
    options: ["Sour taste", "Pungent smell", "Fruity smell", "Bitter taste"],
    answer: 2,
    solution: "Volatile carboxylic acid esters have sweet, pleasant fruity fragrances and are widely used as artificial flavoring agents."
  },
  {
    id: 54,
    set: 7,
    subject: "Chemistry",
    question: "Primary amines react with nitrous acid to form:",
    options: [
      "Secondary amines",
      "Nitro compounds",
      "Alcohols and nitrogen gas",
      "Diazo compounds"
    ],
    answer: 2,
    solution: "Aliphatic primary amines react with nitrous acid ($\\mathrm{HNO_2}$) to yield unstable diazonium intermediates that rapidly decompose, releasing nitrogen gas and producing alcohols."
  },
  {
    id: 55,
    set: 7,
    subject: "Chemistry",
    question: "The monomer of Teflon is:",
    options: ["Ethene", "Vinyl chloride", "Tetrafluoroethene", "Styrene"],
    answer: 2,
    solution: "Teflon (PTFE) is produced by addition polymerization of tetrafluoroethene ($\\mathrm{CF_2=CF_2}$)."
  },
  {
    id: 56,
    set: 7,
    subject: "Chemistry",
    question: "Which of the following is an essential amino acid?",
    options: ["Glycine", "Alanine", "Valine", "Serine"],
    answer: 2,
    solution: "Valine cannot be synthesized by the human body and must be acquired through the diet, making it an essential amino acid."
  },
  {
    id: 57,
    set: 7,
    subject: "Chemistry",
    question: "Glucose and Fructose are examples of:",
    options: [
      "Functional isomers",
      "Chain isomers",
      "Position isomers",
      "Optical isomers"
    ],
    answer: 0,
    solution: "Both share the formula $\\mathrm{C_6H_{12}O_6}$. Glucose is an aldohexose (contains an aldehyde) while fructose is a ketohexose (contains a ketone), making them functional isomers."
  },
  {
    id: 58,
    set: 7,
    subject: "Chemistry",
    question: "The depletion of the ozone layer is primarily caused by:",
    options: [
      "$\\mathrm{CO_2}$",
      "$\\mathrm{SO_2}$",
      "Chlorofluorocarbons (CFCs)",
      "Methane"
    ],
    answer: 2,
    solution: "Chlorofluorocarbons (CFCs) release chlorine free radicals under stratospheric UV radiation, catalytically destroying ozone molecules."
  },
  {
    id: 59,
    set: 7,
    subject: "Chemistry",
    question: "Aspirin is a common name for:",
    options: [
      "Salicylic acid",
      "Acetylsalicylic acid",
      "Methyl salicylate",
      "Phenol"
    ],
    answer: 1,
    solution: "Aspirin is the pharmaceutical name for acetylsalicylic acid ($\\mathrm{CH_3COOC_6H_4COOH}$), synthesized from salicylic acid and acetic anhydride."
  },
  {
    id: 60,
    set: 7,
    subject: "Chemistry",
    question: "Which metal is present in Vitamin B12?",
    options: ["Iron", "Magnesium", "Cobalt", "Zinc"],
    answer: 2,
    solution: "Vitamin $\\mathrm{B_{12}}$ (cyanocobalamin) is an organometallic coordination complex containing a cobalt ($\\mathrm{Co}$) ion held inside a corrin ring."
  },

  // ==========================================================================
  // PART III: ENGLISH (Questions 61 - 90)
  // ==========================================================================
  // Reading Comprehension (Q1 to Q5 / Global IDs 61-65)
  {
    id: 61,
    set: 7,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The invention of the printing press by Johannes Gutenberg in the 15th century revolutionized the spread of information. Before this, books were painstakingly copied by hand, making them rare and expensive. Gutenberg's movable type allowed for mass production, drastically reducing the cost of books and making them accessible to a broader public. This shift played a crucial role in the Renaissance and the Scientific Revolution, as ideas could now cross borders faster than ever before. However, it also alarmed authorities who feared the uncontrolled spread of dissenting ideas.",
    question: "According to the passage, what made books rare before Gutenberg's invention?",
    options: [
      "They were banned by the government.",
      "They were painstakingly copied by hand.",
      "People did not know how to read.",
      "The materials used were extremely fragile."
    ],
    answer: 1,
    solution: "The text explicitly states: 'Before this, books were painstakingly copied by hand, making them rare and expensive.'"
  },
  {
    id: 62,
    set: 7,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The invention of the printing press by Johannes Gutenberg in the 15th century revolutionized the spread of information. Before this, books were painstakingly copied by hand, making them rare and expensive. Gutenberg's movable type allowed for mass production, drastically reducing the cost of books and making them accessible to a broader public. This shift played a crucial role in the Renaissance and the Scientific Revolution, as ideas could now cross borders faster than ever before. However, it also alarmed authorities who feared the uncontrolled spread of dissenting ideas.",
    question: "The printing press contributed significantly to which of the following historical periods?",
    options: [
      "The Dark Ages",
      "The Industrial Revolution",
      "The Renaissance",
      "The Fall of the Roman Empire"
    ],
    answer: 2,
    solution: "The passage states that Gutenberg's invention played a crucial role in the Renaissance and the Scientific Revolution."
  },
  {
    id: 63,
    set: 7,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The invention of the printing press by Johannes Gutenberg in the 15th century revolutionized the spread of information. Before this, books were painstakingly copied by hand, making them rare and expensive. Gutenberg's movable type allowed for mass production, drastically reducing the cost of books and making them accessible to a broader public. This shift played a crucial role in the Renaissance and the Scientific Revolution, as ideas could now cross borders faster than ever before. However, it also alarmed authorities who feared the uncontrolled spread of dissenting ideas.",
    question: "Why were authorities alarmed by the printing press?",
    options: [
      "It used dangerous chemicals.",
      "It caused mass unemployment among scribes.",
      "It threatened their religious beliefs.",
      "They feared the uncontrolled spread of dissenting ideas."
    ],
    answer: 3,
    solution: "The passage notes that authorities were alarmed because they feared the uncontrolled spread of dissenting ideas."
  },
  {
    id: 64,
    set: 7,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The invention of the printing press by Johannes Gutenberg in the 15th century revolutionized the spread of information. Before this, books were painstakingly copied by hand, making them rare and expensive. Gutenberg's movable type allowed for mass production, drastically reducing the cost of books and making them accessible to a broader public. This shift played a crucial role in the Renaissance and the Scientific Revolution, as ideas could now cross borders faster than ever before. However, it also alarmed authorities who feared the uncontrolled spread of dissenting ideas.",
    question: "The word 'revolutionized' in the passage is closest in meaning to:",
    options: ["Destroyed", "Maintained", "Transformed", "Prevented"],
    answer: 2,
    solution: "To revolutionize something means to change it radically or fundamentally; hence, transformed."
  },
  {
    id: 65,
    set: 7,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The invention of the printing press by Johannes Gutenberg in the 15th century revolutionized the spread of information. Before this, books were painstakingly copied by hand, making them rare and expensive. Gutenberg's movable type allowed for mass production, drastically reducing the cost of books and making them accessible to a broader public. This shift played a crucial role in the Renaissance and the Scientific Revolution, as ideas could now cross borders faster than ever before. However, it also alarmed authorities who feared the uncontrolled spread of dissenting ideas.",
    question: "What is the primary focus of this passage?",
    options: [
      "A biography of Johannes Gutenberg",
      "The process of manual book copying",
      "The impact of the printing press on society",
      "The censorship of books by authorities"
    ],
    answer: 2,
    solution: "The passage concentrates on how Gutenberg's movable type printing press fundamentally transformed the availability of knowledge, society, and ideas."
  },

  // Vocabulary: Synonyms (Q6 to Q10 / Global IDs 66-70)
  {
    id: 66,
    set: 7,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "Choose the correct synonym for 'CANDID':",
    options: ["Deceptive", "Frank", "Confused", "Secretive"],
    answer: 1,
    solution: "Candid means straightforward, open, and sincere, which is synonymous with Frank."
  },
  {
    id: 67,
    set: 7,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "Choose the correct synonym for 'OBSOLETE':",
    options: ["Modern", "Outdated", "Powerful", "Efficient"],
    answer: 1,
    solution: "Obsolete refers to something no longer in use or replaced by newer items, meaning Outdated."
  },
  {
    id: 68,
    set: 7,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "Choose the correct synonym for 'MITIGATE':",
    options: ["Aggravate", "Relieve", "Ignore", "Confuse"],
    answer: 1,
    solution: "To mitigate means to alleviate, lessen, or reduce the severity of something, matching Relieve."
  },
  {
    id: 69,
    set: 7,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "Choose the correct synonym for 'METICULOUS':",
    options: ["Careless", "Sloppy", "Careful", "Hasty"],
    answer: 2,
    solution: "Meticulous describes paying great attention to detail, identical in meaning to Careful."
  },
  {
    id: 70,
    set: 7,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "Choose the correct synonym for 'VIGILANT':",
    options: ["Sleepy", "Watchful", "Careless", "Ignorant"],
    answer: 1,
    solution: "Vigilant means being alert and carefully watchful for possible danger or difficulty."
  },

  // Vocabulary: Antonyms (Q11 to Q15 / Global IDs 71-75)
  {
    id: 71,
    set: 7,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "Choose the correct antonym for 'ARROGANT':",
    options: ["Proud", "Humble", "Bold", "Aggressive"],
    answer: 1,
    solution: "Arrogant implies an overbearing sense of pride; its opposite is Humble."
  },
  {
    id: 72,
    set: 7,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "Choose the correct antonym for 'ANCIENT':",
    options: ["Old", "Modern", "Historic", "Primitive"],
    answer: 1,
    solution: "Ancient means belonging to times long past; its direct antonym is Modern."
  },
  {
    id: 73,
    set: 7,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "Choose the correct antonym for 'DILIGENT':",
    options: ["Hardworking", "Lazy", "Active", "Focused"],
    answer: 1,
    solution: "Diligent describes conscientious and hard-working effort; its direct antonym is Lazy."
  },
  {
    id: 74,
    set: 7,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "Choose the correct antonym for 'ABUNDANT':",
    options: ["Plentiful", "Scarce", "Rich", "Overflowing"],
    answer: 1,
    solution: "Abundant means available in large quantities; its antonym is Scarce."
  },
  {
    id: 75,
    set: 7,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "Choose the correct antonym for 'OPTIMISTIC':",
    options: ["Positive", "Hopeful", "Pessimistic", "Cheerful"],
    answer: 2,
    solution: "Optimistic means expecting good outcomes; its direct opposite is Pessimistic."
  },

  // Grammar & Prepositions (Q16 to Q20 / Global IDs 76-80)
  {
    id: 76,
    set: 7,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "He is very good ________ mathematics.",
    options: ["in", "at", "with", "about"],
    answer: 1,
    solution: "Proficiency in a specific discipline or skill standardly takes the preposition 'at' ('good at mathematics')."
  },
  {
    id: 77,
    set: 7,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "I prefer coffee ________ tea.",
    options: ["than", "to", "over", "from"],
    answer: 1,
    solution: "The comparative verb 'prefer' takes the preposition 'to' ('prefer X to Y')."
  },
  {
    id: 78,
    set: 7,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "She was accused ________ stealing the money.",
    options: ["for", "with", "of", "about"],
    answer: 2,
    solution: "The verb 'accuse' requires the preposition 'of' ('accused of a crime')."
  },
  {
    id: 79,
    set: 7,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "The cat jumped ________ the table.",
    options: ["upon", "in", "over", "at"],
    answer: 0,
    solution: "The preposition 'upon' denotes dynamic motion leading onto a higher resting surface."
  },
  {
    id: 80,
    set: 7,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "We have been living here ________ 2010.",
    options: ["for", "since", "from", "in"],
    answer: 1,
    solution: "The preposition 'since' is required with a specific starting calendar year in present perfect continuous tenses."
  },

  // Active/Passive & Direct/Indirect (Q21 to Q27 / Global IDs 81-87)
  {
    id: 81,
    set: 7,
    subject: "English",
    section: "Voice & Speech Transformation",
    question: "Select the correct passive form: 'They are building a new hospital.'",
    options: [
      "A new hospital is built by them.",
      "A new hospital is being built by them.",
      "A new hospital has been built by them.",
      "A new hospital was being built by them."
    ],
    answer: 1,
    solution: "Present continuous active (is building) shifts to passive as 'is being + past participle' (is being built)."
  },
  {
    id: 82,
    set: 7,
    subject: "English",
    section: "Voice & Speech Transformation",
    question: "Select the correct passive form: 'Shakespeare wrote Hamlet.'",
    options: [
      "Hamlet was written by Shakespeare.",
      "Hamlet is written by Shakespeare.",
      "Hamlet had been written by Shakespeare.",
      "Hamlet has been written by Shakespeare."
    ],
    answer: 0,
    solution: "Simple past active (wrote) converts into passive as 'was written'."
  },
  {
    id: 83,
    set: 7,
    subject: "English",
    section: "Voice & Speech Transformation",
    question: "Select the correct active form: 'The car was repaired by the mechanic.'",
    options: [
      "The mechanic repairs the car.",
      "The mechanic has repaired the car.",
      "The mechanic repaired the car.",
      "The mechanic had repaired the car."
    ],
    answer: 2,
    solution: "The passive past tense 'was repaired' reverts to the simple past active 'repaired'."
  },
  {
    id: 84,
    set: 7,
    subject: "English",
    section: "Voice & Speech Transformation",
    question: "Select the correct passive form: 'Close the door.'",
    options: [
      "The door is closed.",
      "Let the door be closed.",
      "The door was closed.",
      "You are ordered to closed the door."
    ],
    answer: 1,
    solution: "Imperative orders convert into passive using 'Let + object + be + past participle' ('Let the door be closed')."
  },
  {
    id: 85,
    set: 7,
    subject: "English",
    section: "Voice & Speech Transformation",
    question: "Select the correct indirect speech: He said, 'I am going to the market.'",
    options: [
      "He said that he is going to the market.",
      "He said that he was going to the market.",
      "He says that he was going to the market.",
      "He said that I was going to the market."
    ],
    answer: 1,
    solution: "With a past reporting verb, the first-person present continuous ('am going') shifts to past continuous ('was going')."
  },
  {
    id: 86,
    set: 7,
    subject: "English",
    section: "Voice & Speech Transformation",
    question: "Select the correct indirect speech: She said to me, 'Do you like tea?'",
    options: [
      "She asked me if I liked tea.",
      "She told me if I like tea.",
      "She asked me that do I like tea.",
      "She asked me if I like tea."
    ],
    answer: 0,
    solution: "Yes/no questions use 'asked + if' with assertive word order and past-tense shift ('if I liked tea')."
  },
  {
    id: 87,
    set: 7,
    subject: "English",
    section: "Voice & Speech Transformation",
    question: "Select the correct indirect speech: 'Please help me,' the beggar said to him.",
    options: [
      "The beggar told him to please help him.",
      "The beggar ordered him to help him.",
      "The beggar requested him to help him.",
      "The beggar asked him that he should help him."
    ],
    answer: 2,
    solution: "Polite requests using 'Please' convert to indirect speech using 'requested + object + to-infinitive'."
  },

  // Spelling & Vocabulary (Q28 to Q30 / Global IDs 88-90)
  {
    id: 88,
    set: 7,
    subject: "English",
    section: "Spelling & Usage",
    question: "Choose the correctly spelt word:",
    options: ["Neccessary", "Necessary", "Necesary", "Neccesary"],
    answer: 1,
    solution: "The correct English spelling is Necessary (single 'c', double 's')."
  },
  {
    id: 89,
    set: 7,
    subject: "English",
    section: "Spelling & Usage",
    question: "Choose the correctly spelt word:",
    options: ["Embarrass", "Embaras", "Embaress", "Embarass"],
    answer: 0,
    solution: "The correct English spelling is Embarrass (double 'r', double 's')."
  },
  {
    id: 90,
    set: 7,
    subject: "English",
    section: "Spelling & Usage",
    question: "Choose the most appropriate word to fill in the blank: The sudden noise ________ the sleeping baby.",
    options: ["amazed", "startled", "amused", "excited"],
    answer: 1,
    solution: "To startle means to cause a sudden shock or alarm, describing an infant awakened abruptly by a loud noise."
  }
];