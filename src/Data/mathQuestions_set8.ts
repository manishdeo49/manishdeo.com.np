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

export const mathQuestions_set8: Question[] = [
  {
    id: 1,
    set: 8,
    subject: "Mathematics",
    section: "Quadratic Equations",
    question: "If $\\alpha$ and $\\beta$ are the roots of the equation $2x^2 - 3x + 1 = 0$, then the value of $\\alpha^2 + \\beta^2$ is:",
    options: ["1.25", "1.5", "0.5", "2"],
    answer: 0,
    solution: "From Vieta's formulas, $\\alpha + \\beta = 3/2$ and $\\alpha\\beta = 1/2$. Then $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta = (3/2)^2 - 2(1/2) = 9/4 - 1 = 5/4 = 1.25$."
  },
  {
    id: 2,
    set: 8,
    subject: "Mathematics",
    section: "Number Theory",
    question: "The last digit of $7^{105}$ is:",
    options: ["1", "3", "7", "9"],
    answer: 2,
    solution: "The units digit of powers of 7 follows a 4-step cycle: $7, 9, 3, 1$. Since $105 = 4 \\times 26 + 1$, $7^{105} \\equiv 7^1 \\equiv 7 \\pmod{10}$."
  },
  {
    id: 3,
    set: 8,
    subject: "Mathematics",
    section: "Conic Sections",
    question: "The eccentricity of the hyperbola $16x^2 - 9y^2 = 144$ is:",
    options: ["5/3", "5/4", "4/5", "3/5"],
    answer: 0,
    solution: "Dividing by 144 gives $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$. The eccentricity is $e = \\sqrt{1 + \\frac{b^2}{a^2}} = \\sqrt{1 + \\frac{16}{9}} = \\sqrt{\\frac{25}{9}} = \\frac{5}{3}$."
  },
  {
    id: 4,
    set: 8,
    subject: "Mathematics",
    section: "Matrices and Determinants",
    question: "If $A = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$, then the determinant of $A$ is:",
    options: ["0", "1", "-1", "$\\cos 2\\theta$"],
    answer: 1,
    solution: "$\\det(A) = (\\cos\\theta)(\\cos\\theta) - (-\\sin\\theta)(\\sin\\theta) = \\cos^2\\theta + \\sin^2\\theta = 1$."
  },
  {
    id: 5,
    set: 8,
    subject: "Mathematics",
    section: "Sequences and Series",
    question: "The sum of the infinite geometric series $1 + \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots$ is:",
    options: ["1.5", "2", "2.5", "Infinity"],
    answer: 1,
    solution: "For $a = 1$ and $r = 1/2$, the sum is $S_\\infty = \\frac{a}{1 - r} = \\frac{1}{1 - 1/2} = 2$."
  },
  {
    id: 6,
    set: 8,
    subject: "Mathematics",
    section: "Complex Numbers",
    question: "If $z = x + iy$ and $|z - 1| = |z + 1|$, then the locus of $z$ is:",
    options: ["x-axis", "y-axis", "A circle", "A parabola"],
    answer: 1,
    solution: "Squaring $|(x - 1) + iy|^2 = |(x + 1) + iy|^2$ gives $(x - 1)^2 + y^2 = (x + 1)^2 + y^2 \\implies -2x = 2x \\implies x = 0$, which represents the y-axis."
  },
  {
    id: 7,
    set: 8,
    subject: "Mathematics",
    section: "Vectors",
    question: "For any two non-zero vectors $\\vec{a}$ and $\\vec{b}$, the value of $|\\vec{a} \\times \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2$ is equal to:",
    options: [
      "$|\\vec{a}|^2 + |\\vec{b}|^2$",
      "$|\\vec{a}|^2|\\vec{b}|^2$",
      "0",
      "1"
    ],
    answer: 1,
    solution: "By Lagrange's identity, $|\\vec{a} \\times \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2 = |\\vec{a}|^2 |\\vec{b}|^2 (\\sin^2\\theta + \\cos^2\\theta) = |\\vec{a}|^2 |\\vec{b}|^2$."
  },
  {
    id: 8,
    set: 8,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "The maximum value of $f(x) = \\sin x \\cos x$ is:",
    options: ["1", "0.5", "2", "$\\sqrt{2}$"],
    answer: 1,
    solution: "$f(x) = \\frac{1}{2}\\sin 2x$. The maximum value of $\\sin 2x$ is $1$, so $f_{\\max} = 0.5$."
  },
  {
    id: 9,
    set: 8,
    subject: "Mathematics",
    section: "Calculus",
    question: "If $x^2 + y^2 = a^2$, then $\\frac{dy}{dx}$ is equal to:",
    options: ["$\\frac{y}{x}$", "$-\\frac{y}{x}$", "$\\frac{x}{y}$", "$-\\frac{x}{y}$"],
    answer: 3,
    solution: "Differentiating implicitly: $2x + 2y\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{x}{y}$."
  },
  {
    id: 10,
    set: 8,
    subject: "Mathematics",
    section: "Inverse Trigonometry",
    question: "The principal value of $\\sin^{-1}\\left(\\sin\\frac{2\\pi}{3}\\right)$ is:",
    options: ["$\\frac{2\\pi}{3}$", "$\\frac{\\pi}{3}$", "$-\\frac{\\pi}{3}$", "$\\frac{4\\pi}{3}$"],
    answer: 1,
    solution: "Since $\\frac{2\\pi}{3} \\notin [-\\pi/2, \\pi/2]$, rewrite as $\\sin(2\\pi/3) = \\sin(\\pi - \\pi/3) = \\sin(\\pi/3)$. Thus $\\sin^{-1}(\\sin(\\pi/3)) = \\frac{\\pi}{3}$."
  },
  {
    id: 11,
    set: 8,
    subject: "Mathematics",
    section: "Calculus",
    question: "The derivative of $y = e^{\\sin x}$ with respect to $x$ is:",
    options: [
      "$e^{\\sin x}$",
      "$e^{\\cos x}$",
      "$e^{\\sin x}\\cos x$",
      "$e^{\\sin x}\\sin x$"
    ],
    answer: 2,
    solution: "Using the chain rule, $\\frac{d}{dx}(e^{\\sin x}) = e^{\\sin x} \\cdot \\frac{d}{dx}(\\sin x) = e^{\\sin x}\\cos x$."
  },
  {
    id: 12,
    set: 8,
    subject: "Mathematics",
    section: "Calculus",
    question: "What is the derivative of $\\ln(x^2 + 1)$ with respect to $x$?",
    options: [
      "$\\frac{1}{x^2+1}$",
      "$\\frac{2x}{x^2+1}$",
      "$\\frac{x}{x^2+1}$",
      "$2x\\ln(x^2 + 1)$"
    ],
    answer: 1,
    solution: "By the chain rule, $\\frac{d}{dx}[\\ln(x^2 + 1)] = \\frac{1}{x^2 + 1} \\cdot 2x = \\frac{2x}{x^2 + 1}$."
  },
  {
    id: 13,
    set: 8,
    subject: "Mathematics",
    section: "Binomial Theorem",
    question: "In the binomial expansion of $\\left(x + \\frac{1}{x}\\right)^{10}$, the term independent of $x$ is:",
    options: ["120", "210", "252", "10"],
    answer: 2,
    solution: "General term is $T_{r+1} = \\binom{10}{r} x^{10-2r}$. For the constant term, $10 - 2r = 0 \\implies r = 5$. $T_6 = \\binom{10}{5} = 252$."
  },
  {
    id: 14,
    set: 8,
    subject: "Mathematics",
    section: "Probability",
    question: "Two dice are thrown simultaneously. The probability of getting a sum greater than 9 is:",
    options: ["1/6", "1/12", "5/36", "1/9"],
    answer: 0,
    solution: "Outcomes with sum $> 9$ are $(4,6), (5,5), (6,4)$ (sum 10); $(5,6), (6,5)$ (sum 11); and $(6,6)$ (sum 12), totaling 6 outcomes. Probability $= \\frac{6}{36} = \\frac{1}{6}$."
  },
  {
    id: 15,
    set: 8,
    subject: "Mathematics",
    section: "Calculus",
    question: "Evaluate $\\lim_{x \\to 0} \\frac{1 - \\cos 2x}{x^2}$:",
    options: ["0", "1", "2", "4"],
    answer: 2,
    solution: "Using $1 - \\cos 2x = 2\\sin^2 x$, the limit becomes $\\lim_{x \\to 0} \\frac{2\\sin^2 x}{x^2} = 2(1)^2 = 2$."
  },
  {
    id: 16,
    set: 8,
    subject: "Mathematics",
    section: "Calculus",
    question: "$\\lim_{n \\to \\infty} \\left(1 + \\frac{1}{n}\\right)^n$ is equal to:",
    options: ["1", "0", "$e$", "Infinity"],
    answer: 2,
    solution: "By standard definition of Euler's number, $\\lim_{n \\to \\infty} (1 + 1/n)^n = e$."
  },
  {
    id: 17,
    set: 8,
    subject: "Mathematics",
    section: "3D Geometry",
    question: "The equation of the plane passing through the point $(1, -2, 3)$ and parallel to the plane $2x - 3y + z = 5$ is:",
    options: [
      "$2x - 3y + z = 11$",
      "$2x - 3y + z = 0$",
      "$x - 2y + 3z = 5$",
      "$2x - 3y + z = 10$"
    ],
    answer: 0,
    solution: "The parallel plane has equation $2x - 3y + z = d$. Passing through $(1, -2, 3)$, $d = 2(1) - 3(-2) + 3 = 11$."
  },
  {
    id: 18,
    set: 8,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "The area of the region bounded by $y^2 = x$ and the line $x = 4$ is:",
    options: [
      "16/3 sq. units",
      "32/3 sq. units",
      "8/3 sq. units",
      "16 sq. units"
    ],
    answer: 1,
    solution: "By symmetry, $\\text{Area} = 2\\int_{0}^{4} \\sqrt{x}\\,dx = 2[\\frac{2}{3}x^{3/2}]_0^4 = \\frac{4}{3}(8) = \\frac{32}{3}\\text{ sq. units}$."
  },
  {
    id: 19,
    set: 8,
    subject: "Mathematics",
    section: "Parabola",
    question: "If the line $y = mx + 1$ is tangent to the parabola $y^2 = 4x$, then the value of $m$ is:",
    options: ["1", "2", "1/2", "-1"],
    answer: 0,
    solution: "For $y = mx + c$ to be tangent to $y^2 = 4ax$, $c = a/m$. Here $4a = 4 \\implies a = 1$ and $c = 1$. Thus $1 = 1/m \\implies m = 1$."
  },
  {
    id: 20,
    set: 8,
    subject: "Mathematics",
    section: "3D Geometry",
    question: "If a line makes angles $\\alpha, \\beta, \\gamma$ with the positive direction of coordinate axes, then $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma$ is equal to:",
    options: ["1", "2", "3", "0"],
    answer: 1,
    solution: "Since $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$, $(1 - \\sin^2\\alpha) + (1 - \\sin^2\\beta) + (1 - \\sin^2\\gamma) = 1 \\implies \\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$."
  },
  {
    id: 21,
    set: 8,
    subject: "Mathematics",
    section: "Permutations and Combinations",
    question: "How many different permutations can be made out of the letters of the word 'MATHEMATICS'?",
    options: [
      "$\\frac{11!}{2!2!2!}$",
      "$11!$",
      "$\\frac{11!}{2!}$",
      "$\\frac{11!}{3!}$"
    ],
    answer: 0,
    solution: "There are 11 letters with M, A, and T each repeating 2 times. Total permutations $= \\frac{11!}{2!2!2!}$."
  },
  {
    id: 22,
    set: 8,
    subject: "Mathematics",
    section: "Circles",
    question: "The radius of the circle $x^2 + y^2 - 6x + 8y - 11 = 0$ is:",
    options: ["5", "6", "11", "36"],
    answer: 1,
    solution: "Center is $(3, -4)$ and $c = -11$. Radius $r = \\sqrt{3^2 + (-4)^2 - (-11)} = \\sqrt{9 + 16 + 11} = \\sqrt{36} = 6$."
  },
  {
    id: 23,
    set: 8,
    subject: "Mathematics",
    section: "Circles",
    question: "The equation of the tangent to the circle $x^2 + y^2 = 25$ at the point $(3, 4)$ is:",
    options: [
      "$3x + 4y = 5$",
      "$4x + 3y = 25$",
      "$3x + 4y = 25$",
      "$3x - 4y = 25$"
    ],
    answer: 2,
    solution: "The equation of the tangent at $(x_1, y_1)$ is $xx_1 + yy_1 = r^2$. Substituting $(3, 4)$ gives $3x + 4y = 25$."
  },
  {
    id: 24,
    set: 8,
    subject: "Mathematics",
    section: "Logarithms",
    question: "If $\\log_2(\\log_3 x) = 1$, then the value of $x$ is:",
    options: ["3", "6", "8", "9"],
    answer: 3,
    solution: "$\\log_2(\\log_3 x) = 1 \\implies \\log_3 x = 2^1 = 2 \\implies x = 3^2 = 9$."
  },
  {
    id: 25,
    set: 8,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "$\\int \\frac{1}{x \\ln x} \\, dx$ is equal to:",
    options: [
      "$\\ln x + C$",
      "$\\ln(\\ln x) + C$",
      "$x \\ln x + C$",
      "$\\frac{1}{\\ln x} + C$"
    ],
    answer: 1,
    solution: "Let $u = \\ln x$, so $du = \\frac{1}{x}dx$. The integral is $\\int \\frac{1}{u}du = \\ln|u| + C = \\ln(\\ln x) + C$."
  },
  {
    id: 26,
    set: 8,
    subject: "Mathematics",
    section: "Calculus",
    question: "The slope of the tangent to the curve $y = x^2 - 2x + 1$ at $x = 3$ is:",
    options: ["2", "4", "6", "8"],
    answer: 1,
    solution: "$\\frac{dy}{dx} = 2x - 2$. At $x = 3$, the slope is $2(3) - 2 = 4$."
  },
  {
    id: 27,
    set: 8,
    subject: "Mathematics",
    section: "3D Geometry",
    question: "The normal vector to the plane $3x - 4y + 5z = 10$ is:",
    options: [
      "$3\\hat{i} + 4\\hat{j} - 5\\hat{k}$",
      "$3\\hat{i} - 4\\hat{j} + 5\\hat{k}$",
      "$\\hat{i} + \\hat{j} + \\hat{k}$",
      "$-3\\hat{i} + 4\\hat{j} + 5\\hat{k}$"
    ],
    answer: 1,
    solution: "The coefficients of $x, y, z$ represent the normal vector: $\\vec{n} = 3\\hat{i} - 4\\hat{j} + 5\\hat{k}$."
  },
  {
    id: 28,
    set: 8,
    subject: "Mathematics",
    section: "Differential Equations",
    question: "The integrating factor of the linear differential equation $\\frac{dy}{dx} + y\\sec^2 x = \\tan x \\sec^2 x$ is:",
    options: [
      "$e^{\\tan x}$",
      "$e^{\\sec x}$",
      "$\\sec^2 x$",
      "$\\tan x$"
    ],
    answer: 0,
    solution: "The integrating factor is $\\text{I.F.} = e^{\\int P(x)dx} = e^{\\int \\sec^2 x\\,dx} = e^{\\tan x}$."
  },
  {
    id: 29,
    set: 8,
    subject: "Mathematics",
    section: "Functions",
    question: "The domain of the function $f(x) = \\sin^{-1}(2x)$ is:",
    options: ["$[-1, 1]$", "$[-0.5, 0.5]$", "$[0, 1]$", "$[-\\pi/2, \\pi/2]$"],
    answer: 1,
    solution: "The inverse sine function requires its argument to lie in $[-1, 1]$: $-1 \\le 2x \\le 1 \\implies -0.5 \\le x \\le 0.5$."
  },
  {
    id: 30,
    set: 8,
    subject: "Mathematics",
    section: "Statistics",
    question: "If the variance of a data set is 16, and every observation is multiplied by 3, the new standard deviation will be:",
    options: ["16", "4", "12", "144"],
    answer: 2,
    solution: "The original standard deviation is $\\sigma = \\sqrt{16} = 4$. Multiplying each entry by $3$ scales the standard deviation by $3$: $\\sigma_{\\text{new}} = 3 \\times 4 = 12$."
  }
];