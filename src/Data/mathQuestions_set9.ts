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

export const mathQuestions_set9: Question[] = [
  {
    id: 1,
    set: 9,
    subject: "Mathematics",
    section: "Set Theory",
    question: "$A \\cup B = A \\iff$",
    options: ["$A \\subset B$", "$B \\subset A$", "$A = B$", "$A \\cap B = \\emptyset$"],
    answer: 1,
    solution: "The union $A \\cup B$ contains all elements from both sets. If $A \\cup B = A$, every element in $B$ must already be in $A$, which means $B \\subseteq A$ (or $B \\subset A$)."
  },
  {
    id: 2,
    set: 9,
    subject: "Mathematics",
    section: "Quadratic Equations",
    question: "If the roots of the quadratic equation $x^2 - px + q = 0$ differ by 1, then which of the following is true?",
    options: [
      "$p^2 = 4q + 1$",
      "$p^2 = 4q - 1$",
      "$q^2 = 4p + 1$",
      "$q^2 = 4p - 1$"
    ],
    answer: 0,
    solution: "We have $\\alpha + \\beta = p$ and $\\alpha\\beta = q$. Given $(\\alpha - \\beta)^2 = 1 \\implies (\\alpha + \\beta)^2 - 4\\alpha\\beta = 1 \\implies p^2 - 4q = 1 \\implies p^2 = 4q + 1$."
  },
  {
    id: 3,
    set: 9,
    subject: "Mathematics",
    section: "Definite Integrals",
    question: "The value of $\\int_{0}^{\\pi/2} \\frac{\\sqrt{\\cot x}}{1 + \\sqrt{\\cot x}} \\, dx$ is:",
    options: ["0", "$\\frac{\\pi}{4}$", "$\\frac{\\pi}{2}$", "$\\frac{\\pi}{3}$"],
    answer: 1,
    solution: "Rewriting gives $I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\cos x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}dx$. By King's property, $I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\cos x} + \\sqrt{\\sin x}}dx$. Adding both gives $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$."
  },
  {
    id: 4,
    set: 9,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "The area bounded by the curve $y = 1 - |x|$ and the x-axis is:",
    options: [
      "$1\\text{ sq. unit}$",
      "$2\\text{ sq. units}$",
      "$0.5\\text{ sq. units}$",
      "$1.5\\text{ sq. units}$"
    ],
    answer: 0,
    solution: "The x-intercepts occur where $1 - |x| = 0 \\implies x = \\pm 1$. The region is a triangle with base along the x-axis from $-1$ to $1$ (length 2) and height 1 (at $x=0$). $\\text{Area} = \\frac{1}{2} \\times 2 \\times 1 = 1\\text{ sq. unit}$."
  },
  {
    id: 5,
    set: 9,
    subject: "Mathematics",
    section: "Complex Numbers",
    question: "If $|z - i| = |z + i|$, then the locus of the complex number $z$ is:",
    options: ["The x-axis", "The y-axis", "The line $y = x$", "A circle"],
    answer: 0,
    solution: "Let $z = x + iy$. Then $|x + i(y - 1)|^2 = |x + i(y + 1)|^2 \\implies x^2 + (y - 1)^2 = x^2 + (y + 1)^2 \\implies -2y = 2y \\implies y = 0$, which is the x-axis."
  },
  {
    id: 6,
    set: 9,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "In $\\triangle ABC$, if $a = 3$, $b = 4$, and $c = 5$, the value of the circumradius $R$ is:",
    options: ["2", "2.5", "3", "5"],
    answer: 1,
    solution: "Since $3^2 + 4^2 = 5^2$, $\\triangle ABC$ is a right-angled triangle with hypotenuse $c = 5$. The circumradius of a right triangle is half of the hypotenuse: $R = c/2 = 5/2 = 2.5$."
  },
  {
    id: 7,
    set: 9,
    subject: "Mathematics",
    section: "Algebra",
    question: "If $x^2 - 5x + 6 < 0$ and $x^2 - x - 2 > 0$, then $x$ lies in the interval:",
    options: [
      "$(2, 3)$",
      "$(-\\infty, -1) \\cup (2, \\infty)$",
      "$\\emptyset$ (No solution)",
      "$(2, \\infty)$"
    ],
    answer: 0,
    solution: "First inequality: $(x - 2)(x - 3) < 0 \\implies x \\in (2, 3)$. Second inequality: $(x - 2)(x + 1) > 0 \\implies x \\in (-\\infty, -1) \\cup (2, \\infty)$. The intersection is $(2, 3)$."
  },
  {
    id: 8,
    set: 9,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "What is the value of $\\sin(1920^\\circ)$?",
    options: ["1/2", "-1/2", "$\\frac{\\sqrt{3}}{2}$", "$-\\frac{\\sqrt{3}}{2}$"],
    answer: 2,
    solution: "$1920^\\circ = 5 \\times 360^\\circ + 120^\\circ$. Thus $\\sin(1920^\\circ) = \\sin(120^\\circ) = \\sin(180^\\circ - 60^\\circ) = \\sin(60^\\circ) = \\frac{\\sqrt{3}}{2}$."
  },
  {
    id: 9,
    set: 9,
    subject: "Mathematics",
    section: "Probability",
    question: "A fair coin is tossed repeatedly until a head appears. The probability that it takes an odd number of tosses is:",
    options: ["1/2", "2/3", "1/3", "3/4"],
    answer: 1,
    solution: "With $p = 1/2$ and $q = 1/2$, the probability of an odd number of tosses is $p + q^2p + q^4p + \\dots = \\frac{p}{1 - q^2} = \\frac{1/2}{1 - 1/4} = \\frac{1/2}{3/4} = \\frac{2}{3}$."
  },
  {
    id: 10,
    set: 9,
    subject: "Mathematics",
    section: "Number Theory",
    question: "The digit at the unit place in the number $7^{2023} + 3^{2023}$ is:",
    options: ["0", "4", "6", "10"],
    answer: 0,
    solution: "$2023 \\equiv 3 \\pmod 4$. For base 7: $7^3 = 343 \\implies 3$. For base 3: $3^3 = 27 \\implies 7$. Modulo 10: $7^{2023} + 3^{2023} \\equiv 3 + 7 = 10 \\equiv 0 \\pmod{10}$."
  },
  {
    id: 11,
    set: 9,
    subject: "Mathematics",
    section: "Arithmetic",
    question: "A man sells two articles for Rs. 4000 each. On one, he gains 20% and on the other, he loses 20%. Find his total gain or loss percent.",
    options: ["0%", "4% gain", "4% loss", "2% loss"],
    answer: 2,
    solution: "When two items are sold at equal prices with equal percentage gain and loss $x$, there is an overall loss: $\\text{Loss } \\% = (x/10)^2 = (20/10)^2 = 4\\%$ loss."
  },
  {
    id: 12,
    set: 9,
    subject: "Mathematics",
    section: "Coordinate Geometry",
    question: "The acute angle between the pair of straight lines represented by $x^2 - 3xy + 2y^2 = 0$ is:",
    options: ["$\\tan^{-1}(1/3)$", "$\\tan^{-1}(3)$", "$45^\\circ$", "$30^\\circ$"],
    answer: 0,
    solution: "Here $a = 1$, $h = -3/2$, and $b = 2$. $\\tan\\theta = |\\frac{2\\sqrt{h^2 - ab}}{a + b}| = \\frac{2\\sqrt{9/4 - 2}}{1 + 2} = \\frac{2(1/2)}{3} = \\frac{1}{3} \\implies \\theta = \\tan^{-1}(1/3)$."
  },
  {
    id: 13,
    set: 9,
    subject: "Mathematics",
    section: "Functions",
    question: "The domain of the function $f(x) = \\sqrt{\\log_{10}(x - 1)}$ is:",
    options: ["$(1, \\infty)$", "$[2, \\infty)$", "$(0, \\infty)$", "$[1, 2]$"],
    answer: 1,
    solution: "The argument inside the square root must be non-negative: $\\log_{10}(x - 1) \\ge 0 \\implies x - 1 \\ge 10^0 = 1 \\implies x \\ge 2$. Thus, the domain is $[2, \\infty)$."
  },
  {
    id: 14,
    set: 9,
    subject: "Mathematics",
    section: "Parabola",
    question: "The length of the latus rectum of the parabola $y^2 - 4y + 4x = 0$ is:",
    options: ["2", "4", "8", "1"],
    answer: 1,
    solution: "Completing the square gives $(y - 2)^2 - 4 = -4x \\implies (y - 2)^2 = -4(x - 1)$. Comparing with standard form $(y - k)^2 = -4a(x - h)$, the length of the latus rectum is $|-4| = 4$."
  },
  {
    id: 15,
    set: 9,
    subject: "Mathematics",
    section: "Sequences and Series",
    question: "If the sum of the first $n$ odd natural numbers is 400, then $n$ is equal to:",
    options: ["10", "20", "30", "40"],
    answer: 1,
    solution: "Sum of the first $n$ odd natural numbers is $n^2$. Given $n^2 = 400 \\implies n = 20$."
  },
  {
    id: 16,
    set: 9,
    subject: "Mathematics",
    section: "Calculus",
    question: "The coefficient of $x^3$ in the expansion of $e^{2x}$ is:",
    options: ["4/3", "8/3", "2/3", "1/6"],
    answer: 0,
    solution: "Using the exponential series $e^{2x} = \\sum_{n=0}^{\\infty} \\frac{(2x)^n}{n!}$. For $n = 3$, the term is $\\frac{(2x)^3}{3!} = \\frac{8x^3}{6} = \\frac{4}{3}x^3$."
  },
  {
    id: 17,
    set: 9,
    subject: "Mathematics",
    section: "Binomial Theorem",
    question: "The value of ${}^{20}C_0 + {}^{20}C_2 + {}^{20}C_4 + \\dots + {}^{20}C_{20}$ is:",
    options: ["$2^{20}$", "$2^{19}$", "$2^{21}$", "$2^{19} - 1$"],
    answer: 1,
    solution: "The sum of all even-indexed binomial coefficients for $n = 20$ is $2^{n-1} = 2^{20-1} = 2^{19}$."
  },
  {
    id: 18,
    set: 9,
    subject: "Mathematics",
    section: "Matrices and Determinants",
    question: "If $A$ is a square matrix such that $A^2 = A$, then $(I + A)^3 - 7A$ is equal to:",
    options: ["$A$", "$I - A$", "$I$", "$3A$"],
    answer: 2,
    solution: "$(I + A)^3 = I + 3A + 3A^2 + A^3$. Since $A^2 = A$ and $A^3 = A$, this simplifies to $I + 3A + 3A + A = I + 7A$. Subtracting $7A$ leaves $I$."
  },
  {
    id: 19,
    set: 9,
    subject: "Mathematics",
    section: "Matrices and Determinants",
    question: "If $A$ is a square matrix of order 3 such that $|A| = 5$, then the value of $|\\operatorname{adj}(A)|$ is:",
    options: ["5", "25", "125", "1/5"],
    answer: 1,
    solution: "For an $n \\times n$ matrix, $|\\operatorname{adj}(A)| = |A|^{n-1}$. For $n = 3$, $|\\operatorname{adj}(A)| = |A|^{3-1} = 5^2 = 25$."
  },
  {
    id: 20,
    set: 9,
    subject: "Mathematics",
    section: "Vectors",
    question: "The area of a parallelogram whose diagonals are represented by the vectors $2\\hat{i} + \\hat{j}$ and $\\hat{i} - \\hat{k}$ is:",
    options: ["$\\sqrt{6}$", "$\\frac{\\sqrt{6}}{2}$", "1.5", "3"],
    answer: 1,
    solution: "Cross product of diagonals: $\\vec{d}_1 \\times \\vec{d}_2 = (2\\hat{i} + \\hat{j}) \\times (\\hat{i} - \\hat{k}) = -\\hat{i} + 2\\hat{j} - \\hat{k}$. Magnitude is $\\sqrt{(-1)^2 + 2^2 + (-1)^2} = \\sqrt{6}$. Area $= \\frac{1}{2}|\\vec{d}_1 \\times \\vec{d}_2| = \\frac{\\sqrt{6}}{2}$."
  },
  {
    id: 21,
    set: 9,
    subject: "Mathematics",
    section: "3D Geometry",
    question: "The equation of the plane passing through the point $(1, 2, 3)$ and perpendicular to the line with direction ratios $1, -1, 2$ is:",
    options: [
      "$x - y + 2z = 5$",
      "$x + y + z = 6$",
      "$x - y + 2z = 0$",
      "$x - y - 2z = -7$"
    ],
    answer: 0,
    solution: "The normal vector is $\\langle 1, -1, 2 \\rangle$. Equation of plane: $1(x - 1) - 1(y - 2) + 2(z - 3) = 0 \\implies x - y + 2z = 5$."
  },
  {
    id: 22,
    set: 9,
    subject: "Mathematics",
    section: "Statistics",
    question: "What is the variance of the first 5 natural numbers?",
    options: ["2", "2.5", "3", "4"],
    answer: 0,
    solution: "Variance of the first $n$ natural numbers is $\\frac{n^2 - 1}{12}$. For $n = 5$, $\\sigma^2 = \\frac{5^2 - 1}{12} = \\frac{24}{12} = 2$."
  },
  {
    id: 23,
    set: 9,
    subject: "Mathematics",
    section: "Inverse Trigonometry",
    question: "The value of $\\tan^{-1}\\left(\\frac{1}{2}\\right) + \\tan^{-1}\\left(\\frac{1}{3}\\right)$ is equal to:",
    options: ["$\\frac{\\pi}{2}$", "$\\frac{\\pi}{3}$", "$\\frac{\\pi}{4}$", "$\\frac{\\pi}{6}$"],
    answer: 2,
    solution: "$\\tan^{-1}(1/2) + \\tan^{-1}(1/3) = \\tan^{-1}\\left(\\frac{1/2 + 1/3}{1 - (1/2)(1/3)}\\right) = \\tan^{-1}\\left(\\frac{5/6}{5/6}\\right) = \\tan^{-1}(1) = \\frac{\\pi}{4}$."
  },
  {
    id: 24,
    set: 9,
    subject: "Mathematics",
    section: "Circles",
    question: "A chord of a circle is equal in length to its radius. The angle subtended by this chord at a point on the minor arc is:",
    options: ["$60^\\circ$", "$120^\\circ$", "$150^\\circ$", "$30^\\circ$"],
    answer: 2,
    solution: "The chord forms an equilateral triangle with the center, so central angle $\\theta = 60^\\circ$. Angle on the major arc is $60^\\circ / 2 = 30^\\circ$. By cyclic quadrilateral properties, angle on the minor arc is $180^\\circ - 30^\\circ = 150^\\circ$."
  },
  {
    id: 25,
    set: 9,
    subject: "Mathematics",
    section: "Ellipse",
    question: "The eccentricity of the ellipse $16x^2 + 25y^2 = 400$ is:",
    options: ["3/5", "4/5", "3/4", "1/5"],
    answer: 0,
    solution: "Dividing by 400 yields $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$. The eccentricity is $e = \\sqrt{1 - \\frac{b^2}{a^2}} = \\sqrt{1 - \\frac{16}{25}} = \\frac{3}{5}$."
  },
  {
    id: 26,
    set: 9,
    subject: "Mathematics",
    section: "Calculus",
    question: "The value of $\\lim_{x \\to 0} \\frac{e^x - 1 - x}{x^2}$ is:",
    options: ["0", "1/2", "1", "2"],
    answer: 1,
    solution: "Using Taylor expansion $e^x = 1 + x + \\frac{x^2}{2} + \\dots$, the expression becomes $\\frac{x^2/2 + O(x^3)}{x^2} = \\frac{1}{2}$."
  },
  {
    id: 27,
    set: 9,
    subject: "Mathematics",
    section: "Calculus",
    question: "The derivative of $\\ln(\\sin x)$ with respect to $x$ is:",
    options: ["$\\tan x$", "$\\cot x$", "$-\\cot x$", "$\\sec x$"],
    answer: 1,
    solution: "$\\frac{d}{dx}[\\ln(\\sin x)] = \\frac{1}{\\sin x} \\cdot \\cos x = \\cot x$."
  },
  {
    id: 28,
    set: 9,
    subject: "Mathematics",
    section: "Calculus",
    question: "What is the slope of the normal to the curve $y = 2x^2 - 3x + 1$ at $x = 1$?",
    options: ["1", "-1", "2", "-1/2"],
    answer: 1,
    solution: "$\\frac{dy}{dx} = 4x - 3$. At $x = 1$, tangent slope $m_t = 4(1) - 3 = 1$. The slope of the normal is $m_n = -1/m_t = -1$."
  },
  {
    id: 29,
    set: 9,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "The integral $\\int e^x \\left(\\frac{1}{x} - \\frac{1}{x^2}\\right) dx$ is equal to:",
    options: [
      "$\\frac{e^x}{x} + C$",
      "$\\frac{e^x}{x^2} + C$",
      "$e^x \\ln x + C$",
      "$-\\frac{e^x}{x} + C$"
    ],
    answer: 0,
    solution: "Using the standard form $\\int e^x [f(x) + f'(x)]dx = e^x f(x) + C$ with $f(x) = 1/x$ and $f'(x) = -1/x^2$, the result is $\\frac{e^x}{x} + C$."
  },
  {
    id: 30,
    set: 9,
    subject: "Mathematics",
    section: "Differential Equations",
    question: "The order and degree of the differential equation $\\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2} = \\frac{d^2y}{dx^2}$ are respectively:",
    options: ["1, 2", "2, 1", "2, 2", "1, 1"],
    answer: 2,
    solution: "The highest derivative is $\\frac{d^2y}{dx^2}$, giving order 2. Squaring both sides yields $1 + (y')^2 = (y'')^2$, so the degree is 2."
  }
];