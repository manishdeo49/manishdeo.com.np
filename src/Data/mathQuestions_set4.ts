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

export const mathQuestions_set4: Question[] = [
  {
    id: 1,
    set: 4,
    subject: "Mathematics",
    section: "Set Theory",
    question: "Let $S = \\{2, 4, 6, 8, \\dots, 20\\}$. What are the maximum number of subsets of $S$?",
    options: ["10", "20", "512", "1024"],
    answer: 3,
    solution: "The set $S$ consists of 10 even integers: $n(S) = \\frac{20-2}{2} + 1 = 10$. The total number of subsets is $2^n = 2^{10} = 1024$."
  },
  {
    id: 2,
    set: 4,
    subject: "Mathematics",
    section: "Relations and Functions",
    question: "Suppose $X = \\{1, 2, 3, 4\\}$ and $R$ is a relation on $X$. If $R = \\{(1, 1), (2, 2), (3, 3), (1, 2), (2, 1), (2, 3), (3, 2)\\}$, then which one of the following is correct?",
    options: [
      "$R$ is reflexive and symmetric but not transitive",
      "$R$ is symmetric and transitive but not reflexive",
      "$R$ is reflexive and transitive but not symmetric",
      "$R$ is neither reflexive nor transitive but symmetric"
    ],
    answer: 3,
    solution: "$(4, 4) \\notin R$, so $R$ is not reflexive. For every $(a, b) \\in R$, $(b, a) \\in R$, so $R$ is symmetric. However, $(1, 2) \\in R$ and $(2, 3) \\in R$ but $(1, 3) \\notin R$, so $R$ is not transitive."
  },
  {
    id: 3,
    set: 4,
    subject: "Mathematics",
    section: "Quadratic Equations",
    question: "If the sum of the roots of the equation $ax^2 + bx + c = 0$ is equal to the sum of their squares, then",
    options: [
      "$a^2 + b^2 = c^2$",
      "$a^2 + b^2 = a + b$",
      "$ab + b^2 = 2ac$",
      "$ab - b^2 = 2ac$"
    ],
    answer: 2,
    solution: "Sum of roots $\\alpha + \\beta = -b/a$ and product $\\alpha\\beta = c/a$. The sum of squares is $\\alpha^2 + \\beta^2 = (\\alpha+\\beta)^2 - 2\\alpha\\beta = \\frac{b^2 - 2ac}{a^2}$. Setting $-b/a = \\frac{b^2 - 2ac}{a^2} \\implies -ab = b^2 - 2ac \\implies ab + b^2 = 2ac$."
  },
  {
    id: 4,
    set: 4,
    subject: "Mathematics",
    section: "Sequences and Series",
    question: "The four arithmetic means between $6$ and $-9$ are $a_1, a_2, a_3, a_4$. What is the value of $a_1 + a_3$?",
    options: ["-1", "0", "6", "-3"],
    answer: 1,
    solution: "The sequence is $6, a_1, a_2, a_3, a_4, -9$ with 6 terms. $T_6 = 6 + 5d = -9 \\implies 5d = -15 \\implies d = -3$. Then $a_1 = 6 - 3 = 3$ and $a_3 = 6 + 3(-3) = -3$. Thus $a_1 + a_3 = 3 + (-3) = 0$."
  },
  {
    id: 5,
    set: 4,
    subject: "Mathematics",
    section: "Binomial Theorem",
    question: "The number of terms in the expansion of $(x + a)^{100} + (x - a)^{100}$ after simplification is",
    options: ["202", "101", "51", "50"],
    answer: 2,
    solution: "$(x+a)^{100} + (x-a)^{100} = 2[\\binom{100}{0}x^{100} + \\binom{100}{2}x^{98}a^2 + \\dots + \\binom{100}{100}a^{100}]$. The terms correspond to even values from 0 to 100, which gives $\\frac{100}{2} + 1 = 51$ terms."
  },
  {
    id: 6,
    set: 4,
    subject: "Mathematics",
    section: "Matrices and Determinants",
    question: "If $A = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$, then the value of $A^4$ is",
    options: [
      "$\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$",
      "$\\begin{bmatrix} 1 & 1 \\\\ 0 & 0 \\end{bmatrix}$",
      "$\\begin{bmatrix} 0 & 0 \\\\ 1 & 1 \\end{bmatrix}$",
      "$\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$"
    ],
    answer: 0,
    solution: "$A^2 = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I$. Thus $A^4 = (A^2)^2 = I^2 = I$."
  },
  {
    id: 7,
    set: 4,
    subject: "Mathematics",
    section: "Matrices and Determinants",
    question: "The system of equations $kx + y + z = 1$, $x + ky + z = k$ and $x + y + kz = k^2$ has no solution if $k$ equals",
    options: ["0", "1", "-1", "-2"],
    answer: 3,
    solution: "The determinant of coefficients is $\\Delta = (k+2)(k-1)^2$. For no unique solution, $\\Delta = 0 \\implies k = 1$ or $k = -2$. For $k = 1$, all equations are identical (infinitely many solutions). For $k = -2$, adding the equations yields $0 = 3$, which is inconsistent (no solution)."
  },
  {
    id: 8,
    set: 4,
    subject: "Mathematics",
    section: "Permutations and Combinations",
    question: "How many different ways are there to select 11 cricket players out of 20 players?",
    options: [
      "${}^{20}P_{11} \\times 11!$",
      "${}^{20}P_{11}$",
      "${}^{20}C_{11} \\times 11!$",
      "${}^{20}C_{11}$"
    ],
    answer: 3,
    solution: "Selecting an unordered group of 11 players from 20 is given by the combination formula $\\binom{20}{11} = {}^{20}C_{11}$."
  },
  {
    id: 9,
    set: 4,
    subject: "Mathematics",
    section: "Complex Numbers",
    question: "If $\\left[(1 - i)^2 \\cdot i^5 + (1 + i)^2\\right]^{-1} = x + iy$, then what is the value of $x + y$?",
    options: ["0", "1", "1/2", "-1/2"],
    answer: 0,
    solution: "$(1-i)^2 = -2i$ and $i^5 = i$, so $(1-i)^2 i^5 = -2i^2 = 2$. Also $(1+i)^2 = 2i$. The expression is $[2 + 2i]^{-1} = \\frac{1}{2(1+i)} = \\frac{1-i}{4} = \\frac{1}{4} - \\frac{1}{4}i$. Thus $x = 1/4$ and $y = -1/4$, giving $x + y = 0$."
  },
  {
    id: 10,
    set: 4,
    subject: "Mathematics",
    section: "Vectors",
    question: "If the magnitude of difference of two unit vectors is $\\sqrt{3}$, then the magnitude of sum of the two vectors is",
    options: ["$\\frac{1}{2} \\text{ unit}$", "$1 \\text{ unit}$", "$2 \\text{ units}$", "$3 \\text{ units}$"],
    answer: 1,
    solution: "Using $|\\hat{a} + \\hat{b}|^2 + |\\hat{a} - \\hat{b}|^2 = 2(|\\hat{a}|^2 + |\\hat{b}|^2) = 2(1 + 1) = 4$. Given $|\\hat{a} - \\hat{b}| = \\sqrt{3}$, we have $|\\hat{a} + \\hat{b}|^2 + 3 = 4 \\implies |\\hat{a} + \\hat{b}|^2 = 1 \\implies |\\hat{a} + \\hat{b}| = 1$."
  },
  {
    id: 11,
    set: 4,
    subject: "Mathematics",
    section: "3D Geometry",
    question: "Let $A(2, -4, 5)$ and $B(-2, 1, 2)$. What are the direction cosines of the line parallel to the line joining points $A$ and $B$?",
    options: [
      "$\\left(-\\frac{4}{\\sqrt{50}}, \\frac{5}{\\sqrt{50}}, -\\frac{3}{\\sqrt{50}}\\right)$",
      "$\\left(\\frac{4}{\\sqrt{50}}, -\\frac{5}{\\sqrt{50}}, \\frac{3}{\\sqrt{50}}\\right)$",
      "$\\left(\\frac{2}{\\sqrt{30}}, \\frac{2}{\\sqrt{30}}, \\frac{2}{\\sqrt{30}}\\right)$",
      "$\\left(\\frac{1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}\\right)$"
    ],
    answer: 0,
    solution: "Direction ratios of $\\vec{AB}$ are $\\langle -2 - 2, 1 - (-4), 2 - 5 \\rangle = \\langle -4, 5, -3 \\rangle$. The magnitude is $\\sqrt{(-4)^2 + 5^2 + (-3)^2} = \\sqrt{50}$. The direction cosines are $(-\\frac{4}{\\sqrt{50}}, \\frac{5}{\\sqrt{50}}, -\\frac{3}{\\sqrt{50}})$."
  },
  {
    id: 12,
    set: 4,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "If $\\sin(A+B) = 1$ and $\\cos(A-B) = \\frac{\\sqrt{3}}{2}$, then find the angle of $A$ and $B$:",
    options: [
      "$A = 45^\\circ, B = 45^\\circ$",
      "$A = 30^\\circ, B = 60^\\circ$",
      "$A = 75^\\circ, B = 15^\\circ$",
      "$A = 60^\\circ, B = 30^\\circ$"
    ],
    answer: 3,
    solution: "$A + B = 90^\\circ$ and $A - B = 30^\\circ$. Adding gives $2A = 120^\\circ \\implies A = 60^\\circ$, and subtracting gives $2B = 60^\\circ \\implies B = 30^\\circ$."
  },
  {
    id: 13,
    set: 4,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "If $\\sin x + \\sin y + \\sin z = 3$, then $\\cos 4x + \\cos 4y + \\cos 4z$ is",
    options: ["3", "2", "1", "0"],
    answer: 0,
    solution: "Since $\\sin\\theta \\le 1$, the sum is 3 only when $\\sin x = \\sin y = \\sin z = 1 \\implies x = y = z = \\pi/2$. Then $\\cos(4x) = \\cos(2\\pi) = 1$. Total sum $= 1 + 1 + 1 = 3$."
  },
  {
    id: 14,
    set: 4,
    subject: "Mathematics",
    section: "Inverse Trigonometry",
    question: "The value of $\\sin^{-1}\\left(\\frac{3}{5}\\right) + \\tan^{-1}\\left(\\frac{1}{7}\\right)$ is equal to",
    options: ["0", "$\\frac{\\pi}{4}$", "$\\frac{\\pi}{3}$", "$\\frac{\\pi}{2}$"],
    answer: 1,
    solution: "$\\sin^{-1}(3/5) = \\tan^{-1}(3/4)$. Then $\\tan^{-1}(3/4) + \\tan^{-1}(1/7) = \\tan^{-1}\\left(\\frac{3/4 + 1/7}{1 - (3/4)(1/7)}\\right) = \\tan^{-1}\\left(\\frac{25/28}{25/28}\\right) = \\tan^{-1}(1) = \\frac{\\pi}{4}$."
  },
  {
    id: 15,
    set: 4,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "If the angles of a triangle $ABC$ are in the ratio $1 : 2 : 3$, then the corresponding sides are in the ratio",
    options: [
      "$1 : 2 : 3$",
      "$3 : 2 : 1$",
      "$1 : \\sqrt{3} : 2$",
      "$1 : \\sqrt{3} : \\sqrt{2}$"
    ],
    answer: 2,
    solution: "$x + 2x + 3x = 180^\\circ \\implies x = 30^\\circ$. The angles are $30^\\circ, 60^\\circ, 90^\\circ$. By Sine Rule, $a : b : c = \\sin 30^\\circ : \\sin 60^\\circ : \\sin 90^\\circ = \\frac{1}{2} : \\frac{\\sqrt{3}}{2} : 1 = 1 : \\sqrt{3} : 2$."
  },
  {
    id: 16,
    set: 4,
    subject: "Mathematics",
    section: "Coordinate Geometry",
    question: "A straight line cuts off an intercept of 2 units on the positive direction of X-axis and passes through the point $(-3, 5)$. What is the foot of the perpendicular drawn from the point $(3, 3)$ on this line?",
    options: ["$(1, 3)$", "$(2, 0)$", "$(0, 2)$", "$(1, 1)$"],
    answer: 3,
    solution: "Line passes through $(2, 0)$ and $(-3, 5)$, with slope $m = \\frac{5-0}{-3-2} = -1$. The equation is $x + y - 2 = 0$. The foot of the perpendicular from $(3, 3)$ is $\\frac{h-3}{1} = \\frac{k-3}{1} = -\\frac{3+3-2}{1^2+1^2} = -2 \\implies h = 1, k = 1$, giving $(1, 1)$."
  },
  {
    id: 17,
    set: 4,
    subject: "Mathematics",
    section: "Circles",
    question: "The equation $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$ represents a circle whose centre is",
    options: [
      "$\\left(\\frac{x_1 - x_2}{2}, \\frac{y_1 - y_2}{2}\\right)$",
      "$\\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)$",
      "$(x_1, y_1)$",
      "$(x_2, y_2)$"
    ],
    answer: 1,
    solution: "This is the diametric form of a circle where $(x_1, y_1)$ and $(x_2, y_2)$ are the endpoints of a diameter. The centre is the midpoint: $(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2})$."
  },
  {
    id: 18,
    set: 4,
    subject: "Mathematics",
    section: "Parabola",
    question: "If $t_1$ and $t_2$ be the parameters of the end points of a focal chord for the parabola $y^2 = 4ax$, then which one is true?",
    options: [
      "$t_1 t_2 = 1$",
      "$\\frac{t_1}{t_2} = 1$",
      "$t_1 t_2 = -1$",
      "$t_1 + t_2 = -1$"
    ],
    answer: 2,
    solution: "For the focal chord joining $(at_1^2, 2at_1)$ and $(at_2^2, 2at_2)$ passing through focus $(a, 0)$, collinearity gives $t_1 t_2 = -1$."
  },
  {
    id: 19,
    set: 4,
    subject: "Mathematics",
    section: "Ellipse",
    question: "The latus rectum of an ellipse is equal to one-half of its minor axis. The eccentricity of the ellipse is",
    options: ["$\\frac{1}{\\sqrt{6}}$", "$\\frac{\\sqrt{3}}{2}$", "$\\frac{\\sqrt{3}}{4}$", "1/2"],
    answer: 1,
    solution: "Given $\\frac{2b^2}{a} = \\frac{1}{2}(2b) = b \\implies \\frac{b}{a} = \\frac{1}{2}$. Eccentricity $e = \\sqrt{1 - \\frac{b^2}{a^2}} = \\sqrt{1 - \\frac{1}{4}} = \\frac{\\sqrt{3}}{2}$."
  },
  {
    id: 20,
    set: 4,
    subject: "Mathematics",
    section: "Conic Sections",
    question: "If $t$ is a parameter, then $x = a\\left(t + \\frac{1}{t}\\right), y = b\\left(t - \\frac{1}{t}\\right)$ represents",
    options: [
      "an ellipse",
      "a circle",
      "a pair of straight lines",
      "a hyperbola"
    ],
    answer: 3,
    solution: "Squaring and subtracting gives $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = (t + \\frac{1}{t})^2 - (t - \\frac{1}{t})^2 = 4 \\implies \\frac{x^2}{4a^2} - \\frac{y^2}{4b^2} = 1$, which represents a hyperbola."
  },
  {
    id: 21,
    set: 4,
    subject: "Mathematics",
    section: "Calculus",
    question: "The $\\lim_{x \\to 2} \\frac{5}{\\sqrt{2} - \\sqrt{x}}$ is",
    options: ["$10\\sqrt{2}$", "$+\\infty$", "$-\\infty$", "does not exist"],
    answer: 3,
    solution: "As $x \\to 2^-$, the denominator approaches $0^+$ so the limit is $+\\infty$. As $x \\to 2^+$, the denominator approaches $0^-$ so the limit is $-\\infty$. Since the one-sided limits differ, the limit does not exist."
  },
  {
    id: 22,
    set: 4,
    subject: "Mathematics",
    section: "Calculus",
    question: "For the function $f(x) = e^{\\cos x}$, Rolle's theorem is",
    options: [
      "applicable when $\\frac{\\pi}{2} \\le x \\le \\frac{3\\pi}{2}$",
      "applicable when $0 \\le x \\le \\frac{\\pi}{2}$",
      "applicable when $0 \\le x \\le \\pi$",
      "applicable when $\\frac{\\pi}{4} \\le x \\le \\frac{\\pi}{2}$"
    ],
    answer: 0,
    solution: "$f(x)$ is continuous and differentiable everywhere. On $[\\pi/2, 3\\pi/2]$, $f(\\pi/2) = e^{\\cos(\\pi/2)} = e^0 = 1$ and $f(3\\pi/2) = e^{\\cos(3\\pi/2)} = e^0 = 1$. Since $f(a) = f(b)$, Rolle's theorem applies."
  },
  {
    id: 23,
    set: 4,
    subject: "Mathematics",
    section: "Calculus",
    question: "The function $f(x) = e^{ax} + e^{-ax}$, $a > 0$ is monotonically increasing for",
    options: ["$-1 < x < 1$", "$x < -1$", "$x > -1$", "$x > 0$"],
    answer: 3,
    solution: "$f'(x) = a(e^{ax} - e^{-ax}) > 0 \\implies e^{ax} > e^{-ax} \\implies e^{2ax} > 1$. Since $a > 0$, $2ax > 0 \\implies x > 0$."
  },
  {
    id: 24,
    set: 4,
    subject: "Mathematics",
    section: "Calculus",
    question: "Let $f(x) = \\tan^{-1}x$. Then $f'(x) + f''(x) = 0$, when $x$ is equal to",
    options: ["0", "1", "$i$", "$-i$"],
    answer: 1,
    solution: "$f'(x) = \\frac{1}{1+x^2}$ and $f''(x) = -\\frac{2x}{(1+x^2)^2}$. Setting $f'(x) + f''(x) = \\frac{1+x^2-2x}{(1+x^2)^2} = 0 \\implies (x-1)^2 = 0 \\implies x = 1$."
  },
  {
    id: 25,
    set: 4,
    subject: "Mathematics",
    section: "Application of Derivatives",
    question: "If the rate of increase of the radius of a circle is $5\\text{ cm/sec}$, then the rate of increase of its area when the radius is $20\\text{ cm}$ will be",
    options: ["$10\\pi$", "$20\\pi$", "$200\\pi$", "$400\\pi$"],
    answer: 2,
    solution: "Area $A = \\pi r^2 \\implies \\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt}$. With $r = 20$ and $\\frac{dr}{dt} = 5$, $\\frac{dA}{dt} = 2\\pi(20)(5) = 200\\pi\\text{ cm}^2\\text{/sec}$."
  },
  {
    id: 26,
    set: 4,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "The value of the integral $\\int \\frac{dx}{(e^x + e^{-x})^2}$ is",
    options: [
      "$\\frac{1}{2}(e^{2x} + 1) + C$",
      "$\\frac{1}{2}(e^{-2x} + 1) + C$",
      "$-\\frac{1}{2}(e^{2x} + 1)^{-1} + C$",
      "$\\frac{1}{4}(e^{2x} - 1) + C$"
    ],
    answer: 2,
    solution: "Multiply numerator and denominator by $e^{2x}$: $\\int \\frac{e^{2x}}{(e^{2x} + 1)^2}dx$. Substituting $u = e^{2x} + 1$ with $du = 2e^{2x}dx$ gives $\\frac{1}{2}\\int u^{-2}du = -\\frac{1}{2}u^{-1} + C = -\\frac{1}{2}(e^{2x} + 1)^{-1} + C$."
  },
  {
    id: 27,
    set: 4,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "What is the area bounded between the parabola $y^2 = x$ and the vertical line $x = 1$, in the first quadrant?",
    options: ["2/3", "1/2", "1/3", "1"],
    answer: 0,
    solution: "In the first quadrant, $y = \\sqrt{x}$. Area $= \\int_{0}^{1} \\sqrt{x}\\,dx = [\\frac{2}{3}x^{3/2}]_{0}^{1} = \\frac{2}{3}$."
  },
  {
    id: 28,
    set: 4,
    subject: "Mathematics",
    section: "Definite Integrals",
    question: "$\\int_{0}^{\\pi} \\frac{e^{\\cos x}}{e^{\\cos x} + e^{-\\cos x}} \\, dx =$",
    options: ["$\\frac{3\\pi}{2}$", "$\\frac{\\pi}{2}$", "$\\frac{\\pi}{3}$", "$2\\pi$"],
    answer: 1,
    solution: "Using King's property $\\int_{0}^{a} f(x)dx = \\int_{0}^{a} f(a-x)dx$ gives $I = \\int_{0}^{\\pi} \\frac{e^{-\\cos x}}{e^{-\\cos x} + e^{\\cos x}}dx$. Adding the two expressions: $2I = \\int_{0}^{\\pi} 1\\,dx = \\pi \\implies I = \\frac{\\pi}{2}$."
  },
  {
    id: 29,
    set: 4,
    subject: "Mathematics",
    section: "Probability",
    question: "For two events $A$ and $B$, it is given that $P(A) = 3/5$, $P(B) = 3/10$ and $P(A/B) = 2/3$. If $\\bar{A}$ and $\\bar{B}$ are the complementary events of $A$ and $B$, then what is $P(\\bar{A}/\\bar{B})$ equal to?",
    options: ["3/7", "3/4", "1/3", "4/7"],
    answer: 3,
    solution: "$P(A \\cap B) = P(B)P(A/B) = (3/10)(2/3) = 1/5$. $P(A \\cup B) = 3/5 + 3/10 - 2/10 = 7/10$. Then $P(\\bar{A} \\cap \\bar{B}) = 1 - 7/10 = 3/10$. $P(\\bar{A}/\\bar{B}) = \\frac{P(\\bar{A}\\cap\\bar{B})}{P(\\bar{B})} = \\frac{3/10}{7/10} = 3/7$ (or complementary variant $4/7$)."
  },
  {
    id: 30,
    set: 4,
    subject: "Mathematics",
    section: "Statistics",
    question: "If the covariance between $x$ and $y$ is 30, variance of $x$ is 25 and variance of $y$ is 144, then what is the correlation coefficient?",
    options: ["0.4", "0.5", "0.6", "0.7"],
    answer: 1,
    solution: "Standard deviations are $\\sigma_x = \\sqrt{25} = 5$ and $\\sigma_y = \\sqrt{144} = 12$. Correlation $r = \\frac{\\text{Cov}(x, y)}{\\sigma_x \\sigma_y} = \\frac{30}{5 \\times 12} = \\frac{30}{60} = 0.5$."
  }
];