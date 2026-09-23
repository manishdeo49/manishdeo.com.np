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

export const mathQuestions_set10: Question[] = [
  {
    id: 1,
    set: 10,
    subject: "Mathematics",
    section: "Logarithms",
    question: "If $\\log_2(x - 3) = 3$, then the value of $x$ is:",
    options: ["8", "9", "11", "12"],
    answer: 2,
    solution: "Converting to exponential form gives $x - 3 = 2^3 = 8 \\implies x = 11$."
  },
  {
    id: 2,
    set: 10,
    subject: "Mathematics",
    section: "Sequences and Series",
    question: "The value of the infinite series $1 - \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{4} + \\dots$ is equal to:",
    options: ["$\\ln 2$", "$e$", "1", "$\\ln 3$"],
    answer: 0,
    solution: "Using the Mercator series expansion $\\ln(1 + x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots$ evaluated at $x = 1$ gives $\\ln 2$."
  },
  {
    id: 3,
    set: 10,
    subject: "Mathematics",
    section: "Matrices and Determinants",
    question: "If $A$ is an orthogonal matrix, then the determinant of $A$ ($|A|$) is:",
    options: ["0", "1 only", "-1 only", "$\\pm 1$"],
    answer: 3,
    solution: "For an orthogonal matrix, $A^T A = I$. Taking determinants gives $|A^T||A| = |A|^2 = 1 \\implies |A| = \\pm 1$."
  },
  {
    id: 4,
    set: 10,
    subject: "Mathematics",
    section: "Complex Numbers",
    question: "The value of $(1 + i)^4$ is:",
    options: ["4", "-4", "$4i$", "$-4i$"],
    answer: 1,
    solution: "$(1 + i)^2 = 1 + 2i - 1 = 2i$. Squaring again gives $(2i)^2 = 4i^2 = -4$."
  },
  {
    id: 5,
    set: 10,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "In any $\\triangle ABC$, the value of the expression $a\\cos B + b\\cos A$ is equal to:",
    options: ["$c$", "$2c$", "$\\frac{c}{2}$", "$a + b$"],
    answer: 0,
    solution: "By the projection formula in triangle geometry, $a\\cos B + b\\cos A = c$."
  },
  {
    id: 6,
    set: 10,
    subject: "Mathematics",
    section: "Inverse Trigonometry",
    question: "What is the value of $\\tan^{-1}(1) + \\tan^{-1}(2) + \\tan^{-1}(3)$?",
    options: ["$\\frac{\\pi}{2}$", "$\\pi$", "$\\frac{3\\pi}{4}$", "0"],
    answer: 1,
    solution: "Since $2 \\times 3 > 1$, $\\tan^{-1}(2) + \\tan^{-1}(3) = \\pi + \\tan^{-1}\\left(\\frac{2+3}{1-6}\\right) = \\pi - \\frac{\\pi}{4}$. Adding $\\tan^{-1}(1) = \\frac{\\pi}{4}$ gives $\\pi$."
  },
  {
    id: 7,
    set: 10,
    subject: "Mathematics",
    section: "Coordinate Geometry",
    question: "The distance between the parallel lines $3x - 4y + 5 = 0$ and $6x - 8y + 1 = 0$ is:",
    options: ["$\\frac{9}{10}$", "$\\frac{4}{5}$", "1", "$\\frac{1}{2}$"],
    answer: 0,
    solution: "Rewriting the first line as $6x - 8y + 10 = 0$. The perpendicular distance is $d = \\frac{|10 - 1|}{\\sqrt{6^2 + (-8)^2}} = \\frac{9}{10}$."
  },
  {
    id: 8,
    set: 10,
    subject: "Mathematics",
    section: "Coordinate Geometry",
    question: "If the equation $x^2 - 5xy + 4y^2 = 0$ represents two straight lines, the angle between them is:",
    options: [
      "$\\tan^{-1}\\left(\\frac{3}{5}\\right)$",
      "$\\tan^{-1}\\left(\\frac{5}{3}\\right)$",
      "$45^\\circ$",
      "$30^\\circ$"
    ],
    answer: 0,
    solution: "Here $a = 1$, $h = -5/2$, and $b = 4$. $\\tan\\theta = \\left|\\frac{2\\sqrt{25/4 - 4}}{1 + 4}\\right| = \\frac{2(3/2)}{5} = \\frac{3}{5} \\implies \\theta = \\tan^{-1}\\left(\\frac{3}{5}\\right)$."
  },
  {
    id: 9,
    set: 10,
    subject: "Mathematics",
    section: "Conic Sections",
    question: "The eccentricity of the conic section given by $x^2 - 4x - 8y + 12 = 0$ is:",
    options: ["0", "1", "1/2", "2"],
    answer: 1,
    solution: "Completing the square gives $(x - 2)^2 = 8(y - 1)$, which represents a parabola. The eccentricity of every parabola is 1."
  },
  {
    id: 10,
    set: 10,
    subject: "Mathematics",
    section: "Circles",
    question: "The length of the x-intercept made by the circle $x^2 + y^2 - 10x + 2y + 9 = 0$ is:",
    options: ["4", "6", "8", "10"],
    answer: 2,
    solution: "The x-intercept is $2\\sqrt{g^2 - c}$. Here $g = -5$ and $c = 9$. $\\text{Intercept} = 2\\sqrt{25 - 9} = 2(4) = 8$."
  },
  {
    id: 11,
    set: 10,
    subject: "Mathematics",
    section: "Calculus",
    question: "The value of $\\lim_{x \\to 0} \\frac{\\tan 3x}{\\sin 2x}$ is:",
    options: ["2/3", "3/2", "1", "0"],
    answer: 1,
    solution: "$\\lim_{x \\to 0} \\frac{\\frac{\\tan 3x}{3x} \\cdot 3x}{\\frac{\\sin 2x}{2x} \\cdot 2x} = \\frac{3}{2} \\cdot \\frac{1}{1} = \\frac{3}{2}$."
  },
  {
    id: 12,
    set: 10,
    subject: "Mathematics",
    section: "Calculus",
    question: "If $y = x^3 - 2x$, the approximate change in $y$ (i.e., $\\Delta y$) when $x$ changes from 2 to 2.01 is:",
    options: ["0.01", "0.05", "0.1", "0.2"],
    answer: 2,
    solution: "$\\Delta y \\approx f'(2)dx$. Here $f'(x) = 3x^2 - 2 \\implies f'(2) = 10$. With $dx = 0.01$, $\\Delta y \\approx 10 \\times 0.01 = 0.1$."
  },
  {
    id: 13,
    set: 10,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "The value of the integral $\\int \\frac{2x}{x^2 + 5} \\, dx$ is:",
    options: [
      "$\\ln(x^2 + 5) + c$",
      "$2\\ln(x^2 + 5) + c$",
      "$\\frac{1}{2}\\ln(x^2 + 5) + c$",
      "$x^2 + 5 + c$"
    ],
    answer: 0,
    solution: "Let $u = x^2 + 5 \\implies du = 2x\\,dx$. The integral becomes $\\int \\frac{du}{u} = \\ln(x^2 + 5) + c$."
  },
  {
    id: 14,
    set: 10,
    subject: "Mathematics",
    section: "Definite Integrals",
    question: "If $\\int_{0}^{k} 4x^3 \\, dx = 16$, then the value of $k$ is:",
    options: ["1", "2", "-2", "$\\pm 2$"],
    answer: 1,
    solution: "$[x^4]_0^k = 16 \\implies k^4 = 16 \\implies k = 2$."
  },
  {
    id: 15,
    set: 10,
    subject: "Mathematics",
    section: "Differential Equations",
    question: "The order and degree of the differential equation $\\left(\\frac{d^2y}{dx^2}\\right)^2 + \\left(\\frac{dy}{dx}\\right)^4 = x$ are respectively:",
    options: ["2, 4", "4, 2", "2, 2", "1, 4"],
    answer: 2,
    solution: "The highest derivative is $\\frac{d^2y}{dx^2}$ (order 2), and its power is 2 (degree 2)."
  },
  {
    id: 16,
    set: 10,
    subject: "Mathematics",
    section: "Vectors",
    question: "If the vectors $\\vec{a} = 2\\hat{i} + 3\\hat{j} - \\hat{k}$ and $\\vec{b} = \\hat{i} - \\hat{j} + m\\hat{k}$ are perpendicular to each other, then the value of $m$ is:",
    options: ["1", "-1", "2", "0"],
    answer: 1,
    solution: "$\\vec{a} \\cdot \\vec{b} = (2)(1) + (3)(-1) + (-1)(m) = 0 \\implies 2 - 3 - m = 0 \\implies m = -1$."
  },
  {
    id: 17,
    set: 10,
    subject: "Mathematics",
    section: "Coordinate Geometry",
    question: "Three consecutive vertices of a parallelogram are $(1, 2)$, $(2, 3)$, and $(4, 1)$. The coordinates of the fourth vertex are:",
    options: ["$(3, 0)$", "$(5, 4)$", "$(2, 0)$", "$(3, 1)$"],
    answer: 0,
    solution: "Midpoint of diagonal $AC$ is $(\\frac{1+4}{2}, \\frac{2+1}{2}) = (2.5, 1.5)$. Midpoint of diagonal $BD$ is $(\\frac{2+x}{2}, \\frac{3+y}{2})$. Equating gives $x = 3$ and $y = 0$."
  },
  {
    id: 18,
    set: 10,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "If $\\sin x = \\frac{3}{5}$ and $x$ lies in the second quadrant, then the value of $\\sin 2x$ is:",
    options: ["24/25", "-24/25", "7/25", "-7/25"],
    answer: 1,
    solution: "In quadrant II, $\\cos x = -4/5$. Therefore, $\\sin 2x = 2\\sin x \\cos x = 2(3/5)(-4/5) = -24/25$."
  },
  {
    id: 19,
    set: 10,
    subject: "Mathematics",
    section: "Statistics",
    question: "For a moderately skewed distribution, the empirical relationship between Mean, Median, and Mode is:",
    options: [
      "$\\text{Mode} = 2\\text{ Median} - 3\\text{ Mean}$",
      "$\\text{Mode} = 3\\text{ Median} - 2\\text{ Mean}$",
      "$\\text{Median} = 3\\text{ Mode} - 2\\text{ Mean}$",
      "$\\text{Mean} = 3\\text{ Median} - 2\\text{ Mode}$"
    ],
    answer: 1,
    solution: "Karl Pearson's empirical relation states that $\\text{Mean} - \\text{Mode} = 3(\\text{Mean} - \\text{Median}) \\implies \\text{Mode} = 3\\text{ Median} - 2\\text{ Mean}$."
  },
  {
    id: 20,
    set: 10,
    subject: "Mathematics",
    section: "Probability",
    question: "Two dice are thrown simultaneously. The probability of getting a sum of exactly 7 is:",
    options: ["1/6", "1/12", "1/36"],
    answer: 0,
    solution: "Favorable pairs summing to 7 are $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$ (6 outcomes). Probability $= \\frac{6}{36} = \\frac{1}{6}$."
  },
  {
    id: 21,
    set: 10,
    subject: "Mathematics",
    section: "Calculus",
    question: "What is the derivative of $\\ln x$ with respect to $x^2$?",
    options: ["$\\frac{1}{2x^2}$", "$\\frac{2}{x^2}$", "$\\frac{1}{x^2}$", "$\\frac{1}{2x}$"],
    answer: 0,
    solution: "$\\frac{d(\\ln x)}{d(x^2)} = \\frac{d(\\ln x)/dx}{d(x^2)/dx} = \\frac{1/x}{2x} = \\frac{1}{2x^2}$."
  },
  {
    id: 22,
    set: 10,
    subject: "Mathematics",
    section: "Functions",
    question: "The domain of the function $f(x) = \\log_{10}(x - 4)$ is:",
    options: ["$(-\\infty, 4)$", "$[4, \\infty)$", "$(4, \\infty)$", "$(0, \\infty)$"],
    answer: 2,
    solution: "The argument of the logarithm must be strictly positive: $x - 4 > 0 \\implies x > 4$, giving the domain $(4, \\infty)$."
  },
  {
    id: 23,
    set: 10,
    subject: "Mathematics",
    section: "Calculus",
    question: "A particle moves such that its velocity $v = 2t + 1$ (in m/s). The distance traveled by the particle in the first 3 seconds is:",
    options: ["$9\\text{ m}$", "$10\\text{ m}$", "$12\\text{ m}$", "$15\\text{ m}$"],
    answer: 2,
    solution: "$s = \\int_0^3 (2t + 1)\\,dt = [t^2 + t]_0^3 = (3^2 + 3) - 0 = 12\\text{ m}$."
  },
  {
    id: 24,
    set: 10,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "The total area bounded by the curve $x^2 + y^2 = 9$ is:",
    options: [
      "$3\\pi\\text{ sq. units}$",
      "$9\\pi\\text{ sq. units}$",
      "$18\\pi\\text{ sq. units}$",
      "$36\\pi\\text{ sq. units}$"
    ],
    answer: 1,
    solution: "The equation represents a circle of radius $r = 3$. Area $= \\pi r^2 = \\pi(3^2) = 9\\pi\\text{ sq. units}$."
  },
  {
    id: 25,
    set: 10,
    subject: "Mathematics",
    section: "Calculus",
    question: "The derivative of $e^{\\sin x}$ with respect to $x$ at $x = 0$ is:",
    options: ["0", "1", "$e$", "-1"],
    answer: 1,
    solution: "$\\frac{d}{dx}(e^{\\sin x}) = e^{\\sin x}\\cos x$. Evaluating at $x = 0$ gives $e^{\\sin 0}\\cos 0 = e^0 \\cdot 1 = 1$."
  },
  {
    id: 26,
    set: 10,
    subject: "Mathematics",
    section: "3D Geometry",
    question: "What is the angle between the two lines having direction ratios $(1, 1, 1)$ and $(1, -1, 0)$?",
    options: ["$\\frac{\\pi}{6}$", "$\\frac{\\pi}{4}$", "$\\frac{\\pi}{3}$", "$\\frac{\\pi}{2}$"],
    answer: 3,
    solution: "The dot product is $(1)(1) + (1)(-1) + (1)(0) = 0$. Since the dot product is zero, the angle is $\\frac{\\pi}{2}$."
  },
  {
    id: 27,
    set: 10,
    subject: "Mathematics",
    section: "Binomial Theorem",
    question: "How many terms are there in the expansion of $\\left(\\frac{x}{y} + \\frac{y}{x} + 2\\right)^{15}$?",
    options: ["15", "16", "30", "31"],
    answer: 3,
    solution: "The base expression is a perfect square: $[(\\sqrt{x/y} + \\sqrt{y/x})^2]^{15} = (\\sqrt{x/y} + \\sqrt{y/x})^{30}$. The number of terms is $30 + 1 = 31$."
  },
  {
    id: 28,
    set: 10,
    subject: "Mathematics",
    section: "Set Theory",
    question: "In a class of 50 students, 30 play cricket and 20 play football. What is the maximum number of students who can play both games?",
    options: ["10", "20", "30", "50"],
    answer: 1,
    solution: "The maximum number of students in the intersection is bounded by the smaller set: $\\min(30, 20) = 20$."
  },
  {
    id: 29,
    set: 10,
    subject: "Mathematics",
    section: "Quadratic Equations",
    question: "If the sum of the coefficients $a + b + c = 0$, then the roots of the quadratic equation $ax^2 + bx + c = 0$ are:",
    options: [
      "$1, \\frac{c}{a}$",
      "$-1, \\frac{c}{a}$",
      "$1, -\\frac{c}{a}$",
      "$-1, -\\frac{c}{a}$"
    ],
    answer: 0,
    solution: "Since $a(1)^2 + b(1) + c = 0$, $x = 1$ is a root. By Vieta's relations, the product of the roots is $1 \\cdot x_2 = \\frac{c}{a}$, so the roots are $1, \\frac{c}{a}$."
  },
  {
    id: 30,
    set: 10,
    subject: "Mathematics",
    section: "Conic Sections",
    question: "The equation $Ax^2 + By^2 = 1$ represents a rectangular hyperbola if:",
    options: [
      "$A = B$",
      "$A = -B$",
      "$A \\times B = 1$",
      "$A + B = 1$"
    ],
    answer: 1,
    solution: "A conic without cross terms represents a rectangular hyperbola when the sum of the coefficients of $x^2$ and $y^2$ is zero: $A + B = 0 \\implies A = -B$."
  }
];