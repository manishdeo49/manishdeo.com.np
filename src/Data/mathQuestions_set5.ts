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

export const mathQuestions_set5: Question[] = [
  {
    id: 1,
    set: 5,
    subject: "Mathematics",
    section: "Set Theory",
    question: "$A - B = A$ iff",
    options: ["$A \\subseteq B$", "$B \\subseteq A$", "$A \\equiv B$", "$A \\cap B = \\emptyset$"],
    answer: 3,
    solution: "By definition, $A - B = A \\setminus (A \\cap B)$. Hence $A - B = A$ holds if and only if $A$ and $B$ are disjoint sets, i.e., $A \\cap B = \\emptyset$."
  },
  {
    id: 2,
    set: 5,
    subject: "Mathematics",
    section: "Quadratic Equations",
    question: "If one root of the equation $(x - 1)(7 - x) = \\lambda$ is three times the other, then $\\lambda =$",
    options: ["3", "4", "5", "1"],
    answer: 2,
    solution: "Rewriting gives $x^2 - 8x + (7 + \\lambda) = 0$. With roots $\\alpha$ and $3\\alpha$, sum of roots is $4\\alpha = 8 \\implies \\alpha = 2$. Product of roots is $\\alpha(3\\alpha) = 12 = 7 + \\lambda \\implies \\lambda = 5$."
  },
  {
    id: 3,
    set: 5,
    subject: "Mathematics",
    section: "Definite Integrals",
    question: "Value of $\\int_{0}^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x} \\, dx$ is",
    options: ["0", "$\\frac{\\pi}{4}$", "$\\frac{\\pi}{3}$", "$\\frac{\\pi}{2}$"],
    answer: 1,
    solution: "Using King's property $\\int_0^a f(x)dx = \\int_0^a f(a-x)dx$, $I = \\int_0^{\\pi/2} \\frac{\\cos x}{\\cos x + \\sin x}dx$. Adding both forms gives $2I = \\int_0^{\\pi/2} 1 \\, dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$."
  },
  {
    id: 4,
    set: 5,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "The area bounded by $y = |x - 1|$ and $y = 1$ is",
    options: ["$2\\text{ sq. unit}$", "$1\\text{ sq. unit}$", "$\\frac{1}{2}\\text{ sq. unit}$", "$1\\frac{1}{2}\\text{ sq. unit}$"],
    answer: 1,
    solution: "Setting $|x - 1| = 1$ yields intersection points at $x = 0$ and $x = 2$. The enclosed shape is a triangle with base along $y = 1$ of length $2 - 0 = 2$ and height $1$. Area $= \\frac{1}{2} \\times 2 \\times 1 = 1\\text{ sq. unit}$."
  },
  {
    id: 5,
    set: 5,
    subject: "Mathematics",
    section: "Complex Numbers",
    question: "If $\\frac{2z_1}{3z_2}$ is a purely imaginary number, then $\\left|\\frac{z_1 - z_2}{z_1 + z_2}\\right|$ is",
    options: ["2/3", "3/2", "1", "4/9"],
    answer: 2,
    solution: "Let $\\frac{z_1}{z_2} = im$ where $m \\in \\mathbb{R}$. Then $\\left|\\frac{z_1 - z_2}{z_1 + z_2}\\right| = \\left|\\frac{im - 1}{im + 1}\\right| = \\frac{|-1 + im|}{|1 + im|} = \\frac{\\sqrt{1 + m^2}}{\\sqrt{1 + m^2}} = 1$."
  },
  {
    id: 6,
    set: 5,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "If $A, B, C$ are the angles of a $\\triangle$, then the value of $\\cot\\frac{A}{2} + \\cot\\frac{B}{2} + \\cot\\frac{C}{2}$ is",
    options: ["$\\frac{s}{R}$", "$\\frac{R}{s}$", "$\\frac{\\Delta}{s^2}$", "$\\frac{s^2}{\\Delta}$"],
    answer: 3,
    solution: "Using half-angle identities $\\cot\\frac{A}{2} = \\frac{s(s-a)}{\\Delta}$, the sum is $\\frac{s}{\\Delta}[(s-a) + (s-b) + (s-c)] = \\frac{s}{\\Delta}(3s - 2s) = \\frac{s^2}{\\Delta}$."
  },
  {
    id: 7,
    set: 5,
    subject: "Mathematics",
    section: "Algebra",
    question: "If $x^2 + 6x - 27 > 0$ and $x^2 - 3x - 4 < 0$ then,",
    options: ["$x > 3$", "$x < 4$", "$3 < x < 4$", "$x = \\frac{7}{2}$"],
    answer: 2,
    solution: "$x^2 + 6x - 27 > 0 \\implies (x + 9)(x - 3) > 0 \\implies x < -9 \\text{ or } x > 3$. Also $x^2 - 3x - 4 < 0 \\implies -1 < x < 4$. Their intersection gives $3 < x < 4$."
  },
  {
    id: 8,
    set: 5,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "What is the value of $\\cos 2100^\\circ$?",
    options: ["1", "1/2", "-1/2", "0"],
    answer: 1,
    solution: "Since $2100^\\circ = 5 \\times 360^\\circ + 300^\\circ$, $\\cos 2100^\\circ = \\cos 300^\\circ = \\cos(360^\\circ - 60^\\circ) = \\cos 60^\\circ = \\frac{1}{2}$."
  },
  {
    id: 9,
    set: 5,
    subject: "Mathematics",
    section: "Probability",
    question: "An unbiased die is tossed until a number greater than 4 appears. The probability that an even number of tosses is needed is",
    options: ["1/2", "2/5", "1/5", "2/3"],
    answer: 1,
    solution: "Numbers greater than 4 are $\{5, 6\}$, so probability of success is $p = 2/6 = 1/3$ and failure is $q = 2/3$. Probability of success on an even toss is $qp + q^3p + \\dots = \\frac{qp}{1 - q^2} = \\frac{(2/3)(1/3)}{1 - 4/9} = \\frac{2/9}{5/9} = \\frac{2}{5}$."
  },
  {
    id: 10,
    set: 5,
    subject: "Mathematics",
    section: "Number Theory",
    question: "The digit at the unit place in number $19^{2005} + 11^{2005} - 9^{2005}$ is",
    options: ["2", "1", "0", "8"],
    answer: 1,
    solution: "Modulo 10: $19^{2005} \\equiv 9^{2005} \\pmod{10}$ and $11^{2005} \\equiv 1 \\pmod{10}$. Hence $19^{2005} + 11^{2005} - 9^{2005} \\equiv 9^{2005} + 1 - 9^{2005} = 1 \\pmod{10}$."
  },
  {
    id: 11,
    set: 5,
    subject: "Mathematics",
    section: "Arithmetic",
    question: "A man sells two houses for Rs. 1955 each. On one of them he gains 15% and on the other he loses 15%. Find the total gain or loss.",
    options: ["90", "120", "85", "0"],
    answer: 0,
    solution: "$\\text{CP}_1 = \\frac{1955}{1.15} = 1700$ and $\\text{CP}_2 = \\frac{1955}{0.85} = 2300$. Total $\\text{CP} = 4000$, total $\\text{SP} = 2 \\times 1955 = 3910$. Loss $= 4000 - 3910 = 90$."
  },
  {
    id: 12,
    set: 5,
    subject: "Mathematics",
    section: "Coordinate Geometry",
    question: "The slopes of the lines represented by $x^2 + 2hxy + 2y^2 = 0$ are in the ratio $1 : 2$, then $h$ equals",
    options: ["$\\pm \\frac{1}{2}$", "$\\pm \\frac{3}{2}$", "$\\pm 1$", "$\\pm 3$"],
    answer: 1,
    solution: "For $x^2 + 2hxy + 2y^2 = 0$, $m_1 + m_2 = -h$ and $m_1 m_2 = 1/2$. Given $m_2 = 2m_1$, $2m_1^2 = 1/2 \\implies m_1^2 = 1/4 \\implies m_1 = \\pm 1/2$. Then $-h = 3m_1 \\implies h = \\pm 3/2$."
  },
  {
    id: 13,
    set: 5,
    subject: "Mathematics",
    section: "Functions",
    question: "The domain of function $f(x) = \\log_2(\\log_3(\\log_4 x))$ is",
    options: ["$(-\\infty, 4)$", "$(4, \\infty)$", "$(0, 4)$", "$[1, 4)$"],
    answer: 1,
    solution: "The argument of $\\log_2$ must be positive: $\\log_3(\\log_4 x) > 0 \\implies \\log_4 x > 3^0 = 1 \\implies x > 4^1 = 4$. Domain is $(4, \\infty)$."
  },
  {
    id: 14,
    set: 5,
    subject: "Mathematics",
    section: "Conic Sections",
    question: "The length of latus rectum of the conic $xy + 4 = 0$ is",
    options: ["$2\\sqrt{2}$", "$4\\sqrt{2}$", "$\\sqrt{2}$", "4"],
    answer: 1,
    solution: "For rectangular hyperbola $xy = c^2$, $c^2 = 4 \\implies c = 2$. Semi-axes $a = b = \\sqrt{2}c = 2\\sqrt{2}$. Length of latus rectum $= 2a = 4\\sqrt{2}$."
  },
  {
    id: 15,
    set: 5,
    subject: "Mathematics",
    section: "Sequences and Series",
    question: "7 times the sum of $1^{\\text{st}}$ $n$ natural numbers is equal to sum of their squares, then $n =$",
    options: ["9", "10", "11", "14"],
    answer: 1,
    solution: "$7 \\cdot \\frac{n(n+1)}{2} = \\frac{n(n+1)(2n+1)}{6} \\implies 7 = \\frac{2n+1}{3} \\implies 2n + 1 = 21 \\implies n = 10$."
  },
  {
    id: 16,
    set: 5,
    subject: "Mathematics",
    section: "Sequences and Series",
    question: "If $|x| < 1$, then $\\frac{2}{3}x + \\frac{3}{2}x^2 + \\frac{4}{3}x^3 + \\dots \\text{ to } \\infty$",
    options: [
      "$\\frac{x}{1-x} + \\log(1 - x)$",
      "$\\frac{x}{1-x} + \\log(1 + x)$",
      "$\\frac{x}{1-x} - \\log(1 - x)$",
      "$\\frac{x}{1+x} - \\log(1 - x)$"
    ],
    answer: 2,
    solution: "Writing each term as $(1 + \\frac{1}{n})x^n = x^n + \\frac{x^n}{n}$, the series evaluates to $\\sum_{n=1}^\\infty x^n + \\sum_{n=1}^\\infty \\frac{x^n}{n} = \\frac{x}{1-x} - \\log(1-x)$."
  },
  {
    id: 17,
    set: 5,
    subject: "Mathematics",
    section: "Binomial Theorem",
    question: "${}^{15}C_3 + {}^{15}C_5 + \\dots + {}^{15}C_{15} =$",
    options: ["$2^{14}$", "$2^{14} - 15$", "$2^{14} + 15$", "$2^{14} - 1$"],
    answer: 1,
    solution: "Sum of odd coefficients is $\\sum_{k=1}^8 {}^{15}C_{2k-1} = 2^{15-1} = 2^{14}$. Subtracting ${}^{15}C_1 = 15$ gives $2^{14} - 15$."
  },
  {
    id: 18,
    set: 5,
    subject: "Mathematics",
    section: "Matrices and Determinants",
    question: "If $A$ and $B$ are square matrices of the same order and $AB = 3I$, then $A^{-1}$ is equal to",
    options: ["$3B$", "$\\frac{1}{3}B$", "$3B^{-1}$", "$\\frac{1}{3}B^{-1}$"],
    answer: 1,
    solution: "From $AB = 3I$, dividing by 3 gives $A(\\frac{1}{3}B) = I$. By definition of matrix inverse, $A^{-1} = \\frac{1}{3}B$."
  },
  {
    id: 19,
    set: 5,
    subject: "Mathematics",
    section: "Matrices and Determinants",
    question: "If $\\operatorname{adj} B = A$, $|P| = |Q| = 1$, then $\\operatorname{adj}(Q^{-1}BP^{-1}) =$",
    options: ["$PQ$", "$QAP$", "$PAQ$", "$PA^{-1}Q$"],
    answer: 2,
    solution: "Using the reversal property, $\\operatorname{adj}(Q^{-1}BP^{-1}) = \\operatorname{adj}(P^{-1})\\operatorname{adj}(B)\\operatorname{adj}(Q^{-1})$. When $|M| = 1$, $\\operatorname{adj}(M^{-1}) = M$. Thus it evaluates to $P \\cdot A \\cdot Q = PAQ$."
  },
  {
    id: 20,
    set: 5,
    subject: "Mathematics",
    section: "Vectors",
    question: "A force $\\vec{F} = 3\\hat{i} + 2\\hat{j} - 4\\hat{k}$ is applied at the point $(1, -1, 2)$. What is the moment of the force about the point $(2, -1, 3)$?",
    options: [
      "$\\hat{i} + 4\\hat{j} + 4\\hat{k}$",
      "$2\\hat{i} + \\hat{j} + 2\\hat{k}$",
      "$2\\hat{i} - 7\\hat{j} - 2\\hat{k}$",
      "$2\\hat{i} + 4\\hat{j} - \\hat{k}$"
    ],
    answer: 2,
    solution: "Position vector $\\vec{r} = (1-2)\\hat{i} + (-1+1)\\hat{j} + (2-3)\\hat{k} = -\\hat{i} - \\hat{k}$. Moment $\\vec{\\tau} = \\vec{r} \\times \\vec{F} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ -1 & 0 & -1 \\\\ 3 & 2 & -4 \\end{vmatrix} = 2\\hat{i} - 7\\hat{j} - 2\\hat{k}$."
  },
  {
    id: 21,
    set: 5,
    subject: "Mathematics",
    section: "3D Geometry",
    question: "A line $L$ passes through the point $P(5, -6, 7)$ and is parallel to the planes $x + y + z = 1$ and $2x - y - 2z = 3$. What is the equation of the line $L$?",
    options: [
      "$\\frac{x-5}{-1} = \\frac{y+6}{4} = \\frac{z-7}{-3}$",
      "$\\frac{x+5}{-1} = \\frac{y-6}{4} = \\frac{z+7}{-3}$",
      "$\\frac{x-5}{-1} = \\frac{y+6}{-4} = \\frac{z-7}{3}$",
      "$\\frac{x-5}{-1} = \\frac{y+6}{-4} = \\frac{z-7}{-3}$"
    ],
    answer: 0,
    solution: "Direction vector $\\vec{d} = \\vec{n}_1 \\times \\vec{n}_2 = (\\hat{i} + \\hat{j} + \\hat{k}) \\times (2\\hat{i} - \\hat{j} - 2\\hat{k}) = -\\hat{i} + 4\\hat{j} - 3\\hat{k}$. Passing through $(5, -6, 7)$, the line equation is $\\frac{x-5}{-1} = \\frac{y+6}{4} = \\frac{z-7}{-3}$."
  },
  {
    id: 22,
    set: 5,
    subject: "Mathematics",
    section: "Statistics",
    question: "What is the mean deviation from the mean of the numbers $10, 9, 21, 16, 24$?",
    options: ["5.2", "5.0", "4.5", "4.0"],
    answer: 0,
    solution: "Mean $\\bar{x} = \\frac{10 + 9 + 21 + 16 + 24}{5} = 16$. Absolute deviations are $6, 7, 5, 0, 8$. Mean deviation $= \\frac{6 + 7 + 5 + 0 + 8}{5} = \\frac{26}{5} = 5.2$."
  },
  {
    id: 23,
    set: 5,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "If $\\sin x = \\frac{1}{\\sqrt{5}}, \\sin y = \\frac{1}{\\sqrt{10}}$, where $0 < x < \\frac{\\pi}{2}, 0 < y < \\frac{\\pi}{2}$, then what is $(x + y)$ equal to?",
    options: ["$\\pi$", "$\\frac{\\pi}{2}$", "$\\frac{\\pi}{4}$", "0"],
    answer: 2,
    solution: "$\\cos x = 2/\\sqrt{5}$ and $\\cos y = 3/\\sqrt{10}$. $\\cos(x + y) = \\cos x \\cos y - \\sin x \\sin y = \\frac{6 - 1}{\\sqrt{50}} = \\frac{5}{5\\sqrt{2}} = \\frac{1}{\\sqrt{2}} \\implies x + y = \\frac{\\pi}{4}$."
  },
  {
    id: 24,
    set: 5,
    subject: "Mathematics",
    section: "Circles",
    question: "A chord subtends an angle $120^\\circ$ at the centre of a unit circle. What is the length of the chord?",
    options: [
      "$\\sqrt{2} - 1\\text{ units}$",
      "$\\sqrt{3} - 1\\text{ units}$",
      "$\\sqrt{2}\\text{ units}$",
      "$\\sqrt{3}\\text{ units}$"
    ],
    answer: 3,
    solution: "Length of chord $L = 2r\\sin(\\theta/2) = 2(1)\\sin(60^\\circ) = 2(\\frac{\\sqrt{3}}{2}) = \\sqrt{3}\\text{ units}$."
  },
  {
    id: 25,
    set: 5,
    subject: "Mathematics",
    section: "Conic Sections",
    question: "For the hyperbola $\\frac{x^2}{\\cos^2\\alpha} - \\frac{y^2}{\\sin^2\\alpha} = 1$, which of the following remains fixed when $\\alpha$ varies?",
    options: ["directrix", "vertices", "foci", "eccentricity"],
    answer: 2,
    solution: "Here $a^2 = \\cos^2\\alpha$ and $b^2 = \\sin^2\\alpha$. The focal distance is $c = \\sqrt{a^2 + b^2} = \\sqrt{\\cos^2\\alpha + \\sin^2\\alpha} = 1$. The foci are $(\\pm 1, 0)$, which are independent of $\\alpha$."
  },
  {
    id: 26,
    set: 5,
    subject: "Mathematics",
    section: "Calculus",
    question: "The value of $\\lim_{x \\to 1} \\frac{x + x^2 + \\dots + x^n - n}{x - 1}$ is",
    options: ["$n$", "$\\frac{n+1}{2}$", "$\\frac{n(n+1)}{2}$", "$\\frac{n(n-1)}{2}$"],
    answer: 2,
    solution: "Rewriting gives $\\lim_{x \\to 1} \\sum_{k=1}^n \\frac{x^k - 1}{x - 1} = \\sum_{k=1}^n k = 1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$."
  },
  {
    id: 27,
    set: 5,
    subject: "Mathematics",
    section: "Calculus",
    question: "What is the derivative of $e^{e^x}$ with respect to $e^x$?",
    options: ["$e^{e^x}$", "$e^x$", "$e^{e^x} e^x$", "$e e^x$"],
    answer: 0,
    solution: "Let $u = e^x$. The derivative of $e^u$ with respect to $u$ is simply $e^u = e^{e^x}$."
  },
  {
    id: 28,
    set: 5,
    subject: "Mathematics",
    section: "Calculus",
    question: "Where does the tangent to the curve $y = e^x$ at the point $(0, 1)$ meet the x-axis?",
    options: ["$(1, 0)$", "$(-1, 0)$", "$(2, 0)$", "$\\left(-\\frac{1}{2}, 0\\right)$"],
    answer: 1,
    solution: "Slope of tangent is $y'(0) = e^0 = 1$. Tangent line is $y - 1 = 1(x - 0) \\implies y = x + 1$. Setting $y = 0$ gives $x = -1$, meeting the x-axis at $(-1, 0)$."
  },
  {
    id: 29,
    set: 5,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "$\\int (\\ln x)^{-1} \\, dx - \\int (\\ln x)^{-2} \\, dx$ is equal to",
    options: [
      "$x(\\ln x)^{-1} + C$",
      "$x(\\ln x)^{-2} + C$",
      "$x(\\ln x) + C$",
      "$x(\\ln x)^2 + C$"
    ],
    answer: 0,
    solution: "Integrating $\\int (\\ln x)^{-1}dx$ by parts yields $x(\\ln x)^{-1} + \\int (\\ln x)^{-2}dx$. Substituting back cancels the second integral, leaving $x(\\ln x)^{-1} + C$."
  },
  {
    id: 30,
    set: 5,
    subject: "Mathematics",
    section: "Differential Equations",
    question: "The order and degree of the following differential equation $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{5/2} = \\frac{d^3y}{dx^3}$ are respectively",
    options: ["3, 2", "3, 10", "2, 3", "3, 5"],
    answer: 0,
    solution: "The highest derivative is $\\frac{d^3y}{dx^3}$, so the order is 3. Squaring both sides to clear the fractional exponent gives $[1 + (y')^2]^5 = (y''')^2$, so the degree is 2."
  }
];