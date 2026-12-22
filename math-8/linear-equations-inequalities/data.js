window.LESSON_DATA = {
  course: "Math 8 • Alberta New Curriculum",
  title: "Linear Equations & Introductory Inequalities",
  storageKey: "math8_linear_eq_ineq_v3",
  sections: [
    {
      days: "Jan. 5–7",
      heading: "One-Step & Two-Step Equations with Rational Numbers",
      body: "An equation is like a balanced scale: the Left Side (LS) always equals the Right Side (RS). To isolate the variable $x$, use inverse (opposite) operations on both sides. Even when equations contain decimals or fractions (rational numbers like $\\frac{3}{4}$ or $-1.5$), the exact same rules apply.",
      keyRule: "Undo addition or subtraction FIRST, then undo multiplication or division.",
      example: {
        prompt: "Solve for x with decimals",
        equation: "$2x - 1.5 = 4.5$",
        steps: [
          "Add $1.5$ to both sides to cancel $-1.5$: $2x - 1.5 + 1.5 = 4.5 + 1.5 \\rightarrow$ <strong>$2x = 6$</strong>",
          "Divide both sides by $2$ to isolate $x$: $\\frac{2x}{2} = \\frac{6}{2} \\rightarrow$ <strong>$x = 3$</strong>",
          "Verify ($LS = RS$): $2(3) - 1.5 = 6 - 1.5 = 4.5$ ✅ Matches the Right Side!"
        ]
      }
    },
    {
      days: "Jan. 11–15",
      heading: "Multi-Step Equations & the Distributive Property",
      body: "When an equation has brackets, you must expand them before you can solve. The distributive property means multiplying the term outside the brackets by EVERY term inside the brackets—watching your positive and negative signs carefully.",
      keyRule: "$a(b + c) = ab + ac$. Remember: a negative times a negative equals a positive.",
      example: {
        prompt: "Expand brackets and solve",
        equation: "$3(x - 2) = 15$",
        steps: [
          "Distribute $3$ to both terms inside: $3(x) + 3(-2) = 15 \\rightarrow$ <strong>$3x - 6 = 15$</strong>",
          "Add $6$ to both sides: $3x = 15 + 6 \\rightarrow$ <strong>$3x = 21$</strong>",
          "Divide both sides by $3$: <strong>$x = 7$</strong>",
          "Verify: $3(7 - 2) = 3(5) = 15$ ✅"
        ]
      }
    },
    {
      days: "Jan. 18–22",
      heading: "Rational Coefficients, Variables on Both Sides & Verification",
      body: "When $x$ appears on both sides of the equals sign, move all variable terms to one side and all plain numbers (constants) to the other. If you have fractions or decimals as coefficients, you can still use inverse operations—or multiply every term by the common denominator to clear fractions.",
      keyRule: "Always verify your answer in the ORIGINAL equation using a Left Side ($LS$) / Right Side ($RS$) check.",
      example: {
        prompt: "Variables on both sides",
        equation: "$4x + 2 = 2x + 10$",
        steps: [
          "Subtract $2x$ from both sides so $x$ is only on the left: <strong>$2x + 2 = 10$</strong>",
          "Subtract $2$ from both sides: <strong>$2x = 8$</strong>",
          "Divide both sides by $2$: <strong>$x = 4$</strong>",
          "Verify: $LS = 4(4) + 2 = 18 \\mid RS = 2(4) + 10 = 18 \\rightarrow LS = RS$ ✅"
        ]
      }
    },
    {
      days: "Jan. 25–28",
      heading: "Inequalities, Number Lines & Semester 1 Review",
      body: "Unlike an equation (which has one exact answer), an inequality compares values that can be less than ($<$), greater than ($>$), less than or equal to ($\\le$), or greater than or equal to ($\\ge$). That means an inequality usually has infinitely many solutions shown by a shaded arrow on a number line.",
      keyRule: "Use an OPEN circle ($\\circ$) for $<$ or $>$ (boundary NOT included) and a CLOSED circle ($\\bullet$) for $\\le$ or $\\ge$ (boundary INCLUDED).",
      example: {
        prompt: "Interpret and graph",
        equation: "$x \\ge -2$",
        steps: [
          "Read the symbol aloud: '$x$ is <strong>greater than or equal to</strong> $-2$'.",
          "Draw a <strong>CLOSED (filled) circle</strong> at $-2$ because $-2$ is included.",
          "Shade the line and draw an arrow pointing to the <strong>RIGHT</strong> (towards $-1, 0, 1, 2\\dots$)."
        ]
      }
    }
  ],
  vocabulary: [
    {
      term: "Rational Number",
      definition: "Any number that can be written as a fraction $\\frac{a}{b}$ (where $b \\ne 0$), including integers, terminating decimals, and repeating decimals.",
      example: "$0.75$, $-3$, $\\frac{2}{5}$, $1.5$"
    },
    {
      term: "Inverse Operation",
      definition: "Operations that undo each other so you can isolate the variable.",
      example: "Adding $5$ undoes subtracting $5$; dividing by $2$ undoes multiplying by $2$."
    },
    {
      term: "Distributive Property",
      definition: "Multiplying a single term outside brackets by each term inside the brackets.",
      example: "$4(x - 3) = 4x - 12$"
    },
    {
      term: "Solution Verification",
      definition: "Substituting your solution back into the original equation to confirm Left Side ($LS$) equals Right Side ($RS$).",
      example: "For $2x = 8$, check $x = 4$: $2(4) = 8$."
    },
    {
      term: "Inequality",
      definition: "A mathematical statement comparing two expressions that are not necessarily equal.",
      example: "$x < 5$ or $x \\ge -2$"
    }
  ],
  quiz: [
    {
      question: "Solve for $x$: $2x - 1.5 = 4.5$",
      options: ["$x = 1.5$", "$x = 2$", "$x = 3$", "$x = 6$"],
      answer: 2,
      hint: "Undo subtraction first by adding $1.5$ to both sides.",
      explanation: "Add $1.5$ to both sides to get $2x = 6$, then divide by $2$ to get $x = 3$."
    },
    {
      question: "Which is the correct first step when expanding $4(x - 3) = 20$?",
      options: ["$4x - 3 = 20$", "$4x - 12 = 20$", "$x - 12 = 20$", "$4x + 12 = 20$"],
      answer: 1,
      hint: "Multiply the $4$ by BOTH the $x$ and the $-3$.",
      explanation: "$4 \\times x = 4x$ and $4 \\times (-3) = -12$, giving $4x - 12 = 20$."
    },
    {
      question: "Solve for $x$: $3x + 2 = x + 10$",
      options: ["$x = 2$", "$x = 4$", "$x = 6$", "$x = 8$"],
      answer: 1,
      hint: "Start by subtracting $x$ from both sides to collect the variables.",
      explanation: "Subtract $x$ ($2x + 2 = 10$), subtract $2$ ($2x = 8$), divide by $2$ ($x = 4$)."
    },
    {
      question: "How do you graph $x \\ge -2$ on a number line?",
      options: [
        "Open circle at $-2$, shade left",
        "Closed circle at $-2$, shade left",
        "Open circle at $-2$, shade right",
        "Closed circle at $-2$, shade right"
      ],
      answer: 3,
      hint: "Does the $\\ge$ symbol include $-2$? Greater values are to the right.",
      explanation: "The $\\ge$ symbol means 'greater than or equal to', so use a closed circle at $-2$ and shade right."
    }
  ]
};
