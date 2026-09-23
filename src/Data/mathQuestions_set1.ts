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

export const mathQuestions_set1: Question[] = [
  {
    id: 1,
    set: 1,
    subject: "Mathematics",
    section: "Algebra",
    question: "If $x^2 - x + 1 = 0$, then what is $(x - \\frac{1}{x})^2 + (x - \\frac{1}{x})^4 + (x - \\frac{1}{x})^8$ equal to?",
    options: ["81", "85", "87", "89"],
    answer: 2,
    solution: "Given $x^2 - x + 1 = 0$, dividing by $x$ gives $x + \\frac{1}{x} = 1$. Using the identity $(x - \\frac{1}{x})^2 = (x + \\frac{1}{x})^2 - 4 = 1 - 4 = -3$. Then $(x - \\frac{1}{x})^4 = (-3)^2 = 9$ and $(x - \\frac{1}{x})^8 = 9^2 = 81$. Summing them gives $(-3) + 9 + 81 = 87$."
  },
  {
    id: 2,
    set: 1,
    subject: "Mathematics",
    section: "Number Theory",
    question: "If $1! + 3! + 5! + 7! + \\dots + 199!$ is divided by $24$, what is the remainder?",
    options: ["3", "6", "7", "9"],
    answer: 2,
    solution: "Since $4! = 24$, all terms from $5!$ up to $199!$ contain $4!$ as a factor and are divisible by $24$ (remainder $0$). The remainder is determined solely by $1! + 3! = 1 + 6 = 7$. Dividing $7$ by $24$ leaves a remainder of $7$."
  },
  {
    id: 3,
    set: 1,
    subject: "Mathematics",
    section: "Coordinate Geometry",
    question: "If any point on an ellipse is $(3\\sin\\alpha, 5\\cos\\alpha)$, then what is the eccentricity of the ellipse?",
    options: ["4/3", "4/5", "3/4", "1/2"],
    answer: 1,
    solution: "We have $\\sin\\alpha = x/3$ and $\\cos\\alpha = y/5$. Using $\\sin^2\\alpha + \\cos^2\\alpha = 1$ gives $\\frac{x^2}{9} + \\frac{y^2}{25} = 1$. Here $a^2 = 9$ and $b^2 = 25$ ($b > a$). The eccentricity is $e = \\sqrt{1 - \\frac{a^2}{b^2}} = \\sqrt{1 - \\frac{9}{25}} = \\frac{4}{5}$."
  },
  {
    id: 4,
    set: 1,
    subject: "Mathematics",
    section: "Matrices and Determinants",
    question: "If $\\begin{vmatrix} a & -b & a - b - c \\\\ -a & b & -a + b - c \\\\ -a & -b & -a - b + c \\end{vmatrix} - kabc = 0$ ($a \\ne 0, b \\ne 0, c \\ne 0$), then what is the value of $k$?",
    options: ["-4", "-2", "2", "4"],
    answer: 0,
    solution: "Applying row operations $R_2 \\to R_2 + R_1$ and $R_3 \\to R_3 + R_1$ transforms the matrix into $\\begin{vmatrix} a & -b & a - b - c \\\\ 0 & 0 & -2c \\\\ 0 & -2b & -2b \\end{vmatrix}$. Expanding down column 1 gives $a(0 - 4bc) = -4abc$. Since $\\Delta - kabc = 0$, we have $-4abc - kabc = 0 \\implies k = -4$."
  },
  {
    id: 5,
    set: 1,
    subject: "Mathematics",
    section: "Sequences and Series",
    question: "Let $x > 1, y > 1, z > 1$ be in G.P. Then $\\frac{1}{1 + \\ln x}, \\frac{1}{1 + \\ln y}, \\frac{1}{1 + \\ln z}$ are",
    options: ["in A.P", "in G.P", "in H.P", "neither in A.P nor in G.P nor in H.P"],
    answer: 2,
    solution: "Since $x, y, z$ are in G.P., $y^2 = xz \\implies 2\\ln y = \\ln x + \\ln z$, meaning $\\ln x, \\ln y, \\ln z$ are in A.P. Adding 1 maintains the A.P.: $1 + \\ln x, 1 + \\ln y, 1 + \\ln z$ are in A.P. The reciprocals of terms in an A.P. form a Harmonic Progression (H.P.)."
  },
  {
    id: 6,
    set: 1,
    subject: "Mathematics",
    section: "Complex Numbers",
    question: "If $x, y$ and $z$ are the cube roots of unity, then what is the value of $xy + yz + xz$?",
    options: ["0", "1", "2", "3"],
    answer: 0,
    solution: "The cube roots of unity are roots of $t^3 - 1 = 0 \\implies t^3 + 0t^2 + 0t - 1 = 0$. By Vieta's formulas, the sum of pairwise products is the coefficient of $t$, which is $0$. Alternatively, with roots $1, \\omega, \\omega^2$: $1\\cdot\\omega + \\omega\\cdot\\omega^2 + 1\\cdot\\omega^2 = \\omega + 1 + \\omega^2 = 0$."
  },
  {
    id: 7,
    set: 1,
    subject: "Mathematics",
    section: "Vectors",
    question: "For any vector $\\vec{r}$, what is $(\\vec{r} \\cdot \\hat{i})(\\vec{r} \\times \\hat{i}) + (\\vec{r} \\cdot \\hat{j})(\\vec{r} \\times \\hat{j}) + (\\vec{r} \\cdot \\hat{k})(\\vec{r} \\times \\hat{k})$?",
    options: ["$\\vec{0}$", "$\\vec{r}$", "$2\\vec{r}$", "$3\\vec{r}$"],
    answer: 0,
    solution: "Let $\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}$. Then $(\\vec{r} \\cdot \\hat{i})(\\vec{r} \\times \\hat{i}) = x(z\\hat{j} - y\\hat{k})$, $(\\vec{r} \\cdot \\hat{j})(\\vec{r} \\times \\hat{j}) = y(-z\\hat{i} + x\\hat{k})$, and $(\\vec{r} \\cdot \\hat{k})(\\vec{r} \\times \\hat{k}) = z(y\\hat{i} - x\\hat{j})$. Summing all three terms yields $(-yz + zy)\\hat{i} + (xz - zx)\\hat{j} + (-xy + yx)\\hat{k} = \\vec{0}$."
  },
  {
    id: 8,
    set: 1,
    subject: "Mathematics",
    section: "Trigonometry",
    question: "The minimum value of $f(x) = \\sin^2 x + \\cos^4 x$ is",
    options: ["1", "3/4", "3/8", "0"],
    answer: 1,
    solution: "Rewrite in terms of $\\cos^2 x$: $f(x) = (1 - \\cos^2 x) + \\cos^4 x = \\cos^4 x - \\cos^2 x + 1$. Letting $t = \\cos^2 x \\in [0, 1]$, $g(t) = (t - \\frac{1}{2})^2 + \\frac{3}{4}$. The vertex occurs at $t = \\frac{1}{2} \\in [0, 1]$, giving a minimum value of $\\frac{3}{4}$."
  },
  {
    id: 9,
    set: 1,
    subject: "Mathematics",
    section: "Calculus",
    question: "Let $(x + y)^{p+q} = x^p y^q$, where $p, q$ are positive integers and $p + q = 10$, then $\\frac{dy}{dx}$ is equal to",
    options: ["$(\\frac{y}{x})^{10}$", "$xy$", "$\\frac{y}{x}$", "$x^{10}y^{10}$"],
    answer: 2,
    solution: "Taking the logarithm on both sides: $(p+q)\\ln(x+y) = p\\ln x + q\\ln y$. Differentiating implicitly with respect to $x$ and solving for $\\frac{dy}{dx}$ yields $\\frac{dy}{dx} = \\frac{y}{x}$."
  },
  {
    id: 10,
    set: 1,
    subject: "Mathematics",
    section: "Inverse Trigonometry",
    question: "If $k$ is a root of $x^2 - 4x + 1 = 0$, then what is $\\tan^{-1}k + \\tan^{-1}\\frac{1}{k}$ equal to?",
    options: ["$-\\frac{\\pi}{2}$", "0", "$\\frac{\\pi}{4}$", "$\\frac{\\pi}{2}$"],
    answer: 3,
    solution: "The roots of $x^2 - 4x + 1 = 0$ are $k = 2 \\pm \\sqrt{3}$. Since both roots are positive ($k > 0$), $\\tan^{-1}(\\frac{1}{k}) = \\cot^{-1}k$. Thus, $\\tan^{-1}k + \\cot^{-1}k = \\frac{\\pi}{2}$."
  },
  {
    id: 11,
    set: 1,
    subject: "Mathematics",
    section: "Calculus",
    question: "Derivative of $y = (\\sin x)^{(\\sin x)^{(\\sin x)^{\\dots \\infty}}}$ with respect to $x$ is",
    options: [
      "$\\frac{y^2 \\cot x}{1 + y\\log(\\sin x)}$",
      "$\\frac{y^2 \\tan x}{1 + y\\log(\\sin x)}$",
      "$\\frac{y^2 \\cot x}{1 - y\\log(\\sin x)}$",
      "$\\frac{y^2 \\tan x}{1 - y\\log(\\sin x)}$"
    ],
    answer: 2,
    solution: "The relation is $y = (\\sin x)^y \\implies \\log y = y\\log(\\sin x)$. Differentiating implicitly gives $\\frac{1}{y}\\frac{dy}{dx} = \\frac{dy}{dx}\\log(\\sin x) + y\\cot x \\implies \\frac{dy}{dx} = \\frac{y^2 \\cot x}{1 - y\\log(\\sin x)}$."
  },
  {
    id: 12,
    set: 1,
    subject: "Mathematics",
    section: "Calculus",
    question: "What is the derivative of $\\tan^{-1}\\left(\\frac{\\sqrt{1 + x^2} - 1}{x}\\right)$ with respect to $\\tan^{-1}x$?",
    options: ["0", "1/2", "1", "$x$"],
    answer: 1,
    solution: "Let $x = \\tan\\theta \\implies \\theta = \\tan^{-1}x$. Then $\\frac{\\sqrt{1+x^2}-1}{x} = \\frac{\\sec\\theta - 1}{\\tan\\theta} = \\tan(\\theta/2)$. Thus $u = \\theta/2 = \\frac{1}{2}v$, so $\\frac{du}{dv} = \\frac{1}{2}$."
  },
  {
    id: 13,
    set: 1,
    subject: "Mathematics",
    section: "Binomial Theorem",
    question: "If the coefficients of the $r^{\\text{th}}$, $(r+1)^{\\text{th}}$ and $(r+2)^{\\text{th}}$ terms in the expansion of $(1+x)^{14}$ are in A.P., then the value of $r$ is:",
    options: ["11", "5", "7", "6"],
    answer: 1,
    solution: "The coefficients are $\\binom{14}{r-1}, \\binom{14}{r}, \\binom{14}{r+1}$. Being in A.P. gives $2\\binom{14}{r} = \\binom{14}{r-1} + \\binom{14}{r+1}$, which simplifies to $r^2 - 14r + 45 = 0 \\implies (r-5)(r-9) = 0$. Hence $r = 5$."
  },
  {
    id: 14,
    set: 1,
    subject: "Mathematics",
    section: "Probability",
    question: "Two dice are thrown simultaneously. The probability of obtaining a total score of $5$ is",
    options: ["1/9", "1/18", "1/12", "1/36"],
    answer: 0,
    solution: "Total possible outcomes $= 6 \\times 6 = 36$. Favorable outcomes summing to 5 are $(1,4), (2,3), (3,2), (4,1)$, giving 4 outcomes. Probability $= \\frac{4}{36} = \\frac{1}{9}$."
  },
  {
    id: 15,
    set: 1,
    subject: "Mathematics",
    section: "Calculus",
    question: "$\\lim_{x \\to 0} \\frac{6^x - 3^x - 2^x + 1}{x^2} =$",
    options: [
      "$\\log\\frac{2}{3}$",
      "$\\log 2 + \\log 3$",
      "$(\\log 2)(\\log 3)$",
      "none of these"
    ],
    answer: 2,
    solution: "Factorizing the numerator gives $(3^x - 1)(2^x - 1)$. Then $\\lim_{x \\to 0} \\left(\\frac{3^x - 1}{x}\\right)\\left(\\frac{2^x - 1}{x}\\right) = (\\log 3)(\\log 2)$."
  },
  {
    id: 16,
    set: 1,
    subject: "Mathematics",
    section: "Calculus",
    question: "If $\\sum_{r=1}^n (2r - 1) = x$, then $\\lim_{n \\to \\infty} \\left[ \\frac{1^3}{x^2} + \\frac{2^3}{x^2} + \\frac{3^3}{x^2} + \\dots + \\frac{n^3}{x^2} \\right] =$",
    options: ["1", "1/2", "4", "1/4"],
    answer: 3,
    solution: "The sum of the first $n$ odd integers is $x = n^2 \\implies x^2 = n^4$. The sum of cubes is $\\frac{n^2(n+1)^2}{4}$. Thus the limit is $\\lim_{n \\to \\infty} \\frac{n^2(n+1)^2}{4n^4} = \\frac{1}{4}$."
  },
  {
    id: 17,
    set: 1,
    subject: "Mathematics",
    section: "3D Geometry",
    question: "The equation of the plane which bisects the line joining $(3, 0, 5)$ and $(1, 2, -1)$ at right angles is",
    options: [
      "$2x + y + 2z = 7$",
      "$-2x + 2y - 6z = 7$",
      "$x - y + 2z = 7$",
      "$x - y + 3z = 7$"
    ],
    answer: 3,
    solution: "The midpoint is $M(2, 1, 2)$. The normal vector is $(3-1)\\hat{i} + (0-2)\\hat{j} + (5 - (-1))\\hat{k} = 2\\hat{i} - 2\\hat{j} + 6\\hat{k}$, simplifying to direction ratios $\\langle 1, -1, 3 \\rangle$. The plane equation is $1(x-2) - 1(y-1) + 3(z-2) = 0 \\implies x - y + 3z = 7$."
  },
  {
    id: 18,
    set: 1,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "The area enclosed between the parabolas $y^2 = 16x$ and $x^2 = 16y$ is",
    options: [
      "$\\frac{64}{3} \\text{ sq. units}$",
      "$\\frac{256}{3} \\text{ sq. units}$",
      "$\\frac{16}{3} \\text{ sq. units}$",
      "$\\frac{8}{3} \\text{ sq. units}$"
    ],
    answer: 1,
    solution: "The area between $y^2 = 4ax$ and $x^2 = 4by$ is $\\frac{16ab}{3}$. Here $4a = 16 \\implies a = 4$ and $4b = 16 \\implies b = 4$. Area $= \\frac{16(4)(4)}{3} = \\frac{256}{3}\\text{ sq. units}$."
  },
  {
    id: 19,
    set: 1,
    subject: "Mathematics",
    section: "Coordinate Geometry",
    question: "If $C$ is the reflection of $A(2, 4)$ in the x-axis and $B$ is the reflection of $C$ in the y-axis, then $|AB|$ is",
    options: ["20", "$2\\sqrt{5}$", "$4\\sqrt{5}$", "4"],
    answer: 2,
    solution: "Reflecting $A(2, 4)$ across the x-axis gives $C(2, -4)$. Reflecting $C(2, -4)$ across the y-axis gives $B(-2, -4)$. Distance $|AB| = \\sqrt{(-2 - 2)^2 + (-4 - 4)^2} = \\sqrt{16 + 64} = \\sqrt{80} = 4\\sqrt{5}$."
  },
  {
    id: 20,
    set: 1,
    subject: "Mathematics",
    section: "Coordinate Geometry",
    question: "The number of points on the line $x + y = 4$ which are unit distance apart from the line $2x + 2y = 5$ is",
    options: ["0", "1", "2", "3"],
    answer: 0,
    solution: "Writing both lines in standard form: $2x + 2y - 8 = 0$ and $2x + 2y - 5 = 0$. The perpendicular distance between these parallel lines is $\\frac{|-8 - (-5)|}{\\sqrt{2^2 + 2^2}} = \\frac{3}{\\sqrt{8}} \\approx 1.06 \\ne 1$. Since the lines are parallel and the distance between them is not $1$, no points exist."
  },
  {
    id: 21,
    set: 1,
    subject: "Mathematics",
    section: "Permutations and Combinations",
    question: "A triangle $PQR$ is such that $3$ points lie on side $PQ$, $4$ points on $QR$ and $5$ points on $RP$ respectively. Triangles are constructed using these points as vertices. What is the number of triangles so formed?",
    options: ["205", "206", "215", "220"],
    answer: 0,
    solution: "Total points $= 3 + 4 + 5 = 12$. Total ways to pick 3 points is $\\binom{12}{3} = 220$. Subtract collinear points along each side: $\\binom{3}{3} + \\binom{4}{3} + \\binom{5}{3} = 1 + 4 + 10 = 15$. Number of triangles $= 220 - 15 = 205$."
  },
  {
    id: 22,
    set: 1,
    subject: "Mathematics",
    section: "Circles",
    question: "If two different circles $x^2 + y^2 + 2ax + 2by + 1 = 0$ and $x^2 + y^2 + 2bx + 2ay + 1 = 0$ touch each other, then $(a + b)^2$ is equal to",
    options: ["1", "2", "3", "4"],
    answer: 1,
    solution: "Subtracting the circle equations gives the common tangent $y = x$. Substituting $y = x$ into the first circle gives $2x^2 + 2(a + b)x + 1 = 0$. For tangency, the discriminant must be zero: $[2(a + b)]^2 - 4(2)(1) = 0 \\implies 4(a + b)^2 = 8 \\implies (a + b)^2 = 2$."
  },
  {
    id: 23,
    set: 1,
    subject: "Mathematics",
    section: "Circles",
    question: "The equation of the chord of the circle $x^2 + y^2 - 4x = 0$ whose midpoint is $(1, 0)$ is",
    options: ["$y = 1$", "$y = 2$", "$x = 2$", "$x = 1$"],
    answer: 3,
    solution: "The equation of a chord with given midpoint $(x_1, y_1)$ is $T = S_1$. Here $T = x(1) + y(0) - 2(x + 1) = -x - 2$ and $S_1 = 1^2 + 0^2 - 4(1) = -3$. Setting $T = S_1 \\implies -x - 2 = -3 \\implies x = 1$."
  },
  {
    id: 24,
    set: 1,
    subject: "Mathematics",
    section: "Logarithms",
    question: "If $\\log_5 \\log_5 \\log_2 x = 0$, then the value of $x$ is",
    options: ["32", "125", "625", "25"],
    answer: 0,
    solution: "Converting to exponential form: $\\log_5(\\log_2 x) = 5^0 = 1 \\implies \\log_2 x = 5^1 = 5 \\implies x = 2^5 = 32$."
  },
  {
    id: 25,
    set: 1,
    subject: "Mathematics",
    section: "Integral Calculus",
    question: "If $\\int 2^{2^x} \\cdot 2^x \\, dx = A \\cdot 2^{2^x} + C$, then $A$ is equal to",
    options: [
      "$\\frac{1}{\\log 2}$",
      "$\\log 2$",
      "$(\\log 2)^2$",
      "$\\frac{1}{(\\log 2)^2}$"
    ],
    answer: 3,
    solution: "Substitute $u = 2^{2^x}$. Then $du = 2^{2^x}(\\log 2) \\cdot 2^x(\\log 2)\\,dx = (\\log 2)^2 \\cdot 2^{2^x} \\cdot 2^x \\, dx$. The integral becomes $\\frac{1}{(\\log 2)^2} \\int du = \\frac{1}{(\\log 2)^2} 2^{2^x} + C$, so $A = \\frac{1}{(\\log 2)^2}$."
  },
  {
    id: 26,
    set: 1,
    subject: "Mathematics",
    section: "Calculus",
    question: "The slope of normal to the curve $y = x^3 + 2x + 6$ which is parallel to line $x + 14y + 4 = 0$ is",
    options: ["$-1/3$", "$-1/14$", "-4", "$-1/2$"],
    answer: 1,
    solution: "Writing the line in slope-intercept form gives $14y = -x - 4 \\implies y = -\\frac{1}{14}x - \\frac{4}{14}$, so the slope of the line is $-\\frac{1}{14}$. Since the normal is parallel to this line, its slope is also $-\\frac{1}{14}$."
  },
  {
    id: 27,
    set: 1,
    subject: "Mathematics",
    section: "3D Geometry",
    question: "The distance between the point $(7, 2, 4)$ and the plane determined by the points $(2, 5, -3)$, $(-2, -3, 5)$ and $(5, 3, -3)$ is",
    options: ["$\\sqrt{29}$", "29/5", "29", "6"],
    answer: 0,
    solution: "The vectors in the plane are $\\vec{AB} = \\langle -4, -8, 8 \\rangle$ and $\\vec{AC} = \\langle 3, -2, 0 \\rangle$. Their cross product is $\\vec{AB} \\times \\vec{AC} = 16\\hat{i} + 24\\hat{j} + 32\\hat{k}$, giving normal ratios $\\langle 2, 3, 4 \\rangle$. The plane equation through $(2, 5, -3)$ is $2x + 3y + 4z - 7 = 0$. The perpendicular distance from $(7, 2, 4)$ is $\\frac{|2(7) + 3(2) + 4(4) - 7|}{\\sqrt{2^2 + 3^2 + 4^2}} = \\frac{29}{\\sqrt{29}} = \\sqrt{29}$."
  },
  {
    id: 28,
    set: 1,
    subject: "Mathematics",
    section: "Differential Equations",
    question: "If $x \\frac{dy}{dx} = x^2 + y - 2$, $y(1) = 1$, then $y(2)$ is equal to",
    options: ["1", "4", "2", "8"],
    answer: 2,
    solution: "Rearranging into standard form: $\\frac{dy}{dx} - \\frac{1}{x}y = x - \\frac{2}{x}$. The integrating factor is $\\text{I.F.} = e^{\\int -\\frac{1}{x}dx} = \\frac{1}{x}$. Thus $\\frac{y}{x} = \\int (1 - \\frac{2}{x^2})dx = x + \\frac{2}{x} + C \\implies y = x^2 + 2 + Cx$. Using $y(1) = 1 \\implies 1 = 1 + 2 + C \\implies C = -2$. Hence $y(2) = 2^2 + 2 - 2(2) = 2$."
  },
  {
    id: 29,
    set: 1,
    subject: "Mathematics",
    section: "Inverse Trigonometry",
    question: "$\\cos^{-1}(\\cos 12) - \\sin^{-1}(\\sin 14) =$",
    options: ["$\\pi - 2$", "$8\\pi - 26$", "-2", "$3\\pi - 2$"],
    answer: 1,
    solution: "Since $12 \\in [3\\pi, 4\\pi]$, $\\cos^{-1}(\\cos 12) = 4\\pi - 12$. For $14 \\in [4\\pi - \\frac{\\pi}{2}, 4\\pi + \\frac{\\pi}{2}]$, $\\sin^{-1}(\\sin 14) = 14 - 4\\pi$. Their difference is $(4\\pi - 12) - (14 - 4\\pi) = 8\\pi - 26$."
  },
  {
    id: 30,
    set: 1,
    subject: "Mathematics",
    section: "Statistics",
    question: "The mean of a set of 30 observations is 75. If each observation is multiplied by a non-zero number $\\lambda$ and then each of them is decreased by 25, their mean remains the same. The $\\lambda$ is equal to",
    options: ["10/3", "4/3", "1/3", "2/3"],
    answer: 1,
    solution: "The transformed mean satisfies $\\bar{x}' = \\lambda\\bar{x} - 25$. Since the mean remains unchanged: $75 = 75\\lambda - 25 \\implies 75\\lambda = 100 \\implies \\lambda = \\frac{100}{75} = \\frac{4}{3}$."
  }
];