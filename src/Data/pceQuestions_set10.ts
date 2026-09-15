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
    set: 10,
    subject: "Physics",
    question: "The number of significant figures in $0.00520$ is:",
    options: ["2", "3", "4", "5"],
    answer: 1,
    solution: "Leading zeros serve only as place holders and are non-significant. Trailing zeros after a decimal point following non-zero digits are significant. Thus, 5, 2, and 0 give 3 significant figures."
  },
  {
    id: 2,
    set: 10,
    subject: "Physics",
    question: "Two equal forces $F$ have a resultant also equal to $F$. The angle between them is:",
    options: ["$60^\\circ$", "$90^\\circ$", "$120^\\circ$", "$180^\\circ$"],
    answer: 2,
    solution: "Using $R^2 = A^2 + B^2 + 2AB\\cos\\theta$: $F^2 = 2F^2(1 + \\cos\\theta) \\implies 1 + \\cos\\theta = 1/2 \\implies \\cos\\theta = -1/2 \\implies \\theta = 120^\\circ$."
  },
  {
    id: 3,
    set: 10,
    subject: "Physics",
    question: "The velocity of a particle is $v = 4t^2 + 2t$. Its acceleration at $t = 1\\text{ s}$ is:",
    options: ["$10\\text{ unit}$", "$8\\text{ unit}$", "$6\\text{ unit}$", "$4\\text{ unit}$"],
    answer: 0,
    solution: "Acceleration is $a = \\dfrac{dv}{dt} = 8t + 2$. At $t = 1\\text{ s}$, $a(1) = 8(1) + 2 = 10\\text{ units}$."
  },
  {
    id: 4,
    set: 10,
    subject: "Physics",
    question: "Two projectiles are fired at angles of $30^\\circ$ and $60^\\circ$ with the same initial speed. The ratio of their maximum heights is:",
    options: ["$1 : 1$", "$1 : 3$", "$3 : 1$", "$1 : \\sqrt{3}$"],
    answer: 1,
    solution: "Maximum height $H \\propto \\sin^2\\theta$. Thus, $\\dfrac{H_1}{H_2} = \\dfrac{\\sin^2 30^\\circ}{\\sin^2 60^\\circ} = \\dfrac{(1/2)^2}{(\\sqrt{3}/2)^2} = \\dfrac{1/4}{3/4} = 1 : 3$."
  },
  {
    id: 5,
    set: 10,
    subject: "Physics",
    question: "A machine gun fires $10\\text{ bullets per second}$, each of mass $10\\text{ g}$, at a speed of $500\\text{ m/s}$. The force required to hold the gun is:",
    options: ["$50\\text{ N}$", "$500\\text{ N}$", "$5\\text{ N}$", "$25\\text{ N}$"],
    answer: 0,
    solution: "Force equals the rate of momentum ejected: $F = n \\cdot m \\cdot v = 10 \\times 0.01\\text{ kg} \\times 500\\text{ m/s} = 50\\text{ N}$."
  },
  {
    id: 6,
    set: 10,
    subject: "Physics",
    question: "A block slides down a rough inclined plane of angle $\\theta$ with constant velocity. The coefficient of kinetic friction is:",
    options: ["$\\sin\\theta$", "$\\cos\\theta$", "$\\tan\\theta$", "$\\cot\\theta$"],
    answer: 2,
    solution: "At uniform velocity, acceleration is zero. Balancing forces along and normal to the incline gives $mg\\sin\\theta = f_k = \\mu_k mg\\cos\\theta \\implies \\mu_k = \\tan\\theta$."
  },
  {
    id: 7,
    set: 10,
    subject: "Physics",
    question: "The power of a pump which can lift $M\\text{ kg}$ of water in $t\\text{ seconds}$ to a height $h$ is:",
    options: ["$Mght$", "$Mgh/t$", "$Mg/ht$", "$Mh/gt$"],
    answer: 1,
    solution: "Work done against gravity is $W = Mgh$. Power is the time rate of doing work: $P = \\dfrac{W}{t} = \\dfrac{Mgh}{t}$."
  },
  {
    id: 8,
    set: 10,
    subject: "Physics",
    question: "The angular velocity of the minute hand of a clock is:",
    options: ["$\\pi/30\\text{ rad/s}$", "$\\pi/60\\text{ rad/s}$", "$\\pi/1800\\text{ rad/s}$", "$\\pi/3600\\text{ rad/s}$"],
    answer: 2,
    solution: "The minute hand completes $2\\pi\\text{ radians}$ in $60\\text{ minutes} = 3600\\text{ seconds}$: $\\omega = \\dfrac{2\\pi}{3600} = \\dfrac{\\pi}{1800}\\text{ rad/s}$."
  },
  {
    id: 9,
    set: 10,
    subject: "Physics",
    question: "A solid cylinder and a hollow cylinder of the same mass and radius roll down an incline. Which reaches the bottom first?",
    options: [
      "Solid cylinder",
      "Hollow cylinder",
      "Both together",
      "Depends on the material"
    ],
    answer: 0,
    solution: "Rolling acceleration is $a = \\dfrac{g\\sin\\theta}{1 + I/(mR^2)}$. For a solid cylinder, $I/(mR^2) = 0.5$, whereas for a hollow cylinder it is $1.0$. The solid cylinder has higher acceleration and reaches the base first."
  },
  {
    id: 10,
    set: 10,
    subject: "Physics",
    question: "The bulk modulus of a perfectly rigid body is:",
    options: ["Zero", "1", "Infinity", "-1"],
    answer: 2,
    solution: "A perfectly rigid body undergoes zero change in volume ($\\Delta V = 0$) under stress. Thus, bulk modulus $K = -\\dfrac{\\Delta P}{\\Delta V / V} \\to \\infty$."
  },
  {
    id: 11,
    set: 10,
    subject: "Physics",
    question: "A piece of ice is floating in a glass of water. When the ice melts completely, the water level will:",
    options: ["Rise", "Fall", "Remain the same", "Fluctuate"],
    answer: 2,
    solution: "Floating ice displaces a water volume equal to its own mass: $V_{\\text{disp}} = m_{\\text{ice}} / \\rho_w$. Upon melting, its mass converts into an identical volume of water, keeping the level unchanged."
  },
  {
    id: 12,
    set: 10,
    subject: "Physics",
    question: "Bernoulli's principle is a consequence of the conservation of:",
    options: ["Mass", "Momentum", "Angular momentum", "Energy"],
    answer: 3,
    solution: "Bernoulli's equation represents the work-energy theorem for steady streamline fluid flow, directly expressing the conservation of mechanical energy."
  },
  {
    id: 13,
    set: 10,
    subject: "Physics",
    question: "At what temperature do the Celsius and Fahrenheit scales read the same value?",
    options: ["$40^\\circ$", "$-40^\\circ$", "$0^\\circ$", "$100^\\circ$"],
    answer: 1,
    solution: "Setting $C = F = x$ in $\\dfrac{C}{5} = \\dfrac{F - 32}{9}$ gives $\\dfrac{x}{5} = \\dfrac{x - 32}{9} \\implies 9x = 5x - 160 \\implies 4x = -160 \\implies x = -40^\\circ$."
  },
  {
    id: 14,
    set: 10,
    subject: "Physics",
    question: "The relation between the coefficients of linear ($\\alpha$), area ($\\beta$), and volume ($\\gamma$) expansion is:",
    options: [
      "$\\alpha = \\beta = \\gamma$",
      "$\\alpha = 2\\beta = 3\\gamma$",
      "$\\alpha = \\beta/2 = \\gamma/3$",
      "$3\\alpha = 2\\beta = \\gamma$"
    ],
    answer: 2,
    solution: "For isotropic materials, $\\beta = 2\\alpha$ and $\\gamma = 3\\alpha$, which yields the proportion $\\alpha = \\dfrac{\\beta}{2} = \\dfrac{\\gamma}{3}$."
  },
  {
    id: 15,
    set: 10,
    subject: "Physics",
    question: "In an isothermal expansion of an ideal gas, the change in internal energy is:",
    options: ["Positive", "Negative", "Zero", "Infinite"],
    answer: 2,
    solution: "Internal energy of an ideal gas depends solely on temperature: $\\Delta U = n C_v \\Delta T$. Since temperature is constant ($\\Delta T = 0$), $\\Delta U = 0$."
  },
  {
    id: 16,
    set: 10,
    subject: "Physics",
    question: "Wien's displacement law expresses the relation between:",
    options: [
      "Wavelength and temperature",
      "Energy and temperature",
      "Pressure and volume",
      "Volume and temperature"
    ],
    answer: 0,
    solution: "Wien's law states that the peak emission wavelength is inversely proportional to absolute temperature: $\\lambda_{\\max} T = b$."
  },
  {
    id: 17,
    set: 10,
    subject: "Physics",
    question: "The power of a plane glass plate is:",
    options: ["Positive", "Negative", "Zero", "Infinity"],
    answer: 2,
    solution: "A plane glass plate has infinite radii of curvature and infinite focal length ($f = \\infty$). Its optical power is $P = 1/f = 1/\\infty = 0\\text{ D}$."
  },
  {
    id: 18,
    set: 10,
    subject: "Physics",
    question: "When a monochromatic light ray enters a denser medium from a rarer medium, which of its properties remains completely unchanged?",
    options: ["Velocity", "Wavelength", "Frequency", "Intensity"],
    answer: 2,
    solution: "Frequency is an intrinsic characteristic of the light source and remains invariant when passing between media."
  },
  {
    id: 19,
    set: 10,
    subject: "Physics",
    question: "Hypermetropia (long-sightedness) is corrected by using a:",
    options: ["Concave lens", "Convex lens", "Cylindrical lens", "Bifocal lens"],
    answer: 1,
    solution: "Hypermetropia causes incoming light rays to focus behind the retina; a converging (convex) lens provides the needed additional convergence to bring the focus onto the retina."
  },
  {
    id: 20,
    set: 10,
    subject: "Physics",
    question: "In Young's Double Slit Experiment, the condition for constructive interference (path difference) is:",
    options: ["$n\\lambda$", "$(n + 0.5)\\lambda$", "$(2n - 1)\\lambda/2$", "$\\text{Zero only}$"],
    answer: 0,
    solution: "Constructive interference occurs when waves arrive in phase, requiring an integer path difference: $\\Delta x = n\\lambda$ ($n = 0, 1, 2, \\dots$)."
  },
  {
    id: 21,
    set: 10,
    subject: "Physics",
    question: "A tuning fork has a frequency of $256\\text{ Hz}$. If the velocity of sound in air is $330\\text{ m/s}$, the wavelength is:",
    options: ["$0.77\\text{ m}$", "$1.29\\text{ m}$", "$2.56\\text{ m}$", "$3.30\\text{ m}$"],
    answer: 1,
    solution: "Wavelength is $\\lambda = \\dfrac{v}{f} = \\dfrac{330\\text{ m/s}}{256\\text{ Hz}} \\approx 1.289\\text{ m} \\approx 1.29\\text{ m}$."
  },
  {
    id: 22,
    set: 10,
    subject: "Physics",
    question: "Two $2\\ \\Omega$ resistors in parallel are connected in series with a $3\\ \\Omega$ resistor. The total resistance is:",
    options: ["$4\\ \\Omega$", "$5\\ \\Omega$", "$7\\ \\Omega$", "$1\\ \\Omega$"],
    answer: 0,
    solution: "Parallel combination: $R_p = (2 \\times 2) / (2 + 2) = 1\\ \\Omega$. Total series resistance: $R = 1 + 3 = 4\\ \\Omega$."
  },
  {
    id: 23,
    set: 10,
    subject: "Physics",
    question: "The Peltier effect is the exact reverse of the:",
    options: ["Joule effect", "Seebeck effect", "Thomson effect", "Photoelectric effect"],
    answer: 1,
    solution: "In the Seebeck effect, temperature differences create an electric voltage; in the Peltier effect, driving an electric current absorbs or liberates heat across junctions, making it the reverse."
  },
  {
    id: 24,
    set: 10,
    subject: "Physics",
    question: "The magnetic field at the center of a circular loop is $B$. If the radius is doubled keeping the current constant, the new field is:",
    options: ["$2B$", "$4B$", "$B/2$", "$B/4$"],
    answer: 2,
    solution: "At the center of a loop, $B = \\dfrac{\\mu_0 I}{2R} \\propto \\dfrac{1}{R}$. Doubling the radius halves the magnetic field to $B/2$."
  },
  {
    id: 25,
    set: 10,
    subject: "Physics",
    question: "The electric field inside a hollow charged spherical conductor is:",
    options: [
      "Zero",
      "Constant and non-zero",
      "Proportional to distance from center",
      "Inversely proportional to radius"
    ],
    answer: 0,
    solution: "Charges distribute exclusively across the outer surface of a conductor. By Gauss's Law, enclosing zero charge implies $E = 0$ everywhere inside."
  },
  {
    id: 26,
    set: 10,
    subject: "Physics",
    question: "Lenz's law is used to find the:",
    options: [
      "Magnitude of induced emf",
      "Direction of induced current",
      "Resistance of a coil",
      "Magnetic flux"
    ],
    answer: 1,
    solution: "Lenz's law specifies that the polarity of induced emf opposes the flux change causing it, providing the direction of induced current."
  },
  {
    id: 27,
    set: 10,
    subject: "Physics",
    question: "Which series of the hydrogen spectrum lies entirely in the visible region?",
    options: ["Lyman", "Balmer", "Paschen", "Brackett"],
    answer: 1,
    solution: "The Balmer series transitions to $n_1 = 2$ emit photons in the visible light spectrum."
  },
  {
    id: 28,
    set: 10,
    subject: "Physics",
    question: "The photoelectric work function of a metal depends strictly upon the:",
    options: [
      "Frequency of incident light",
      "Intensity of incident light",
      "Nature of the metal surface",
      "Time of illumination"
    ],
    answer: 2,
    solution: "The work function $\\Phi_0 = h\\nu_0$ is an intrinsic physical constant determined exclusively by the chemical nature and surface purity of the metal."
  },
  {
    id: 29,
    set: 10,
    subject: "Physics",
    question: "In a p-type semiconductor, the majority charge carriers are:",
    options: ["Electrons", "Holes", "Protons", "Neutrons"],
    answer: 1,
    solution: "Doping tetravalent semiconductors with trivalent acceptor atoms creates excess holes, making holes the majority charge carriers."
  },
  {
    id: 30,
    set: 10,
    subject: "Physics",
    question: "An alpha particle is essentially a:",
    options: [
      "Hydrogen nucleus",
      "Helium nucleus",
      "Fast moving electron",
      "High energy photon"
    ],
    answer: 1,
    solution: "An alpha particle consists of 2 protons and 2 neutrons ($^4_2\\mathrm{He}^{2+}$), identical to a doubly ionized helium nucleus."
  },

  // ==========================================================================
  // PART II: CHEMISTRY (Questions 31 - 60)
  // ==========================================================================
  {
    id: 31,
    set: 10,
    subject: "Chemistry",
    question: "The shape of a $\\mathrm{BF_3}$ molecule according to VSEPR theory is:",
    options: ["Linear", "Trigonal planar", "Tetrahedral", "Pyramidal"],
    answer: 1,
    solution: "Boron in $\\mathrm{BF_3}$ forms 3 bonding pairs with zero lone pairs ($sp^2$ hybridized), creating a symmetric trigonal planar geometry ($120^\\circ$)."
  },
  {
    id: 32,
    set: 10,
    subject: "Chemistry",
    question: "What is the oxidation state of Chromium ($\\mathrm{Cr}$) in Potassium dichromate ($\\mathrm{K_2Cr_2O_7}$)?",
    options: ["$+2$", "$+3$", "$+6$", "$+7$"],
    answer: 2,
    solution: "In $\\mathrm{K_2Cr_2O_7}$: $2(+1) + 2x + 7(-2) = 0 \\implies 2x = 12 \\implies x = +6$."
  },
  {
    id: 33,
    set: 10,
    subject: "Chemistry",
    question: "The high boiling point and high surface tension of water are primarily due to:",
    options: [
      "Covalent bonding",
      "Hydrogen bonding",
      "Ionic bonding",
      "Coordinate bonding"
    ],
    answer: 1,
    solution: "Intermolecular hydrogen bonding between water molecules generates an extensive network of cohesive attractions, leading to anomalously high boiling point and surface tension."
  },
  {
    id: 34,
    set: 10,
    subject: "Chemistry",
    question: "The anti-Markovnikov addition of $\\mathrm{HBr}$ to an unsymmetrical alkene requires the presence of:",
    options: [
      "A strong acid",
      "A strong base",
      "A peroxide",
      "A metallic catalyst"
    ],
    answer: 2,
    solution: "Peroxides initiate a free-radical chain reaction (the Kharasch effect) where bromine radicals add regioselectively in an anti-Markovnikov manner."
  },
  {
    id: 35,
    set: 10,
    subject: "Chemistry",
    question: "A mixture of two completely miscible liquids with significantly different boiling points is best separated by:",
    options: [
      "Simple filtration",
      "Fractional crystallization",
      "Fractional distillation",
      "Sublimation"
    ],
    answer: 2,
    solution: "Miscible liquids with different boiling points are separated through distillation techniques based on the differing volatilities of the components."
  },
  {
    id: 36,
    set: 10,
    subject: "Chemistry",
    question: "The IUPAC name for $\\mathrm{CH_3-CH_2-CHO}$ is:",
    options: ["Propanol", "Propanone", "Propanal", "Propanoic acid"],
    answer: 2,
    solution: "A three-carbon saturated aliphatic chain with a terminal formyl ($-CHO$) group is systematically named propanal."
  },
  {
    id: 37,
    set: 10,
    subject: "Chemistry",
    question: "Which of the following amines will react with Hinsberg's reagent to form a product soluble in alkali?",
    options: [
      "Primary amine",
      "Secondary amine",
      "Tertiary amine",
      "Quaternary ammonium salt"
    ],
    answer: 0,
    solution: "Primary amines form $N$-alkylbenzenesulfonamides retaining an acidic hydrogen attached to nitrogen, which dissolves readily in aqueous alkali."
  },
  {
    id: 38,
    set: 10,
    subject: "Chemistry",
    question: "The mild oxidation of a primary alcohol generally yields an:",
    options: ["Ether", "Alkane", "Aldehyde", "Ketone"],
    answer: 2,
    solution: "Controlled oxidation of primary alcohols with mild reagents like PCC converts the terminal $-CH_2OH$ group into an aldehyde ($-CHO$)."
  },
  {
    id: 39,
    set: 10,
    subject: "Chemistry",
    question: "In electrophilic aromatic substitution, which of the following groups is ortho-para directing but ring-deactivating?",
    options: ["$-\\mathrm{CH_3}$", "$-\\mathrm{OH}$", "$-\\mathrm{Cl}$", "$-\\mathrm{NO_2}$"],
    answer: 2,
    solution: "Halogens (such as $-Cl$) withdraw electron density by induction ($-I > +R$), deactivating the ring, while resonance stabilization favors attack at the ortho and para positions."
  },
  {
    id: 40,
    set: 10,
    subject: "Chemistry",
    question: "In the Hall-Héroult process for aluminum extraction, cryolite is added to:",
    options: [
      "Act as a reducing agent",
      "Lower the melting point of the alumina",
      "Remove impurities as slag",
      "Increase the boiling point"
    ],
    answer: 1,
    solution: "Adding cryolite ($\\mathrm{Na_3AlF_6}$) lowers the melting point of alumina from $\\approx 2050^\\circ\\mathrm{C}$ to $\\approx 950^\\circ\\mathrm{C}$ and improves electrical conductivity."
  },
  {
    id: 41,
    set: 10,
    subject: "Chemistry",
    question: "Zinc displaces copper from a copper sulfate solution because Zinc is:",
    options: [
      "Less reactive than copper",
      "Higher in the electrochemical series (more electropositive)",
      "A transition metal",
      "Lighter than copper"
    ],
    answer: 1,
    solution: "Zinc has a more negative reduction potential ($E^\\circ = -0.76\\text{ V}$) than copper ($E^\\circ = +0.34\\text{ V}$), meaning it is higher in the electrochemical series and displaces copper."
  },
  {
    id: 42,
    set: 10,
    subject: "Chemistry",
    question: "Ammonia gas ($\\mathrm{NH_3}$) cannot be dried using concentrated $\\mathrm{H_2SO_4}$ because:",
    options: [
      "It acts as a catalyst",
      "It oxidizes ammonia",
      "It reacts to form a salt (Ammonium sulfate)",
      "Ammonia is insoluble in acid"
    ],
    answer: 2,
    solution: "Ammonia is basic and reacts directly with sulfuric acid to form ammonium sulfate salt: $\\mathrm{2NH_3 + H_2SO_4 \\longrightarrow (NH_4)_2SO_4}$."
  },
  {
    id: 43,
    set: 10,
    subject: "Chemistry",
    question: "The reaction of Phosphorus trichloride ($\\mathrm{PCl_3}$) with water yields:",
    options: [
      "$\\mathrm{H_3PO_4}$ and $\\mathrm{HCl}$",
      "$\\mathrm{H_3PO_3}$ and $\\mathrm{HCl}$",
      "$\\mathrm{PH_3}$ and $\\mathrm{HCl}$",
      "$\\mathrm{P_2O_5}$ and $\\mathrm{H_2}$"
    ],
    answer: 1,
    solution: "$\\mathrm{PCl_3}$ hydrolyzes in water to yield phosphorous acid and hydrogen chloride: $\\mathrm{PCl_3 + 3H_2O \\longrightarrow H_3PO_3 + 3HCl}$."
  },
  {
    id: 44,
    set: 10,
    subject: "Chemistry",
    question: "The maximum number of electrons that can be accommodated in a single atomic orbital is:",
    options: ["2", "6", "10", "14"],
    answer: 0,
    solution: "By the Pauli Exclusion Principle, an individual spatial orbital defined by $n, l,$ and $m_l$ can accommodate a maximum of 2 electrons with opposing spins."
  },
  {
    id: 45,
    set: 10,
    subject: "Chemistry",
    question: "The number of unpaired electrons in a Ferrous ion ($\\mathrm{Fe^{2+}},\\, Z = 26$) is:",
    options: ["0", "2", "4", "5"],
    answer: 2,
    solution: "$\\mathrm{Fe^{2+}}$ has configuration $[\\mathrm{Ar}]\\,3d^6$. By Hund's rule, 6 electrons in five $d$-orbitals yield 1 paired orbital and 4 unpaired electrons."
  },
  {
    id: 46,
    set: 10,
    subject: "Chemistry",
    question: "The volume occupied by $1\\text{ mole}$ of any ideal gas at Standard Temperature and Pressure (STP) is:",
    options: ["11.2 Liters", "22.4 Liters", "24.0 Liters", "44.8 Liters"],
    answer: 1,
    solution: "Under standard conditions ($0^\\circ\\mathrm{C}, 1\\text{ atm}$), one mole of an ideal gas occupies approximately $22.4\\text{ Liters}$."
  },
  {
    id: 47,
    set: 10,
    subject: "Chemistry",
    question: "The color of transition metal complex ions is usually due to:",
    options: [
      "Charge transfer transitions",
      "Interstellar transitions",
      "d-d electron transitions",
      "High ionization energy"
    ],
    answer: 2,
    solution: "Ligands split degenerate $d$-orbitals into different energy sets, and visible light absorption during electron promotion between these levels ($d\\text{--}d$ transitions) imparts color."
  },
  {
    id: 48,
    set: 10,
    subject: "Chemistry",
    question: "In the reaction $\\mathrm{Zn}(s) + \\mathrm{Cu^{2+}}(aq) \\longrightarrow \\mathrm{Zn^{2+}}(aq) + \\mathrm{Cu}(s)$, the reducing agent is:",
    options: ["$\\mathrm{Zn}(s)$", "$\\mathrm{Cu^{2+}}(aq)$", "$\\mathrm{Zn^{2+}}(aq)$", "$\\mathrm{Cu}(s)$"],
    answer: 0,
    solution: "Zinc loses electrons ($0 \\to +2$) and undergoes oxidation, reducing copper(II) ions and thereby serving as the reducing agent."
  },
  {
    id: 49,
    set: 10,
    subject: "Chemistry",
    question: "An $\\mathrm{S_N2}$ reaction at an asymmetric carbon generally proceeds with:",
    options: [
      "Retention of configuration",
      "Inversion of configuration",
      "Racemization",
      "Formation of a carbocation"
    ],
    answer: 1,
    solution: "$\\mathrm{S_N2}$ reactions proceed via concerted backside nucleophilic attack, resulting in complete Walden inversion of stereochemical configuration."
  },
  {
    id: 50,
    set: 10,
    subject: "Chemistry",
    question: "The conjugate base of Sulfuric acid ($\\mathrm{H_2SO_4}$) is:",
    options: ["$\\mathrm{SO_4^{2-}}$", "$\\mathrm{HSO_4^-}$", "$\\mathrm{H_3SO_4^+}$", "$\\mathrm{SO_3}$"],
    answer: 1,
    solution: "Removing a single proton from $\\mathrm{H_2SO_4}$ yields its conjugate base, the hydrogen sulfate ion ($\\mathrm{HSO_4^-}$)."
  },
  {
    id: 51,
    set: 10,
    subject: "Chemistry",
    question: "Which of the following hydrogen halides is the strongest acid in an aqueous solution?",
    options: ["$\\mathrm{HF}$", "$\\mathrm{HCl}$", "$\\mathrm{HBr}$", "$\\mathrm{HI}$"],
    answer: 3,
    solution: "Down Group 17, bond length increases and $\\mathrm{H-X}$ bond dissociation enthalpy decreases; $\\mathrm{HI}$ has the weakest bond and dissociates most readily in water."
  },
  {
    id: 52,
    set: 10,
    subject: "Chemistry",
    question: "Which of the following is a known allotrope of carbon?",
    options: ["Bauxite", "Fullerene", "Galena", "Corundum"],
    answer: 1,
    solution: "Fullerenes (such as $\\mathrm{C_{60}}$) are closed-cage allotropic molecular frameworks of elemental carbon."
  },
  {
    id: 53,
    set: 10,
    subject: "Chemistry",
    question: "A solution whose $\\mathrm{pH}$ remains relatively constant when small amounts of acid or base are added is called a:",
    options: [
      "Standard solution",
      "Buffer solution",
      "Saturated solution",
      "Neutral solution"
    ],
    answer: 1,
    solution: "Buffer solutions resist changes in hydronium concentration upon the addition of small amounts of strong acids or bases."
  },
  {
    id: 54,
    set: 10,
    subject: "Chemistry",
    question: "The $\\mathrm{pH}$ of a $10^{-8}\\text{ M}$ aqueous solution of $\\mathrm{HCl}$ is approximately:",
    options: ["$8.0$", "$6.98$", "$7.0$", "$0.8$"],
    answer: 1,
    solution: "Accounting for the auto-ionization of water ($[\mathrm{H^+}]_{\\text{total}} = 10^{-8} + 10^{-7}\\text{ M}$ contribution), $[\mathrm{H^+}] \\approx 1.05 \\times 10^{-7}\\text{ M}$, which gives $\\mathrm{pH} \\approx 6.98$."
  },
  {
    id: 55,
    set: 10,
    subject: "Chemistry",
    question: "The bond order of the Nitrogen ($\\mathrm{N_2}$) molecule is:",
    options: ["1", "2", "3", "0"],
    answer: 2,
    solution: "For the 14-electron $\\mathrm{N_2}$ molecule, bond order is $\\dfrac{N_b - N_a}{2} = \\dfrac{10 - 4}{2} = 3$."
  },
  {
    id: 56,
    set: 10,
    subject: "Chemistry",
    question: "According to VSEPR theory, how many lone pairs of electrons are on the central oxygen atom in water ($\\mathrm{H_2O}$)?",
    options: ["0", "1", "2", "3"],
    answer: 2,
    solution: "Oxygen has 6 valence electrons; two form single bonds with hydrogen, leaving 4 non-bonding electrons organized into 2 lone pairs."
  },
  {
    id: 57,
    set: 10,
    subject: "Chemistry",
    question: "Phenol can be converted directly to benzene by heating it with:",
    options: [
      "Sodium hydroxide",
      "Zinc dust",
      "Concentrated nitric acid",
      "Potassium permanganate"
    ],
    answer: 1,
    solution: "Distilling phenol with metallic zinc dust reduces the phenolic $-OH$ group: $\\mathrm{C_6H_5OH + Zn \\xrightarrow{\\Delta} C_6H_6 + ZnO}$."
  },
  {
    id: 58,
    set: 10,
    subject: "Chemistry",
    question: "The mass of one mole of Carbon dioxide ($\\mathrm{CO_2}$) is:",
    options: ["$12\\text{ g}$", "$28\\text{ g}$", "$32\\text{ g}$", "$44\\text{ g}$"],
    answer: 3,
    solution: "Molar mass of $\\mathrm{CO_2} = 12 + 2(16) = 44\\text{ g/mol}$."
  },
  {
    id: 59,
    set: 10,
    subject: "Chemistry",
    question: "Which isotope of hydrogen contains zero neutrons?",
    options: ["Protium", "Deuterium", "Tritium", "Heavy water"],
    answer: 0,
    solution: "Protium ($^1_1\\mathrm{H}$) has mass number 1 and atomic number 1, giving $N = 1 - 1 = 0$ neutrons."
  },
  {
    id: 60,
    set: 10,
    subject: "Chemistry",
    question: "Which of the following is the simplest naturally occurring amino acid?",
    options: ["Alanine", "Valine", "Glycine", "Leucine"],
    answer: 2,
    solution: "Glycine ($\\mathrm{H_2N-CH_2-COOH}$) has hydrogen as its side chain ($R = \\mathrm{H}$), making it the simplest proteinogenic amino acid."
  },

  // ==========================================================================
  // PART III: ENGLISH (Questions 61 - 90)
  // ==========================================================================
  // Reading Comprehension (Q1 to Q5 / Global IDs 61-65)
  {
    id: 61,
    set: 10,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The advent of digital technology has completely revolutionized the modern workplace. Gone are the days when an employee's physical presence was strictly required from nine to five. With cloud computing, high-speed internet, and collaborative software, remote work has become not just a possibility, but a standard for many global corporations. This shift has drastically reduced commute times, allowing workers to reclaim hours of their day, which often translates to a better work-life balance. However, this new paradigm is not without its flaws. The blurring of lines between home and office can lead to \"always-on\" culture, where employees feel pressured to respond to emails at all hours, ultimately leading to burnout and stress.",
    question: "The main focus of the passage is on:",
    options: [
      "The history of computers in offices.",
      "The benefits and drawbacks of remote work brought by digital technology.",
      "Why employees hate commuting.",
      "How to manage global corporations."
    ],
    answer: 1,
    solution: "The passage presents an overview of how digital tools enabled remote work, assessing both its advantages and its challenges."
  },
  {
    id: 62,
    set: 10,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The advent of digital technology has completely revolutionized the modern workplace. Gone are the days when an employee's physical presence was strictly required from nine to five. With cloud computing, high-speed internet, and collaborative software, remote work has become not just a possibility, but a standard for many global corporations. This shift has drastically reduced commute times, allowing workers to reclaim hours of their day, which often translates to a better work-life balance. However, this new paradigm is not without its flaws. The blurring of lines between home and office can lead to \"always-on\" culture, where employees feel pressured to respond to emails at all hours, ultimately leading to burnout and stress.",
    question: "According to the passage, remote work has become a standard because of:",
    options: [
      "Government mandates.",
      "Employees refusing to go to offices.",
      "Cloud computing, internet, and collaborative software.",
      "The high cost of office rent."
    ],
    answer: 2,
    solution: "The text explains: 'With cloud computing, high-speed internet, and collaborative software, remote work has become not just a possibility, but a standard...'"
  },
  {
    id: 63,
    set: 10,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The advent of digital technology has completely revolutionized the modern workplace. Gone are the days when an employee's physical presence was strictly required from nine to five. With cloud computing, high-speed internet, and collaborative software, remote work has become not just a possibility, but a standard for many global corporations. This shift has drastically reduced commute times, allowing workers to reclaim hours of their day, which often translates to a better work-life balance. However, this new paradigm is not without its flaws. The blurring of lines between home and office can lead to \"always-on\" culture, where employees feel pressured to respond to emails at all hours, ultimately leading to burnout and stress.",
    question: "What is mentioned as a major benefit of the shift to remote work?",
    options: [
      "Higher salaries for all employees.",
      "Reduced commute times leading to better work-life balance.",
      "Free internet provided by companies.",
      "Guaranteed promotions."
    ],
    answer: 1,
    solution: "The passage points out that reduced commute times allow workers to reclaim hours, fostering better work-life balance."
  },
  {
    id: 64,
    set: 10,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The advent of digital technology has completely revolutionized the modern workplace. Gone are the days when an employee's physical presence was strictly required from nine to five. With cloud computing, high-speed internet, and collaborative software, remote work has become not just a possibility, but a standard for many global corporations. This shift has drastically reduced commute times, allowing workers to reclaim hours of their day, which often translates to a better work-life balance. However, this new paradigm is not without its flaws. The blurring of lines between home and office can lead to \"always-on\" culture, where employees feel pressured to respond to emails at all hours, ultimately leading to burnout and stress.",
    question: "What is a significant drawback of the \"always-on\" culture?",
    options: [
      "It requires buying expensive equipment.",
      "It leads to burnout and stress.",
      "It forces employees to travel more.",
      "It decreases internet speed."
    ],
    answer: 1,
    solution: "The text concludes that constant pressure to reply to communications leads to burnout and stress."
  },
  {
    id: 65,
    set: 10,
    subject: "English",
    section: "Reading Comprehension",
    passage: "The advent of digital technology has completely revolutionized the modern workplace. Gone are the days when an employee's physical presence was strictly required from nine to five. With cloud computing, high-speed internet, and collaborative software, remote work has become not just a possibility, but a standard for many global corporations. This shift has drastically reduced commute times, allowing workers to reclaim hours of their day, which often translates to a better work-life balance. However, this new paradigm is not without its flaws. The blurring of lines between home and office can lead to \"always-on\" culture, where employees feel pressured to respond to emails at all hours, ultimately leading to burnout and stress.",
    question: "The phrase \"blurring of lines\" in the passage refers to:",
    options: [
      "Poor vision caused by screen time.",
      "The difficulty in separating work life from personal home life.",
      "Drawing abstract art.",
      "A glitch in collaborative software."
    ],
    answer: 1,
    solution: "The expression refers to the loss of distinct boundaries separating professional responsibilities from personal home life."
  },

  // Vocabulary: Synonyms (Q6 to Q10 / Global IDs 66-70)
  {
    id: 66,
    set: 10,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "ABANDON",
    options: ["Keep", "Forsake", "Cherish", "Build"],
    answer: 1,
    solution: "To abandon means to leave behind or give up completely; synonymous with Forsake."
  },
  {
    id: 67,
    set: 10,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "LUCRATIVE",
    options: ["Unprofitable", "Dangerous", "Profitable", "Hidden"],
    answer: 2,
    solution: "Lucrative describes an activity that produces significant financial gain; synonymous with Profitable."
  },
  {
    id: 68,
    set: 10,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "CANDID",
    options: ["Secretive", "Frank", "Cruel", "Shy"],
    answer: 1,
    solution: "Candid means straightforward, open, and sincere; synonymous with Frank."
  },
  {
    id: 69,
    set: 10,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "DILIGENT",
    options: ["Lazy", "Careless", "Hardworking", "Foolish"],
    answer: 2,
    solution: "Diligent describes conscientious, attentive effort; synonymous with Hardworking."
  },
  {
    id: 70,
    set: 10,
    subject: "English",
    section: "Vocabulary: Synonyms",
    question: "BARREN",
    options: ["Fertile", "Empty", "Wet", "Crowded"],
    answer: 1,
    solution: "Barren denotes an unproductive or desolate state, closely matching Empty."
  },

  // Grammar & Fill-in-the-Blanks (Q11 to Q15 / Global IDs 71-75)
  {
    id: 71,
    set: 10,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "If I ________ a bird, I would fly across the ocean.",
    options: ["am", "was", "were", "have been"],
    answer: 2,
    solution: "In unreal/hypothetical conditional clauses, the subjunctive 'were' is standardly used."
  },
  {
    id: 72,
    set: 10,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "He is a successful merchant who deals ________ sugar and spices.",
    options: ["in", "with", "at", "for"],
    answer: 0,
    solution: "The phrasal verb 'deal in' means to buy and sell a commercial product or commodity."
  },
  {
    id: 73,
    set: 10,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "She has always been very good ________ mathematics.",
    options: ["in", "on", "at", "about"],
    answer: 2,
    solution: "Skill or proficiency in a domain takes the preposition 'at' ('good at mathematics')."
  },
  {
    id: 74,
    set: 10,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "Neither of the two boys ________ passed the examination.",
    options: ["have", "has", "are", "were"],
    answer: 1,
    solution: "The distributive pronoun 'neither' refers to members individually and takes a singular verb ('has')."
  },
  {
    id: 75,
    set: 10,
    subject: "English",
    section: "Grammar & Fill-in-the-Blanks",
    question: "You must abide ________ the rules of the institution.",
    options: ["to", "with", "in", "by"],
    answer: 3,
    solution: "The phrasal verb 'abide by' means to conform to or obey established rules."
  },

  // Vocabulary: Antonyms (Q16 to Q20 / Global IDs 76-80)
  {
    id: 76,
    set: 10,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "OPACITY",
    options: ["Darkness", "Transparency", "Thickness", "Density"],
    answer: 1,
    solution: "Opacity refers to being impenetrable to light; its antonym is Transparency."
  },
  {
    id: 77,
    set: 10,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "GIGANTIC",
    options: ["Huge", "Massive", "Tiny", "Heavy"],
    answer: 2,
    solution: "Gigantic means extraordinarily large; its direct opposite is Tiny."
  },
  {
    id: 78,
    set: 10,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "TRANSIENT",
    options: ["Temporary", "Brief", "Permanent", "Moving"],
    answer: 2,
    solution: "Transient means short-lived or fleeting; its opposite is Permanent."
  },
  {
    id: 79,
    set: 10,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "OPTIMISTIC",
    options: ["Hopeful", "Cheerful", "Pessimistic", "Realistic"],
    answer: 2,
    solution: "Optimistic means expecting positive outcomes; its direct antonym is Pessimistic."
  },
  {
    id: 80,
    set: 10,
    subject: "English",
    section: "Vocabulary: Antonyms",
    question: "BOISTEROUS",
    options: ["Noisy", "Calm", "Loud", "Violent"],
    answer: 1,
    solution: "Boisterous describes noisy, energetic behavior; its antonym is Calm."
  },

  // Idioms & Phrases (Q21 to Q25 / Global IDs 81-85)
  {
    id: 81,
    set: 10,
    subject: "English",
    section: "Idioms & Phrases",
    question: "Once in a blue moon:",
    options: ["Very frequently", "Rarely", "During the night", "Beautifully"],
    answer: 1,
    solution: "'Once in a blue moon' means very rarely or almost never."
  },
  {
    id: 82,
    set: 10,
    subject: "English",
    section: "Idioms & Phrases",
    question: "Spill the beans:",
    options: [
      "Reveal a secret",
      "Drop your food",
      "Create a mess",
      "Work hard"
    ],
    answer: 0,
    solution: "To 'spill the beans' means to disclose confidential information or reveal a secret."
  },
  {
    id: 83,
    set: 10,
    subject: "English",
    section: "Idioms & Phrases",
    question: "A piece of cake:",
    options: [
      "A sweet treat",
      "A very difficult task",
      "A very easy task",
      "A small portion"
    ],
    answer: 2,
    solution: "'A piece of cake' refers to a task that is simple and easy to accomplish."
  },
  {
    id: 84,
    set: 10,
    subject: "English",
    section: "Idioms & Phrases",
    question: "Break the ice:",
    options: [
      "Destroy something frozen",
      "Start a conversation in a tense situation",
      "Win a competition",
      "Fail miserably"
    ],
    answer: 1,
    solution: "'Break the ice' means to relieve social awkwardness and initiate conversation."
  },
  {
    id: 85,
    set: 10,
    subject: "English",
    section: "Idioms & Phrases",
    question: "Beat around the bush:",
    options: [
      "Search in a forest",
      "Speak directly and frankly",
      "Avoid getting to the main point",
      "Punish someone physically"
    ],
    answer: 2,
    solution: "To 'beat around the bush' means to discuss a matter without addressing the core point directly."
  },

  // Analogies (Q26 to Q27 / Global IDs 86-87)
  {
    id: 86,
    set: 10,
    subject: "English",
    section: "Analogies",
    question: "Clock : Time :: Thermometer : ?",
    options: ["Heat", "Temperature", "Weather", "Cold"],
    answer: 1,
    solution: "A clock measures time, just as a thermometer measures temperature."
  },
  {
    id: 87,
    set: 10,
    subject: "English",
    section: "Analogies",
    question: "Doctor : Hospital :: Professor : ?",
    options: ["Student", "Books", "University", "Knowledge"],
    answer: 2,
    solution: "A doctor works in a hospital, just as a professor works in a university."
  },

  // One-Word Substitutes (Q28 to Q30 / Global IDs 88-90)
  {
    id: 88,
    set: 10,
    subject: "English",
    section: "One Word Substitution",
    question: "A person who loves mankind and works for their well-being:",
    options: ["Misanthrope", "Philanthropist", "Anthropologist", "Optimist"],
    answer: 1,
    solution: "A philanthropist is someone who seeks to promote the welfare of others, especially through generous charitable donations."
  },
  {
    id: 89,
    set: 10,
    subject: "English",
    section: "One Word Substitution",
    question: "A document written by hand:",
    options: ["Printed", "Manuscript", "Biography", "Draft"],
    answer: 1,
    solution: "A text written by hand rather than typed or printed is a manuscript."
  },
  {
    id: 90,
    set: 10,
    subject: "English",
    section: "One Word Substitution",
    question: "A place where birds are kept:",
    options: ["Aquarium", "Aviary", "Zoo", "Apiary"],
    answer: 1,
    solution: "An aviary is an enclosure or facility designed specifically to house birds."
  }
];