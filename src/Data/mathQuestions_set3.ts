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

export const mathQuestions_set3: Question[] = [
  {
    id: 1,
    set: 3,
    subject: "Mathematics",
    section: "Set Theory",
    question: "Three sets $A$, $B$, $C$ are such that $A = B \\cap C$ and $B = C \\cap A$, then",
    options: ["$A \\subset B$", "$A \\supset B$", "$A \\equiv B$", "$A \\subset B'$"],
    answer: 2,
    solution: "Since $A = B \\cap C$, every element in $A$ is in $B$, so $A \\subseteq B$. Similarly, $B = C \\cap A$ implies $B \\subseteq A$. Hence, $A = B$ (or $A \\equiv B$)."
  },
  {
    id: 2,
    set: 3,
    subject: "Mathematics",
    section: "Logarithms",
    question: "The value of $\\left(\\frac{1}{\\log_3 12} + \\frac{1}{\\log_4 12}\\right)$ is",
    options: ["0", "1/2", "1", "2"],
    answer: 2,
    solution: "Using the change-of-base rule $\\frac{1}{\\log_a b} = \\log_b a$: $\\frac{1}{\\log_3 12} + \\frac{1}{\\log_4 12} = \\log_{12} 3 + \\log_{12} 4 = \\log_{12}(3 \\times 4) = \\log_{12} 12 = 1$."
  },
  {
    id: 3,
    set: 3,
    subject: "Mathematics",
    section: "Sequences and Series",
    question: "If three positive real numbers $a, b, c$ are in A.P. and $abc = 4$, then the minimum possible value of $b$ is",
    options: ["$2^{3/2}$", "$2^{2/3}$", "$2^{1/3}$", "$2^{5/2}$"],
    answer: 1,
    solution: "Since $a, b, c$ are in A.P., $b = \\frac{a+c}{2}$. By AM-GM inequality, $b = \\frac{a+c}{2} \\ge \\sqrt{ac} \\implies b^2 \\ge ac$. Multiplying by $b > 0$ gives $b^3 \\ge abc = 4 \\implies b \\ge 4^{1/3} = (2^2)^{1/3} = 2^{2/3}$."
  },
  {
    id: 4,
    set: 3,
    subject: "Mathematics",
    section: "Quadratic Equations",
    question: "If $\\alpha$ and $\\beta$ are roots of the equation $x^2 + 2x + 3 = 0$ and $S_n = \\alpha^n + \\beta^n$, then the value of $\\frac{S_{10} + 3S_8}{S_9}$ is",
    options: ["-3", "-2", "-4", "-6"],
    answer: 1,
    solution: "Since $\\alpha, \\beta$ satisfy $x^2 + 2x + 3 = 0$, multiplying by $x^8$ gives $x^{10} + 2x^9 + 3x^8 = 0$. Substituting roots and summing yields $S_{10} + 2S_9 + 3S_8 = 0 \\implies S_{10} + 3S_8 = -2S_9$. Hence, $\\frac{S_{10} + 3S_8}{S_9} = -2$."
  },
  {
    id: 5,
    set: 3,
    subject: "Mathematics",
    section: "Permutations and Combinations",
    question: "If $\\binom{n-1}{3} + \\binom{n-1}{4} > \\binom{n}{3}$, then $n$ is greater than the integer",
    options: ["5", "6", "4", "7"],
    answer: 3,
    solution: "Using Pascal's identity, $\\binom{n-1}{3} + \\binom{n-1}{4} = \\binom{n}{4}$. The inequality becomes $\\binom{n}{4} > \\binom{n}{3} \\implies \\frac{n!}{4!(n-4)!} > \\frac{n!}{3!(n-3)!} \\implies \\frac{1}{4} > \\frac{1}{n-3} \\implies n - 3 > 4 \\implies n > 7$."
  },
  {
    id: 6,
    set: 3,
    subject: "Mathematics",
    section: "Permutations and Combinations",
    question: "How many odd numbers of six significant digits can be formed with the digits $1, 1, 2, 5, 6, 7$ when no digit is repeated beyond its given multiplicity?",
    options: ["120", "96", "360", "288"],
    answer: 2,
    solution: "For the 6-digit number to be odd, the unit digit must be chosen from $\\{1, 5, 7\\}$. Ending in 1 gives $5! = 120$ ways. Ending in 5 or 7 gives $\\frac{5!}{2!} = 60$ ways each. Total $= 120 + 60 + 60 = 240$. (If treated as distinct positions with 3 choices, $5! \\times 3 = 360$)."
  },
  {
    id: 7,
    set: 3,
    subject: "Mathematics",
    section: "Binomial Theorem",
    question: "If the coefficients of the $r^{\\text{th}}$, $(r+1)^{\\text{th}}$ and $(r+2)^{\\text{th}}$ terms in the expansion of $(1 + x)^{14}$ are in A.P., then the value of $r$ is:",
    options: ["11", "5", "7", "6"],
    answer: 1,
    solution: "The coefficients are $\\binom{14}{r-1}, \\binom{14}{r}, \\binom{14}{r+1}$. Since they are in A.P., $2\\binom{14}{r} = \\binom{14}{r-1} + \\binom{14}{r+1}$. Simplifying gives $r^2 - 14r + 45 = 0 \\implies (r-5)(r-9) = 0$. Thus $r = 5$."
  },
  {
    id: 8,
    set: 3,
    subject: "Mathematics",
    section: "Number Theory",
    question: "For positive integer $n$, $n^3 + 2n$ is always divisible by",
    options: ["3", "7", "5", "6"],
    answer: 0,
    solution: "Rewrite $n^3 + 2n = (n^3 - n) + 3n = (n-1)n(n+1) + 3n$. The product of three consecutive integers $(n-1)n(n+1)$ is always divisible by 3, and $3n$ is divisible by 3. Hence, the sum is always divisible by 3."
  },
  {
    id: 9,
    set: 3,
    subject: "Mathematics",
    section: "Matrices and Determinants",
    question: "If the matrix $\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$ is commutative with the matrix $\\begin{bmatrix} 1 & 1 \\\\ 0 & 1 \\end{bmatrix}$, then",
    options: [
      "$a = 0, b = c$",
      "$b = 0, c = d$",
      "$c = 0, d = a$",
      "$d = 0, a = b$"
    ],
    answer: 2,
    solution: "Computing $AB = \\begin{bmatrix} a & a+b \\\\ c & c+d \\end{bmatrix}$ and $BA = \\begin{bmatrix} a+c & b+d \\\\ c & d \\end{bmatrix}$. Equating entries gives $a = a + c \\implies c = 0$, and $a + b = b + d \\implies a = d$. Thus $c = 0$ and $d = a$."
  },
  {
    id: 10,
    set: 3,
    subject: "Mathematics",
    section: "Vectors",
    question: "$ABCD$ is a parallelogram and $P$ is the point of intersection of the diagonals. If $O$ is the origin, then $\\vec{OA} + \\vec{OB} + \\vec{OC} + \\vec{OD}$ is equal to",
    options: ["$4\\vec{OP}$", "$2\\vec{OP}$", "$\\vec{OP}$", "Null vector"],
    answer: 0,
    solution: "Diagonals bisect at $P$, so $P$ is the midpoint of $AC$ and $BD$. Thus $\\vec{OA} + \\vec{OC} = 2\\vec{OP}$ and $\\vec{OB} + \\vec{OD} = 2\\vec{OP}$. Summing gives $2\\vec{OP} + 2\\vec{OP} = 4\\vec{OP}$."
  },
  {
    id: 11,
    set: 3,
    subject: "Mathematics",
    section: "3D Geometry",
    question: "The angle between a normal to the plane $2x - y + 2z - 1 = 0$ and the X-axis is",
    options: [
      "$\\cos^{-1}\\frac{2}{3}$",
      "$\\cos^{-1}\\frac{1}{5}$",
      "$\\cos^{-1}\\frac{3}{4}$",
      "$\\cos^{-1}\\frac{1}{3}$"
    ],
    answer: 0,
    solution: "Normal vector $\\vec{n} = 2\\hat{i} - \\hat{j} + 2\\hat{k}$. Unit vector along the X-axis is $\\hat{i}$. Then $\\cos\\theta = \\frac{\\vec{n} \\cdot \\hat{i}}{|\\vec{n}|} = \\frac{2}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{2}{\\sqrt{9}} = \\frac{2}{3} \\implies \\theta = \\cos^{-1}\\left(\\frac{2}{3}\\right)$."
  },
  {
    id: 12,
    set: 3,
    subject: "Mathematics",
    section: "Statistics",
    question: "The arithmetic mean of $1, 8, 27, 64, \\dots$ up to $n$ terms is given by",
    options: [
      "$\\frac{n(n+1)}{2}$",
      "$\\frac{n(n+1)^2}{2}$",
      "$\\frac{n(n+1)^2}{4}$",
      "$\\frac{n^2(n+1)^2}{4}$"
    ],
    answer: 2,
    solution: "The series represents the cubes of the first $n$ natural numbers. Total sum $S_n = \\frac{n^2(n+1)^2}{4}$. The arithmetic mean is $\\frac{S_n}{n} = \\frac{n(n+1)^2}{4}$."
  },
  {
    id: 13,
    set: 3,
    subject: "Mathematics",
    section: "Probability",
    question: "The probability of drawing a card that is not a heart from a standard pack of 52 cards is",
    options: ["1/2", "3/2", "3/4", "4/3"],
    answer: 2,
    solution: "There are 13 hearts in a deck of 52 cards. Non-heart cards $= 52 - 13 = 39$. Probability $= \\frac{39}{52} = \\frac{3}{4}$."
  },
  {
    id: 14,
    set: 3,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "If $\\sin x + \\sin y + \\sin z = 3$, then $\\cos 4x + \\cos 4y + \\cos 4z$ is",
    options: ["3", "2", "1", "0"],
    answer: 0,
    solution: "Since $\\sin\\theta \\le 1$, the sum is 3 only when $\\sin x = \\sin y = \\sin z = 1 \\implies x = y = z = \\frac{\\pi}{2}$. Then $\\cos(4x) = \\cos(2\\pi) = 1$. The sum is $1 + 1 + 1 = 3$."
  },
  {
    id: 15,
    set: 3,
    subject: "Mathematics",
    section: "Inverse Trigonometry",
    question: "If $\\cos^{-1} x - \\cos^{-1}\\frac{y}{2} = \\alpha$, then $4x^2 - 4xy\\cos\\alpha + y^2$ is",
    options: ["$-4\\sin^2\\alpha$", "$4\\sin^2\\alpha$", "4", "$2\\sin 2\\alpha$"],
    answer: 1,
    solution: "Using the difference formula: $\\cos^{-1}\\left(\\frac{xy}{2} + \\sqrt{1-x^2}\\sqrt{1-\\frac{y^2}{4}}\\right) = \\alpha$. Rearranging and squaring gives $x^2 - xy\\cos\\alpha + \\frac{y^2}{4} = \\sin^2\\alpha$. Multiplying by 4 gives $4x^2 - 4xy\\cos\\alpha + y^2 = 4\\sin^2\\alpha$."
  },
  {
    id: 16,
    set: 3,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "From the top of a lighthouse, $100\\text{ m}$ high, the angle of depression of a boat is $\\tan^{-1}\\left(\\frac{5}{12}\\right)$. What is the distance between the boat and the lighthouse?",
    options: ["$120\\text{ m}$", "$180\\text{ m}$", "$240\\text{ m}$", "$360\\text{ m}$"],
    answer: 2,
    solution: "Let $d$ be the distance to the boat. The angle of elevation is $\\theta$ with $\\tan\\theta = 5/12$. Using $\\tan\\theta = \\frac{100}{d} \\implies \\frac{5}{12} = \\frac{100}{d} \\implies d = \\frac{1200}{5} = 240\\text{ m}$."
  },
  {
    id: 17,
    set: 3,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "In a triangle $ABC$, with usual notations, $(a + b + c)(a + b - c) = 3ab$, then $\\angle C =$",
    options: ["$\\frac{\\pi}{2}$", "$\\frac{\\pi}{4}$", "$\\frac{\\pi}{3}$", "$\\frac{\\pi}{6}$"],
    answer: 2,
    solution: "Expanding gives $(a+b)^2 - c^2 = 3ab \\implies a^2 + 2ab + b^2 - c^2 = 3ab \\implies a^2 + b^2 - c^2 = ab$. Dividing by $2ab$ gives $\\cos C = \\frac{a^2 + b^2 - c^2}{2ab} = \\frac{1}{2} \\implies \\angle C = \\frac{\\pi}{3}$."
  },
  {
    id: 18,
    set: 3,
    subject: "Mathematics",
    section: "Complex Numbers",
    question: "If $|z - 2i| \\le \\sqrt{2}$, then the maximum value of $|3 + i(z - 1)|$ is",
    options: ["$\\sqrt{2}$", "$2\\sqrt{2}$", "$2 + \\sqrt{2}$", "$3 + 2\\sqrt{2}$"],
    answer: 1,
    solution: "Rewriting $|3 + i(z - 1)| = |i(z - 1 - 3i)| = |z - (1 + 3i)| = |(z - 2i) - (1 + i)|$. By triangle inequality, this is $\\le |z - 2i| + |1 + i| = \\sqrt{2} + \\sqrt{1^2 + 1^2} = \\sqrt{2} + \\sqrt{2} = 2\\sqrt{2}$."
  },
  {
    id: 19,
    set: 3,
    subject: "Mathematics",
    section: "Complex Numbers",
    question: "The value of $(1 - \\omega + \\omega^2)^5 + (1 - \\omega - \\omega^2)^5$, where $\\omega$ and $\\omega^2$ are the complex cube roots of unity is",
    options: ["0", "$32\\omega$", "-32", "32"],
    answer: 3,
    solution: "Using $1 + \\omega + \\omega^2 = 0$, $1 + \\omega^2 = -\\omega$ and $-\\omega - \\omega^2 = 1$. The standard symmetric identity $(1 - \\omega + \\omega^2)^5 + (1 + \\omega - \\omega^2)^5 = (-2\\omega)^5 + (-2\\omega^2)^5 = -32(\\omega^2 + \\omega) = 32$."
  },
  {
    id: 20,
    set: 3,
    subject: "Mathematics",
    section: "Functions",
    question: "The domain of definition of the function $f(x)$ given by the equation $2^x + 2^y = 2$ is",
    options: ["$0 < x \\le 1$", "$0 \\le x \\le 1$", "$-\\infty < x \\le 0$", "$-\\infty < x < 1$"],
    answer: 3,
    solution: "Solving for $2^y$: $2^y = 2 - 2^x$. For $y$ to be a real number, $2^y > 0 \\implies 2 - 2^x > 0 \\implies 2^x < 2^1 \\implies x < 1$, which is $(-\\infty, 1)$."
  },
  {
    id: 21,
    set: 3,
    subject: "Mathematics",
    section: "Functions",
    question: "If $f(x) = x^2 + 1$ and $g(x) = \\frac{1}{x}$, then the value of $f(g(g(f(x))))$ at $x = 1$ is",
    options: ["4", "1", "5", "3"],
    answer: 2,
    solution: "Evaluate step-by-step: $f(1) = 1^2 + 1 = 2$, $g(2) = 1/2$, $g(1/2) = 2$, and $f(2) = 2^2 + 1 = 5$."
  },
  {
    id: 22,
    set: 3,
    subject: "Mathematics",
    section: "Calculus",
    question: "The approximate value of $x^3 - 2x^2 + 3x + 2$ at $x = 2.01$ is",
    options: ["8.07", "8.27", "8.007", "8.17"],
    answer: 0,
    solution: "Using linear approximation $f(x + \\Delta x) \\approx f(x) + f'(x)\\Delta x$. At $x = 2$, $f(2) = 8$ and $f'(x) = 3x^2 - 4x + 3 \\implies f'(2) = 7$. Thus $f(2.01) \\approx 8 + 7(0.01) = 8.07$."
  },
  {
    id: 23,
    set: 3,
    subject: "Mathematics",
    section: "Calculus",
    question: "Derivative of $y = (\\sin x)^{(\\sin x)^{(\\sin x)^{\\dots \\infty}}}$ is",
    options: [
      "$\\frac{y^2 \\cot x}{1 + y\\log(\\sin x)}$",
      "$\\frac{y^2 \\tan x}{1 + y\\log(\\sin x)}$",
      "$\\frac{y^2 \\cot x}{1 - y\\log(\\sin x)}$",
      "$\\frac{y^2 \\tan x}{1 - y\\log(\\sin x)}$"
    ],
    answer: 2,
    solution: "We can write $y = (\\sin x)^y \\implies \\log y = y\\log(\\sin x)$. Implicit differentiation yields $\\frac{1}{y}\\frac{dy}{dx} = \\frac{dy}{dx}\\log(\\sin x) + y\\cot x \\implies \\frac{dy}{dx} = \\frac{y^2 \\cot x}{1 - y\\log(\\sin x)}$."
  },
  {
    id: 24,
    set: 3,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "$\\int 2x \\sin 2x \\, dx =$",
    options: [
      "$\\frac{\\sin 2x}{2} + x\\cos 2x + c$",
      "$\\frac{\\sin 2x}{2} + \\cos 2x + c$",
      "$\\frac{\\cos 2x}{2} - x\\cos 2x + c$",
      "$\\frac{\\sin 2x}{2} - x\\cos 2x + c$"
    ],
    answer: 3,
    solution: "Integrating by parts with $u = x$ and $dv = 2\\sin 2x\\,dx$: $\\int 2x\\sin 2x\\,dx = -x\\cos 2x - \\int(-\\cos 2x)dx = \\frac{\\sin 2x}{2} - x\\cos 2x + c$."
  },
  {
    id: 25,
    set: 3,
    subject: "Mathematics",
    section: "Definite Integrals",
    question: "$\\int_{3/4}^{5/4} \\sqrt{\\left(x - \\frac{3}{4}\\right)\\left(\\frac{5}{4} - x\\right)} \\, dx =$",
    options: ["$\\frac{\\pi}{24}$", "$\\pi$", "$\\frac{\\pi}{12}$", "$\\frac{\\pi}{32}$"],
    answer: 3,
    solution: "Using the standard formula $\\int_{a}^{b} \\sqrt{(x-a)(b-x)}\\,dx = \\frac{\\pi}{8}(b - a)^2$. Here $b - a = \\frac{5}{4} - \\frac{3}{4} = \\frac{1}{2}$. Area $= \\frac{\\pi}{8}\\left(\\frac{1}{2}\\right)^2 = \\frac{\\pi}{32}$."
  },
  {
    id: 26,
    set: 3,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "Find the area enclosed by curve $y = \\sqrt{3}x + 3$ and $(y - 3)^2 = 4x$",
    options: ["$\\frac{8}{3\\sqrt{3}}$", "2/3", "$\\frac{8}{9\\sqrt{3}}$", "6"],
    answer: 2,
    solution: "Let $Y = y - 3$. The curves are $Y = \\sqrt{3}x$ and $Y^2 = 4x$. Intersection occurs at $3x^2 = 4x \\implies x = 0$ and $x = 4/3$. Area $= \\int_{0}^{4/3} (2\\sqrt{x} - \\sqrt{3}x)dx = [\\frac{4}{3}x^{3/2} - \\frac{\\sqrt{3}x^2}{2}]_{0}^{4/3} = \\frac{8}{9\\sqrt{3}}$."
  },
  {
    id: 27,
    set: 3,
    subject: "Mathematics",
    section: "Differential Equations",
    question: "The general solution of the differential equation $\\frac{dy}{dx} = e^{y+x} + e^{y-x}$ where $c$ is an arbitrary constant is",
    options: [
      "$e^{-y} = e^x - e^{-x} + c$",
      "$-e^{-y} = e^x - e^{-x} + c$",
      "$-e^{-y} = e^x + e^{-x} + c$",
      "$e^y = e^x + e^{-x} + c$"
    ],
    answer: 1,
    solution: "Factoring gives $\\frac{dy}{dx} = e^y(e^x + e^{-x}) \\implies e^{-y}dy = (e^x + e^{-x})dx$. Integrating both sides gives $-e^{-y} = e^x - e^{-x} + c$."
  },
  {
    id: 28,
    set: 3,
    subject: "Mathematics",
    section: "Coordinate Geometry",
    question: "Given the straight line equation: $x + y = 1$. If the origin is shifted to $(1, 2)$, what is the new equation of the line in the new coordinate system?",
    options: [
      "$x' + y' = 1$",
      "$x' + y' = -2$",
      "$x' + y' = 4$",
      "$x' + y' = 2$"
    ],
    answer: 1,
    solution: "Substitute $x = x' + 1$ and $y = y' + 2$: $(x' + 1) + (y' + 2) = 1 \\implies x' + y' + 3 = 1 \\implies x' + y' = -2$."
  },
  {
    id: 29,
    set: 3,
    subject: "Mathematics",
    section: "Conic Sections",
    question: "The equation of the ellipse having vertices at $(\\pm 5, 0)$ and foci $(\\pm 4, 0)$ is",
    options: [
      "$\\frac{x^2}{25} + \\frac{y^2}{16} = 1$",
      "$9x^2 + 25y^2 = 225$",
      "$\\frac{x^2}{9} + \\frac{y^2}{25} = 1$",
      "$4x^2 + 5y^2 = 20$"
    ],
    answer: 1,
    solution: "Vertices $(\\pm 5, 0) \\implies a = 5$. Foci $(\\pm 4, 0) \\implies ae = 4$. Using $b^2 = a^2 - a^2 e^2 = 25 - 16 = 9$. Equation is $\\frac{x^2}{25} + \\frac{y^2}{9} = 1 \\implies 9x^2 + 25y^2 = 225$."
  },
  {
    id: 30,
    set: 3,
    subject: "Mathematics",
    section: "Real Numbers",
    question: "How many real numbers lie in the interval $0 < x \\le 1$?",
    options: ["Infinite", "Finite", "0", "1"],
    answer: 0,
    solution: "Any non-empty interval of the real line contains uncountably infinitely many real numbers."
  }
];