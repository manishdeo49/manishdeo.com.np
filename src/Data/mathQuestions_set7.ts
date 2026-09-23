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

export const mathQuestions_set7: Question[] = [
  {
    id: 1,
    set: 7,
    subject: "Mathematics",
    section: "Set Theory",
    question: "Let a set $A$ have $n$ elements. If the total number of its subsets is 64, then $n$ is",
    options: ["5", "6", "7", "8"],
    answer: 1,
    solution: "The total number of subsets of a set containing $n$ elements is $2^n$. Given $2^n = 64 = 2^6 \\implies n = 6$."
  },
  {
    id: 2,
    set: 7,
    subject: "Mathematics",
    section: "Relations and Functions",
    question: "The relation $R$ defined on the set of natural numbers $\\mathbb{N}$ as $xRy$ if $x$ divides $y$ is",
    options: [
      "Reflexive and symmetric",
      "Reflexive and transitive",
      "Symmetric and transitive",
      "Equivalence relation"
    ],
    answer: 1,
    solution: "For every $x \\in \\mathbb{N}$, $x$ divides $x$, so $R$ is reflexive. If $x$ divides $y$, $y$ does not necessarily divide $x$, so $R$ is not symmetric. If $x$ divides $y$ and $y$ divides $z$, then $x$ divides $z$, so $R$ is transitive."
  },
  {
    id: 3,
    set: 7,
    subject: "Mathematics",
    section: "Quadratic Equations",
    question: "If the roots of the quadratic equation $x^2 - px + q = 0$ differ by 1, then the relation between $p$ and $q$ is",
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
    id: 4,
    set: 7,
    subject: "Mathematics",
    section: "Sequences and Series",
    question: "The sum of the first $n$ terms of an arithmetic progression is $3n^2 + 5n$. Which term of this AP is 164?",
    options: ["$26^{\\text{th}}$", "$27^{\\text{th}}$", "$28^{\\text{th}}$", "$29^{\\text{th}}$"],
    answer: 1,
    solution: "The $n^{\\text{th}}$ term is $T_n = S_n - S_{n-1} = (3n^2 + 5n) - [3(n-1)^2 + 5(n-1)] = 6n + 2$. Setting $6n + 2 = 164 \\implies 6n = 162 \\implies n = 27$."
  },
  {
    id: 5,
    set: 7,
    subject: "Mathematics",
    section: "Binomial Theorem",
    question: "The constant term in the binomial expansion of $(x - 1/x)^{10}$ is",
    options: ["252", "-252", "126", "-126"],
    answer: 1,
    solution: "The general term is $T_{r+1} = \\binom{10}{r} x^{10-r} (-x^{-1})^r = (-1)^r \\binom{10}{r} x^{10-2r}$. For the independent term, $10 - 2r = 0 \\implies r = 5$. Thus $T_6 = (-1)^5 \\binom{10}{5} = -252$."
  },
  {
    id: 6,
    set: 7,
    subject: "Mathematics",
    section: "Matrices and Determinants",
    question: "If $A = \\begin{pmatrix} \\alpha & 0 \\\\ 1 & 1 \\end{pmatrix}$ and $B = \\begin{pmatrix} 1 & 0 \\\\ 5 & 1 \\end{pmatrix}$, and $A^2 = B$, then the value of $\\alpha$ is",
    options: ["1", "-1", "4", "No real value exists"],
    answer: 3,
    solution: "Computing $A^2 = \\begin{pmatrix} \\alpha^2 & 0 \\\\ \\alpha + 1 & 1 \\end{pmatrix}$. Equating to $B$ gives $\\alpha^2 = 1 \\implies \\alpha = \\pm 1$, and $\\alpha + 1 = 5 \\implies \\alpha = 4$. Since no single value of $\\alpha$ satisfies both conditions, no real value exists."
  },
  {
    id: 7,
    set: 7,
    subject: "Mathematics",
    section: "Matrices and Determinants",
    question: "The system of equations $x + y + z = 1$, $2x + 3y + 2z = 2$, $ax + ay + 2az = 4$ will have a unique solution if",
    options: ["$a = 0$", "$a \\ne 0$", "$a = 1$", "$a \\ne 1$"],
    answer: 1,
    solution: "For a unique solution, the determinant of coefficients must be non-zero: $\\Delta = a \\begin{vmatrix} 1 & 1 & 1 \\\\ 2 & 3 & 2 \\\\ 1 & 1 & 2 \\end{vmatrix} = a(1) = a \\ne 0$."
  },
  {
    id: 8,
    set: 7,
    subject: "Mathematics",
    section: "Permutations and Combinations",
    question: "In how many ways can a committee of 5 members be formed out of 7 men and 3 women such that exactly 2 women are included?",
    options: ["105", "140", "210", "35"],
    answer: 0,
    solution: "Selecting 2 women from 3 and 3 men from 7: $\\binom{3}{2} \\times \\binom{7}{3} = 3 \\times 35 = 105$."
  },
  {
    id: 9,
    set: 7,
    subject: "Mathematics",
    section: "Complex Numbers",
    question: "If $z = \\frac{1 + i}{1 - i}$, then $z^4$ equals",
    options: ["1", "-1", "$i$", "$-i$"],
    answer: 0,
    solution: "Simplifying gives $z = \\frac{(1+i)^2}{1-i^2} = \\frac{2i}{2} = i$. Therefore, $z^4 = i^4 = 1$."
  },
  {
    id: 10,
    set: 7,
    subject: "Mathematics",
    section: "Vectors",
    question: "The angle between two vectors $\\vec{a}$ and $\\vec{b}$ with magnitudes $\\sqrt{3}$ and $4$ respectively, and $\\vec{a} \\cdot \\vec{b} = 2\\sqrt{3}$ is",
    options: ["$\\pi/6$", "$\\pi/3$", "$\\pi/4$", "$\\pi/2$"],
    answer: 1,
    solution: "$\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}||\\vec{b}|} = \\frac{2\\sqrt{3}}{\\sqrt{3} \\times 4} = \\frac{1}{2} \\implies \\theta = \\frac{\\pi}{3}$."
  },
  {
    id: 11,
    set: 7,
    subject: "Mathematics",
    section: "3D Geometry",
    question: "The angle between the two lines whose direction ratios are $1, 1, 2$ and $\\sqrt{3}-1, -\\sqrt{3}-1, 4$ is",
    options: ["$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$90^\\circ$"],
    answer: 2,
    solution: "The dot product is $1(\\sqrt{3}-1) + 1(-\\sqrt{3}-1) + 2(4) = 6$. The magnitudes are $\\sqrt{1+1+4} = \\sqrt{6}$ and $\\sqrt{(4-2\\sqrt{3}) + (4+2\\sqrt{3}) + 16} = \\sqrt{24} = 2\\sqrt{6}$. $\\cos\\theta = \\frac{6}{\\sqrt{6} \\cdot 2\\sqrt{6}} = \\frac{6}{12} = \\frac{1}{2} \\implies \\theta = 60^\\circ$."
  },
  {
    id: 12,
    set: 7,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "The value of $\\tan 75^\\circ - \\cot 75^\\circ$ is",
    options: ["$2\\sqrt{3}$", "$2 + \\sqrt{3}$", "$2 - \\sqrt{3}$", "$4\\sqrt{3}$"],
    answer: 0,
    solution: "Using the identity $\\tan\\theta - \\cot\\theta = -2\\cot 2\\theta$: $\\tan 75^\\circ - \\cot 75^\\circ = -2\\cot 150^\\circ = -2(-\\sqrt{3}) = 2\\sqrt{3}$."
  },
  {
    id: 13,
    set: 7,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "If $\\cos x + \\cos y + \\cos z = 3$, then $\\sin x + \\sin y + \\sin z$ is equal to",
    options: ["1", "2", "0", "3"],
    answer: 2,
    solution: "Since $\\cos\\theta \\le 1$, the sum is 3 only if $\\cos x = \\cos y = \\cos z = 1$. This implies $\\sin x = \\sin y = \\sin z = 0$, so their sum is $0$."
  },
  {
    id: 14,
    set: 7,
    subject: "Mathematics",
    section: "Inverse Trigonometry",
    question: "The value of $\\cos\\left(\\sin^{-1}\\frac{3}{5} + \\cos^{-1}\\frac{4}{5}\\right)$ is",
    options: ["0", "1", "7/25", "-7/25"],
    answer: 2,
    solution: "Since $\\sin^{-1}(3/5) = \\cos^{-1}(4/5) = \\theta$, the expression is $\\cos(2\\theta) = 1 - 2\\sin^2\\theta = 1 - 2(3/5)^2 = 1 - 18/25 = 7/25$."
  },
  {
    id: 15,
    set: 7,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "In a $\\triangle ABC$, if $a = 2$, $b = 3$ and $\\sin A = 2/3$, then $\\angle B$ is equal to",
    options: ["$30^\\circ$", "$60^\\circ$", "$90^\\circ$", "$120^\\circ$"],
    answer: 2,
    solution: "By the Sine Rule, $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} \\implies \\frac{2}{2/3} = \\frac{3}{\\sin B} \\implies 3 = \\frac{3}{\\sin B} \\implies \\sin B = 1 \\implies \\angle B = 90^\\circ$."
  },
  {
    id: 16,
    set: 7,
    subject: "Mathematics",
    section: "Coordinate Geometry",
    question: "The distance between the parallel lines $3x - 4y + 7 = 0$ and $3x - 4y + 12 = 0$ is",
    options: ["1", "2", "5", "1/5"],
    answer: 0,
    solution: "Perpendicular distance $d = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}} = \\frac{|7 - 12|}{\\sqrt{3^2 + (-4)^2}} = \\frac{5}{5} = 1$."
  },
  {
    id: 17,
    set: 7,
    subject: "Mathematics",
    section: "Circles",
    question: "The radius of the circle passing through the points $(0, 0)$, $(a, 0)$ and $(0, b)$ is",
    options: [
      "$\\sqrt{a^2 + b^2}$",
      "$\\frac{1}{2}\\sqrt{a^2 + b^2}$",
      "$a^2 + b^2$",
      "$\\frac{1}{2}(a + b)$"
    ],
    answer: 1,
    solution: "The triangle formed by $(0,0)$, $(a,0)$, and $(0,b)$ is right-angled at $(0,0)$. The hypotenuse joining $(a,0)$ and $(0,b)$ is the diameter of length $\\sqrt{a^2+b^2}$, so the radius is $\\frac{1}{2}\\sqrt{a^2+b^2}$."
  },
  {
    id: 18,
    set: 7,
    subject: "Mathematics",
    section: "Parabola",
    question: "The vertex of the parabola $y^2 - 4y - x + 3 = 0$ is",
    options: ["$(-1, 2)$", "$(1, -2)$", "$(-1, -2)$", "$(1, 2)$"],
    answer: 0,
    solution: "Completing the square gives $(y - 2)^2 - 4 = x - 3 \\implies (y - 2)^2 = x + 1 = (x - (-1))$. Thus, the vertex is $(-1, 2)$."
  },
  {
    id: 19,
    set: 7,
    subject: "Mathematics",
    section: "Ellipse",
    question: "If the length of the major axis of an ellipse is three times the length of its minor axis, then its eccentricity is",
    options: ["1/3", "$2\\sqrt{2}/3$", "$1/\\sqrt{3}$", "2/3"],
    answer: 1,
    solution: "Given $2a = 3(2b) \\implies a = 3b \\implies b/a = 1/3$. Eccentricity is $e = \\sqrt{1 - b^2/a^2} = \\sqrt{1 - 1/9} = \\frac{2\\sqrt{2}}{3}$."
  },
  {
    id: 20,
    set: 7,
    subject: "Mathematics",
    section: "Conic Sections",
    question: "The asymptotes of the hyperbola $\\frac{x^2}{9} - \\frac{y^2}{4} = 1$ are given by the equation",
    options: [
      "$2x \\pm 3y = 0$",
      "$3x \\pm 2y = 0$",
      "$2x + y = 0$",
      "$x \\pm 2y = 0$"
    ],
    answer: 0,
    solution: "The combined equation of the asymptotes is $\\frac{x^2}{9} - \\frac{y^2}{4} = 0 \\implies \\frac{x}{3} \\pm \\frac{y}{2} = 0 \\implies 2x \\pm 3y = 0$."
  },
  {
    id: 21,
    set: 7,
    subject: "Mathematics",
    section: "Calculus",
    question: "The value of $\\lim_{x \\to 0} \\frac{1 - \\cos 2x}{x^2}$ is",
    options: ["1/2", "1", "2", "0"],
    answer: 2,
    solution: "Using $1 - \\cos 2x = 2\\sin^2 x$, the limit is $\\lim_{x \\to 0} \\frac{2\\sin^2 x}{x^2} = 2(1)^2 = 2$."
  },
  {
    id: 22,
    set: 7,
    subject: "Mathematics",
    section: "Calculus",
    question: "For the function $f(x) = x^2 - 4x + 3$ on the interval $[1, 3]$, the value of $c$ satisfying Rolle's theorem is",
    options: ["1.5", "2.0", "2.5", "4/3"],
    answer: 1,
    solution: "$f(1) = f(3) = 0$. By Rolle's theorem, $f'(c) = 2c - 4 = 0 \\implies c = 2.0$."
  },
  {
    id: 23,
    set: 7,
    subject: "Mathematics",
    section: "Calculus",
    question: "The function $f(x) = x^3 - 3x^2 + 3x - 100$ is",
    options: [
      "Monotonically increasing everywhere",
      "Monotonically decreasing everywhere",
      "Increasing for $x > 1$ and decreasing for $x < 1$",
      "Decreasing for $x > 1$ and increasing for $x < 1$"
    ],
    answer: 0,
    solution: "$f'(x) = 3x^2 - 6x + 3 = 3(x - 1)^2 \\ge 0$ for all $x \\in \\mathbb{R}$. Since $f'(x) \\ge 0$ everywhere and only vanishes at $x = 1$, $f(x)$ is monotonically increasing everywhere."
  },
  {
    id: 24,
    set: 7,
    subject: "Mathematics",
    section: "Calculus",
    question: "If $y = A\\sin x + B\\cos x$, then $\\frac{d^2y}{dx^2} + y$ is equal to",
    options: ["1", "0", "-1", "$2y$"],
    answer: 1,
    solution: "Differentiating twice gives $y'' = -A\\sin x - B\\cos x = -y \\implies \\frac{d^2y}{dx^2} + y = 0$."
  },
  {
    id: 25,
    set: 7,
    subject: "Mathematics",
    section: "Application of Derivatives",
    question: "The rate of change of the volume of a sphere with respect to its surface area when the radius is $2\\text{ cm}$ is",
    options: ["$1\\text{ cm}$", "$2\\text{ cm}$", "$3\\text{ cm}$", "$4\\text{ cm}$"],
    answer: 0,
    solution: "$\\frac{dV}{dr} = 4\\pi r^2$ and $\\frac{dS}{dr} = 8\\pi r$. Then $\\frac{dV}{dS} = \\frac{4\\pi r^2}{8\\pi r} = \\frac{r}{2}$. At $r = 2\\text{ cm}$, $\\frac{dV}{dS} = \\frac{2}{2} = 1\\text{ cm}$."
  },
  {
    id: 26,
    set: 7,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "The value of the integral $\\int e^x (f(x) + f'(x)) \\, dx$ is equal to",
    options: [
      "$e^x f(x) + C$",
      "$e^x f'(x) + C$",
      "$e^{-x} f(x) + C$",
      "$f(x) + C$"
    ],
    answer: 0,
    solution: "By the product rule, $\\frac{d}{dx}(e^x f(x)) = e^x(f(x) + f'(x))$. Integrating both sides gives $e^x f(x) + C$."
  },
  {
    id: 27,
    set: 7,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "The area of the region bounded by the curve $y = \\sin x$, the x-axis, and the lines $x = 0$ and $x = \\pi$ is",
    options: ["$1\\text{ sq unit}$", "$2\\text{ sq units}$", "$\\pi\\text{ sq units}$", "$\\pi/2\\text{ sq units}$"],
    answer: 1,
    solution: "Area $= \\int_{0}^{\\pi} \\sin x \\, dx = [-\\cos x]_{0}^{\\pi} = -(-1) - (-1) = 2\\text{ sq units}$."
  },
  {
    id: 28,
    set: 7,
    subject: "Mathematics",
    section: "Definite Integrals",
    question: "The value of $\\int_{-\\pi/2}^{\\pi/2} \\sin^3 x \\cos^2 x \\, dx$ is",
    options: ["1", "0", "$\\pi/4$", "$\\pi/2$"],
    answer: 1,
    solution: "The integrand $g(x) = \\sin^3 x \\cos^2 x$ is an odd function because $g(-x) = -g(x)$. Over the symmetric interval $[-\\pi/2, \\pi/2]$, the integral is $0$."
  },
  {
    id: 29,
    set: 7,
    subject: "Mathematics",
    section: "Probability",
    question: "If $A$ and $B$ are independent events such that $P(A) = 0.3$ and $P(B) = 0.4$, then $P(A \\cup B)$ is",
    options: ["0.12", "0.70", "0.58", "0.42"],
    answer: 2,
    solution: "For independent events, $P(A \\cap B) = P(A)P(B) = 0.12$. Thus $P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0.3 + 0.4 - 0.12 = 0.58$."
  },
  {
    id: 30,
    set: 7,
    subject: "Mathematics",
    section: "Statistics",
    question: "If the variance of a data set is 16, what is its standard deviation?",
    options: ["256", "8", "4", "16"],
    answer: 2,
    solution: "Standard deviation is the positive square root of variance: $\\sigma = \\sqrt{16} = 4$."
  }
];