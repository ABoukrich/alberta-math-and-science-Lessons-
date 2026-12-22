window.LESSON_DATA = {
  course: "Math 8 • Alberta New Curriculum",
  title: "Linear Equations & Introductory Inequalities",
  storageKey: "math8_linear_eq_ineq_v4",
  weeks: [
    // ==================== WEEK 1 ====================
    {
      label: "Week 1 (Jan. 5–9)",
      title: "Week 1: One-Step & Two-Step Equations with Rational Numbers",
      goal: "Build a rock-solid understanding of balance, inverse operations, decimals, and fractions.",
      days: [
        {
          day: "Day 1 • Mon, Jan. 5",
          topic: "Equations as a Balanced Scale (One-Step Addition & Subtraction)",
          explanation: "An equation states that the Left Side ($LS$) and the Right Side ($RS$) have the exact same value. To isolate the variable $x$, you must keep the scale balanced by performing the <strong>exact same inverse operation</strong> on both sides.",
          keyRule: "Addition and subtraction are inverse operations. Whatever you do to one side, do to the other.",
          visual: `
            <svg viewBox="0 0 360 110" width="340" height="105" style="max-width:100%;">
              <polygon points="180,95 160,108 200,108" fill="#4f46e5"/>
              <line x1="60" y1="88" x2="300" y2="88" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
              <rect x="75" y="42" width="44" height="44" rx="6" fill="#4f46e5"/>
              <text x="97" y="71" text-anchor="middle" fill="#fff" font-size="22" font-weight="bold" font-style="italic">x</text>
              <circle cx="138" cy="70" r="14" fill="#10b981"/><text x="138" y="75" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold">+4</text>
              <text x="180" y="65" text-anchor="middle" fill="#475569" font-size="22" font-weight="bold">=</text>
              <rect x="220" y="48" width="60" height="38" rx="6" fill="#0ea5e9"/>
              <text x="250" y="73" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold">10</text>
            </svg>
          `,
          visualCaption: "Model for $x + 4 = 10$. Remove $4$ from both pans to keep the scale balanced and reveal $x = 6$.",
          examples: [
            {
              prompt: "Solve a one-step addition equation",
              equation: "$x + 4 = 10$",
              steps: [
                "Identify the operation: $4$ is being added to $x$.",
                "Subtract $4$ from both sides: $x + 4 - 4 = 10 - 4$",
                "Simplify: <strong>$x = 6$</strong>"
              ]
            },
            {
              prompt: "Solve with negative decimals",
              equation: "$x - 3.5 = -1.2$",
              steps: [
                "Add $3.5$ to both sides to undo $-3.5$: $x - 3.5 + 3.5 = -1.2 + 3.5$",
                "Simplify carefully on the number line: <strong>$x = 2.3$</strong>",
                "Verify ($LS = RS$): $2.3 - 3.5 = -1.2$ ✅"
              ]
            }
          ],
          practice: {
            question: "Solve for $x$: $x - 6.5 = 2.5$",
            options: ["$x = -4$", "$x = 4$", "$x = 9$", "$x = -9$"],
            answer: 2,
            hint: "Add $6.5$ to both sides.",
            explanation: "$2.5 + 6.5 = 9$."
          }
        },
        {
          day: "Day 2 • Tue, Jan. 6",
          topic: "One-Step Multiplication & Division Equations",
          explanation: "When a number sits right next to a variable (like $3x$), it means multiplication ($3 \\times x$). To undo multiplication, divide both sides. To undo division (like $\\frac{x}{4}$), multiply both sides.",
          keyRule: "Divide to undo multiplication; multiply to undo division. Watch negative signs carefully!",
          visual: `
            <svg viewBox="0 0 360 90" width="340" height="85" style="max-width:100%;">
              <rect x="20" y="22" width="42" height="42" rx="6" fill="#4f46e5"/>
              <text x="41" y="49" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold" font-style="italic">x</text>
              <rect x="68" y="22" width="42" height="42" rx="6" fill="#4f46e5"/>
              <text x="89" y="49" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold" font-style="italic">x</text>
              <rect x="116" y="22" width="42" height="42" rx="6" fill="#4f46e5"/>
              <text x="137" y="49" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold" font-style="italic">x</text>
              <text x="180" y="50" text-anchor="middle" fill="#475569" font-size="22" font-weight="bold">=</text>
              <rect x="202" y="22" width="42" height="42" rx="6" fill="#0ea5e9"/><text x="223" y="49" text-anchor="middle" fill="#fff" font-size="16" font-weight="bold">5</text>
              <rect x="250" y="22" width="42" height="42" rx="6" fill="#0ea5e9"/><text x="271" y="49" text-anchor="middle" fill="#fff" font-size="16" font-weight="bold">5</text>
              <rect x="298" y="22" width="42" height="42" rx="6" fill="#0ea5e9"/><text x="319" y="49" text-anchor="middle" fill="#fff" font-size="16" font-weight="bold">5</text>
            </svg>
          `,
          visualCaption: "Three equal $x$ tiles balance $15$, so splitting into $3$ equal groups gives $x = 5$.",
          examples: [
            {
              prompt: "Solve a multiplication equation",
              equation: "$-4x = 28$",
              steps: [
                "Divide both sides by $-4$: $\\frac{-4x}{-4} = \\frac{28}{-4}$",
                "Positive divided by negative is negative: <strong>$x = -7$</strong>"
              ]
            },
            {
              prompt: "Solve a division equation",
              equation: "$\\frac{x}{5} = -2.4$",
              steps: [
                "Multiply both sides by $5$: $5 \\times \\frac{x}{5} = -2.4 \\times 5$",
                "Simplify: <strong>$x = -12$</strong>"
              ]
            }
          ],
          practice: {
            question: "Solve for $x$: $\\frac{x}{-3} = 6$",
            options: ["$x = -2$", "$x = 2$", "$x = -18$", "$x = 18$"],
            answer: 2,
            hint: "Multiply both sides by $-3$.",
            explanation: "$6 \\times (-3) = -18$."
          }
        },
        {
          day: "Day 3 • Wed, Jan. 7",
          topic: "Two-Step Equations with Integers & Decimals",
          explanation: "Two-step equations combine multiplication/division with addition/subtraction. Always work in <strong>reverse order of operations</strong> (reverse BEDMAS): peel away the loose constant term first, then deal with the coefficient attached to $x$.",
          keyRule: "Step 1: Undo $+$ or $-$. Step 2: Undo $\\times$ or $\\div$.",
          examples: [
            {
              prompt: "Two-step equation with decimals",
              equation: "$2x - 1.5 = 4.5$",
              steps: [
                "Add $1.5$ to both sides: $2x = 6$",
                "Divide both sides by $2$: <strong>$x = 3$</strong>",
                "Verify: $2(3) - 1.5 = 6 - 1.5 = 4.5$ ✅"
              ]
            },
            {
              prompt: "Two-step with a negative coefficient",
              equation: "$-3x + 7 = 19$",
              steps: [
                "Subtract $7$ from both sides: $-3x = 12$",
                "Divide both sides by $-3$: <strong>$x = -4$</strong>",
                "Verify: $-3(-4) + 7 = 12 + 7 = 19$ ✅"
              ]
            }
          ],
          practice: {
            question: "Solve for $x$: $4x + 2.5 = 14.5$",
            options: ["$x = 2$", "$x = 3$", "$x = 4$", "$x = 12$"],
            answer: 1,
            hint: "Subtract $2.5$ first, then divide by $4$.",
            explanation: "$4x = 12$, so $x = 3$."
          }
        },
        {
          day: "Day 4 • Thu, Jan. 8",
          topic: "Two-Step Equations with Fractions",
          explanation: "Equations with fractions follow the exact same two-step pattern. First, add or subtract the constant fraction. Then multiply by the denominator (or divide by the coefficient).",
          keyRule: "When adding or subtracting fractions, find a <strong>common denominator</strong> first.",
          examples: [
            {
              prompt: "Fraction equation with constant",
              equation: "$\\frac{x}{2} + 3 = 7$",
              steps: [
                "Subtract $3$ from both sides: $\\frac{x}{2} = 4$",
                "Multiply both sides by $2$: <strong>$x = 8$</strong>",
                "Verify: $\\frac{8}{2} + 3 = 4 + 3 = 7$ ✅"
              ]
            },
            {
              prompt: "Fraction constant on both sides",
              equation: "$x - \\frac{1}{4} = \\frac{1}{2}$",
              steps: [
                "Add $\\frac{1}{4}$ to both sides: $x = \\frac{1}{2} + \\frac{1}{4}$",
                "Rewrite $\\frac{1}{2}$ as $\\frac{2}{4}$: $x = \\frac{2}{4} + \\frac{1}{4}$",
                "Simplify: <strong>$x = \\frac{3}{4}$</strong>"
              ]
            }
          ],
          practice: {
            question: "Solve for $x$: $\\frac{x}{3} - 2 = 4$",
            options: ["$x = 2$", "$x = 6$", "$x = 12$", "$x = 18$"],
            answer: 3,
            hint: "Add $2$ first to get $\\frac{x}{3} = 6$, then multiply by $3$.",
            explanation: "$\\frac{x}{3} = 6 \\rightarrow x = 18$."
          }
        },
        {
          day: "Day 5 • Fri, Jan. 9",
          topic: "Word Problems & Modelling Real-Life Scenarios",
          explanation: "To turn a word problem into an equation: (1) Define what $x$ represents, (2) Look for the fixed starting amount (constant) and the rate per item (coefficient), and (3) Solve and write a sentence answer.",
          keyRule: "Total = (Rate $\\times x$) + Fixed Fee.",
          examples: [
            {
              prompt: "Phone Plan Problem",
              equation: "$0.10x + 25 = 40$",
              steps: [
                "Let $x$ be the number of extra texts. Fixed fee is $\\$25$, rate is $\\$0.10$ per text.",
                "Subtract $25$ from both sides: $0.10x = 15$",
                "Divide by $0.10$: <strong>$x = 150$</strong> extra texts."
              ]
            }
          ],
          practice: {
            question: "A taxi charges $\\$4$ plus $\\$2$ per km. If the total fare is $\\$18$, which equation models the distance $x$?",
            options: ["$4x + 2 = 18$", "$2x + 4 = 18$", "$6x = 18$", "$2x - 4 = 18$"],
            answer: 1,
            hint: "The fixed fee is $4$, and the rate per km is $2$.",
            explanation: "Rate ($2$) times distance ($x$) plus fixed fee ($4$) equals $18$."
          }
        }
      ],
      quiz: [
        {
          question: "Solve for $x$: $2x - 1.5 = 4.5$",
          options: ["$x = 1.5$", "$x = 2$", "$x = 3$", "$x = 6$"],
          answer: 2,
          hint: "Add $1.5$ to both sides first.",
          explanation: "$2x = 6$, so $x = 3$."
        },
        {
          question: "Solve for $x$: $-5x = 35$",
          options: ["$x = -7$", "$x = 7$", "$x = 30$", "$x = -30$"],
          answer: 0,
          hint: "Divide both sides by $-5$.",
          explanation: "$35 \\div (-5) = -7$."
        },
        {
          question: "Solve for $x$: $\\frac{x}{4} + 1 = 5$",
          options: ["$x = 1$", "$x = 8$", "$x = 16$", "$x = 24$"],
          answer: 2,
          hint: "Subtract $1$, then multiply by $4$.",
          explanation: "$\\frac{x}{4} = 4 \\rightarrow x = 16$."
        },
        {
          question: "Solve for $x$: $x + \\frac{1}{2} = \\frac{5}{4}$",
          options: ["$x = \\frac{3}{4}$", "$x = \\frac{4}{6}$", "$x = \\frac{7}{4}$", "$x = \\frac{1}{4}$"],
          answer: 0,
          hint: "Subtract $\\frac{2}{4}$ from $\\frac{5}{4}$.",
          explanation: "$\\frac{5}{4} - \\frac{2}{4} = \\frac{3}{4}$."
        }
      ]
    },

    // ==================== WEEK 2 ====================
    {
      label: "Week 2 (Jan. 12–16)",
      title: "Week 2: Multi-Step Equations & the Distributive Property",
      goal: "Expand brackets with area models, watch negative signs, and combine like terms.",
      days: [
        {
          day: "Day 1 • Mon, Jan. 12",
          topic: "Understanding the Distributive Property (Area Model)",
          explanation: "Multiplying a number by a bracket means multiplying that outside number by <strong>every single term</strong> inside the brackets. Visually, this is the area of a split rectangle.",
          keyRule: "$a(b + c) = ab + ac$.",
          visual: `
            <svg viewBox="0 0 360 110" width="340" height="105" style="max-width:100%;">
              <rect x="65" y="25" width="120" height="65" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.5"/>
              <rect x="185" y="25" width="110" height="65" fill="#ecfdf5" stroke="#10b981" stroke-width="2.5"/>
              <text x="42" y="64" text-anchor="middle" fill="#1e293b" font-size="22" font-weight="bold">3</text>
              <text x="125" y="18" text-anchor="middle" fill="#4f46e5" font-size="18" font-weight="bold" font-style="italic">x</text>
              <text x="240" y="18" text-anchor="middle" fill="#10b981" font-size="18" font-weight="bold">+ 2</text>
              <text x="125" y="64" text-anchor="middle" fill="#312e81" font-size="20" font-weight="bold">3x</text>
              <text x="240" y="64" text-anchor="middle" fill="#065f46" font-size="20" font-weight="bold">+ 6</text>
            </svg>
          `,
          visualCaption: "The area model shows $3(x + 2) = 3x + 6$.",
          examples: [
            {
              prompt: "Expand and solve",
              equation: "$3(x + 2) = 18$",
              steps: [
                "Distribute $3$: $3x + 6 = 18$",
                "Subtract $6$: $3x = 12$",
                "Divide by $3$: <strong>$x = 4$</strong>"
              ]
            }
          ],
          practice: {
            question: "Expand $5(x - 4)$:",
            options: ["$5x - 4$", "$5x - 20$", "$x - 20$", "$5x + 20$"],
            answer: 1,
            hint: "Multiply $5$ by $x$ and by $-4$.",
            explanation: "$5 \\times x = 5x$ and $5 \\times (-4) = -20$."
          }
        },
        {
          day: "Day 2 • Tue, Jan. 13",
          topic: "Distributing a Negative Number",
          explanation: "When there is a negative sign outside the brackets (like $-2(x - 3)$), multiply the negative sign with <strong>every</strong> term inside. Remember: $(-)(+) = -$ and $(-)(-) = +$.",
          keyRule: "A negative times a negative gives a POSITIVE!",
          examples: [
            {
              prompt: "Negative outside the bracket",
              equation: "$-2(x - 3) = 10$",
              steps: [
                "Distribute $-2$: $-2(x) + (-2)(-3) = 10 \\rightarrow -2x + 6 = 10$",
                "Subtract $6$: $-2x = 4$",
                "Divide by $-2$: <strong>$x = -2$</strong>"
              ]
            }
          ],
          practice: {
            question: "Expand $-3(x - 5)$:",
            options: ["$-3x - 15$", "$-3x + 15$", "$-3x - 5$", "$3x + 15$"],
            answer: 1,
            hint: "$(-3) \\times (-5) = +15$.",
            explanation: "$-3x + 15$."
          }
        },
        {
          day: "Day 3 • Wed, Jan. 14",
          topic: "Combining Like Terms Before Solving",
          explanation: "Before isolating $x$, simplify each side by grouping <strong>like terms</strong>: combine all $x$-terms together and all constant numbers together.",
          keyRule: "Simplify first, solve second!",
          examples: [
            {
              prompt: "Combine like terms on the left side",
              equation: "$2x + 5 + 3x - 1 = 19$",
              steps: [
                "Combine $2x + 3x = 5x$ and $5 - 1 = 4$: $5x + 4 = 19$",
                "Subtract $4$: $5x = 15$",
                "Divide by $5$: <strong>$x = 3$</strong>"
              ]
            }
          ],
          practice: {
            question: "Simplify $4x - 2 + x + 7$:",
            options: ["$5x + 5$", "$3x + 5$", "$5x - 9$", "$10x$"],
            answer: 0,
            hint: "Add $4x + x$ and $-2 + 7$.",
            explanation: "$5x + 5$."
          }
        },
        {
          day: "Day 4 • Thu, Jan. 15",
          topic: "Two Ways to Solve Bracket Equations",
          explanation: "For $a(x + b) = c$, you can either <strong>distribute first</strong> OR, if $c$ divides evenly by $a$, <strong>divide both sides by $a$ first</strong> as a shortcut!",
          keyRule: "Both methods give the exact same answer—pick whichever is cleaner.",
          examples: [
            {
              prompt: "Shortcut method (divide first)",
              equation: "$4(x - 3) = 20$",
              steps: [
                "Divide both sides by $4$: $x - 3 = 5$",
                "Add $3$ to both sides: <strong>$x = 8$</strong>"
              ]
            }
          ],
          practice: {
            question: "Solve $5(x + 2) = 35$:",
            options: ["$x = 3$", "$x = 5$", "$x = 7$", "$x = 9$"],
            answer: 1,
            hint: "Divide both sides by $5$ first: $x + 2 = 7$.",
            explanation: "$x + 2 = 7 \\rightarrow x = 5$."
          }
        },
        {
          day: "Day 5 • Fri, Jan. 16",
          topic: "Multi-Step Practice & Error Analysis",
          explanation: "Spotting common mistakes makes you a stronger mathematician. Always check that you multiplied the outside number by the <strong>second</strong> term inside the brackets, and double-check your signs.",
          keyRule: "Verify your final answer in the ORIGINAL equation.",
          examples: [
            {
              prompt: "Expand, combine, and solve",
              equation: "$2(x + 4) + 3x = 23$",
              steps: [
                "Distribute $2$: $2x + 8 + 3x = 23$",
                "Combine like terms: $5x + 8 = 23$",
                "Subtract $8$: $5x = 15 \\rightarrow$ <strong>$x = 3$</strong>"
              ]
            }
          ],
          practice: {
            question: "Solve $2(x + 1) + 4 = 12$:",
            options: ["$x = 3$", "$x = 4$", "$x = 5$", "$x = 6$"],
            answer: 0,
            hint: "Expand to $2x + 2 + 4 = 12$, then simplify to $2x + 6 = 12$.",
            explanation: "$2x = 6 \\rightarrow x = 3$."
          }
        }
      ],
      quiz: [
        {
          question: "Which is the correct first step when expanding $4(x - 3) = 20$?",
          options: ["$4x - 3 = 20$", "$4x - 12 = 20$", "$x - 12 = 20$", "$4x + 12 = 20$"],
          answer: 1,
          hint: "Multiply $4$ by BOTH $x$ and $-3$.",
          explanation: "$4x - 12 = 20$."
        },
        {
          question: "Solve for $x$: $-2(x - 4) = 6$",
          options: ["$x = 1$", "$x = -1$", "$x = 7$", "$x = -7$"],
          answer: 0,
          hint: "Divide by $-2$: $x - 4 = -3$.",
          explanation: "$x - 4 = -3 \\rightarrow x = 1$."
        },
        {
          question: "Solve for $x$: $3x + 2 + x = 18$",
          options: ["$x = 3$", "$x = 4$", "$x = 5$", "$x = 6$"],
          answer: 1,
          hint: "Combine $3x + x = 4x$.",
          explanation: "$4x + 2 = 18 \\rightarrow 4x = 16 \\rightarrow x = 4$."
        }
      ]
    },

    // ==================== WEEK 3 ====================
    {
      label: "Week 3 (Jan. 19–23)",
      title: "Week 3: Variables on Both Sides & Rational Coefficients",
      goal: "Move variables to one side, clear fractions, and master LS/RS verification.",
      days: [
        {
          day: "Day 1 • Mon, Jan. 19",
          topic: "Variables on Both Sides",
          explanation: "When $x$ appears on both sides of the equals sign, your first goal is to collect all variable terms onto <strong>one side</strong> by adding or subtracting the smaller $x$-term.",
          keyRule: "Variables to one side, constants to the other.",
          examples: [
            {
              prompt: "Solve with $x$ on both sides",
              equation: "$4x + 2 = 2x + 10$",
              steps: [
                "Subtract $2x$ from both sides: $2x + 2 = 10$",
                "Subtract $2$: $2x = 8$",
                "Divide by $2$: <strong>$x = 4$</strong>"
              ]
            }
          ],
          practice: {
            question: "Solve $5x - 3 = 2x + 9$:",
            options: ["$x = 2$", "$x = 3$", "$x = 4$", "$x = 6$"],
            answer: 2,
            hint: "Subtract $2x$ from both sides first.",
            explanation: "$3x - 3 = 9 \\rightarrow 3x = 12 \\rightarrow x = 4$."
          }
        },
        {
          day: "Day 2 • Tue, Jan. 20",
          topic: "Clearing Fractions with a Common Denominator",
          explanation: "Instead of working with messy fractions, multiply <strong>every term</strong> on both sides by the Lowest Common Denominator (LCD) to turn the equation into clean whole numbers.",
          keyRule: "Multiply EVERY term—including whole numbers—by the LCD.",
          examples: [
            {
              prompt: "Clear the denominators",
              equation: "$\\frac{x}{2} + \\frac{x}{3} = 5$",
              steps: [
                "The LCD of $2$ and $3$ is $6$. Multiply every term by $6$: $3x + 2x = 30$",
                "Combine like terms: $5x = 30$",
                "Divide by $5$: <strong>$x = 6$</strong>"
              ]
            }
          ],
          practice: {
            question: "What is the best number to multiply by to clear fractions in $\\frac{x}{3} + \\frac{1}{4} = 2$?",
            options: ["$3$", "$4$", "$7$", "$12$"],
            answer: 3,
            hint: "Find the Lowest Common Denominator of $3$ and $4$.",
            explanation: "The LCD of $3$ and $4$ is $12$."
          }
        },
        {
          day: "Day 3 • Wed, Jan. 21",
          topic: "Decimal Coefficients",
          explanation: "Just like clearing fractions, you can clear decimals by multiplying every term by $10$ (or $100$), or solve directly using inverse operations.",
          keyRule: "Multiplying by $10$ shifts the decimal one place right.",
          examples: [
            {
              prompt: "Solve with decimal coefficients",
              equation: "$0.5x + 1.2 = 0.2x + 2.4$",
              steps: [
                "Multiply every term by $10$: $5x + 12 = 2x + 24$",
                "Subtract $2x$: $3x + 12 = 24$",
                "Subtract $12$: $3x = 12 \\rightarrow$ <strong>$x = 4$</strong>"
              ]
            }
          ],
          practice: {
            question: "Solve $0.4x = 2.4$:",
            options: ["$x = 0.6$", "$x = 6$", "$x = 2$", "$x = 20$"],
            answer: 1,
            hint: "Multiply both sides by $10$ to get $4x = 24$.",
            explanation: "$x = 6$."
          }
        },
        {
          day: "Day 4 • Thu, Jan. 22",
          topic: "Formal Verification (LS / RS Check)",
          explanation: "To be 100% sure your answer is right, substitute it back into the <strong>original</strong> equation. Calculate the Left Side ($LS$) and Right Side ($RS$) separately.",
          keyRule: "If $LS = RS$, your solution is verified!",
          examples: [
            {
              prompt: "Verify $x = 4$ in $3x + 2 = x + 10$",
              equation: "$LS = RS$?",
              steps: [
                "$LS = 3(4) + 2 = 12 + 2 = 14$",
                "$RS = 4 + 10 = 14$",
                "Since $LS = RS$ ($14 = 14$), <strong>$x = 4$ is correct!</strong> ✅"
              ]
            }
          ],
          practice: {
            question: "Is $x = 2$ the solution to $3x + 1 = 2x + 4$?",
            options: ["Yes ($LS = RS$)", "No ($LS \\ne RS$)"],
            answer: 1,
            hint: "Plug $x = 2$ into both sides.",
            explanation: "$LS = 7$, $RS = 8$. Since $7 \\ne 8$, $x = 2$ is NOT the solution."
          }
        }
      ],
      quiz: [
        {
          question: "Solve for $x$: $3x + 2 = x + 10$",
          options: ["$x = 2$", "$x = 4$", "$x = 6$", "$x = 8$"],
          answer: 1,
          hint: "Subtract $x$ from both sides.",
          explanation: "$2x + 2 = 10 \\rightarrow 2x = 8 \\rightarrow x = 4$."
        },
        {
          question: "Solve for $x$: $\\frac{x}{2} + \\frac{x}{4} = 6$",
          options: ["$x = 4$", "$x = 6$", "$x = 8$", "$x = 12$"],
          answer: 2,
          hint: "Multiply every term by $4$: $2x + x = 24$.",
          explanation: "$3x = 24 \\rightarrow x = 8$."
        }
      ]
    },

    // ==================== WEEK 4 ====================
    {
      label: "Week 4 (Jan. 26–29)",
      title: "Week 4: Inequalities, Number Lines & Semester 1 Review",
      goal: "Read, graph, and test solutions to linear inequalities.",
      days: [
        {
          day: "Day 1 • Mon, Jan. 26",
          topic: "Inequality Symbols & Meaning",
          explanation: "An equation has one exact answer. An inequality compares values that can be less than ($<$), greater than ($>$), less than or equal to ($\\le$), or greater than or equal to ($\\ge$).",
          keyRule: "$<$ and $>$ mean NOT included; $\\le$ and $\\ge$ mean INCLUDED.",
          examples: [
            {
              prompt: "Translate words into an inequality",
              equation: "At least $12$",
              steps: [
                "'At least $12$' means $12$ or anything bigger.",
                "Inequality: <strong>$x \\ge 12$</strong>"
              ]
            }
          ],
          practice: {
            question: "Which inequality means 'at most $5$'?",
            options: ["$x < 5$", "$x > 5$", "$x \\le 5$", "$x \\ge 5$"],
            answer: 2,
            hint: "Can it equal $5$? Nothing greater than $5$.",
            explanation: "$x \\le 5$."
          }
        },
        {
          day: "Day 2 • Tue, Jan. 27",
          topic: "Graphing Inequalities on a Number Line",
          explanation: "We show all infinitely many solutions of an inequality on a number line using a boundary circle and a shaded arrow.",
          keyRule: "OPEN circle ($\\circ$) for $<$ or $>$. CLOSED circle ($\\bullet$) for $\\le$ or $\\ge$.",
          visual: `
            <svg viewBox="0 0 360 70" width="340" height="65" style="max-width:100%;">
              <line x1="25" y1="38" x2="335" y2="38" stroke="#94a3b8" stroke-width="3"/>
              <line x1="130" y1="38" x2="335" y2="38" stroke="#4f46e5" stroke-width="5"/>
              <polygon points="342,38 326,30 326,46" fill="#4f46e5"/>
              <circle cx="130" cy="38" r="7" fill="#4f46e5"/>
              <text x="130" y="62" text-anchor="middle" fill="#1e293b" font-size="14" font-weight="bold">−2</text>
              <text x="200" y="62" text-anchor="middle" fill="#64748b" font-size="13">0</text>
              <text x="270" y="62" text-anchor="middle" fill="#64748b" font-size="13">2</text>
            </svg>
          `,
          visualCaption: "Graph of $x \\ge -2$: CLOSED circle at $-2$, arrow pointing RIGHT.",
          examples: [
            {
              prompt: "Graph $x < 3$",
              equation: "$x < 3$",
              steps: [
                "Use an <strong>OPEN circle ($\\circ$)</strong> at $3$ because $3$ is NOT included.",
                "Shade and draw an arrow to the <strong>LEFT</strong> (smaller numbers)."
              ]
            }
          ],
          practice: {
            question: "How do you graph $x \\ge -2$?",
            options: ["Open circle, left", "Closed circle, left", "Open circle, right", "Closed circle, right"],
            answer: 3,
            hint: "Does $\\ge$ include $-2$?",
            explanation: "Closed circle at $-2$, shade right."
          }
        },
        {
          day: "Day 3 • Wed, Jan. 28",
          topic: "Testing Solutions & Semester 1 Review",
          explanation: "To check if a number is a solution to an inequality, substitute it in for $x$ and ask: <strong>Is this statement true or false?</strong>",
          keyRule: "Any number inside the shaded region makes the inequality true.",
          examples: [
            {
              prompt: "Test if $x = 0$ is a solution",
              equation: "$x > -3$",
              steps: [
                "Substitute $x = 0$: Is $0 > -3$?",
                "<strong>Yes, true!</strong> $0$ is to the right of $-3$, so it IS a solution. ✅"
              ]
            }
          ],
          practice: {
            question: "Which value is a solution to $x \\le -4$?",
            options: ["$-6$", "$-2$", "$0$", "$4$"],
            answer: 0,
            hint: "Which number is to the left of $-4$ on the number line?",
            explanation: "$-6$ is less than $-4$, so $-6 \\le -4$ is true."
          }
        }
      ],
      quiz: [
        {
          question: "How do you graph $x \\ge -2$ on a number line?",
          options: [
            "Open circle at $-2$, shade left",
            "Closed circle at $-2$, shade left",
            "Open circle at $-2$, shade right",
            "Closed circle at $-2$, shade right"
          ],
          answer: 3,
          hint: "Does $\\ge$ include $-2$?",
          explanation: "Closed circle at $-2$ and shade right."
        },
        {
          question: "Which value is a solution to $x < 1$?",
          options: ["$5$", "$2$", "$1$", "$-3$"],
          answer: 3,
          hint: "Remember $1$ is NOT included because it is strictly less than ($<$).",
          explanation: "$-3 < 1$ is true."
        }
      ]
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
  ]
};
