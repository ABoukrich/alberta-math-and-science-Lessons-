window.LESSON_DATA = {
  course: "Math 8 • Alberta New Curriculum",
  title: "Linear Equations & Introductory Inequalities",
  storageKey: "math8_linear_eq_ineq_v8",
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
                "$x + \\color{#ef4444}{\\cancel{4}} \\color{#dc2626}{\\cancel{- 4}} = 10 \\color{#dc2626}{- 4}$",
                "$x = 6$"
              ]
            },
            {
              prompt: "Solve with negative decimals",
              equation: "$x - 3.5 = -1.2$",
              steps: [
                "$x \\color{#ef4444}{\\cancel{- 3.5}} \\color{#dc2626}{\\cancel{+ 3.5}} = -1.2 \\color{#dc2626}{+ 3.5}$",
                "$x = 2.3$"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "Solve for $x$: $x - 6.5 = 2.5$", options: ["$x = -4$", "$x = 4$", "$x = 9$", "$x = -9$"], answer: 2, hint: "Add $6.5$ to both sides.", explanation: "$2.5 + 6.5 = 9$." },
            { level: "Medium", question: "Solve for $x$: $x + 8.75 = -3.25$", options: ["$x = -12$", "$x = -5.5$", "$x = 5.5$", "$x = 12$"], answer: 0, hint: "Subtract $8.75$ from $-3.25$.", explanation: "$-3.25 - 8.75 = -12$." },
            { level: "Medium", question: "Solve for $x$: $x - \\frac{3}{4} = \\frac{1}{2}$", options: ["$x = -\\frac{1}{4}$", "$x = \\frac{1}{4}$", "$x = \\frac{5}{4}$", "$x = \\frac{4}{6}$"], answer: 2, hint: "Add $\\frac{3}{4}$ to $\\frac{2}{4}$.", explanation: "$\\frac{2}{4} + \\frac{3}{4} = \\frac{5}{4}$." },
            { level: "Hard", question: "Solve for $x$: $-4.6 + x = -11.9$", options: ["$x = -16.5$", "$x = -7.3$", "$x = 7.3$", "$x = 16.5$"], answer: 1, hint: "Add $4.6$ to both sides.", explanation: "$-11.9 + 4.6 = -7.3$." },
            { level: "Challenge", question: "After subtracting $3.4$ from a number $x$ and adding $1.8$, the result is $-2.6$. What is $x$?", options: ["$x = -7.8$", "$x = -1$", "$x = 1$", "$x = 4.2$"], answer: 1, hint: "Simplify $x - 3.4 + 1.8 = -2.6$.", explanation: "$x - 1.6 = -2.6 \\rightarrow x = -1$." }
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
                <filter id="dropShadow2" x="-15%" y="-15%" width="140%" height="140%">
                  <feDropShadow dx="2" dy="4" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.28"/>
                </filter>
              </defs>
              <g filter="url(#dropShadow2)">
                <polygon points="18,30 27,21 69,21 60,30" fill="#a5b4fc"/><rect x="18" y="30" width="42" height="42" rx="4" fill="url(#tileX)"/>
                <text x="39" y="57" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold" font-style="italic">x</text>
                <polygon points="72,30 81,21 123,21 114,30" fill="#a5b4fc"/><rect x="72" y="30" width="42" height="42" rx="4" fill="url(#tileX)"/>
                <text x="93" y="57" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold" font-style="italic">x</text>
                <polygon points="126,30 135,21 177,21 168,30" fill="#a5b4fc"/><rect x="126" y="30" width="42" height="42" rx="4" fill="url(#tileX)"/>
                <text x="147" y="57" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold" font-style="italic">x</text>
              </g>
              <text x="190" y="58" text-anchor="middle" fill="#334155" font-size="22" font-weight="bold">=</text>
              <g filter="url(#dropShadow2)">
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
                "$\\color{#ef4444}{\\cancel{5}} \\times \\frac{x}{\\color{#ef4444}{\\cancel{5}}} = -2.4 \\color{#dc2626}{\\times 5}$",
                "$x = -12$"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "Solve for $x$: $6x = 42$", options: ["$x = 6$", "$x = 7$", "$x = 36$", "$x = 48$"], answer: 1, hint: "Divide both sides by $6$.", explanation: "$42 \\div 6 = 7$." },
            { level: "Medium", question: "Solve for $x$: $\\frac{x}{-3} = 6$", options: ["$x = -2$", "$x = 2$", "$x = -18$", "$x = 18$"], answer: 2, hint: "Multiply both sides by $-3$.", explanation: "$6 \\times (-3) = -18$." },
            { level: "Medium", question: "Solve for $x$: $-2.5x = -15$", options: ["$x = -6$", "$x = -37.5$", "$x = 6$", "$x = 12.5$"], answer: 2, hint: "Divide $-15$ by $-2.5$.", explanation: "Negative divided by negative is positive: $6$." },
            { level: "Hard", question: "Solve for $x$: $\\frac{2}{3}x = -8$", options: ["$x = -12$", "$x = -5.33$", "$x = 12$", "$x = -6$"], answer: 0, hint: "Multiply both sides by $\\frac{3}{2}$.", explanation: "$-8 \\times \\frac{3}{2} = -12$." },
            { level: "Challenge", question: "The temperature dropped by the same amount each hour for $4$ hours, for a total change of $-13.6^\\circ\\text{C}$. What was the hourly change?", options: ["$-54.4^\\circ\\text{C}$", "$-3.4^\\circ\\text{C}$", "$3.4^\\circ\\text{C}$", "$-9.6^\\circ\\text{C}$"], answer: 1, hint: "Solve $4x = -13.6$.", explanation: "$-13.6 \\div 4 = -3.4^\\circ\\text{C}$." }
          ]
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
                "$2x \\color{#ef4444}{\\cancel{- 1.5}} \\color{#dc2626}{\\cancel{+ 1.5}} = 4.5 \\color{#dc2626}{+ 1.5}$",
                "$2x = 6$",
                "$\\frac{\\color{#ef4444}{\\cancel{2}}x}{\\color{#ef4444}{\\cancel{2}}} = \\frac{6}{\\color{#dc2626}{2}}$",
                "$x = 3$"
              ]
            },
            {
              prompt: "Two-step with a negative coefficient",
              equation: "$-3x + 7 = 19$",
              steps: [
                "$-3x \\color{#ef4444}{\\cancel{+ 7}} \\color{#dc2626}{\\cancel{- 7}} = 19 \\color{#dc2626}{- 7}$",
                "$-3x = 12$",
                "$\\frac{\\color{#ef4444}{\\cancel{-3}}x}{\\color{#ef4444}{\\cancel{-3}}} = \\frac{12}{\\color{#dc2626}{-3}}$",
                "$x = -4$"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "Solve for $x$: $3x + 2 = 17$", options: ["$x = 5$", "$x = 6.3$", "$x = 15$", "$x = 19$"], answer: 0, hint: "Subtract $2$, then divide by $3$.", explanation: "$3x = 15 \\rightarrow x = 5$." },
            { level: "Medium", question: "Solve for $x$: $4x + 2.5 = 14.5$", options: ["$x = 2$", "$x = 3$", "$x = 4$", "$x = 12$"], answer: 1, hint: "Subtract $2.5$ first, then divide by $4$.", explanation: "$4x = 12 \\rightarrow x = 3$." },
            { level: "Medium", question: "Solve for $x$: $-2x + 9 = 1$", options: ["$x = -4$", "$x = 4$", "$x = -5$", "$x = 5$"], answer: 1, hint: "Subtract $9$ to get $-2x = -8$.", explanation: "$-8 \\div (-2) = 4$." },
            { level: "Hard", question: "Solve for $x$: $0.5x - 3.2 = -1.7$", options: ["$x = -9.8$", "$x = 1.5$", "$x = 3$", "$x = 9.8$"], answer: 2, hint: "Add $3.2$ to get $0.5x = 1.5$.", explanation: "$1.5 \\div 0.5 = 3$." },
            { level: "Challenge", question: "If $-4x + 1.5 = -10.5$, what is the value of $2x - 1$?", options: ["$x = 3$", "$5$", "$6$", "$7$"], answer: 1, hint: "First solve for $x$, then substitute into $2x - 1$.", explanation: "$x = 3$, so $2(3) - 1 = 5$." }
          ]
        },
        {
          day: "Day 4 • Thu, Jan. 8",
          topic: "Two-Step Equations with Fractions",
          explanation: "Equations with fractions follow the exact same two-step pattern. First, eliminate the constant fraction or integer. Then multiply by the denominator.",
          keyRule: "When adding or subtracting fractions, use a <strong>common denominator</strong>.",
          examples: [
            {
              prompt: "Fraction equation",
              equation: "$\\frac{x}{2} + 3 = 7$",
              steps: [
                "$\\frac{x}{2} \\color{#ef4444}{\\cancel{+ 3}} \\color{#dc2626}{\\cancel{- 3}} = 7 \\color{#dc2626}{- 3}$",
                "$\\frac{x}{2} = 4$",
                "$\\color{#ef4444}{\\cancel{2}} \\times \\frac{x}{\\color{#ef4444}{\\cancel{2}}} = 4 \\color{#dc2626}{\\times 2}$",
                "$x = 8$"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "Solve for $x$: $\\frac{x}{3} - 2 = 4$", options: ["$x = 2$", "$x = 6$", "$x = 12$", "$x = 18$"], answer: 3, hint: "Add $2$ first, then multiply by $3$.", explanation: "$\\frac{x}{3} = 6 \\rightarrow x = 18$." },
            { level: "Medium", question: "Solve for $x$: $\\frac{x}{4} + 5 = 2$", options: ["$x = -12$", "$x = -3$", "$x = 12$", "$x = 28$"], answer: 0, hint: "Subtract $5$ to get $-3$.", explanation: "$-3 \\times 4 = -12$." },
            { level: "Medium", question: "Solve for $x$: $\\frac{x}{-2} + 1 = 6$", options: ["$x = -14$", "$x = -10$", "$x = 10$", "$x = 14$"], answer: 1, hint: "Subtract $1$, then multiply by $-2$.", explanation: "$5 \\times (-2) = -10$." },
            { level: "Hard", question: "Solve for $x$: $\\frac{x}{5} - \\frac{1}{2} = \\frac{1}{2}$", options: ["$x = 0$", "$x = 1$", "$x = 5$", "$x = 10$"], answer: 2, hint: "Add $\\frac{1}{2}$ to both sides.", explanation: "$\\frac{x}{5} = 1 \\rightarrow x = 5$." },
            { level: "Challenge", question: "Solve for $x$: $\\frac{x + 3}{4} = -2$", options: ["$x = -11$", "$x = -5$", "$x = 5$", "$x = 11$"], answer: 0, hint: "Multiply both sides by $4$ first.", explanation: "$x + 3 = -8 \\rightarrow x = -11$." }
          ]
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
                "$0.10x \\color{#ef4444}{\\cancel{+ 25}} \\color{#dc2626}{\\cancel{- 25}} = 40 \\color{#dc2626}{- 25}$",
                "$0.10x = 15$",
                "$x = \\frac{15}{0.10} = 150$"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "A taxi charges $\\$4$ plus $\\$2$ per km. Which equation models a $\\$18$ fare?", options: ["$4x + 2 = 18$", "$2x + 4 = 18$", "$6x = 18$", "$2x - 4 = 18$"], answer: 1, hint: "Fixed fee is $4$, rate per km is $2$.", explanation: "$2x + 4 = 18$." },
            { level: "Medium", question: "From $2x + 4 = 18$, how many kilometres did the taxi travel?", options: ["$5$ km", "$7$ km", "$9$ km", "$11$ km"], answer: 1, hint: "Subtract $4$, then divide by $2$.", explanation: "$2x = 14 \\rightarrow x = 7$ km." },
            { level: "Medium", question: "A gym costs $\\$20$ to join plus $\\$15$/month. If Liam paid $\\$95$, how many months did he join?", options: ["$4$", "$5$", "$6$", "$7$"], answer: 1, hint: "Solve $15m + 20 = 95$.", explanation: "$15m = 75 \\rightarrow m = 5$." },
            { level: "Hard", question: "Maya buys $3$ identical books and uses a $\\$5$ coupon. Her total is $\\$32.50$. What is the price of one book?", options: ["$\\$9.17$", "$\\$12.50$", "$\\$10.83$", "$\\$11.50$"], answer: 1, hint: "Solve $3b - 5 = 32.50$.", explanation: "$3b = 37.50 \\rightarrow b = 12.50$." },
            { level: "Challenge", question: "A pool holds $1200$ L and drains at $25$ L/min. After how many minutes will $450$ L remain?", options: ["$18$ min", "$30$ min", "$48$ min", "$66$ min"], answer: 1, hint: "Solve $1200 - 25t = 450$.", explanation: "$25t = 750 \\rightarrow t = 30$ min." }
          ]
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
              <defs>
                <linearGradient id="w2indigo" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#818cf8"/><stop offset="100%" stop-color="#312e81"/>
                </linearGradient>
                <linearGradient id="w2green" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#34d399"/><stop offset="100%" stop-color="#047857"/>
                </linearGradient>
                <filter id="w2shadow" x="-15%" y="-15%" width="140%" height="140%">
                  <feDropShadow dx="2" dy="4" stdDeviation="3" flood-color="#0f172a" flood-opacity="0.28"/>
                </filter>
              </defs>
              <g filter="url(#w2shadow)">
                <polygon points="75,38 87,26 207,26 195,38" fill="#c7d2fe"/>
                <rect x="75" y="38" width="120" height="64" fill="url(#w2indigo)"/>
                <polygon points="195,38 207,26 317,26 305,38" fill="#a7f3d0"/>
                <polygon points="305,38 317,26 317,90 305,102" fill="#065f46"/>
                <rect x="195" y="38" width="110" height="64" fill="url(#w2green)"/>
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
                "$3x \\color{#ef4444}{\\cancel{+ 6}} \\color{#dc2626}{\\cancel{- 6}} = 18 \\color{#dc2626}{- 6}$",
                "$3x = 12$",
                "$\\frac{\\color{#ef4444}{\\cancel{3}}x}{\\color{#ef4444}{\\cancel{3}}} = \\frac{12}{\\color{#dc2626}{3}}$",
                "$x = 4$"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "Expand $5(x - 4)$:", options: ["$5x - 4$", "$5x - 20$", "$x - 20$", "$5x + 20$"], answer: 1, hint: "Multiply $5$ by both $x$ and $-4$.", explanation: "$5x - 20$." },
            { level: "Medium", question: "Solve $4(x + 3) = 28$:", options: ["$x = 4$", "$x = 6.25$", "$x = 7$", "$x = 10$"], answer: 0, hint: "Expand to $4x + 12 = 28$.", explanation: "$4x = 16 \\rightarrow x = 4$." },
            { level: "Medium", question: "Solve $2(x - 5) = 14$:", options: ["$x = 2$", "$x = 4.5$", "$x = 9.5$", "$x = 12$"], answer: 3, hint: "Divide by $2$ first or expand.", explanation: "$x - 5 = 7 \\rightarrow x = 12$." },
            { level: "Hard", question: "Solve $3(2x + 1) = 21$:", options: ["$x = 2$", "$x = 3$", "$x = 3.5$", "$x = 6$"], answer: 1, hint: "Expand to $6x + 3 = 21$.", explanation: "$6x = 18 \\rightarrow x = 3$." },
            { level: "Challenge", question: "A rectangle has width $4$ and length $x + 2.5$. If its area is $30$, what is $x$?", options: ["$x = 5$", "$x = 6.875$", "$x = 7.5$", "$x = 10$"], answer: 0, hint: "Solve $4(x + 2.5) = 30$.", explanation: "$4x + 10 = 30 \\rightarrow x = 5$." }
          ]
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
                "$-2x \\color{#ef4444}{\\cancel{+ 6}} \\color{#dc2626}{\\cancel{- 6}} = 10 \\color{#dc2626}{- 6}$",
                "$-2x = 4$",
                "$x = -2$"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "Expand $-3(x - 5)$:", options: ["$-3x - 15$", "$-3x + 15$", "$-3x - 5$", "$3x + 15$"], answer: 1, hint: "$(-3) \\times (-5) = +15$.", explanation: "$-3x + 15$." },
            { level: "Medium", question: "Solve $-2(x + 4) = 6$:", options: ["$x = -7$", "$x = -1$", "$x = 1$", "$x = 7$"], answer: 0, hint: "Expand to $-2x - 8 = 6$.", explanation: "$-2x = 14 \\rightarrow x = -7$." },
            { level: "Medium", question: "Solve $-4(x - 2) = 16$:", options: ["$x = -6$", "$x = -2$", "$x = 2$", "$x = 6$"], answer: 1, hint: "Divide by $-4$ first.", explanation: "$x - 2 = -4 \\rightarrow x = -2$." },
            { level: "Hard", question: "Solve $-3(2x - 1) = -15$:", options: ["$x = -3$", "$x = -2$", "$x = 2$", "$x = 3$"], answer: 3, hint: "Expand to $-6x + 3 = -15$.", explanation: "$-6x = -18 \\rightarrow x = 3$." },
            { level: "Challenge", question: "Solve $-(x - 7) + 2 = 12$:", options: ["$x = -3$", "$x = 3$", "$x = 17$", "$x = -17$"], answer: 0, hint: "Distribute $-1$ to get $-x + 7 + 2 = 12$.", explanation: "$-x + 9 = 12 \\rightarrow x = -3$." }
          ]
        },
        {
          day: "Day 3 • Wed, Jan. 14",
          topic: "Combining Like Terms Before Solving",
          explanation: "Before isolating $x$, simplify each side by grouping <strong>like terms</strong> (terms with the same variable and constant numbers together).",
          keyRule: "Combine like terms on each side FIRST, then solve as a two-step equation.",
          examples: [
            {
              prompt: "Combine $x$-terms and constants",
              equation: "$3x + 4 + 2x - 1 = 18$",
              steps: [
                "$5x + 3 = 18$",
                "$5x = 15$",
                "$x = 3$"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "Simplify $4x + 2x - 5$:", options: ["$6x - 5$", "$x$", "$8x - 5$", "$6x + 5$"], answer: 0, hint: "Add the $x$-terms together.", explanation: "$4x + 2x = 6x$." },
            { level: "Medium", question: "Solve $2x + 3x + 4 = 24$:", options: ["$x = 4$", "$x = 5.6$", "$x = 10$", "$x = 20$"], answer: 0, hint: "Combine to $5x + 4 = 24$.", explanation: "$5x = 20 \\rightarrow x = 4$." },
            { level: "Medium", question: "Solve $7x - 2x - 8 = 12$:", options: ["$x = 0.8$", "$x = 4$", "$x = 5$", "$x = 20$"], answer: 1, hint: "Combine to $5x - 8 = 12$.", explanation: "$5x = 20 \\rightarrow x = 4$." },
            { level: "Hard", question: "Solve $3x + 5 - x + 2 = 19$:", options: ["$x = 3$", "$x = 6$", "$x = 9$", "$x = 12$"], answer: 1, hint: "Combine to $2x + 7 = 19$.", explanation: "$2x = 12 \\rightarrow x = 6$." },
            { level: "Challenge", question: "A triangle has sides $x$, $2x$, and $x + 5$. If its perimeter is $33$, what is $x$?", options: ["$x = 6$", "$x = 7$", "$x = 9.5$", "$x = 14$"], answer: 1, hint: "Combine $x + 2x + x + 5 = 33$.", explanation: "$4x + 5 = 33 \\rightarrow x = 7$." }
          ]
        },
        {
          day: "Day 4 • Thu, Jan. 15",
          topic: "Expand AND Combine Like Terms",
          explanation: "When brackets appear alongside extra terms, follow the order: <strong>1. Expand brackets, 2. Combine like terms, 3. Solve for $x$.</strong>",
          keyRule: "Expand first, combine second, isolate third.",
          examples: [
            {
              prompt: "Expand then combine",
              equation: "$2(x + 3) + 4x = 24$",
              steps: [
                "$2x + 6 + 4x = 24$",
                "$6x + 6 = 24$",
                "$6x = 18 \\rightarrow x = 3$"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "Simplify $2(x + 1) + 3x$:", options: ["$5x + 1$", "$5x + 2$", "$6x + 2$", "$5x + 3$"], answer: 1, hint: "Expand to $2x + 2 + 3x$.", explanation: "$5x + 2$." },
            { level: "Medium", question: "Solve $3(x + 2) + x = 22$:", options: ["$x = 4$", "$x = 5$", "$x = 5.5$", "$x = 7$"], answer: 0, hint: "Expand to $3x + 6 + x = 22$.", explanation: "$4x + 6 = 22 \\rightarrow x = 4$." },
            { level: "Medium", question: "Solve $4(x - 1) + 2 = 14$:", options: ["$x = 2.5$", "$x = 3$", "$x = 4$", "$x = 5$"], answer: 2, hint: "Expand to $4x - 4 + 2 = 14$.", explanation: "$4x - 2 = 14 \\rightarrow x = 4$." },
            { level: "Hard", question: "Solve $2(x + 4) - 3(x - 1) = 7$:", options: ["$x = -4$", "$x = 4$", "$x = 5$", "$x = 18$"], answer: 1, hint: "Expand carefully: $2x + 8 - 3x + 3 = 7$.", explanation: "$-x + 11 = 7 \\rightarrow x = 4$." },
            { level: "Challenge", question: "Solve $5(x - 2) - 2(2x - 3) = -1$:", options: ["$x = -3$", "$x = 3$", "$x = 5$", "$x = -5$"], answer: 1, hint: "Expand to $5x - 10 - 4x + 6 = -1$.", explanation: "$x - 4 = -1 \\rightarrow x = 3$." }
          ]
        },
        {
          day: "Day 5 • Fri, Jan. 16",
          topic: "Checking Solutions & Spotting Algebra Errors",
          explanation: "To check if a solution is correct, substitute your value for $x$ back into the original equation. If $LS = RS$, your solution is verified!",
          keyRule: "Substitute $x$ back in and check that Left Side ($LS$) = Right Side ($RS$).",
          examples: [
            {
              prompt: "Verify $x = 3$ in $2(x + 4) = 14$",
              equation: "$LS = 2(3 + 4)$",
              steps: [
                "$LS = 2(7) = 14$",
                "$RS = 14$",
                "$LS = RS \\checkmark$"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "Is $x = 5$ a solution to $3(x - 2) = 9$?", options: ["Yes, $LS = RS = 9$", "No, $LS = 13$", "No, $LS = 15$", "Yes, $LS = RS = 6$"], answer: 0, hint: "Compute $3(5 - 2)$.", explanation: "$3(3) = 9 = RS$." },
            { level: "Medium", question: "Which value of $x$ satisfies $-2(x + 1) = -10$?", options: ["$x = -6$", "$x = -4$", "$x = 4$", "$x = 6$"], answer: 2, hint: "Test each value in $-2(x+1)$.", explanation: "$-2(4 + 1) = -10$." },
            { level: "Medium", question: "A student wrote $4(x - 3) = 4x - 3$. What was their mistake?", options: ["Forgot to multiply $4$ by $-3$", "Added instead of multiplied", "Wrong variable", "No mistake"], answer: 0, hint: "Distribute $4$ to every term.", explanation: "It should be $4x - 12$." },
            { level: "Hard", question: "If $x = -2$ is the solution to $3(x + k) = 12$, what is $k$?", options: ["$k = -6$", "$k = 2$", "$k = 4$", "$k = 6$"], answer: 3, hint: "Substitute $x = -2$: $3(-2 + k) = 12$.", explanation: "$-2 + k = 4 \\rightarrow k = 6$." },
            { level: "Challenge", question: "If $x = 4$ solves $a(x - 1) + 2 = 17$, what is the value of $a$?", options: ["$a = 3$", "$a = 5$", "$a = 6$", "$a = 15$"], answer: 1, hint: "Substitute $x = 4$: $3a + 2 = 17$.", explanation: "$3a = 15 \\rightarrow a = 5$." }
          ]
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
                "$4x \\color{#dc2626}{- 2x} + 2 = \\color{#ef4444}{\\cancel{2x}} \\color{#dc2626}{\\cancel{- 2x}} + 10$",
                "$2x + 2 = 10$",
                "$2x = 8 \\rightarrow x = 4$"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "Solve $3x = x + 12$:", options: ["$x = 3$", "$x = 4$", "$x = 6$", "$x = 12$"], answer: 2, hint: "Subtract $x$ from both sides.", explanation: "$2x = 12 \\rightarrow x = 6$." },
            { level: "Medium", question: "Solve $5x - 3 = 2x + 9$:", options: ["$x = 2$", "$x = 3$", "$x = 4$", "$x = 6$"], answer: 2, hint: "Subtract $2x$ from both sides.", explanation: "$3x - 3 = 9 \\rightarrow x = 4$." },
            { level: "Medium", question: "Solve $6x + 1 = 4x + 11$:", options: ["$x = 5$", "$x = 6$", "$x = 10$", "$x = 12$"], answer: 0, hint: "Subtract $4x$, then subtract $1$.", explanation: "$2x = 10 \\rightarrow x = 5$." },
            { level: "Hard", question: "Solve $2x - 7 = 5x + 8$:", options: ["$x = -5$", "$x = -1$", "$x = 5$", "$x = 1$"], answer: 0, hint: "Subtract $2x$ to get $-7 = 3x + 8$.", explanation: "$-15 = 3x \\rightarrow x = -5$." },
            { level: "Challenge", question: "Two plans cost the same: Plan A is $25 + 3x$ and Plan B is $10 + 5x$. For what $x$ are they equal?", options: ["$x = 5$", "$x = 7.5$", "$x = 10$", "$x = 15$"], answer: 1, hint: "Solve $25 + 3x = 10 + 5x$.", explanation: "$15 = 2x \\rightarrow x = 7.5$." }
          ]
        },
        {
          day: "Day 2 • Tue, Jan. 20",
          topic: "Variables on Both Sides with Brackets",
          explanation: "If brackets appear on one or both sides, <strong>expand them first</strong> before collecting variables onto one side.",
          keyRule: "Expand both sides → Move $x$ to one side → Solve.",
          examples: [
            {
              prompt: "Expand both sides",
              equation: "$2(x + 3) = 4(x - 1)$",
              steps: [
                "$2x + 6 = 4x - 4$",
                "$10 = 2x$",
                "$x = 5$"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "Solve $2(x + 1) = x + 7$:", options: ["$x = 5$", "$x = 6$", "$x = 8$", "$x = 9$"], answer: 0, hint: "Expand to $2x + 2 = x + 7$.", explanation: "$x = 5$." },
            { level: "Medium", question: "Solve $3(x - 2) = x + 6$:", options: ["$x = 2$", "$x = 4$", "$x = 6$", "$x = 8$"], answer: 2, hint: "Expand to $3x - 6 = x + 6$.", explanation: "$2x = 12 \\rightarrow x = 6$." },
            { level: "Medium", question: "Solve $4(x + 1) = 2(x + 5)$:", options: ["$x = 2$", "$x = 3$", "$x = 4$", "$x = 6$"], answer: 1, hint: "Expand to $4x + 4 = 2x + 10$.", explanation: "$2x = 6 \\rightarrow x = 3$." },
            { level: "Hard", question: "Solve $-2(x - 3) = 3(x + 4)$:", options: ["$x = -6$", "$x = -1.2$", "$x = 1.2$", "$x = 6$"], answer: 1, hint: "Expand to $-2x + 6 = 3x + 12$.", explanation: "$-6 = 5x \\rightarrow x = -1.2$." },
            { level: "Challenge", question: "Solve $3(2x - 1) - x = 2(x + 6)$:", options: ["$x = 3$", "$x = 5$", "$x = 7$", "$x = 9$"], answer: 1, hint: "Simplify left to $5x - 3 = 2x + 12$.", explanation: "$3x = 15 \\rightarrow x = 5$." }
          ]
        },
        {
          day: "Day 3 • Wed, Jan. 21",
          topic: "Decimal Equations with Variables on Both Sides",
          explanation: "Decimals follow the exact same rules as integers. Line up decimal points carefully when subtracting or adding terms.",
          keyRule: "You can also multiply the whole equation by $10$ to clear decimals!",
          examples: [
            {
              prompt: "Solve with decimals",
              equation: "$1.5x + 2 = 0.5x + 6$",
              steps: [
                "$1.0x + 2 = 6$",
                "$x = 4$"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "Solve $1.5x = 0.5x + 4$:", options: ["$x = 2$", "$x = 4$", "$x = 6$", "$x = 8$"], answer: 1, hint: "Subtract $0.5x$ from both sides.", explanation: "$x = 4$." },
            { level: "Medium", question: "Solve $2.4x - 1 = 1.4x + 5$:", options: ["$x = 4$", "$x = 5$", "$x = 6$", "$x = 7$"], answer: 2, hint: "Subtract $1.4x$, then add $1$.", explanation: "$x = 6$." },
            { level: "Medium", question: "Solve $0.8x + 3 = 0.3x + 5.5$:", options: ["$x = 2.5$", "$x = 5$", "$x = 8$", "$x = 17$"], answer: 1, hint: "Subtract $0.3x$ to get $0.5x = 2.5$.", explanation: "$x = 5$." },
            { level: "Hard", question: "Solve $1.2x - 2.5 = 0.7x + 1.5$:", options: ["$x = 4$", "$x = 6$", "$x = 8$", "$x = 10$"], answer: 2, hint: "$0.5x = 4$.", explanation: "$x = 8$." },
            { level: "Challenge", question: "Solve $0.25(4x + 8) = 0.5x + 5$:", options: ["$x = 3$", "$x = 6$", "$x = 14$", "$x = 2$"], answer: 1, hint: "Expand left side to $x + 2 = 0.5x + 5$.", explanation: "$0.5x = 3 \\rightarrow x = 6$." }
          ]
        },
        {
          day: "Day 4 • Thu, Jan. 22",
          topic: "Clearing Fractions Using a Common Denominator",
          explanation: "Multiply every single term on both sides of the equation by the <strong>Least Common Denominator (LCD)</strong> to turn it into an easy integer equation.",
          keyRule: "Multiply EVERY term (even whole numbers!) by the LCD.",
          examples: [
            {
              prompt: "Clear denominators",
              equation: "$\\frac{x}{2} + \\frac{x}{3} = 5$",
              steps: [
                "Multiply every term by LCD $= 6$",
                "$3x + 2x = 30$",
                "$5x = 30 \\rightarrow x = 6$"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "What is the LCD of $\\frac{x}{2} + \\frac{x}{3} = 5$?", options: ["$2$", "$3$", "$5$", "$6$"], answer: 3, hint: "Smallest multiple of $2$ and $3$.", explanation: "LCD $= 6$." },
            { level: "Medium", question: "Solve $\\frac{x}{2} + \\frac{x}{4} = 6$:", options: ["$x = 4$", "$x = 8$", "$x = 12$", "$x = 24$"], answer: 1, hint: "Multiply all terms by $4$: $2x + x = 24$.", explanation: "$3x = 24 \\rightarrow x = 8$." },
            { level: "Medium", question: "Solve $\\frac{x}{3} - 1 = \\frac{x}{6}$:", options: ["$x = 2$", "$x = 3$", "$x = 6$", "$x = 12$"], answer: 2, hint: "Multiply by $6$: $2x - 6 = x$.", explanation: "$x = 6$." },
            { level: "Hard", question: "Solve $\\frac{x + 2}{3} = \\frac{x - 1}{2}$:", options: ["$x = 1$", "$x = 5$", "$x = 7$", "$x = 9$"], answer: 2, hint: "Cross-multiply: $2(x + 2) = 3(x - 1)$.", explanation: "$2x + 4 = 3x - 3 \\rightarrow x = 7$." },
            { level: "Challenge", question: "Solve $\\frac{2x}{3} + \\frac{1}{2} = \\frac{x}{2} + 1$:", options: ["$x = 1$", "$x = 2$", "$x = 3$", "$x = 6$"], answer: 2, hint: "Multiply every term by $6$: $4x + 3 = 3x + 6$.", explanation: "$x = 3$." }
          ]
        },
        {
          day: "Day 5 • Fri, Jan. 23",
          topic: "Special Cases & Word Problem Review",
          explanation: "When solving multi-step equations, if variables cancel out: a true statement (like $5 = 5$) means <strong>infinitely many solutions</strong>; a false statement (like $2 = 7$) means <strong>no solution</strong>.",
          keyRule: "Check both algebra steps and real-world reasonableness.",
          examples: [
            {
              prompt: "Check for no solution",
              equation: "$2x + 3 = 2x + 7$",
              steps: [
                "$3 = 7$ (False!)",
                "No solution"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "How many solutions does $x + 5 = x + 5$ have?", options: ["No solution", "One solution", "Infinitely many", "Zero"], answer: 2, hint: "Both sides are always identical.", explanation: "Infinitely many solutions." },
            { level: "Medium", question: "How many solutions does $3x + 2 = 3x - 4$ have?", options: ["No solution", "One solution", "Two solutions", "Infinitely many"], answer: 0, hint: "Subtract $3x$ from both sides.", explanation: "$2 = -4$ is false, so no solution." },
            { level: "Medium", question: "A square has side $x + 3$ and an equilateral triangle has side $2x$. If their perimeters are equal, solve for $x$:", options: ["$x = 3$", "$x = 6$", "$x = 9$", "$x = 12$"], answer: 1, hint: "Solve $4(x + 3) = 3(2x)$.", explanation: "$4x + 12 = 6x \\rightarrow x = 6$." },
            { level: "Hard", question: "Find three consecutive integers whose sum is $48$ (let smallest be $x$):", options: ["$15, 16, 17$", "$14, 15, 16$", "$16, 17, 18$", "$13, 14, 15$"], answer: 0, hint: "Solve $x + (x+1) + (x+2) = 48$.", explanation: "$3x + 3 = 48 \\rightarrow x = 15$." },
            { level: "Challenge", question: "If $2(x + a) = 2x + 10$ has infinitely many solutions, what must $a$ equal?", options: ["$a = 2$", "$a = 5$", "$a = 8$", "$a = 10$"], answer: 1, hint: "Expand left side: $2x + 2a = 2x + 10$.", explanation: "$2a = 10 \\rightarrow a = 5$." }
          ]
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
      goal: "Read, graph, solve, and test solutions to linear inequalities.",
      days: [
        {
          day: "Day 1 • Mon, Jan. 26",
          topic: "Graphing Inequalities on a 3D Number Line",
          explanation: "An inequality shows infinitely many solutions using a boundary sphere and a shaded arrow.",
          keyRule: "OPEN circle ($\\circ$) for $<$ or $>$. CLOSED circle ($\\bullet$) for $\\le$ or $\\ge$.",
          visual: `
            <svg viewBox="0 0 380 80" width="360" height="76" style="max-width:100%;">
              <defs>
                <linearGradient id="w4indigo" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#818cf8"/><stop offset="100%" stop-color="#312e81"/>
                </linearGradient>
                <filter id="w4shadow" x="-15%" y="-15%" width="140%" height="140%">
                  <feDropShadow dx="2" dy="3" stdDeviation="2.5" flood-color="#0f172a" flood-opacity="0.25"/>
                </filter>
              </defs>
              <g filter="url(#w4shadow)">
                <rect x="20" y="34" width="340" height="8" rx="4" fill="#cbd5e1"/>
                <rect x="135" y="33" width="215" height="10" rx="5" fill="url(#w4indigo)"/>
                <polygon points="362,38 342,26 342,50" fill="#4f46e5"/>
                <circle cx="135" cy="38" r="10" fill="url(#w4indigo)"/>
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
          practices: [
            { level: "Warm-up", question: "How do you graph $x \\ge -2$?", options: ["Open circle, left", "Closed circle, left", "Open circle, right", "Closed circle, right"], answer: 3, hint: "Does $\\ge$ include $-2$?", explanation: "Closed circle at $-2$, shade right." },
            { level: "Medium", question: "Which circle is used for $x < 5$?", options: ["Open circle at $5$, left", "Closed circle at $5$, left", "Open circle at $5$, right", "Closed circle at $5$, right"], answer: 0, hint: "$<$ does not include $5$.", explanation: "Open circle at $5$, shaded left." },
            { level: "Medium", question: "Which number is a solution to $x > -3$?", options: ["$-5$", "$-3$", "$-2$", "$-4$"], answer: 2, hint: "Must be strictly greater than $-3$.", explanation: "$-2 > -3$." },
            { level: "Hard", question: "Write the inequality for 'at most $12$':", options: ["$x < 12$", "$x \\le 12$", "$x > 12$", "$x \\ge 12$"], answer: 1, hint: "'At most' includes $12$.", explanation: "$x \\le 12$." },
            { level: "Challenge", question: "Which value satisfies both $x > -1$ AND $x \\le 2$?", options: ["$-1$", "$2$", "$3$", "$-2$"], answer: 1, hint: "Check both conditions.", explanation: "$2 > -1$ and $2 \\le 2$." }
          ]
        },
        {
          day: "Day 2 • Tue, Jan. 27",
          topic: "Solving One-Step Inequalities (Addition & Subtraction)",
          explanation: "Solving addition and subtraction inequalities works the <strong>exact same way</strong> as equations—the inequality symbol stays pointing in the same direction.",
          keyRule: "Add or subtract the same number on both sides; keep the symbol the same.",
          examples: [
            {
              prompt: "Solve for $x$",
              equation: "$x + 4 < 9$",
              steps: [
                "$x + 4 - 4 < 9 - 4$",
                "$x < 5$"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "Solve $x + 3 > 7$:", options: ["$x > 4$", "$x < 4$", "$x > 10$", "$x \\ge 4$"], answer: 0, hint: "Subtract $3$ from both sides.", explanation: "$x > 4$." },
            { level: "Medium", question: "Solve $x - 5 \\le -2$:", options: ["$x \\le -7$", "$x \\le 3$", "$x \\ge 3$", "$x < 3$"], answer: 1, hint: "Add $5$ to both sides.", explanation: "$x \\le 3$." },
            { level: "Medium", question: "Solve $x + 2.5 \\ge 6$:", options: ["$x \\ge 3.5$", "$x \\ge 8.5$", "$x \\le 3.5$", "$x > 3.5$"], answer: 0, hint: "Subtract $2.5$ from $6$.", explanation: "$x \\ge 3.5$." },
            { level: "Hard", question: "Solve $-4.2 + x < 1.8$:", options: ["$x < -2.4$", "$x < 6$", "$x > 6$", "$x \\le 6$"], answer: 1, hint: "Add $4.2$ to both sides.", explanation: "$x < 6$." },
            { level: "Challenge", question: "A bag can hold at most $20$ kg. It already has $13.5$ kg. Which inequality gives the extra weight $x$ it can hold?", options: ["$x \\ge 6.5$", "$x \\le 6.5$", "$x < 6.5$", "$x \\le 33.5$"], answer: 1, hint: "Solve $13.5 + x \\le 20$.", explanation: "$x \\le 6.5$ kg." }
          ]
        },
        {
          day: "Day 3 • Wed, Jan. 28",
          topic: "Multiplying & Dividing Inequalities (The Flip Rule!)",
          explanation: "When you multiply or divide both sides of an inequality by a <strong>negative number</strong>, you must <strong>FLIP the inequality symbol</strong>.",
          keyRule: "Multiply or divide by a NEGATIVE $\\rightarrow$ FLIP the sign!",
          examples: [
            {
              prompt: "Negative coefficient flips the sign",
              equation: "$-3x \\ge 12$",
              steps: [
                "Divide both sides by $-3$ and FLIP $\\ge$ to $\\le$",
                "$x \\le -4$"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "Solve $2x < 10$:", options: ["$x < 5$", "$x > 5$", "$x < 8$", "$x \\le 5$"], answer: 0, hint: "Dividing by positive $2$ does NOT flip.", explanation: "$x < 5$." },
            { level: "Medium", question: "Solve $-2x > 8$:", options: ["$x > -4$", "$x < -4$", "$x > 4$", "$x < 4$"], answer: 1, hint: "Divide by $-2$ and FLIP the sign.", explanation: "$x < -4$." },
            { level: "Medium", question: "Solve $\\frac{x}{-4} \\le 3$:", options: ["$x \\le -12$", "$x \\ge -12$", "$x \\le 12$", "$x \\ge 12$"], answer: 1, hint: "Multiply by $-4$ and FLIP $\\le$ to $\\ge$.", explanation: "$x \\ge -12$." },
            { level: "Hard", question: "Solve $-0.5x \\ge -4$:", options: ["$x \\ge 8$", "$x \\le 8$", "$x \\ge -8$", "$x \\le -8$"], answer: 1, hint: "Divide by $-0.5$ and flip.", explanation: "$x \\le 8$." },
            { level: "Challenge", question: "Which inequality has solution $x > -3$?", options: ["$-2x < 6$", "$-2x > 6$", "$2x < -6$", "$-2x \\le 6$"], answer: 0, hint: "Divide $-2x < 6$ by $-2$ and flip.", explanation: "$x > -3$." }
          ]
        },
        {
          day: "Day 4 • Thu, Jan. 29",
          topic: "Two-Step Inequalities",
          explanation: "Two-step inequalities combine everything you learned: undo $+$ or $-$ first, then undo $\\times$ or $\\div$ (and remember to flip if multiplying/dividing by a negative).",
          keyRule: "Undo constant first → Undo coefficient second (flip if negative).",
          examples: [
            {
              prompt: "Solve two-step inequality",
              equation: "$-2x + 5 \\le 11$",
              steps: [
                "$-2x \\le 6$",
                "$x \\ge -3$ (flipped!)"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "Solve $3x + 1 > 10$:", options: ["$x > 3$", "$x < 3$", "$x > 3.6$", "$x \\ge 3$"], answer: 0, hint: "Subtract $1$, divide by $3$.", explanation: "$x > 3$." },
            { level: "Medium", question: "Solve $4x - 2 \\le 14$:", options: ["$x \\le 3$", "$x \\le 4$", "$x \\ge 4$", "$x < 4$"], answer: 1, hint: "Add $2$, divide by $4$.", explanation: "$x \\le 4$." },
            { level: "Medium", question: "Solve $-3x + 4 < 13$:", options: ["$x < -3$", "$x > -3$", "$x < 3$", "$x > 3$"], answer: 1, hint: "Subtract $4$ to get $-3x < 9$, divide by $-3$ and flip.", explanation: "$x > -3$." },
            { level: "Hard", question: "Solve $\\frac{x}{2} - 3 \\ge -1$:", options: ["$x \\ge 2$", "$x \\ge 4$", "$x \\le 4$", "$x \\ge -8$"], answer: 1, hint: "Add $3$, then multiply by $2$.", explanation: "$x \\ge 4$." },
            { level: "Challenge", question: "Solve $2(x - 3) > -4$:", options: ["$x > 1$", "$x > -1$", "$x < 1$", "$x > 5$"], answer: 0, hint: "Divide by $2$: $x - 3 > -2$.", explanation: "$x > 1$." }
          ]
        },
        {
          day: "Day 5 • Fri, Jan. 30",
          topic: "Unit Review: Equations & Inequalities Mastery",
          explanation: "Review all four weeks: one-step and two-step equations, distributive property, variables on both sides, clearing fractions, and inequalities with the flip rule.",
          keyRule: "Always double-check negative signs, brackets, and the inequality flip rule!",
          examples: [
            {
              prompt: "Mixed review equation",
              equation: "$2(x + 3) = x + 10$",
              steps: [
                "$2x + 6 = x + 10$",
                "$x = 4$"
              ]
            }
          ],
          practices: [
            { level: "Warm-up", question: "Solve $x - 4.5 = 3.5$:", options: ["$x = -1$", "$x = 1$", "$x = 7$", "$x = 8$"], answer: 3, hint: "Add $4.5$ to both sides.", explanation: "$x = 8$." },
            { level: "Medium", question: "Solve $3(x - 2) = 15$:", options: ["$x = 3$", "$x = 5$", "$x = 7$", "$x = 9$"], answer: 2, hint: "Expand to $3x - 6 = 15$.", explanation: "$x = 7$." },
            { level: "Medium", question: "Solve $5x + 2 = 3x + 12$:", options: ["$x = 2$", "$x = 5$", "$x = 7$", "$x = 10$"], answer: 1, hint: "Subtract $3x$, then subtract $2$.", explanation: "$2x = 10 \\rightarrow x = 5$." },
            { level: "Hard", question: "Solve $-4x + 5 \\ge 17$:", options: ["$x \\ge -3$", "$x \\le -3$", "$x \\ge 3$", "$x \\le 3$"], answer: 1, hint: "Subtract $5$, divide by $-4$, and FLIP.", explanation: "$x \\le -3$." },
            { level: "Challenge", question: "Solve $\\frac{x}{2} + \\frac{x}{3} = 10$:", options: ["$x = 6$", "$x = 10$", "$x = 12$", "$x = 20$"], answer: 2, hint: "Multiply every term by $6$: $3x + 2x = 60$.", explanation: "$5x = 60 \\rightarrow x = 12$." }
          ]
        }
      ],
      quiz: [
        { question: "How do you graph $x \\ge -2$?", options: ["Open circle at $-2$, left", "Closed circle at $-2$, left", "Open circle at $-2$, right", "Closed circle at $-2$, right"], answer: 3, hint: "Does $\\ge$ include $-2$?", explanation: "Closed circle at $-2$, shade right." },
        { question: "Solve $-3x > 12$:", options: ["$x > -4$", "$x < -4$", "$x > 4$", "$x < 4$"], answer: 1, hint: "Divide by $-3$ and flip the sign.", explanation: "$x < -4$." }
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
