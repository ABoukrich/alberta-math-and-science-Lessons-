// 3-in-1 Interactive Lab for Math 8: Linear Equations & Inequalities
window.renderStageLab = function () {
  return `
    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;justify-content:center;margin-bottom:1.25rem;">
      <button class="tab-btn active lab-switch" data-lab="balance">1. Balance Scale Solver</button>
      <button class="tab-btn lab-switch" data-lab="dist">2. Distributive Arrows</button>
      <button class="tab-btn lab-switch" data-lab="ineq">3. Inequality Number Line</button>
    </div>

    <!-- LAB 1: INTERACTIVE BALANCE SCALE -->
    <div id="lab-balance" class="lab-panel">
      <h2>Equation Balance Scale</h2>
      <p style="color:#475569;font-size:0.95rem;">
        Keep the scale balanced! Choose an operation to apply to <strong>both sides</strong> to solve for <strong>x</strong>.
      </p>
      <div id="bal-equation" style="font-size:1.5rem;font-weight:800;margin:0.75rem 0;color:#1e293b;"></div>
      
      <svg id="bal-svg" viewBox="0 0 500 185" style="width:100%;max-width:500px;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;">
        <polygon points="220,170 280,170 250,120" fill="#475569" />
        <rect x="200" y="168" width="100" height="8" rx="4" fill="#334155" />
        <g id="bal-beam" style="transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1); transform-origin: 250px 120px;">
          <line x1="80" y1="120" x2="420" y2="120" stroke="#2563eb" stroke-width="8" stroke-linecap="round" />
          <line x1="100" y1="120" x2="100" y2="85" stroke="#64748b" stroke-width="2" />
          <path d="M55,85 Q100,100 145,85 Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.5" />
          <text id="bal-left-txt" x="100" y="75" text-anchor="middle" font-size="18" font-weight="bold" fill="#0f172a"></text>
          <line x1="400" y1="120" x2="400" y2="85" stroke="#64748b" stroke-width="2" />
          <path d="M355,85 Q400,100 445,85 Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.5" />
          <text id="bal-right-txt" x="400" y="75" text-anchor="middle" font-size="18" font-weight="bold" fill="#0f172a"></text>
        </g>
        <circle cx="250" cy="120" r="8" fill="#1e293b" />
      </svg>

      <div id="bal-feedback" style="min-height:1.5rem;font-weight:600;margin:0.75rem 0;color:#2563eb;"></div>

      <div style="display:flex;gap:0.5rem;flex-wrap:wrap;justify-content:center;">
        <button class="tab-btn bal-op" data-op="sub2">− 2 (both sides)</button>
        <button class="tab-btn bal-op" data-op="add2">+ 2 (both sides)</button>
        <button class="tab-btn bal-op" data-op="div2">÷ 2 (both sides)</button>
        <button class="tab-btn bal-op" data-op="subx">− x (both sides)</button>
        <button class="tab-btn" id="bal-next" style="background:#0f172a;color:#fff;border-color:#0f172a;">↻ Next Problem</button>
      </div>
    </div>

    <!-- LAB 2: DISTRIBUTIVE PROPERTY ARROWS -->
    <div id="lab-dist" class="lab-panel" style="display:none;">
      <h2>Distributive Property Arrows</h2>
      <p style="color:#475569;font-size:0.95rem;">
        Use the <strong>◀ / ▶</strong> buttons to change the numbers and watch the multiplication arrows distribute.
      </p>

      <div style="display:flex;gap:1rem;flex-wrap:wrap;justify-content:center;align-items:center;margin:1rem 0;">
        <div>
          <span style="font-size:0.85rem;color:#64748b;display:block;">Outside (a)</span>
          <button class="tab-btn dist-btn" data-target="a" data-delta="-1">◀</button>
          <strong id="dist-a-val" style="display:inline-block;width:28px;text-align:center;">3</strong>
          <button class="tab-btn dist-btn" data-target="a" data-delta="1">▶</button>
        </div>
        <div>
          <span style="font-size:0.85rem;color:#64748b;display:block;">Constant (b)</span>
          <button class="tab-btn dist-btn" data-target="b" data-delta="-1">◀</button>
          <strong id="dist-b-val" style="display:inline-block;width:28px;text-align:center;">4</strong>
          <button class="tab-btn dist-btn" data-target="b" data-delta="1">▶</button>
        </div>
      </div>

      <svg id="dist-svg" viewBox="0 0 500 170" style="width:100%;max-width:500px;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;"></svg>
      <div id="dist-result" style="font-size:1.3rem;font-weight:800;margin-top:0.75rem;color:#1d4ed8;"></div>
    </div>

    <!-- LAB 3: MOVING INEQUALITY NUMBER LINE -->
    <div id="lab-ineq" class="lab-panel" style="display:none;">
      <h2>Interactive Inequality Number Line</h2>
      <p style="color:#475569;font-size:0.95rem;">
        Click the <strong>◀ / ▶</strong> arrows or drag the slider to move the boundary point and test solutions.
      </p>

      <div style="display:flex;gap:0.75rem;justify-content:center;align-items:center;flex-wrap:wrap;margin:1rem 0;">
        <select id="ineqSymbol" style="padding:0.45rem 0.65rem;font-size:1rem;border-radius:8px;border:1px solid #cbd5e1;">
          <option value="<">x &lt; (less than)</option>
          <option value="<=">x ≤ (less than or equal)</option>
          <option value=">">x &gt; (greater than)</option>
          <option value=">=" selected>x ≥ (greater than or equal)</option>
        </select>

        <div style="display:flex;align-items:center;gap:0.35rem;">
          <button class="tab-btn" id="ineq-left">◀</button>
          <input type="range" id="ineqVal" min="-5" max="5" step="1" value="-2" style="width:150px;" />
          <button class="tab-btn" id="ineq-right">▶</button>
        </div>

        <strong id="ineqExpr" style="font-size:1.25rem;min-width:75px;color:#1d4ed8;">x ≥ -2</strong>
      </div>

      <svg id="numLineSvg" viewBox="0 0 560 95" style="width:100%;max-width:560px;height:auto;background:#fff;border:1px solid #e2e8f0;border-radius:10px;"></svg>
      <p id="ineqExplain" style="font-size:0.92rem;color:#475569;margin-top:0.6rem;"></p>

      <div style="margin-top:0.75rem;padding-top:0.75rem;border-top:1px dashed #cbd5e1;">
        <span style="font-size:0.9rem;font-weight:600;">Quick Check — Is </span>
        <input type="number" id="ineqTestNum" value="0" min="-10" max="10" style="width:58px;padding:0.25rem;border-radius:6px;border:1px solid #cbd5e1;text-align:center;" />
        <span style="font-size:0.9rem;font-weight:600;"> a solution? </span>
        <button class="tab-btn" id="ineq-test-btn" style="padding:0.3rem 0.7rem;">Test Value</button>
        <div id="ineq-test-out" style="margin-top:0.4rem;font-weight:700;font-size:0.92rem;"></div>
      </div>
    </div>
  `;
};

window.initSectionLab = function () {
  const switchBtns = document.querySelectorAll(".lab-switch");
  const panels = document.querySelectorAll(".lab-panel");
  switchBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      switchBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      panels.forEach(p => (p.style.display = "none"));
      document.getElementById(`lab-${btn.dataset.lab}`).style.display = "block";
    });
  });

  const problems = [
    { a: 2, b: 2, c: 0, d: 8, hint: "Try subtracting 2 from both sides, then divide by 2!" },
    { a: 2, b: -2, c: 0, d: 6, hint: "Try adding 2 to both sides, then divide by 2!" },
    { a: 3, b: 2, c: 1, d: 10, hint: "Variables on both sides! Start by subtracting x from both sides." }
  ];
  let pIdx = 0;
  let eq = { ...problems[pIdx] };

  const fmtSide = (coef, konst) => {
    let parts = [];
    if (coef !== 0) parts.push(coef === 1 ? "x" : `${coef}x`);
    if (konst !== 0 || parts.length === 0) {
      if (parts.length > 0 && konst > 0) parts.push(`+ ${konst}`);
      else if (parts.length > 0 && konst < 0) parts.push(`− ${Math.abs(konst)}`);
      else parts.push(`${konst}`);
    }
    return parts.join(" ");
  };

  function updateBalance(tiltDeg = 0, msg = "") {
    const beam = document.getElementById("bal-beam");
    const ls = fmtSide(eq.a, eq.b);
    const rs = fmtSide(eq.c, eq.d);
    document.getElementById("bal-left-txt").textContent = ls;
    document.getElementById("bal-right-txt").textContent = rs;
    document.getElementById("bal-equation").textContent = `${ls} = ${rs}`;
    beam.style.transform = `rotate(${tiltDeg}deg)`;

    const fb = document.getElementById("bal-feedback");
    if (eq.a === 1 && eq.b === 0 && eq.c === 0) {
      fb.style.color = "#16a34a";
      fb.textContent = `Solved! x = ${eq.d} — and the scale stays perfectly balanced!`;
    } else {
      fb.style.color = "#2563eb";
      fb.textContent = msg || problems[pIdx].hint;
    }
  }

  document.querySelectorAll(".bal-op").forEach(btn => {
    btn.addEventListener("click", () => {
      const op = btn.dataset.op;
      if (op === "sub2") {
        eq.b -= 2; eq.d -= 2;
        updateBalance(-3, "Subtracted 2 from both sides!");
      } else if (op === "add2") {
        eq.b += 2; eq.d += 2;
        updateBalance(3, "Added 2 to both sides!");
      } else if (op === "div2") {
        if (eq.a % 2 === 0 && eq.b % 2 === 0 && eq.c % 2 === 0 && eq.d % 2 === 0) {
          eq.a /= 2; eq.b /= 2; eq.c /= 2; eq.d /= 2;
          updateBalance(0, "Divided every term on both sides by 2!");
        } else {
          updateBalance(-4, "Tip: Clear the constant first so every number divides evenly by 2.");
        }
      } else if (op === "subx") {
        eq.a -= 1; eq.c -= 1;
        updateBalance(2, "Subtracted x from both sides!");
      }
      setTimeout(() => { document.getElementById("bal-beam").style.transform = "rotate(0deg)"; }, 350);
    });
  });

  document.getElementById("bal-next").addEventListener("click", () => {
    pIdx = (pIdx + 1) % problems.length;
    eq = { ...problems[pIdx] };
    updateBalance(0, problems[pIdx].hint);
  });
  updateBalance();

  let da = 3, db = 4;
  function drawDist() {
    document.getElementById("dist-a-val").textContent = da;
    document.getElementById("dist-b-val").textContent = db;
    const signB = db >= 0 ? `+ ${db}` : `− ${Math.abs(db)}`;
    const prodB = da * db;
    const signProd = prodB >= 0 ? `+ ${prodB}` : `− ${Math.abs(prodB)}`;

    document.getElementById("dist-svg").innerHTML = `
      <defs>
        <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L0,6 L6,3 z" fill="#2563eb" />
        </marker>
      </defs>
      <path d="M165,68 Q200,25 235,62" fill="none" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arr)" />
      <path d="M165,62 Q245,10 328,62" fill="none" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arr)" />
      <text x="200" y="34" text-anchor="middle" font-size="12" fill="#2563eb" font-weight="bold">× ${da}</text>
      <text x="250" y="20" text-anchor="middle" font-size="12" fill="#2563eb" font-weight="bold">× ${da}</text>
      <text x="160" y="95" text-anchor="middle" font-size="32" font-weight="bold" fill="#2563eb">${da}</text>
      <text x="200" y="95" text-anchor="middle" font-size="32" font-weight="bold" fill="#334155">(</text>
      <text x="235" y="95" text-anchor="middle" font-size="32" font-weight="bold" fill="#0f172a">x</text>
      <text x="280" y="95" text-anchor="middle" font-size="30" font-weight="bold" fill="#475569">${db >= 0 ? "+" : "−"}</text>
      <text x="330" y="95" text-anchor="middle" font-size="32" font-weight="bold" fill="#0f172a">${Math.abs(db)}</text>
      <text x="368" y="95" text-anchor="middle" font-size="32" font-weight="bold" fill="#334155">)</text>
      <rect x="95" y="118" width="140" height="36" rx="8" fill="#dbeafe" />
      <text x="165" y="141" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e40af">${da} × x = ${da}x</text>
      <rect x="265" y="118" width="150" height="36" rx="8" fill="#dcfce7" />
      <text x="340" y="141" text-anchor="middle" font-size="16" font-weight="bold" fill="#166534">${da} × (${db}) = ${prodB}</text>
    `;
    document.getElementById("dist-result").textContent = `${da}(x ${signB})  =  ${da}x ${signProd}`;
  }

  document.querySelectorAll(".dist-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const t = btn.dataset.target;
      const d = Number(btn.dataset.delta);
      if (t === "a") da = Math.max(-5, Math.min(6, da + d)) || d;
      if (t === "b") db = Math.max(-6, Math.min(6, db + d));
      drawDist();
    });
  });
  drawDist();

  const symEl = document.getElementById("ineqSymbol");
  const valEl = document.getElementById("ineqVal");
  const exprEl = document.getElementById("ineqExpr");
  const expEl = document.getElementById("ineqExplain");
  const svg = document.getElementById("numLineSvg");

  function drawIneq() {
    const sym = symEl.value;
    const val = Number(valEl.value);
    const displaySym = sym === "<=" ? "≤" : sym === ">=" ? "≥" : sym;
    exprEl.textContent = `x ${displaySym} ${val}`;

    const isClosed = sym === "<=" || sym === ">=";
    const goRight = sym === ">" || sym === ">=";
    const xOf = (n) => 40 + (n + 5) * 48;
    const bx = xOf(val);

    let ticks = "";
    for (let i = -5; i <= 5; i++) {
      const tx = xOf(i);
      ticks += `<line x1="${tx}" y1="42" x2="${tx}" y2="54" stroke="#334155" stroke-width="1.5"/>`;
      ticks += `<text x="${tx}" y="74" text-anchor="middle" font-size="13" fill="#334155">${i}</text>`;
    }

    const rayEnd = goRight ? 545 : 15;
    const arrow = goRight
      ? `<polygon points="548,48 538,42 538,54" fill="#2563eb"/>`
      : `<polygon points="12,48 22,42 22,54" fill="#2563eb"/>`;

    svg.innerHTML = `
      <line x1="15" y1="48" x2="545" y2="48" stroke="#94a3b8" stroke-width="2"/>
      ${ticks}
      <line x1="${bx}" y1="48" x2="${rayEnd}" y2="48" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/>
      ${arrow}
      <circle cx="${bx}" cy="48" r="9" fill="${isClosed ? "#2563eb" : "#ffffff"}" stroke="#2563eb" stroke-width="3"/>
    `;

    expEl.textContent = `${isClosed ? "Closed (filled) circle" : "Open circle"} at ${val} (${isClosed ? "includes" : "does not include"} ${val}), arrow pointing ${goRight ? "right" : "left"}.`;
    document.getElementById("ineq-test-out").textContent = "";
  }

  document.getElementById("ineq-left").addEventListener("click", () => {
    valEl.value = Math.max(-5, Number(valEl.value) - 1);
    drawIneq();
  });
  document.getElementById("ineq-right").addEventListener("click", () => {
    valEl.value = Math.min(5, Number(valEl.value) + 1);
    drawIneq();
  });
  symEl.addEventListener("change", drawIneq);
  valEl.addEventListener("input", drawIneq);

  document.getElementById("ineq-test-btn").addEventListener("click", () => {
    const t = Number(document.getElementById("ineqTestNum").value);
    const v = Number(valEl.value);
    const sym = symEl.value;
    const ok = (sym === "<" && t < v) || (sym === "<=" && t <= v) || (sym === ">" && t > v) || (sym === ">=" && t >= v);
    const out = document.getElementById("ineq-test-out");
    out.style.color = ok ? "#16a34a" : "#dc2626";
    const displaySym = sym === "<=" ? "≤" : sym === ">=" ? "≥" : sym;
    out.textContent = ok
      ? `YES! ${t} ${displaySym} ${v} is TRUE (${t} is in the shaded region).`
      : `NO. ${t} ${displaySym} ${v} is FALSE (${t} is outside the shaded region).`;
  });

  drawIneq();
};