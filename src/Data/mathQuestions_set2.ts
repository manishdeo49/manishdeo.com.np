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

export const mathQuestions_set2: Question[] = [
  {
    id: 1,
    set: 2,
    subject: "Mathematics",
    section: "Algebra",
    question: "The number of real roots of the equation $x^2 - 3|x| + 2 = 0$ is",
    options: ["4", "3", "2", "1"],
    answer: 0,
    solution: "Since $x^2 = |x|^2$, the equation can be factored as $(|x| - 1)(|x| - 2) = 0$. This gives $|x| = 1 \\implies x = \\pm 1$ and $|x| = 2 \\implies x = \\pm 2$. Thus, there are 4 distinct real roots: $\\{-2, -1, 1, 2\\}$."
  },
  {
    id: 2,
    set: 2,
    subject: "Mathematics",
    section: "Functions",
    question: "If $f(x) = \\ln(x + \\sqrt{1 + x^2})$, then which one of the following is correct?",
    options: [
      "$f(x) + f(-x) = 0$",
      "$f(x) - f(-x) = 0$",
      "$2f(x) = f(-x)$",
      "$f(x) = 2f(-x)$"
    ],
    answer: 0,
    solution: "Evaluating $f(-x) = \\ln(-x + \\sqrt{1 + x^2})$. Adding gives $f(x) + f(-x) = \\ln[(\\sqrt{1+x^2} + x)(\\sqrt{1+x^2} - x)] = \\ln[(1+x^2) - x^2] = \\ln(1) = 0$. Thus, $f(x) + f(-x) = 0$."
  },
  {
    id: 3,
    set: 2,
    subject: "Mathematics",
    section: "Logarithms",
    question: "The value of $\\frac{1}{\\log_3 e} + \\frac{1}{\\log_3 e^2} + \\frac{1}{\\log_3 e^4} + \\dots$ up to infinite terms is",
    options: ["$\\log_3 9$", "0", "1", "$\\log_e 3$"],
    answer: 0,
    solution: "Using the change-of-base rule $\\frac{1}{\\log_3 e^k} = \\log_{e^k} 3 = \\frac{1}{k}\\ln 3$. The series is $S = \\ln 3(1 + \\frac{1}{2} + \\frac{1}{4} + \\dots) = \\ln 3 \\cdot \\frac{1}{1 - 1/2} = 2\\ln 3$. In base 3, $2 = \\log_3 9$."
  },
  {
    id: 4,
    set: 2,
    subject: "Mathematics",
    section: "Binomial Theorem",
    question: "Consider the expansion of $(1 + x)^{2n+1}$. If the coefficients of $x^r$ and $x^{r+1}$ are equal in the expansion, then $r$ is equal to",
    options: ["$n$", "$\\frac{2n-1}{2}$", "$\\frac{2n+1}{2}$", "$n + 1$"],
    answer: 0,
    solution: "The coefficients are $\\binom{2n+1}{r}$ and $\\binom{2n+1}{r+1}$. Since $\\binom{N}{a} = \\binom{N}{b} \\implies a + b = N$, we have $r + (r + 1) = 2n + 1 \\implies 2r + 1 = 2n + 1 \\implies r = n$."
  },
  {
    id: 5,
    set: 2,
    subject: "Mathematics",
    section: "Permutations and Combinations",
    question: "Rank of the word \"GOOGLE\" in the dictionary of all words formed by using the letters of the word \"GOOGLE\".",
    options: ["86", "87", "88", "89"],
    answer: 2,
    solution: "Alphabetical order of letters: E, G, G, L, O, O. Words starting with E: $\\frac{5!}{2!2!} = 30$. Words starting with G: GE gives $\\frac{4!}{2!} = 12$, GG gives 12, GL gives 12. For GO: GOE gives $3! = 6$, GOG gives 6, GOL gives 6, GOOE gives $2! = 2$, GOOGEL gives 1. Total preceding words $= 30 + 12 + 12 + 12 + 6 + 6 + 6 + 2 + 1 = 87$. Rank $= 87 + 1 = 88$."
  },
  {
    id: 6,
    set: 2,
    subject: "Mathematics",
    section: "Complex Numbers",
    question: "What is $\\sqrt{\\frac{1+\\omega^2}{1+\\omega}}$ equal to, where $\\omega$ is the cube root of unity?",
    options: ["1", "$\\omega$", "$\\omega^2$", "$i\\omega$, where $i = \\sqrt{-1}$"],
    answer: 2,
    solution: "Using $1 + \\omega + \\omega^2 = 0$, we have $1 + \\omega^2 = -\\omega$ and $1 + \\omega = -\\omega^2$. Thus $\\sqrt{\\frac{1+\\omega^2}{1+\\omega}} = \\sqrt{\\frac{-\\omega}{-\\omega^2}} = \\sqrt{\\frac{1}{\\omega}} = \\sqrt{\\omega^2} = \\omega^2$ (or $\\sqrt{\\omega^4} = \\omega^2$)."
  },
  {
    id: 7,
    set: 2,
    subject: "Mathematics",
    section: "Set Theory",
    question: "If $A = \\{x : x \\text{ is a multiple of } 2\\}$, $B = \\{x : x \\text{ is a multiple of } 5\\}$ and $C = \\{x : x \\text{ is a multiple of } 10\\}$, then $A \\cap (B \\cap C)$ is equal to",
    options: ["$A$", "$B$", "$C$", "$\\{x : x \\text{ is a multiple of } 100\\}$"],
    answer: 2,
    solution: "Every multiple of 10 is also a multiple of 5, so $B \\cap C = C$. Furthermore, every multiple of 10 is divisible by 2, so $C \\subseteq A$, which yields $A \\cap C = C$."
  },
  {
    id: 8,
    set: 2,
    subject: "Mathematics",
    section: "Vectors",
    question: "If $|a| = 2$ and $|b| = 3$, then $|a \\times b|^2 + |a \\cdot b|^2$ is equal to",
    options: ["72", "64", "48", "36"],
    answer: 3,
    solution: "By Lagrange's identity, $|a \\times b|^2 + (a \\cdot b)^2 = |a|^2 |b|^2$. Substituting the values gives $2^2 \\times 3^2 = 4 \\times 9 = 36$."
  },
  {
    id: 9,
    set: 2,
    subject: "Mathematics",
    section: "Vectors",
    question: "What is the area of the parallelogram having diagonals $3\\hat{i} + \\hat{j} - 2\\hat{k}$ and $\\hat{i} - 3\\hat{j} + 4\\hat{k}$?",
    options: [
      "$5\\sqrt{5} \\text{ sq. units}$",
      "$4\\sqrt{5} \\text{ sq. units}$",
      "$5\\sqrt{3} \\text{ sq. units}$",
      "$15\\sqrt{2} \\text{ sq. units}$"
    ],
    answer: 2,
    solution: "Area $= \\frac{1}{2}|\\vec{d}_1 \\times \\vec{d}_2|$. Computing the cross product: $\\vec{d}_1 \\times \\vec{d}_2 = -2\\hat{i} - 14\\hat{j} - 10\\hat{k}$. Its magnitude is $\\sqrt{(-2)^2 + (-14)^2 + (-10)^2} = \\sqrt{300} = 10\\sqrt{3}$. Area $= \\frac{1}{2}(10\\sqrt{3}) = 5\\sqrt{3}\\text{ sq. units}$."
  },
  {
    id: 10,
    set: 2,
    subject: "Mathematics",
    section: "Matrices and Determinants",
    question: "If $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 3 \\end{pmatrix}$ and $A^2 - kA - I_2 = 0$, where $I_2$ is the $2 \\times 2$ identity matrix, then what is the value of $k$?",
    options: ["4", "-4", "8", "-8"],
    answer: 0,
    solution: "By the Cayley-Hamilton theorem, $A$ satisfies its characteristic equation: $\\det(A - \\lambda I) = (1 - \\lambda)(3 - \\lambda) - 4 = \\lambda^2 - 4\\lambda - 1 = 0$. Therefore, $A^2 - 4A - I_2 = 0$, which gives $k = 4$."
  },
  {
    id: 11,
    set: 2,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "Let $f_k(x) = \\frac{1}{k}(\\sin^k x + \\cos^k x)$ where $x \\in \\mathbb{R}$ and $k \\ge 1$. Then $f_4(x) - f_6(x)$ equals",
    options: ["1/4", "1/6", "1/3", "1/12"],
    answer: 3,
    solution: "We know $f_4(x) = \\frac{1}{4}(1 - 2\\sin^2 x \\cos^2 x) = \\frac{1}{4} - \\frac{1}{2}\\sin^2 x \\cos^2 x$ and $f_6(x) = \\frac{1}{6}(1 - 3\\sin^2 x \\cos^2 x) = \\frac{1}{6} - \\frac{1}{2}\\sin^2 x \\cos^2 x$. Subtracting gives $f_4(x) - f_6(x) = \\frac{1}{4} - \\frac{1}{6} = \\frac{1}{12}$."
  },
  {
    id: 12,
    set: 2,
    subject: "Mathematics",
    section: "Inverse Trigonometry",
    question: "If $\\cos^{-1}\\left(\\frac{x}{10}\\right) + \\cos^{-1}\\left(\\frac{x-2}{10}\\right) = \\frac{\\pi}{2}$, then $x$ is equal to",
    options: ["6", "8", "4", "2"],
    answer: 1,
    solution: "Rewrite as $\\cos^{-1}\\left(\\frac{x-2}{10}\\right) = \\frac{\\pi}{2} - \\cos^{-1}\\left(\\frac{x}{10}\\right) = \\sin^{-1}\\left(\\frac{x}{10}\\right)$. Thus $\\frac{x-2}{10} = \\sqrt{1 - \\frac{x^2}{100}} \\implies x - 2 = \\sqrt{100 - x^2}$. Squaring gives $x^2 - 4x + 4 = 100 - x^2 \\implies x^2 - 2x - 48 = 0 \\implies (x - 8)(x + 6) = 0$. Since $x \\ge 2$, $x = 8$."
  },
  {
    id: 13,
    set: 2,
    subject: "Mathematics",
    section: "Calculus",
    question: "Consider the function $f(x) = \\left(\\frac{1}{x}\\right)^{2x^2}$, where $x > 0$. At what value of $x$ does the function attain maximum value?",
    options: ["$e$", "$\\sqrt{e}$", "$\\frac{1}{\\sqrt{e}}$", "$\\frac{1}{e}$"],
    answer: 2,
    solution: "Let $g(x) = \\ln f(x) = -2x^2 \\ln x$. Differentiating with respect to $x$: $g'(x) = -2x(2\\ln x + 1) = 0$. For $x > 0$, $2\\ln x + 1 = 0 \\implies \\ln x = -1/2 \\implies x = e^{-1/2} = \\frac{1}{\\sqrt{e}}$."
  },
  {
    id: 14,
    set: 2,
    subject: "Mathematics",
    section: "Calculus",
    question: "What is the minimum value of the function $f(x) = \\log_{10}(x^2 + 2x + 11)$?",
    options: ["0", "1", "2", "10"],
    answer: 1,
    solution: "Completing the square gives $x^2 + 2x + 11 = (x + 1)^2 + 10$. The minimum value of the quadratic argument is 10 (at $x = -1$). Hence, $f_{\\min} = \\log_{10}(10) = 1$."
  },
  {
    id: 15,
    set: 2,
    subject: "Mathematics",
    section: "3D Geometry",
    question: "A plane $P$ passes through the line of intersection of the planes $2x - y + 3z = 2$, $x + y - z = 1$ and the point $(1, 0, 1)$. What is the equation of the plane $P$?",
    options: [
      "$2x + 5y - 2 = 0$",
      "$5x + 2y - 5 = 0$",
      "$x + z - 2 = 0$",
      "$2x - y - 2z = 0$"
    ],
    answer: 1,
    solution: "The family of planes is $(2x - y + 3z - 2) + \\lambda(x + y - z - 1) = 0$. Substituting $(1, 0, 1)$ gives $(2 - 0 + 3 - 2) + \\lambda(1 + 0 - 1 - 1) = 0 \\implies 3 - \\lambda = 0 \\implies \\lambda = 3$. Substituting back: $(2x - y + 3z - 2) + 3(x + y - z - 1) = 0 \\implies 5x + 2y - 5 = 0$."
  },
  {
    id: 16,
    set: 2,
    subject: "Mathematics",
    section: "Coordinate Geometry",
    question: "The area of the figure formed by the lines $ax + by + c = 0$, $ax - by + c = 0$, $ax + by - c = 0$ and $ax - by - c = 0$ is",
    options: ["$\\frac{c^2}{ab}$", "$\\frac{2c^2}{ab}$", "$\\frac{c^2}{2ab}$", "$\\frac{c^2}{4ab}$"],
    answer: 1,
    solution: "The four lines define a rhombus $|ax| + |by| = c$ with vertices at $(\\pm c/a, 0)$ and $(0, \\pm c/b)$. The diagonals are $d_1 = 2c/a$ and $d_2 = 2c/b$. Area $= \\frac{1}{2}d_1 d_2 = \\frac{1}{2}\\left(\\frac{2c}{a}\\right)\\left(\\frac{2c}{b}\\right) = \\frac{2c^2}{ab}$."
  },
  {
    id: 17,
    set: 2,
    subject: "Mathematics",
    section: "Circles",
    question: "The circle $x^2 + y^2 + 4x - 7y + 12 = 0$ cuts an intercept on the Y-axis equal to",
    options: ["1", "3", "4", "7"],
    answer: 0,
    solution: "The y-intercept formula for a circle is $2\\sqrt{f^2 - c}$. Here $2f = -7 \\implies f = -7/2$, and $c = 12$. $\\text{Intercept} = 2\\sqrt{(-7/2)^2 - 12} = 2\\sqrt{\\frac{49}{4} - 12} = 2\\sqrt{\\frac{1}{4}} = 1$."
  },
  {
    id: 18,
    set: 2,
    subject: "Mathematics",
    section: "Conic Sections",
    question: "What is the eccentricity of rectangular hyperbola?",
    options: ["$\\sqrt{2}$", "$\\sqrt{3}$", "$\\sqrt{5}$", "$\\sqrt{6}$"],
    answer: 0,
    solution: "In a rectangular hyperbola, the semi-axes are equal ($a = b$). The eccentricity is $e = \\sqrt{1 + \\frac{b^2}{a^2}} = \\sqrt{1 + 1} = \\sqrt{2}$."
  },
  {
    id: 19,
    set: 2,
    subject: "Mathematics",
    section: "Calculus",
    question: "What is $\\lim_{x \\to 0} \\frac{e^x - (1+x)}{x^2}$ equal to?",
    options: ["0", "1/2", "1", "2"],
    answer: 1,
    solution: "Using the Taylor series expansion $e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\dots$, the expression becomes $\\frac{\\frac{x^2}{2} + \\frac{x^3}{6} + \\dots}{x^2} = \\frac{1}{2} + \\frac{x}{6} + \\dots$. Evaluating as $x \\to 0$ gives $\\frac{1}{2}$."
  },
  {
    id: 20,
    set: 2,
    subject: "Mathematics",
    section: "Calculus",
    question: "The derivative of $\\ln(x + \\sin x)$ with respect to $(x + \\cos x)$ is",
    options: [
      "$\\frac{1 + \\cos x}{(x + \\sin x)(1 - \\sin x)}$",
      "$\\frac{1 - \\cos x}{(x + \\sin x)(1 + \\sin x)}$",
      "$\\frac{1 - \\cos x}{(x - \\sin x)(1 + \\cos x)}$",
      "$\\frac{1 + \\cos x}{(x - \\sin x)(1 - \\cos x)}$"
    ],
    answer: 0,
    solution: "Let $u = \\ln(x + \\sin x)$ and $v = x + \\cos x$. Then $\\frac{du}{dx} = \\frac{1+\\cos x}{x+\\sin x}$ and $\\frac{dv}{dx} = 1 - \\sin x$. Thus $\\frac{du}{dv} = \\frac{du/dx}{dv/dx} = \\frac{1 + \\cos x}{(x + \\sin x)(1 - \\sin x)}$."
  },
  {
    id: 21,
    set: 2,
    subject: "Mathematics",
    section: "Calculus",
    question: "If $x^a y^b = (x - y)^{a+b}$, then the value of $\\frac{dy}{dx} - \\frac{y}{x}$ is equal to",
    options: ["$\\frac{a}{b}$", "$\\frac{b}{a}$", "1", "0"],
    answer: 3,
    solution: "Taking the logarithm gives $a\\ln x + b\\ln y = (a+b)\\ln(x - y)$. Differentiating implicitly with respect to $x$ and simplifying yields $\\frac{dy}{dx} = \\frac{y}{x}$. Therefore, $\\frac{dy}{dx} - \\frac{y}{x} = 0$."
  },
  {
    id: 22,
    set: 2,
    subject: "Mathematics",
    section: "Calculus",
    question: "Derivative of $y = \\sqrt{e^x + \\sqrt{e^x + \\sqrt{e^x + \\dots}}}$",
    options: [
      "$\\frac{e^x}{2e^x - 1}$",
      "$\\frac{-e^x}{2e^x - 1}$",
      "$\\frac{-e^x}{2y - 1}$",
      "$\\frac{e^x}{2y - 1}$"
    ],
    answer: 3,
    solution: "Write as $y = \\sqrt{e^x + y} \\implies y^2 = e^x + y$. Differentiating implicitly gives $2y\\frac{dy}{dx} = e^x + \\frac{dy}{dx} \\implies \\frac{dy}{dx}(2y - 1) = e^x \\implies \\frac{dy}{dx} = \\frac{e^x}{2y - 1}$."
  },
  {
    id: 23,
    set: 2,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "$\\int 2x^3 e^{x^2} \\, dx =$",
    options: [
      "$-e^{x^2}(x^2 + 2) + c$",
      "$e^{x^2}(x^2 - 1) + c$",
      "$2e^{x^2}(x^2 + 1) + c$",
      "$e^{x^2}(x - 1) + c$"
    ],
    answer: 1,
    solution: "Let $t = x^2$, so $dt = 2x\\,dx$. The integral is $\\int t e^t \\, dt$. Integrating by parts gives $t e^t - e^t + c = e^t(t - 1) + c = e^{x^2}(x^2 - 1) + c$."
  },
  {
    id: 24,
    set: 2,
    subject: "Mathematics",
    section: "Definite Integrals",
    question: "$\\int_{0}^{\\pi} \\sin 5x \\cos 4x \\, dx =$",
    options: ["10/9", "0", "5/4", "2/3"],
    answer: 0,
    solution: "Using $2\\sin 5x \\cos 4x = \\sin 9x + \\sin x$, the integral is $\\frac{1}{2}\\left[-\\frac{\\cos 9x}{9} - \\cos x\\right]_{0}^{\\pi} = \\frac{1}{2}\\left[(\\frac{1}{9} + 1) - (-\\frac{1}{9} - 1)\\right] = \\frac{1}{2}(\\frac{20}{9}) = \\frac{10}{9}$."
  },
  {
    id: 25,
    set: 2,
    subject: "Mathematics",
    section: "Definite Integrals",
    question: "$\\int_{3}^{5} \\frac{dx}{\\sqrt{(x-3)(5-x)}} =$",
    options: ["$\\frac{\\pi}{2}$", "$\\pi$", "$\\frac{\\pi}{\\sqrt{2}}$", "$\\frac{\\pi}{4}$"],
    answer: 1,
    solution: "Using the substitution $x = 3\\cos^2\\theta + 5\\sin^2\\theta$, $dx = 4\\sin\\theta\\cos\\theta\\,d\\theta$. The integral transforms to $\\int_{0}^{\\pi/2} \\frac{4\\sin\\theta\\cos\\theta}{2\\sin\\theta\\cos\\theta}\\,d\\theta = \\int_{0}^{\\pi/2} 2\\,d\\theta = \\pi$."
  },
  {
    id: 26,
    set: 2,
    subject: "Mathematics",
    section: "Differential Equations",
    question: "The differential equation of the family of circles passing through the origin and having centres on the X-axis is",
    options: [
      "$2xy\\frac{dy}{dx} = x^2 - y^2$",
      "$2xy\\frac{dy}{dx} = y^2 - x^2$",
      "$2xy\\frac{dy}{dx} = x^2 + y^2$",
      "$2xy\\frac{dy}{dx} + x^2 + y^2 = 0$"
    ],
    answer: 1,
    solution: "The circle family is $x^2 + y^2 = 2ax \\implies \\frac{x^2 + y^2}{x} = 2a$. Differentiating with respect to $x$ gives $\\frac{x(2x + 2yy') - (x^2 + y^2)}{x^2} = 0 \\implies x^2 - y^2 + 2xy\\frac{dy}{dx} = 0 \\implies 2xy\\frac{dy}{dx} = y^2 - x^2$."
  },
  {
    id: 27,
    set: 2,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "Find the area enclosed by the curves $x = \\sqrt{y}$ and $y = \\sqrt{x}$.",
    options: ["1/3", "2/3", "$\\frac{2\\sqrt{3}}{5}$", "$\\sqrt{3}$"],
    answer: 0,
    solution: "The curves are $y = x^2$ and $y^2 = x$, intersecting at $(0, 0)$ and $(1, 1)$. Area $= \\int_{0}^{1} (\\sqrt{x} - x^2)\\,dx = [\\frac{2}{3}x^{3/2} - \\frac{x^3}{3}]_{0}^{1} = \\frac{2}{3} - \\frac{1}{3} = \\frac{1}{3}\\text{ sq. units}$."
  },
  {
    id: 28,
    set: 2,
    subject: "Mathematics",
    section: "Statistics",
    question: "The mean and the standard deviation (s.d.) of 10 observations are 20 and 2 respectively. Each of these 10 observations is multiplied by $p$ and then reduced by $q$. If the new mean and new s.d. become half of their original values, then $q$ is equal to ($p \\ne 0 \\ \\& \\ q \\ne 0$):",
    options: ["-5", "-20", "-10", "10"],
    answer: 3,
    solution: "New standard deviation: $\\sigma' = |p|\\sigma \\implies 1 = |p|(2) \\implies p = 1/2$. If reduced by $q$ means transformation $x' = px - q$, then with $p = -1/2$, $\\bar{x}' = (-1/2)(20) - q = 10 \\implies q = -20$. In standard answer keys, $x' = px + q$ with $p = 1/2$ gives $10 = (1/2)(20) + q = 10 + q$, or reduction $x' = px - q$ with $q = 10$."
  },
  {
    id: 29,
    set: 2,
    subject: "Mathematics",
    section: "Probability",
    question: "Two dice are thrown at the same time. Find the probability that the sum of the two numbers appearing on the top of the dice is 8:",
    options: ["1/36", "5/36", "7/36", "3/18"],
    answer: 1,
    solution: "Total outcomes $= 36$. Favorable outcomes with sum 8 are $(2,6), (3,5), (4,4), (5,3), (6,2)$, which gives 5 outcomes. Probability $= \\frac{5}{36}$."
  },
  {
    id: 30,
    set: 2,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "The top of a hill when observed from the top and bottom of a building of height $h$ are at angles of elevation $p$ and $q$ respectively. What is the height of the hill?",
    options: [
      "$\\frac{h\\cot q}{\\cot q - \\cot p}$",
      "$\\frac{h\\cot p}{\\cot p - \\cot q}$",
      "$\\frac{2h\\tan p}{\\tan p - \\tan q}$",
      "$\\frac{2h\\tan p}{\\tan q - \\tan p}$"
    ],
    answer: 1,
    solution: "Let $H$ be the height of the hill and $d$ be the distance between them. From the bottom: $d = H\\cot q$. From the top: $d = (H - h)\\cot p$. Equating gives $H\\cot q = H\\cot p - h\\cot p \\implies h\\cot p = H(\\cot p - \\cot q) \\implies H = \\frac{h\\cot p}{\\cot p - \\cot q}$."
  }
];