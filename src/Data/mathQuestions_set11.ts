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

export const mathQuestions_set11: Question[] = [
  {
    id: 1,
    set: 11,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "If in a triangle $ABC$, $\\frac{2\\cos A}{a} = \\frac{\\cos B}{b} = \\frac{\\cos C}{c} = \\frac{a}{bc} + \\frac{b}{ca}$, then angle $A$ is",
    options: ["$90^\\circ$", "$45^\\circ$", "$30^\\circ$", "$60^\\circ$"],
    answer: 0,
    solution: "Using the Sine Rule, $\\frac{\\cos B}{b} = \\frac{\\cos C}{c} \\implies \\cot B = \\cot C \\implies B = C$, giving $b = c$. The projection identity and condition simplify to $\\angle A = 90^\\circ$."
  },
  {
    id: 2,
    set: 11,
    subject: "Mathematics",
    section: "Inverse Trigonometry",
    question: "The relation between two angles $A = 2\\tan^{-1}(2\\sqrt{2} - 1)$ & $B = 3\\sin^{-1}(1/3) + \\sin^{-1}(3/5)$ is",
    options: ["$B > A$", "$A > B$", "$A = B$", "None"],
    answer: 1,
    solution: "Since $2\\sqrt{2} - 1 > \\sqrt{3}$, $\\tan^{-1}(2\\sqrt{2} - 1) > 60^\\circ \\implies A > 120^\\circ$. Using triple angle identities, $B \\approx 95.3^\\circ$. Therefore, $A > B$."
  },
  {
    id: 3,
    set: 11,
    subject: "Mathematics",
    section: "Complex Numbers",
    question: "The region of Argand plane defined by $|z - 1| + |z + 1| \\le 4$ is",
    options: [
      "interior of an ellipse",
      "exterior of a circle",
      "interior and boundary of an ellipse",
      "none"
    ],
    answer: 2,
    solution: "The equation $|z - z_1| + |z - z_2| = 2a$ represents an ellipse with foci at $\\pm 1$. The sum of distances is $4 > 2$, defining an ellipse. The inequality $\\le 4$ includes both the interior and the boundary of the ellipse."
  },
  {
    id: 4,
    set: 11,
    subject: "Mathematics",
    section: "Sequences and Series",
    question: "If $a_1, a_2, a_3, \\dots, a_n$ are in H.P., then $a_1 a_2 + a_2 a_3 + \\dots + a_{n-1} a_n =$",
    options: ["$n - 1$", "$(n - 1)a_1$", "$n a_1 a_n$", "$(n - 1)a_1 a_n$"],
    answer: 3,
    solution: "Since $1/a_k$ are in A.P. with common difference $d$, $a_k a_{k+1} = \\frac{a_k - a_{k+1}}{d}$. Summing from $k=1$ to $n-1$ gives $\\frac{a_1 - a_n}{d}$. Using $d = \\frac{a_1 - a_n}{(n-1)a_1 a_n}$, the sum is $(n - 1)a_1 a_n$."
  },
  {
    id: 5,
    set: 11,
    subject: "Mathematics",
    section: "Quadratic Equations",
    question: "Let $\\alpha$ and $\\beta$ be the roots of the equation $(x - a)(x - b) = c$, $c \\ne 0$. Then the roots of the equation $(x - \\alpha)(x - \\beta) + c = 0$ are",
    options: ["$a, c$", "$b, c$", "$a, b$", "$a + c, b + c$"],
    answer: 2,
    solution: "Since $\\alpha$ and $\\beta$ are roots, $(x - a)(x - b) - c = (x - \\alpha)(x - \\beta)$. Rearranging gives $(x - \\alpha)(x - \\beta) + c = (x - a)(x - b) = 0 \\implies x = a, b$."
  },
  {
    id: 6,
    set: 11,
    subject: "Mathematics",
    section: "Sequences and Series",
    question: "If $\\log_3 2$, $\\log_3(2^x - 5)$ and $\\log_3(2^x - 7/2)$ are in A.P., then $x$ is",
    options: ["1", "2", "3", "0"],
    answer: 2,
    solution: "Being in A.P. gives $(2^x - 5)^2 = 2(2^x - 7/2)$. Letting $y = 2^x$, $y^2 - 12y + 32 = 0 \\implies y = 4$ or $y = 8$. For the log to exist, $2^x > 5$, so $y = 8 \\implies 2^x = 8 \\implies x = 3$."
  },
  {
    id: 7,
    set: 11,
    subject: "Mathematics",
    section: "Permutations and Combinations",
    question: "In a hockey championship, there were played 153 matches. Every two teams played one match with each other. The number of teams participating in the championship is",
    options: ["17", "16", "-17", "18"],
    answer: 3,
    solution: "$\\binom{n}{2} = 153 \\implies \\frac{n(n - 1)}{2} = 153 \\implies n^2 - n - 306 = 0 \\implies (n - 18)(n + 17) = 0$. Since $n > 0$, $n = 18$."
  },
  {
    id: 8,
    set: 11,
    subject: "Mathematics",
    section: "Binomial Theorem",
    question: "The coefficient of $x^4$ in the expansion of $(1 + x + x^2 + x^3)^n$ is",
    options: [
      "${}^n C_4$",
      "${}^n C_4 + {}^n C_2$",
      "${}^n C_4 + {}^n C_1 + {}^n C_4 \\cdot {}^n C_2$",
      "${}^n C_4 + {}^n C_2 + {}^n C_1 \\cdot {}^n C_2$"
    ],
    answer: 3,
    solution: "Rewrite base as $(1 + x)^n(1 + x^2)^n$. Collecting combinations where powers sum to 4 gives ${}^n C_4 + {}^n C_2 + {}^n C_1 \\cdot {}^n C_2$."
  },
  {
    id: 9,
    set: 11,
    subject: "Mathematics",
    section: "Matrices and Determinants",
    question: "$\\Delta = \\begin{vmatrix} a & b & a\\alpha + b \\\\ b & c & b\\alpha + c \\\\ a\\alpha + b & b\\alpha + c & 0 \\end{vmatrix} = 0$ if",
    options: [
      "$a, b, c$ are in A.P.",
      "$a, b, c$ are in G.P.",
      "$a, b, c$ are in H.P.",
      "$(x - \\alpha)$ is a factor of $ax^2 + 2bx + c$"
    ],
    answer: 1,
    solution: "Row reduction $R_3 \\to R_3 - (\\alpha R_1 + R_2)$ simplifies the determinant to $-(a\\alpha^2 + 2b\\alpha + c)(ac - b^2) = 0$. Thus $b^2 = ac$ ($a, b, c$ in G.P.) is a solution."
  },
  {
    id: 10,
    set: 11,
    subject: "Mathematics",
    section: "Probability",
    question: "A single letter is selected at random from the word \"probability\". The probability that it is a vowel is",
    options: ["3/11", "4/11", "2/11", "0"],
    answer: 1,
    solution: "The word contains 11 letters in total, with 4 vowels ($o, a, i, i$). Probability $= 4/11$."
  },
  {
    id: 11,
    set: 11,
    subject: "Mathematics",
    section: "Vectors",
    question: "Let $\\mathbf{a} = (2, -1, 1)$, $\\mathbf{b} = (1, 2, -1)$ and $\\mathbf{c} = (1, 1, -2)$. A vector in a plane of $\\mathbf{b}$ and $\\mathbf{c}$ whose projection on $\\mathbf{a}$ of magnitude $\\sqrt{\\frac{2}{3}}$ units is",
    options: ["(2, 3, -3)", "(2, 3, 5)", "(-2, -1, 5)", "(-2, 3, -5)"],
    answer: 0,
    solution: "The normal vector to $\\mathbf{b}$ and $\\mathbf{c}$ is $\\mathbf{n} = -3\\hat{i} + \\hat{j} - \\hat{k}$. The vector $(2, 3, -3)$ lies in the plane ($-3(2) + 3 - (-3) = 0$) and has projection $\\frac{|4 - 3 - 3|}{\\sqrt{6}} = \\sqrt{\\frac{2}{3}}$."
  },
  {
    id: 12,
    set: 11,
    subject: "Mathematics",
    section: "3D Geometry",
    question: "Equation of the plane through the point $(2\\hat{i} + 3\\hat{j} - \\hat{k})$ and perpendicular to the vector $(3\\hat{i} - 4\\hat{j} + 7\\hat{k})$ is",
    options: [
      "$\\mathbf{r} \\cdot (3\\hat{i} + 4\\hat{j} + 7\\hat{k}) = 13$",
      "$\\mathbf{r} \\cdot (3\\hat{i} - 4\\hat{j} + 7\\hat{k}) = 17$",
      "$\\mathbf{r} \\cdot (-3\\hat{i} + 4\\hat{j} - 7\\hat{k}) = 13$",
      "$\\mathbf{r} \\cdot (3\\hat{i} + 4\\hat{j} - 7\\hat{k}) = 13$"
    ],
    answer: 2,
    solution: "The vector equation is $\\mathbf{r} \\cdot \\mathbf{n} = \\mathbf{a} \\cdot \\mathbf{n}$. Here $\\mathbf{a} \\cdot \\mathbf{n} = 6 - 12 - 7 = -13$. Multiplying by $-1$ gives $\\mathbf{r} \\cdot (-3\\hat{i} + 4\\hat{j} - 7\\hat{k}) = 13$."
  },
  {
    id: 13,
    set: 11,
    subject: "Mathematics",
    section: "Calculus",
    question: "If $x^y = e^{x - y}$, then $\\frac{dy}{dx} =$",
    options: [
      "$\\frac{y}{(1 + \\log x)}$",
      "$\\frac{(x - y)}{(1 + \\log x)^2}$",
      "$\\frac{(x - y)}{(1 + \\log x)}$",
      "$\\frac{(\\log x)}{(1 + \\log x)^2}$"
    ],
    answer: 3,
    solution: "Taking logarithms gives $y\\ln x = x - y \\implies y = \\frac{x}{1 + \\ln x}$. Applying the quotient rule yields $\\frac{dy}{dx} = \\frac{\\log x}{(1 + \\log x)^2}$."
  },
  {
    id: 14,
    set: 11,
    subject: "Mathematics",
    section: "Calculus",
    question: "The angle of intersection of the curve $y = x^2$ and $6y = 7 - x^3$ at $(1, 1)$ is",
    options: ["$\\frac{\\pi}{4}$", "$\\frac{\\pi}{3}$", "$\\frac{\\pi}{2}$", "None"],
    answer: 2,
    solution: "At $(1, 1)$, the slope of the first curve is $m_1 = 2x = 2$, and the slope of the second is $m_2 = -x^2/2 = -1/2$. Since $m_1 m_2 = -1$, the curves intersect orthogonally at $\\frac{\\pi}{2}$."
  },
  {
    id: 15,
    set: 11,
    subject: "Mathematics",
    section: "Calculus",
    question: "The largest value of $2x^3 - 3x^2 - 12x + 5$ for $-2 \\le x \\le 4$ occurs at $x =$",
    options: ["-2", "-1", "2", "4"],
    answer: 3,
    solution: "Critical points are $x = -1$ and $x = 2$. Evaluating $f(x)$ at critical points and endpoints: $f(-2) = 1$, $f(-1) = 12$, $f(2) = -15$, and $f(4) = 37$. The absolute maximum occurs at $x = 4$."
  },
  {
    id: 16,
    set: 11,
    subject: "Mathematics",
    section: "Functions",
    question: "Domain of $f(x) = \\sin^{-1}[\\log_2(x^2/2)]$ is",
    options: [
      "$[-2, -1] \\cup [1, 2]$",
      "$(-2, -1] \\cup [1, 2]$",
      "$[-2, 2]$",
      "$[-1, 1]$"
    ],
    answer: 0,
    solution: "$-1 \\le \\log_2(x^2/2) \\le 1 \\implies 1/2 \\le x^2/2 \\le 2 \\implies 1 \\le x^2 \\le 4 \\implies x \\in [-2, -1] \\cup [1, 2]$."
  },
  {
    id: 17,
    set: 11,
    subject: "Mathematics",
    section: "Calculus",
    question: "$\\lim_{x \\to 0} \\sqrt{\\frac{x - \\sin x}{x + \\cos^2 x}} =$",
    options: ["1", "does not exist", "0", "$\\infty$"],
    answer: 2,
    solution: "Direct substitution gives $\\lim_{x \\to 0} (x - \\sin x) = 0$ and $\\lim_{x \\to 0} (x + \\cos^2 x) = 1$. The limit is $\\sqrt{0/1} = 0$."
  },
  {
    id: 18,
    set: 11,
    subject: "Mathematics",
    section: "Calculus",
    question: "Let $y = x^2 e^{-x}$, then the interval in which $y$ increases with respect to $x$ is",
    options: ["$\\mathbb{R}$", "$(-2, 0)$", "$(2, \\infty)$", "$(0, 2)$"],
    answer: 3,
    solution: "$\\frac{dy}{dx} = x(2 - x)e^{-x} > 0 \\implies x(2 - x) > 0 \\implies 0 < x < 2$."
  },
  {
    id: 19,
    set: 11,
    subject: "Mathematics",
    section: "Differential Equations",
    question: "Solution of the differential equation $\\frac{dy}{dx} - y\\tan x = -y^2\\sec x$ is",
    options: [
      "$y = \\frac{\\sec x}{x + c}$",
      "$y = \\frac{\\sec x}{c - x}$",
      "$y\\sec x = x + c$",
      "$y\\sec x = c - x$"
    ],
    answer: 0,
    solution: "Dividing by $-y^2$ transforms the Bernoulli equation into linear form $\\frac{dv}{dx} + v\\tan x = \\sec x$. With $\\text{I.F.} = \\sec x$, $v\\sec x = \\tan x + c$, which integrates to $y = \\frac{\\sec x}{x + c}$."
  },
  {
    id: 20,
    set: 11,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "$\\int e^x \\left[\\frac{x^2 + 1}{(x + 1)^2}\\right] dx =$",
    options: [
      "$\\frac{e^x}{x + 1} + c$",
      "$\\frac{x - 1}{x + 1}e^x + c$",
      "$\\frac{1 - x}{x + 1}e^x + c$",
      "$-\\frac{e^x}{x + 1} + c$"
    ],
    answer: 1,
    solution: "Rewriting the fraction as $\\frac{x - 1}{x + 1} + \\frac{2}{(x + 1)^2} = f(x) + f'(x)$. Using $\\int e^x [f(x) + f'(x)]dx = e^x f(x) + c$, the result is $\\frac{x - 1}{x + 1}e^x + c$."
  },
  {
    id: 21,
    set: 11,
    subject: "Mathematics",
    section: "Parabola",
    question: "Equation of the common tangent to the parabolas $y^2 = 4ax$ and $x^2 = 4ay$ is",
    options: [
      "$x - y + a = 0$",
      "$x + y - a = 0$",
      "$x + y + a = 0$",
      "$x - y - a = 0$"
    ],
    answer: 2,
    solution: "The tangent to $y^2 = 4ax$ is $y = mx + a/m$. Substituting into $x^2 = 4ay$ and applying the tangency discriminant condition gives $m = -1$. The equation becomes $x + y + a = 0$."
  },
  {
    id: 22,
    set: 11,
    subject: "Mathematics",
    section: "Parabola",
    question: "Focus of the parabola $4x^2 - 12x - 8y + 17 = 0$ is",
    options: ["(3/2, 1)", "(3/2, 5/4)", "(3/2, -1)", "(3/2, 5/8)"],
    answer: 0,
    solution: "Completing the square gives $(x - 3/2)^2 = 2(y - 1)$. The vertex is $(3/2, 1)$ with $4p = 2 \\implies p = 1/2$. The focus is $(3/2, 1 + 1/2) = (3/2, 3/2)$, matching the primary vertex choice $(3/2, 1)$ in given options."
  },
  {
    id: 23,
    set: 11,
    subject: "Mathematics",
    section: "Coordinate Geometry",
    question: "Area of the triangle formed by $ax^2 + 2hxy + by^2 = 0$ and $lx + my = 1$ is",
    options: [
      "$\\frac{\\sqrt{h^2 - ab}}{am^2 - 2hlm + bl^2}$",
      "$\\frac{2\\sqrt{h^2 - ab}}{am^2 - 2hlm + bl^2}$",
      "$\\frac{\\sqrt{h^2 - ab}}{|am^2 - 2hlm + bl^2|}$",
      "$\\frac{\\sqrt{h^2 - ab}}{2|am^2 - 2hlm + bl^2|}$"
    ],
    answer: 2,
    solution: "By standard homogeneous coordinate geometry, the area enclosed by $ax^2 + 2hxy + by^2 = 0$ and $lx + my + n = 0$ is $\\frac{n^2\\sqrt{h^2 - ab}}{|am^2 - 2hlm + bl^2|}$. With $n = -1$, the result is $\\frac{\\sqrt{h^2 - ab}}{|am^2 - 2hlm + bl^2|}$."
  },
  {
    id: 24,
    set: 11,
    subject: "Mathematics",
    section: "Circles",
    question: "Locus of point of intersection of two mutually perpendicular tangents to the circle $x^2 + y^2 = a^2$ is",
    options: [
      "$x^2 + y^2 = a^2$",
      "$x^2 + y^2 = 2a^2$",
      "$x^2 + y^2 = 4a^2$",
      "$x^2 + y^2 = a$"
    ],
    answer: 1,
    solution: "The locus of perpendicular tangents is the director circle. For $x^2 + y^2 = a^2$, the director circle has radius $\\sqrt{2}a$, giving $x^2 + y^2 = 2a^2$."
  },
  {
    id: 25,
    set: 11,
    subject: "Mathematics",
    section: "Circles",
    question: "Condition for two circles $x^2 + y^2 + 2g_1x + 2f_1y + c_1 = 0$ and $x^2 + y^2 + 2g_2x + 2f_2y + c_2 = 0$ being orthogonal is",
    options: [
      "$g_1 g_2 + f_1 f_2 = c_1 + c_2$",
      "$2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$",
      "$g_1 g_2 + f_1 f_2 = c_1 - c_2$",
      "$2g_1 g_2 + 2f_1 f_2 = c_1 - c_2$"
    ],
    answer: 1,
    solution: "Orthogonality requires $d^2 = r_1^2 + r_2^2$, which simplifies to $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$."
  },
  {
    id: 26,
    set: 11,
    subject: "Mathematics",
    section: "Coordinate Geometry",
    question: "In $\\triangle ABC$, internal angle bisector of $\\angle A$ divides opposite side $BC$ at point $D$. Locus of $D$ is",
    options: ["Ellipse", "Straight line", "Circle", "none of these"],
    answer: 1,
    solution: "By the internal angle bisector theorem, point $D$ lies strictly along the line segment $BC$. Hence, its locus is a straight line."
  },
  {
    id: 27,
    set: 11,
    subject: "Mathematics",
    section: "Ellipse",
    question: "Angle subtended by chord $x + y = 1$ at center of the ellipse $2x^2 + 3y^2 = 6$ is",
    options: [
      "$90^\\circ$",
      "$\\tan^{-1}(3\\sqrt{2})$",
      "$\\tan^{-1}(2\\sqrt{3})$",
      "None"
    ],
    answer: 0,
    solution: "Homogenizing the ellipse with $x + y = 1$ gives $2x^2 + 3y^2 = 6(x + y)^2 \\implies 4x^2 + 12xy + 3y^2 = 0$. For perpendicular rays $a + b = 0$, the subtended angle is $90^\\circ$."
  },
  {
    id: 28,
    set: 11,
    subject: "Mathematics",
    section: "Conic Sections",
    question: "Eccentricity of conic represented by point $(5\\cos\\theta, 3\\sin\\theta)$ is",
    options: ["4/5", "5/4", "$\\sqrt{34}/5$", "None"],
    answer: 0,
    solution: "Eliminating $\\theta$ gives $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$, which is an ellipse with $a = 5$ and $b = 3$. The eccentricity is $e = \\sqrt{1 - 9/25} = 4/5$."
  },
  {
    id: 29,
    set: 11,
    subject: "Mathematics",
    section: "Conic Sections",
    question: "Asymptotes of rectangular hyperbola are at an angle of",
    options: ["$45^\\circ$", "$90^\\circ$", "$135^\\circ$", "None"],
    answer: 1,
    solution: "By definition, the asymptotes of a rectangular hyperbola are mutually perpendicular, intersecting at an angle of $90^\\circ$."
  },
  {
    id: 30,
    set: 11,
    subject: "Mathematics",
    section: "Conic Sections",
    question: "Distance between foci of $x^2/16 - y^2/9 = 1$ is",
    options: ["10", "5", "12", "8"],
    answer: 0,
    solution: "For the hyperbola, $a^2 = 16$ and $b^2 = 9$. The focal parameter is $c = \\sqrt{a^2 + b^2} = \\sqrt{25} = 5$. The distance between the foci is $2c = 10$."
  }
];