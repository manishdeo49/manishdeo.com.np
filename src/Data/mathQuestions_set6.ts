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

export const mathQuestions_set6: Question[] = [
  {
    id: 1,
    set: 6,
    subject: "Mathematics",
    section: "Logarithms",
    question: "If $\\log_3(x + 2) = 2$, then $x =$",
    options: ["1", "3", "5", "7"],
    answer: 3,
    solution: "Converting to exponential form: $x + 2 = 3^2 = 9 \\implies x = 7$."
  },
  {
    id: 2,
    set: 6,
    subject: "Mathematics",
    section: "Sequences and Series",
    question: "If $y = \\frac{x}{1} + \\frac{x^2}{2} + \\frac{x^3}{3} + \\frac{x^4}{4} + \\dots$, then $x =$",
    options: ["$e^{-y}$", "$1 - \\log y$", "$1 - e^{-y}$", "$e^y + 1$"],
    answer: 2,
    solution: "The series is $y = -\\ln(1 - x) \\implies -y = \\ln(1 - x) \\implies e^{-y} = 1 - x \\implies x = 1 - e^{-y}$."
  },
  {
    id: 3,
    set: 6,
    subject: "Mathematics",
    section: "Matrices and Determinants",
    question: "If $A$ is a skew-symmetric matrix, then the trace of $A$ is",
    options: ["1", "0", "-1", "2"],
    answer: 1,
    solution: "All main diagonal elements of a skew-symmetric matrix are zero ($a_{ii} = -a_{ii} \\implies a_{ii} = 0$). The trace is the sum of main diagonal elements, so $\\operatorname{tr}(A) = 0$."
  },
  {
    id: 4,
    set: 6,
    subject: "Mathematics",
    section: "Complex Numbers",
    question: "The value of $i^{50} + i^{51} + i^{52} + i^{53}$ is",
    options: ["-1", "1", "$i$", "0"],
    answer: 3,
    solution: "Factoring out $i^{50}$ gives $i^{50}(1 + i + i^2 + i^3) = i^{50}(1 + i - 1 - i) = i^{50}(0) = 0$."
  },
  {
    id: 5,
    set: 6,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "In $\\triangle ABC$, the value of $4\\Delta \\cot A =$",
    options: [
      "$b^2 + c^2 - a^2$",
      "$\\frac{a+b+c}{2}$",
      "$a^2 + b^2 - c^2$",
      "$\\frac{4bc}{a+b+c}$"
    ],
    answer: 0,
    solution: "Area $\\Delta = \\frac{1}{2}bc\\sin A \\implies 4\\Delta\\cot A = 2bc\\sin A \\cdot \\frac{\\cos A}{\\sin A} = 2bc\\cos A$. By the Law of Cosines, $2bc\\cos A = b^2 + c^2 - a^2$."
  },
  {
    id: 6,
    set: 6,
    subject: "Mathematics",
    section: "Inverse Trigonometry",
    question: "$\\sin^{-1}x - \\cos^{-1}(-x) =$",
    options: ["$\\frac{\\pi}{2}$", "$-\\frac{\\pi}{2}$", "$\\frac{\\pi}{3}$", "$\\pi$"],
    answer: 1,
    solution: "Using $\\cos^{-1}(-x) = \\pi - \\cos^{-1}x$: $\\sin^{-1}x - (\\pi - \\cos^{-1}x) = (\\sin^{-1}x + \\cos^{-1}x) - \\pi = \\frac{\\pi}{2} - \\pi = -\\frac{\\pi}{2}$."
  },
  {
    id: 7,
    set: 6,
    subject: "Mathematics",
    section: "Coordinate Geometry",
    question: "The distance between the parallel lines $y = 2x + 4$ and $6x - 3y = 5$ is",
    options: ["$\\frac{17}{\\sqrt{45}}$", "$\\frac{5}{\\sqrt{17}}$", "$\\frac{17}{\\sqrt{5}}$", "$\\sqrt{17}$"],
    answer: 0,
    solution: "Writing both lines in standard form: $6x - 3y + 12 = 0$ and $6x - 3y - 5 = 0$. The perpendicular distance is $d = \\frac{|12 - (-5)|}{\\sqrt{6^2 + (-3)^2}} = \\frac{17}{\\sqrt{45}}$."
  },
  {
    id: 8,
    set: 6,
    subject: "Mathematics",
    section: "Coordinate Geometry",
    question: "If the equation $kx^2 + 4xy + 5y^2 = 0$ represents two lines inclined at an angle $\\pi$, then $k =$",
    options: ["5/4", "4/7", "3/2", "4/5"],
    answer: 3,
    solution: "For the lines to be coincident or inclined at angle $\\pi$, $h^2 - ab = 0$. Here $a = k$, $h = 2$, and $b = 5$: $2^2 - 5k = 0 \\implies k = 4/5$."
  },
  {
    id: 9,
    set: 6,
    subject: "Mathematics",
    section: "Conic Sections",
    question: "The eccentricity of the conic $y^2 + 6y - 16x - 71 = 0$ is",
    options: ["0", "1", "1/2", "3"],
    answer: 1,
    solution: "Completing the square gives $(y + 3)^2 = 16(x + 5)$, which is a parabola. The eccentricity of every parabola is 1."
  },
  {
    id: 10,
    set: 6,
    subject: "Mathematics",
    section: "Circles",
    question: "The length of the y-intercept made by the circle $x^2 + y^2 - 8x + y - 20 = 0$ is",
    options: ["7", "9", "11", "15"],
    answer: 1,
    solution: "The intercept on the y-axis is $2\\sqrt{f^2 - c}$. Here $2f = 1 \\implies f = 1/2$ and $c = -20$. $\\text{Intercept} = 2\\sqrt{(1/2)^2 - (-20)} = 2\\sqrt{81/4} = 9$."
  },
  {
    id: 11,
    set: 6,
    subject: "Mathematics",
    section: "Calculus",
    question: "If $\\lim_{x \\to 0} \\frac{\\sin 4x}{\\tan kx} = 5$, then $k =$",
    options: ["5/4", "4/5", "1", "5"],
    answer: 1,
    solution: "$\\lim_{x \\to 0} \\frac{\\frac{\\sin 4x}{4x} \\cdot 4x}{\\frac{\\tan kx}{kx} \\cdot kx} = \\frac{4}{k}$. Setting $\\frac{4}{k} = 5 \\implies k = \\frac{4}{5}$."
  },
  {
    id: 12,
    set: 6,
    subject: "Mathematics",
    section: "Calculus",
    question: "If $y = x^2 + 1$, then the actual change in $y$ when $x = 1$ and $\\Delta x = dx = 0.1$ is",
    options: ["0.25", "0.24", "0.015", "0.21"],
    answer: 3,
    solution: "Actual change $\\Delta y = f(1 + 0.1) - f(1) = f(1.1) - f(1) = [(1.1)^2 + 1] - [1^2 + 1] = 2.21 - 2 = 0.21$."
  },
  {
    id: 13,
    set: 6,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "$\\int \\frac{x}{x^2 - 3} \\, dx =$",
    options: [
      "$\\ln(x^2 - 3) + c$",
      "$2\\ln(x^2 - 3) + c$",
      "$\\frac{1}{2}\\ln(x^2 - 3) + c$",
      "$\\frac{1}{6}\\ln(x^2 - 3) + c$"
    ],
    answer: 2,
    solution: "Substitute $u = x^2 - 3 \\implies du = 2x\\,dx$. The integral is $\\frac{1}{2}\\int \\frac{du}{u} = \\frac{1}{2}\\ln(x^2 - 3) + c$."
  },
  {
    id: 14,
    set: 6,
    subject: "Mathematics",
    section: "Definite Integrals",
    question: "If $\\int_{0}^{a} 3x^2 \\, dx = 8$, then the value of $a$ is",
    options: ["1", "-1", "2", "-2"],
    answer: 2,
    solution: "Evaluating the definite integral: $\\int_{0}^{a} 3x^2\\,dx = [x^3]_{0}^{a} = a^3$. Setting $a^3 = 8 \\implies a = 2$."
  },
  {
    id: 15,
    set: 6,
    subject: "Mathematics",
    section: "Differential Equations",
    question: "The order and degree of differential equation $\\left(\\frac{dy}{dx}\\right)^3 + 3x \\frac{d^2y}{dx^2} = 0$ are respectively",
    options: ["2, 1", "2, 3", "1, 3", "3, 1"],
    answer: 0,
    solution: "The highest derivative is $\\frac{d^2y}{dx^2}$, so order is 2. The exponent of this derivative is 1, so degree is 1."
  },
  {
    id: 16,
    set: 6,
    subject: "Mathematics",
    section: "Vectors",
    question: "If the vectors $\\vec{a} = \\hat{i} - 2\\hat{j} + 4\\hat{k}$ and $\\vec{b} = 2\\hat{i} + 7\\hat{j} + m\\hat{k}$ are perpendicular to each other, then $m =$",
    options: ["1", "2", "3", "4"],
    answer: 2,
    solution: "$\\vec{a} \\cdot \\vec{b} = (1)(2) + (-2)(7) + (4)(m) = 2 - 14 + 4m = 0 \\implies 4m = 12 \\implies m = 3$."
  },
  {
    id: 17,
    set: 6,
    subject: "Mathematics",
    section: "Coordinate Geometry",
    question: "A parallelogram has three consecutive vertices $(-3, 4)$, $(0, -4)$ and $(5, 2)$. The fourth vertex is",
    options: ["$(2, 10)$", "$(2, 9)$", "$(3, 9)$", "$(4, 10)$"],
    answer: 0,
    solution: "Let $D(x, y)$ be the fourth vertex. Midpoints of diagonals $AC$ and $BD$ coincide: $(\\frac{-3+5}{2}, \\frac{4+2}{2}) = (\\frac{0+x}{2}, \\frac{-4+y}{2}) \\implies (1, 3) = (\\frac{x}{2}, \\frac{y-4}{2})$. Thus $x = 2$ and $y = 10$."
  },
  {
    id: 18,
    set: 6,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "If $\\tan x = -\\frac{3}{4}$ and $x$ is in the second quadrant, then what is the value of $\\sin x \\cdot \\cos x$?",
    options: ["6/25", "12/25", "-6/25", "-12/25"],
    answer: 3,
    solution: "In quadrant II, $\\sin x = 3/5$ and $\\cos x = -4/5$. Therefore, $\\sin x \\cos x = (3/5)(-4/5) = -12/25$."
  },
  {
    id: 19,
    set: 6,
    subject: "Mathematics",
    section: "Statistics",
    question: "For which of the following sets of numbers do the mean, median and mode have the same value?",
    options: [
      "$12, 12, 12, 12, 24$",
      "$6, 18, 18, 18, 30$",
      "$6, 6, 12, 30, 36$",
      "$6, 6, 6, 12, 30$"
    ],
    answer: 1,
    solution: "For $\{6, 18, 18, 18, 30\}$: $\\text{Mode} = 18$, $\\text{Median} = 18$, and $\\text{Mean} = \\frac{6 + 18 + 18 + 18 + 30}{5} = \\frac{90}{5} = 18$."
  },
  {
    id: 20,
    set: 6,
    subject: "Mathematics",
    section: "Probability",
    question: "A coin is tossed twice. If $E$ and $F$ denote occurrence of head on first toss and second toss respectively, then what is $P(E \\cup F)$ equal to?",
    options: ["1/4", "1/2", "3/4", "1/3"],
    answer: 2,
    solution: "Sample space $S = \\{HH, HT, TH, TT\\}$. $E \\cup F = \\{HH, HT, TH\\}$. Thus $P(E \\cup F) = 3/4$."
  },
  {
    id: 21,
    set: 6,
    subject: "Mathematics",
    section: "Calculus",
    question: "What is the derivative of $e^x$ with respect to $x^e$?",
    options: ["$\\frac{xe^x}{ex^e}$", "$\\frac{e^x}{x^e}$", "$\\frac{xe^x}{x^e}$", "$\\frac{e^x}{ex^e}$"],
    answer: 0,
    solution: "Let $u = e^x$ and $v = x^e$. Then $\\frac{du}{dx} = e^x$ and $\\frac{dv}{dx} = ex^{e-1} = \\frac{ex^e}{x}$. Thus $\\frac{du}{dv} = \\frac{e^x}{ex^{e-1}} = \\frac{xe^x}{ex^e}$."
  },
  {
    id: 22,
    set: 6,
    subject: "Mathematics",
    section: "Functions",
    question: "What is the domain of the function $f(x) = 3^x$?",
    options: ["$(-\\infty, \\infty)$", "$(0, \\infty)$", "$[0, \\infty)$", "$(-\\infty, \\infty) - \\{0\\}$"],
    answer: 0,
    solution: "The exponential function $3^x$ is defined for all real numbers $x \\in \\mathbb{R}$, so its domain is $(-\\infty, \\infty)$."
  },
  {
    id: 23,
    set: 6,
    subject: "Mathematics",
    section: "Differential Equations",
    question: "A particle starts from origin with a velocity (in m/s) given by the equation $\\frac{dx}{dt} = x + 1$. The time (in seconds) taken by the particle to traverse a distance of 24 m is",
    options: ["$\\ln 24$", "$\\ln 5$", "$2\\ln 5$", "$2\\ln 4$"],
    answer: 2,
    solution: "$\\int_{0}^{24} \\frac{dx}{x+1} = \\int_{0}^{t} dt \\implies [\\ln(x+1)]_{0}^{24} = t \\implies t = \\ln 25 - \\ln 1 = \\ln(5^2) = 2\\ln 5$."
  },
  {
    id: 24,
    set: 6,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "What is the area bounded by $y = \\sqrt{16 - x^2}$, $y \\ge 0$ and the x-axis?",
    options: [
      "$16\\pi\\text{ sq. units}$",
      "$8\\pi\\text{ sq. units}$",
      "$4\\pi\\text{ sq. units}$",
      "$2\\pi\\text{ sq. units}$"
    ],
    answer: 1,
    solution: "$y = \\sqrt{16 - x^2}$ is the upper semicircle of radius $r = 4$. Area $= \\frac{1}{2}\\pi r^2 = \\frac{1}{2}\\pi(16) = 8\\pi\\text{ sq. units}$."
  },
  {
    id: 25,
    set: 6,
    subject: "Mathematics",
    section: "Calculus",
    question: "What is the derivative of $\\sin(\\ln x) + \\cos(\\ln x)$ with respect to $x$ at $x = e$?",
    options: [
      "$\\frac{\\cos 1 - \\sin 1}{e}$",
      "$\\frac{\\sin 1 - \\cos 1}{e}$",
      "$\\frac{\\cos 1 + \\sin 1}{e}$",
      "1"
    ],
    answer: 0,
    solution: "Derivative is $\\frac{\\cos(\\ln x) - \\sin(\\ln x)}{x}$. At $x = e$ (where $\\ln e = 1$), it evaluates to $\\frac{\\cos 1 - \\sin 1}{e}$."
  },
  {
    id: 26,
    set: 6,
    subject: "Mathematics",
    section: "3D Geometry",
    question: "What is the angle between the two lines having direction ratios $(6, 3, 6)$ and $(3, 3, 0)$?",
    options: ["$\\frac{\\pi}{6}$", "$\\frac{\\pi}{4}$", "$\\frac{\\pi}{3}$", "$\\frac{\\pi}{2}$"],
    answer: 1,
    solution: "Magnitudes are $\\sqrt{36+9+36} = 9$ and $\\sqrt{9+9+0} = 3\\sqrt{2}$. Dot product $= 6(3) + 3(3) + 6(0) = 27$. $\\cos\\theta = \\frac{27}{9(3\\sqrt{2})} = \\frac{1}{\\sqrt{2}} \\implies \\theta = \\frac{\\pi}{4}$."
  },
  {
    id: 27,
    set: 6,
    subject: "Mathematics",
    section: "Binomial Theorem",
    question: "How many terms are there in the expansion of $\\left(\\frac{a^2}{b^2} + \\frac{b^2}{a^2} + 2\\right)^{21}$ where $a \\ne 0, b \\ne 0$?",
    options: ["21", "22", "42", "43"],
    answer: 3,
    solution: "The base expression is $[(\\frac{a}{b} + \\frac{b}{a})^2]^{21} = (\\frac{a}{b} + \\frac{b}{a})^{42}$. The expansion contains $42 + 1 = 43$ terms."
  },
  {
    id: 28,
    set: 6,
    subject: "Mathematics",
    section: "Set Theory",
    question: "If a set $A$ contains 3 elements and another set $B$ contains 6 elements, then what is the minimum number of elements that $(A \\cup B)$ can have?",
    options: ["3", "6", "8", "9"],
    answer: 1,
    solution: "$n(A \\cup B) \\ge \\max(n(A), n(B)) = \\max(3, 6) = 6$."
  },
  {
    id: 29,
    set: 6,
    subject: "Mathematics",
    section: "Quadratic Equations",
    question: "The roots of the equation $(q - r)x^2 + (r - p)x + (p - q) = 0$ are",
    options: [
      "$\\frac{(r - p)}{(q - r)}, \\frac{1}{2}$",
      "$\\frac{(p - q)}{(q - r)}, 1$",
      "$\\frac{(q - r)}{(p - q)}, 1$",
      "$\\frac{(r - p)}{(p - q)}, \\frac{1}{2}$"
    ],
    answer: 1,
    solution: "Sum of coefficients $(q-r) + (r-p) + (p-q) = 0$, so $x = 1$ is a root. By Vieta's relations, the product of roots is $1 \\cdot x_2 = \\frac{p-q}{q-r} \\implies x_2 = \\frac{p-q}{q-r}$."
  },
  {
    id: 30,
    set: 6,
    subject: "Mathematics",
    section: "Conic Sections",
    question: "If $5x^2 + \\lambda y^2 = 20$ represents a rectangular hyperbola, then $\\lambda$ equals",
    options: ["5", "4", "-5", "20"],
    answer: 2,
    solution: "For an equation $Ax^2 + By^2 = C$ to represent a rectangular hyperbola, $A + B = 0$. Hence $5 + \\lambda = 0 \\implies \\lambda = -5$."
  }
];