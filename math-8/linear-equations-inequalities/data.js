window.LESSON_DATA = {
  course: "Math 8 • Alberta New Curriculum",
  title: "Linear Equations & Introductory Inequalities",
  storageKey: "math8_linear_eq_ineq_v6",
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
            <svg viewBox="0 0 380 130" width="360" height="122" style="max-width:100%;">
              <defs>
                <linearGradient id="indigo3d" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#818cf8"/><stop offset="100%" stop-color="#312e81"/>
                </linearGradient>
                <linearGradient id="cyan3d" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0369a1"/>
                </linearGradient>
                <radialGradient id="greenSphere" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stop-color="#6ee7b7"/><stop offset="100%" stop-color="#047857"/>
                </radialGradient>
                <linearGradient id="beam3d" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#475569"/><stop offset="100%" stop-color="#0f172a"/>
                </linearGradient>
                <filter id="dropShadow" x="-15%" y="-15%" width="140%" height="140%">
                  <feDropShadow dx="2" dy="4" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.28"/>
                </filter>
              </defs>
              <polygon points="190,100 164,122 216,122" fill="url(#indigo3d)" filter="url(#dropShadow)"/>
              <polygon points="190,100 190,122 216,122" fill="#1e1b4b" opacity="0.35"/>
              <rect x="52" y="90" width="276" height="10" rx="5" fill="url(#beam3d)" filter="url(#dropShadow)"/>
              <g filter="url(#dropShadow)">
                <polygon points="75,44 87,34 133,34 121,44" fill="#a5b4fc"/>
                <polygon points="121,44 133,34 133,78 121,88" fill="#1e1b4b"/>
                <rect x="75" y="44" width="46" height="44" rx="4" fill="url(#indigo3d)"/>
                <text x="98" y="73" text-anchor="middle" fill="#fff" font-size="24" font-weight="bold" font-style="italic">x</text>
              </g>
              <g filter="url(#dropShadow)">
                <circle cx="154" cy="70" r="18" fill="url(#greenSphere)"/>
                <text x="154" y="76" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold">+4</text>
              </g>
              <text x="190" y="68" text-anchor="middle" fill="#334155" font-size="24" font-weight="bold">=</text>
              <g filter="url(#dropShadow)">
                <polygon points="228,46 240,36 304,36 292,46" fill="#7dd3fc"/>
                <polygon points="292,46 304,36 304,78 292,88" fill="#0c4a6e"/>
                <rect x="228" y="46" width="64" height="42" rx="4" fill="url(#cyan3d)"/>
                <text x="260" y="74" text-anchor="middle" fill="#fff" font-size="20" font-weight="bold">10</text>
              </g>
            </svg>
          `,
          visualCaption: "3D Model for $x + 4 = 10$. Remove $+4$ from both pans to keep the scale balanced.",
          examples: [
            {
              prompt: "Solve for $x$",
              equation: "$x + 4 = 10$",
              steps: [
                "$x +$ <span class='cancel-red'>$4$</span> <span class='cancel-red op-red'>$- 4$</span> $= 10$ <span class='op-red'>$- 4$</span>",
                "$x = 6$"
              ]
            },
            {
              prompt: "Solve with negative decimals",
              equation: "$x - 3.5 = -1.2$",
              steps: [
                "$x$ <span class='cancel-red'>$- 3.5$</span> <span class='cancel-red op-red'>$+ 3.5$</span> $= -1.2$ <span class='op-red'>$+ 3.5$</span>",
                "$x = 2.3$"
              ]
            }
          ],
          practices: [
            {
              level: "Warm-up",
              question: "Solve for $x$: $x - 6.5 = 2.5$",
              options: ["$x = -4$", "$x = 4$", "$x = 9$", "$x = -9$"],
              answer: 2,
              hint: "Add $6.5$ to both sides.",
              explanation: "$2.5 + 6.5 = 9$."
            },
            {
              level: "Medium",
              question: "Solve for $x$: $x + 8.75 = -3.25$",
              options: ["$x = -12$", "$x = -5.5$", "$x = 5.5$", "$x = 12$"],
              answer: 0,
              hint: "Subtract $8.75$ from $-3.25$.",
              explanation: "$-3.25 - 8.75 = -12$."
            },
            {
              level: "Medium",
              question: "Solve for $x$: $x - \\frac{3}{4} = \\frac{1}{2}$",
              options: ["$x = -\\frac{1}{4}$", "$x = \\frac{1}{4}$", "$x = \\frac{5}{4}$", "$x = \\frac{4}{6}$"],
              answer: 2,
              hint: "Add $\\frac{3}{4}$ to $\\frac{2}{4}$.",
              explanation: "$\\frac{2}{4} + \\frac{3}{4} = \\frac{5}{4}$."
            },
            {
              level: "Hard",
              question: "Solve for $x$: $-4.6 + x = -11.9$",
              options: ["$x = -16.5$", "$x = -7.3$", "$x = 7.3$", "$x = 16.5$"],
              answer: 1,
              hint: "Add $4.6$ to both sides to cancel $-4.6$.",
              explanation: "$-11.9 + 4.6 = -7.3$."
            },
            {
              level: "Hard",
              question: "Solve for $x$: $x + \\frac{2}{3} = -\\frac{1}{6}$",
              options: ["$x = -\\frac{5}{6}$", "$x = -\\frac{1}{2}$", "$x = \\frac{1}{2}$", "$x = \\frac{5}{6}$"],
              answer: 0,
              hint: "Rewrite $\\frac{2}{3}$ as $\\frac{4}{6}$, then subtract $\\frac{4}{6}$ from $-\\frac{1}{6}$.",
              explanation: "$-\\frac{1}{6} - \\frac{4}{6} = -\\frac{5}{6}$."
            },
            {
              level: "Challenge",
              question: "After subtracting $3.4$ from a number $x$ and adding $1.8$, the result is $-2.6$. What is $x$?",
              options: ["$x = -7.8$", "$x = -1$", "$x = 1$", "$x = 4.2$"],
              answer: 1,
              hint: "First simplify $x - 3.4 + 1.8 = x - 1.6 = -2.6$.",
              explanation: "Add $1.6$ to $-2.6$ to get $x = -1$."
            }
          ]
        },
        {
          day: "Day 2 • Tue, Jan. 6",
          topic: "One-Step Multiplication & Division Equations",
          explanation: "When a number sits right next to a variable (like $3x$), it means multiplication ($3 \\times x$). To undo multiplication, divide both sides. To undo division (like $\\frac{x}{4}$), multiply both sides.",
          keyRule: "Divide to undo multiplication; multiply to undo division. Watch negative signs carefully!",
          visual: `
            <svg viewBox="0 0 380 105" width="360" height="100" style="max-width:100%;">
              <defs>
                <linearGradient id="tileX" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#818cf8"/><stop offset="100%" stop-color="#3730a3"/>
                </linearGradient>
                <linearGradient id="tile5" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0284c7"/>
                </linearGradient>
              </defs>
              <g filter="url(#dropShadow)">
                <polygon points="18,30 27,21 69,21 60,30" fill="#a5b4fc"/><rect x="18" y="30" width="42" height="42" rx="4" fill="url(#tileX)"/>
                <text x="39" y="57" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold" font-style="italic">x</text>
                <polygon points="72,30 81,21 123,21 114,30" fill="#a5b4fc"/><rect x="72" y="30" width="42" height="42" rx="4" fill="url(#tileX)"/>
                <text x="93" y="57" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold" font-style="italic">x</text>
                <polygon points="126,30 135,21 177,21 168,30" fill="#a5b4fc"/><rect x="126" y="30" width="42" height="42" rx="4" fill="url(#tileX)"/>
                <text x="147" y="57" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold" font-style="italic">x</text>
              </g>
              <text x="190" y="58" text-anchor="middle" fill="#334155" font-size="22" font-weight="bold">=</text>
              <g filter="url(#dropShadow)">
                <polygon points="210,30 219,21 261,21 252,30" fill="#7dd3fc"/><rect x="210" y="30" width="42" height="42" rx="4" fill="url(#tile5)"/>
                <text x="231" y="57" text-anchor="middle" fill="#fff" font-size="17" font-weight="bold">5</text>
                <polygon points="264,30 273,21 315,21 306,30" fill="#7dd3fc"/><rect x="264" y="30" width="42" height="42" rx="4" fill="url(#tile5)"/>
                <text x="285" y="57" text-anchor="middle" fill="#fff" font-size="17" font-weight="bold">5</text>
                <polygon points="318,30 327,21 369,21 360,30" fill="#7dd3fc"/><rect x="318" y="30" width="42" height="42" rx="4" fill="url(#tile5)"/>
                <text x="339" y="57" text-anchor="middle" fill="#fff" font-size="17" font-weight="bold">5</text>
              </g>
            </svg>
          `,
          visualCaption: "Three 3D $x$-cubes balance $15$, so each $x$-cube equals $5$.",
          examples: [
            {
              prompt: "Solve a multiplication equation",
              equation: "$-4x = 28$",
              steps: [
                "$\\frac{\\color{#ef4444}{\\cancel{-4}}x}{\\color{#ef4444}{\\cancel{-4}}} = \\frac{28}{\\color{#dc2626}{-4}}$",
                "$x = -7$"
              ]
            },
            {
              prompt: "Solve a division equation",
              equation: "$\\frac{x}{5} = -2.4$",
              steps: [
                "<span class='cancel-red op-red'>$5 \\times$</span> $\\frac{x}{\\text{<span class='cancel-red'>5</span>}} = -2.4$ <span class='op-red'>$\\times 5$</span>",
                "$x = -12$"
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
          explanation: "Two-step equations combine multiplication/division with addition/subtraction. Always work in <strong>reverse order of operations</strong>: eliminate the constant term first, then divide or multiply the coefficient.",
          keyRule: "Step 1: Undo $+$ or $-$. Step 2: Undo $\\times$ or $\\div$.",
          examples: [
            {
              prompt: "Two-step equation with decimals",
              equation: "$2x - 1.5 = 4.5$",
              steps: [
                "$2x$ <span class='cancel-red'>$- 1.5$</span> <span class='cancel-red op-red'>$+ 1.5$</span> $= 4.5$ <span class='op-red'>$+ 1.5$</span>",
                "$2x = 6$",
                "$\\frac{\\text{<span class='cancel-red'>2</span>}x}{\\text{<span class='cancel-red op-red'>2</span>}} = \\frac{6}{\\text{<span class='op-red'>2</span>}}$",
                "$x = 3$"
              ]
            },
            {
              prompt: "Two-step with a negative coefficient",
              equation: "$-3x + 7 = 19$",
              steps: [
                "$-3x$ <span class='cancel-red'>$+ 7$</span> <span class='cancel-red op-red'>$- 7$</span> $= 19$ <span class='op-red'>$- 7$</span>",
                "$-3x = 12$",
                "$\\frac{\\text{<span class='cancel-red'>-3</span>}x}{\\text{<span class='cancel-red op-red'>-3</span>}} = \\frac{12}{\\text{<span class='op-red'>-3</span>}}$",
                "$x = -4$"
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
          explanation: "Equations with fractions follow the exact same two-step pattern. First, eliminate the constant fraction. Then multiply by the denominator.",
          keyRule: "When adding or subtracting fractions, use a <strong>common denominator</strong>.",
          examples: [
            {
              prompt: "Fraction equation",
              equation: "$\\frac{x}{2} + 3 = 7$",
              steps: [
                "$\\frac{x}{2}$ <span class='cancel-red'>$+ 3$</span> <span class='cancel-red op-red'>$- 3$</span> $= 7$ <span class='op-red'>$- 3$</span>",
                "$\\frac{x}{2} = 4$",
                "<span class='cancel-red op-red'>$2 \\times$</span> $\\frac{x}{\\text{<span class='cancel-red'>2</span>}} = 4$ <span class='op-red'>$\\times 2$</span>",
                "$x = 8$"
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
          explanation: "To turn a word problem into an equation: define $x$, put the fixed fee as the constant, and put the rate next to $x$.",
          keyRule: "Total = (Rate $\\times x$) + Fixed Fee.",
          examples: [
            {
              prompt: "Phone Plan Problem",
              equation: "$0.10x + 25 = 40$",
              steps: [
                "$0.10x$ <span class='cancel-red'>$+ 25$</span> <span class='cancel-red op-red'>$- 25$</span> $= 40$ <span class='op-red'>$- 25$</span>",
                "$0.10x = 15$",
                "$x = \\frac{15}{0.10} = 150$"
              ]
            }
          ],
          practice: {
            question: "A taxi charges $\\$4$ plus $\\$2$ per km. If the total fare is $\\$18$, which equation models the distance $x$?",
            options: ["$4x + 2 = 18$", "$2x + 4 = 18$", "$6x = 18$", "$2x - 4 = 18$"],
            answer: 1,
            hint: "Fixed fee is $4$, rate per km is $2$.",
            explanation: "$2x + 4 = 18$."
          }
        }
      ],
      quiz: [
        { question: "Solve for $x$: $2x - 1.5 = 4.5$", options: ["$x = 1.5$", "$x = 2$", "$x = 3$", "$x = 6$"], answer: 2, hint: "Add $1.5$ to both sides first.", explanation: "$2x = 6$, so $x = 3$." },
        { question: "Solve for $x$: $-5x = 35$", options: ["$x = -7$", "$x = 7$", "$x = 30$", "$x = -30$"], answer: 0, hint: "Divide both sides by $-5$.", explanation: "$35 \\div (-5) = -7$." },
        { question: "Solve for $x$: $\\frac{x}{4} + 1 = 5$", options: ["$x = 1$", "$x = 8$", "$x = 16$", "$x = 24$"], answer: 2, hint: "Subtract $1$, then multiply by $4$.", explanation: "$\\frac{x}{4} = 4 \\rightarrow x = 16$." }
      ]
    },

    // ==================== WEEK 2 ====================
    {
      label: "Week 2 (Jan. 12–16)",
      title: "Week 2: Multi-Step Equations & the Distributive Property",
      goal: "Expand brackets with 3D area blocks, watch negative signs, and combine like terms.",
      days: [
        {
          day: "Day 1 • Mon, Jan. 12",
          topic: "Understanding the Distributive Property (3D Area Model)",
          explanation: "Multiplying a number by a bracket means multiplying that outside number by <strong>every single term</strong> inside the brackets.",
          keyRule: "$a(b + c) = ab + ac$.",
          visual: `
            <svg viewBox="0 0 380 120" width="360" height="114" style="max-width:100%;">
              <g filter="url(#dropShadow)">
                <polygon points="75,38 87,26 207,26 195,38" fill="#c7d2fe"/>
                <rect x="75" y="38" width="120" height="64" fill="url(#indigo3d)"/>
                <polygon points="195,38 207,26 317,26 305,38" fill="#a7f3d0"/>
                <polygon points="305,38 317,26 317,90 305,102" fill="#065f46"/>
                <rect x="195" y="38" width="110" height="64" fill="url(#greenSphere)"/>
              </g>
              <text x="50" y="77" text-anchor="middle" fill="#1e293b" font-size="22" font-weight="bold">3</text>
              <text x="142" y="21" text-anchor="middle" fill="#4f46e5" font-size="18" font-weight="bold" font-style="italic">x</text>
              <text x="255" y="21" text-anchor="middle" fill="#047857" font-size="18" font-weight="bold">+ 2</text>
              <text x="135" y="77" text-anchor="middle" fill="#fff" font-size="20" font-weight="bold">3x</text>
              <text x="250" y="77" text-anchor="middle" fill="#fff" font-size="20" font-weight="bold">+ 6</text>
            </svg>
          `,
          visualCaption: "3D Area Block: $3(x + 2) = 3x + 6$.",
          examples: [
            {
              prompt: "Expand and solve",
              equation: "$3(x + 2) = 18$",
              steps: [
                "$3x + 6 = 18$",
                "$3x$ <span class='cancel-red'>$+ 6$</span> <span class='cancel-red op-red'>$- 6$</span> $= 18$ <span class='op-red'>$- 6$</span>",
                "$3x = 12$",
                "$\\frac{\\text{<span class='cancel-red'>3</span>}x}{\\text{<span class='cancel-red op-red'>3</span>}} = \\frac{12}{\\text{<span class='op-red'>3</span>}}$",
                "$x = 4$"
              ]
            }
          ],
          practice: {
            question: "Expand $5(x - 4)$:",
            options: ["$5x - 4$", "$5x - 20$", "$x - 20$", "$5x + 20$"],
            answer: 1,
            hint: "Multiply $5$ by both $x$ and $-4$.",
            explanation: "$5x - 20$."
          }
        },
        {
          day: "Day 2 • Tue, Jan. 13",
          topic: "Distributing a Negative Number",
          explanation: "Multiply the negative sign with <strong>every</strong> term inside the brackets: $(-)(+) = -$ and $(-)(-) = +$.",
          keyRule: "A negative times a negative gives a POSITIVE!",
          examples: [
            {
              prompt: "Negative outside bracket",
              equation: "$-2(x - 3) = 10$",
              steps: [
                "$-2x + 6 = 10$",
                "$-2x$ <span class='cancel-red'>$+ 6$</span> <span class='cancel-red op-red'>$- 6$</span> $= 10$ <span class='op-red'>$- 6$</span>",
                "$-2x = 4$",
                "$x = -2$"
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
        }
      ],
      quiz: [
        { question: "Expand $4(x - 3) = 20$:", options: ["$4x - 3 = 20$", "$4x - 12 = 20$", "$x - 12 = 20$", "$4x + 12 = 20$"], answer: 1, hint: "Multiply $4$ by BOTH $x$ and $-3$.", explanation: "$4x - 12 = 20$." },
        { question: "Solve $-2(x - 4) = 6$:", options: ["$x = 1$", "$x = -1$", "$x = 7$", "$x = -7$"], answer: 0, hint: "Divide by $-2$ first.", explanation: "$x - 4 = -3 \\rightarrow x = 1$." }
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
          explanation: "Collect all variable terms onto <strong>one side</strong> by subtracting the smaller $x$-term from both sides.",
          keyRule: "Variables to one side, constants to the other.",
          examples: [
            {
              prompt: "Solve with $x$ on both sides",
              equation: "$4x + 2 = 2x + 10$",
              steps: [
                "$4x$ <span class='op-red'>$- 2x$</span> $+ 2 =$ <span class='cancel-red'>$2x$</span> <span class='cancel-red op-red'>$- 2x$</span> $+ 10$",
                "$2x + 2 = 10$",
                "$2x$ <span class='cancel-red'>$+ 2$</span> <span class='cancel-red op-red'>$- 2$</span> $= 10$ <span class='op-red'>$- 2$</span>",
                "$2x = 8 \\rightarrow x = 4$"
              ]
            }
          ],
          practice: {
            question: "Solve $5x - 3 = 2x + 9$:",
            options: ["$x = 2$", "$x = 3$", "$x = 4$", "$x = 6$"],
            answer: 2,
            hint: "Subtract $2x$ from both sides.",
            explanation: "$3x - 3 = 9 \\rightarrow x = 4$."
          }
        }
      ],
      quiz: [
        { question: "Solve $3x + 2 = x + 10$:", options: ["$x = 2$", "$x = 4$", "$x = 6$", "$x = 8$"], answer: 1, hint: "Subtract $x$ from both sides.", explanation: "$2x + 2 = 10 \\rightarrow x = 4$." }
      ]
    },

    // ==================== WEEK 4 ====================
    {
      label: "Week 4 (Jan. 26–29)",
      title: "Week 4: Inequalities, Number Lines & Review",
      goal: "Read, graph, and test solutions to linear inequalities.",
      days: [
        {
          day: "Day 1 • Mon, Jan. 26",
          topic: "Graphing Inequalities on a 3D Number Line",
          explanation: "An inequality shows infinitely many solutions using a boundary sphere and a shaded arrow.",
          keyRule: "OPEN circle ($\\circ$) for $<$ or $>$. CLOSED circle ($\\bullet$) for $\\le$ or $\\ge$.",
          visual: `
            <svg viewBox="0 0 380 80" width="360" height="76" style="max-width:100%;">
              <g filter="url(#dropShadow)">
                <rect x="20" y="34" width="340" height="8" rx="4" fill="#cbd5e1"/>
                <rect x="135" y="33" width="215" height="10" rx="5" fill="url(#indigo3d)"/>
                <polygon points="362,38 342,26 342,50" fill="#4f46e5"/>
                <circle cx="135" cy="38" r="10" fill="url(#indigo3d)"/>
              </g>
              <text x="135" y="68" text-anchor="middle" fill="#1e293b" font-size="14" font-weight="bold">−2</text>
              <text x="205" y="68" text-anchor="middle" fill="#64748b" font-size="13">0</text>
              <text x="275" y="68" text-anchor="middle" fill="#64748b" font-size="13">2</text>
            </svg>
          `,
          visualCaption: "3D Graph of $x \\ge -2$: CLOSED sphere at $-2$, shaded RIGHT.",
          examples: [
            {
              prompt: "Graph $x \\ge -2$",
              equation: "$x \\ge -2$",
              steps: [
                "$\\bullet \\text{ at } -2$",
                "$\\longrightarrow \\text{ (shade right)}$"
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
        }
      ],
      quiz: [
        { question: "How do you graph $x \\ge -2$?", options: ["Open circle at $-2$, left", "Closed circle at $-2$, left", "Open circle at $-2$, right", "Closed circle at $-2$, right"], answer: 3, hint: "Does $\\ge$ include $-2$?", explanation: "Closed circle at $-2$, shade right." }
      ]
    }
  ],
  vocabulary: [
    { term: "Rational Number", definition: "Any number that can be written as a fraction $\\frac{a}{b}$ (where $b \\ne 0$).", example: "$0.75$, $-3$, $\\frac{2}{5}$" },
    { term: "Inverse Operation", definition: "Operations that undo each other to isolate the variable.", example: "Adding $5$ undoes subtracting $5$." },
    { term: "Distributive Property", definition: "Multiplying a single term outside brackets by each term inside.", example: "$4(x - 3) = 4x - 12$" },
    { term: "Inequality", definition: "A statement comparing two expressions that are not necessarily equal.", example: "$x < 5$ or $x \\ge -2$" }
  ]
};
