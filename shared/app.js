// Shared Week-by-Week Digital Textbook Engine (Formative Assessment Mode + Hidden Grades + PDF Export + Email to Teacher)
(function () {
  const TEACHER_EMAIL = "ali.boukrich@fmpsd.ab.ca";
  const data = window.LESSON_DATA;
  if (!data) {
    document.body.innerHTML = "<p style='padding:2rem;font-family:sans-serif;'>Error: data.js not found.</p>";
    return;
  }

  document.title = data.title;

  function loadKaTeX(callback) {
    if (window.renderMathInElement) { callback(); return; }
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css";
    document.head.appendChild(css);

    const katexJs = document.createElement("script");
    katexJs.src = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js";
    katexJs.onload = () => {
      const autoRender = document.createElement("script");
      autoRender.src = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js";
      autoRender.onload = callback;
      document.head.appendChild(autoRender);
    };
    document.head.appendChild(katexJs);
  }

  function renderMath(container) {
    if (!container) return;
    loadKaTeX(() => {
      if (typeof window.renderMathInElement === "function") {
        window.renderMathInElement(container, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false
        });
      }
    });
  }

  // Difficulty point weights for formative grading
  function getPoints(level) {
    const l = (level || "warm-up").toLowerCase();
    if (l.includes("challenge")) return 4;
    if (l.includes("hard")) return 3;
    if (l.includes("medium")) return 2;
    return 1;
  }

  // Track student's selected answers (never shown as right/wrong to student)
  const studentAnswers = {}; // key: `${activeWeek}-${di}-${pi}` => optionIndex

  const extraStyle = document.createElement("style");
  extraStyle.textContent = `
    .eq-stage {
      background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
      border: 2px solid #c7d2fe; border-radius: 14px; padding: 1.15rem 1.25rem;
      margin: 0.75rem 0; text-align: center; font-size: 1.45rem; min-height: 76px;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      gap: 0.45rem; box-shadow: inset 0 2px 6px rgba(15, 23, 42, 0.04);
    }
    .eq-history-line { font-size: 1.15rem; color: #64748b; opacity: 0.85; }
    .eq-current-line { font-size: 1.55rem; font-weight: 700; color: #1e1b4b; animation: fadeSlide 0.25s ease; }
    .visual-3d-wrap {
      background: radial-gradient(circle at 50% 25%, #ffffff 0%, #e2e8f0 100%);
      border: 1px solid #cbd5e1; border-radius: 16px; padding: 1.25rem 1rem;
      margin: 1rem 0; text-align: center;
      box-shadow: 0 10px 25px -10px rgba(15, 23, 42, 0.18), inset 0 1px 0 rgba(255,255,255,0.9);
      perspective: 700px;
    }
    .cancel-red { position: relative; display: inline-block; color: #1e293b; padding: 0 2px; }
    .cancel-red::after {
      content: ""; position: absolute; left: -3px; right: -3px; top: 50%; height: 3.5px;
      background: #ef4444; border-radius: 2px; transform: rotate(-18deg);
      box-shadow: 0 1px 2px rgba(239, 68, 68, 0.35);
    }
    .op-red { color: #dc2626; font-weight: 800; }

    /* Formative Daily Practice Panel */
    .practice-panel {
      background: #f0f9ff; border: 2px solid #7dd3fc; border-radius: 16px;
      padding: 1.5rem 1.75rem; margin-top: 1.35rem;
      box-shadow: 0 6px 18px -6px rgba(14, 165, 233, 0.18);
    }
    .practice-header {
      display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap;
      gap: 0.75rem; margin-bottom: 1.15rem; padding-bottom: 0.75rem; border-bottom: 1px solid #bae6fd;
    }
    .practice-header h3 { margin: 0; font-size: 1.2rem; color: #0c4a6e; }
    .practice-note { font-size: 0.85rem; color: #0369a1; margin-top: 0.25rem; }
    .btn-pdf {
      background: #0284c7; color: #fff; border: none; padding: 0.55rem 1.1rem;
      border-radius: 10px; font-weight: 700; font-size: 0.9rem; cursor: pointer;
      display: inline-flex; align-items: center; gap: 0.4rem;
      box-shadow: 0 3px 8px rgba(2, 132, 199, 0.25);
    }
    .btn-pdf:hover { background: #0369a1; }
    .practice-item {
      background: #ffffff; border: 1px solid #bae6fd; border-radius: 12px;
      padding: 1rem 1.25rem; margin-bottom: 0.9rem;
    }
    .practice-q { font-size: 1.08rem; font-weight: 700; color: #0f172a; margin-bottom: 0.7rem; }
    .practice-diff {
      display: inline-block; font-size: 0.72rem; font-weight: 800; text-transform: uppercase;
      padding: 0.15rem 0.55rem; border-radius: 999px; margin-left: 0.4rem;
      background: #e0f2fe; color: #0369a1;
    }
    .practice-options { display: flex; gap: 0.6rem; flex-wrap: wrap; }
    .practice-opt {
      background: #f8fafc; color: #1e293b; border: 1.5px solid #cbd5e1;
      padding: 0.55rem 1.1rem; border-radius: 10px; font-size: 1rem; font-weight: 600;
      cursor: pointer; transition: all 0.15s ease;
    }
    .practice-opt:hover { border-color: #0284c7; background: #f0f9ff; }
    .practice-opt.selected {
      background: #4f46e5; color: #ffffff; border-color: #3730a3;
      box-shadow: 0 2px 6px rgba(79, 70, 229, 0.3);
    }
  `;
  document.head.appendChild(extraStyle);

  // Open a clean printable PDF worksheet with student's answers + HIDDEN teacher verification code
  function downloadPracticePDF(dayObj, di, items) {
    const win = window.open("", "_blank");
    if (!win) {
      alert("Please allow pop-ups in your browser to download the PDF worksheet.");
      return;
    }

    let earned = 0;
    let possible = 0;
    const detail = [];

    const questionsHtml = items.map((p, pi) => {
      const pts = getPoints(p.level);
      possible += pts;
      const key = `${activeWeek}-${di}-${pi}`;
      const chosen = studentAnswers[key];
      const isAnswered = chosen !== undefined;
      if (isAnswered && chosen === p.answer) earned += pts;
      detail.push(`Q${pi + 1}:${isAnswered ? String.fromCharCode(65 + chosen) : "-"}(${pts}pt)`);

      return `
        <div class="q-block">
          <div class="q-text">
            <strong>${pi + 1}.</strong> ${p.question}
            <span class="lvl">[${p.level || "Warm-up"} • ${pts} ${pts === 1 ? "pt" : "pts"}]</span>
          </div>
          <div class="choices">
            ${p.options.map((opt, oi) => {
              const mark = oi === chosen ? "☑" : "☐";
              const cls = oi === chosen ? "choice chosen" : "choice";
              return `<span class="${cls}">${mark} ${String.fromCharCode(65 + oi)}) ${opt}</span>`;
            }).join("")}
          </div>
          <div class="work-space">Show your work:</div>
        </div>
      `;
    }).join("");

    // Encoded teacher-only grade code (not readable as a plain score by students)
    const rawPayload = `SCORE=${earned}/${possible}|${detail.join(",")}`;
    const teacherCode = btoa(unescape(encodeURIComponent(rawPayload)));

    win.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>${dayObj.topic} — Formative Assessment</title>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
        <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"><\/script>
        <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"
          onload="renderMathInElement(document.body,{delimiters:[{left:'$',right:'$',display:false}],throwOnError:false});"><\/script>
        <style>
          body { font-family: system-ui, -apple-system, sans-serif; color: #0f172a; max-width: 780px; margin: 0 auto; padding: 24px; }
          .header { border-bottom: 3px solid #0284c7; padding-bottom: 12px; margin-bottom: 18px; }
          .meta { display: flex; justify-content: space-between; margin-top: 12px; font-size: 0.95rem; }
          .line { display: inline-block; border-bottom: 1px solid #334155; width: 200px; }
          .q-block { border: 1px solid #cbd5e1; border-radius: 10px; padding: 14px 16px; margin-bottom: 16px; page-break-inside: avoid; }
          .q-text { font-size: 1.05rem; margin-bottom: 8px; }
          .lvl { font-size: 0.8rem; color: #475569; margin-left: 6px; }
          .choices { display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 10px; font-size: 0.98rem; }
          .choice.chosen { font-weight: 800; color: #3730a3; }
          .work-space { border-top: 1px dashed #94a3b8; margin-top: 8px; padding-top: 6px; height: 68px; font-size: 0.8rem; color: #64748b; }
          .teacher-box { margin-top: 20px; padding: 10px 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 0.72rem; color: #64748b; word-break: break-all; }
          .print-bar { text-align: right; margin-bottom: 16px; }
          .print-btn { background: #0284c7; color: #fff; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 700; cursor: pointer; }
          @media print { .print-bar { display: none; } }
        </style>
      </head>
      <body>
        <div class="print-bar">
          <button class="print-btn" onclick="window.print()">🖨️ Print / Save as PDF</button>
        </div>
        <div class="header">
          <div style="font-size:0.85rem;color:#0284c7;font-weight:700;text-transform:uppercase;">${data.course} • Formative Practice</div>
          <h1 style="margin:4px 0;">${dayObj.topic}</h1>
          <div style="font-size:0.9rem;color:#475569;">Save this page as a PDF and email it to <strong>${TEACHER_EMAIL}</strong> for grading.</div>
          <div class="meta">
            <span>Student Name: <span class="line"></span></span>
            <span>Date: <span class="line" style="width:140px;"></span></span>
          </div>
        </div>
        ${questionsHtml}
        <div class="teacher-box">
          <strong>Submission Ref (For Teacher Use Only):</strong><br>${teacherCode}
        </div>
      </body>
      </html>
    `);
    win.document.close();
  }

  const tabs = [
    { id: "learn", label: "📘 1. Daily Lessons" },
    { id: "lab", label: "🧪 2. Interactive Lab" },
    { id: "vocab", label: "🗣️ 3. Vocabulary" },
    { id: "quiz", label: "✅ 4. Weekly Quiz" }
  ];

  let activeTab = "learn";
  let activeWeek = 0;
  let speechRate = 1.0;
  let activeTtsBtn = null;
  const hasWeeks = Array.isArray(data.weeks) && data.weeks.length > 0;
  const progressKey = data.storageKey || "default_lesson_progress";

  function stopSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    if (activeTtsBtn) {
      activeTtsBtn.classList.remove("speaking");
      activeTtsBtn.innerHTML = "🔊 Listen";
      activeTtsBtn = null;
    }
  }

  function speakText(text, btn) {
    if (!("speechSynthesis" in window)) {
      alert("Sorry, your browser does not support Text-to-Speech.");
      return;
    }
    if (activeTtsBtn === btn) { stopSpeech(); return; }
    stopSpeech();

    const clean = text
      .replace(/<[^>]*>/g, " ")
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "$1 over $2")
      .replace(/\\ge/g, "greater than or equal to")
      .replace(/\\le/g, "less than or equal to")
      .replace(/\\times/g, "times")
      .replace(/\\div/g, "divided by")
      .replace(/\\rightarrow/g, "gives")
      .replace(/\\ne/g, "is not equal to")
      .replace(/\$/g, "")
      .replace(/\s+/g, " ")
      .trim();

    const utter = new SpeechSynthesisUtterance(clean);
    utter.rate = speechRate;
    utter.lang = "en-CA";
    btn.classList.add("speaking");
    btn.innerHTML = "⏹ Stop";
    activeTtsBtn = btn;
    utter.onend = () => stopSpeech();
    utter.onerror = () => stopSpeech();
    window.speechSynthesis.speak(utter);
  }

  function render() {
    stopSpeech();
    const saved = localStorage.getItem(progressKey);
    const app = document.getElementById("app");
    app.innerHTML = `
      <header class="app-header">
        <div class="header-inner">
          <div>
            <span class="badge">${data.course}</span>
            <h1>${data.title}</h1>
          </div>
          <div class="tts-global-bar">
            <span>🔊 Reader Speed:</span>
            <select id="ttsRate">
              <option value="0.85" ${speechRate === 0.85 ? "selected" : ""}>0.85× Slow</option>
              <option value="1" ${speechRate === 1 ? "selected" : ""}>1.0× Normal</option>
              <option value="1.2" ${speechRate === 1.2 ? "selected" : ""}>1.2× Fast</option>
            </select>
            <button class="btn-secondary" id="globalStopBtn" style="padding:0.2rem 0.55rem;font-size:0.78rem;">Stop Audio</button>
          </div>
        </div>
      </header>

      <div class="progress-wrap">
        <span>Quiz Mastery:</span>
        <div class="progress-track"><div class="progress-fill" id="progressFill"></div></div>
        <span id="status-text">${saved || "Not started"}</span>
      </div>

      <main class="container">
        <div class="tabs">
          ${tabs.map(t => `
            <button class="tab-btn ${activeTab === t.id ? "active" : ""}" data-tab="${t.id}">
              ${t.label}
            </button>
          `).join("")}
        </div>
        <div id="content"></div>
      </main>
    `;

    document.getElementById("ttsRate").addEventListener("change", (e) => { speechRate = Number(e.target.value); });
    document.getElementById("globalStopBtn").addEventListener("click", stopSpeech);

    if (saved && saved.includes("/")) {
      const [s, t] = saved.split("/").map(Number);
      document.getElementById("progressFill").style.width = `${Math.round((s / t) * 100)}%`;
    }

    document.querySelectorAll(".tab-btn[data-tab]").forEach(btn => {
      btn.addEventListener("click", () => { activeTab = btn.dataset.tab; render(); });
    });

    const content = document.getElementById("content");
    if (activeTab === "learn") renderLearn(content);
    if (activeTab === "lab") renderLab(content);
    if (activeTab === "vocab") renderVocab(content);
    if (activeTab === "quiz") renderQuiz(content);
    renderMath(content);
  }

  function weekSelectorHTML() {
    if (!hasWeeks) return "";
    return `
      <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:1.1rem;">
        ${data.weeks.map((w, wi) => `
          <button class="${wi === activeWeek ? "btn-action" : "btn-secondary"}" data-week="${wi}" style="margin:0;">
            ${w.label}
          </button>
        `).join("")}
      </div>
    `;
  }

  function bindWeekSelector(el) {
    el.querySelectorAll("[data-week]").forEach(btn => {
      btn.addEventListener("click", () => { activeWeek = Number(btn.dataset.week); render(); });
    });
  }

  function getDayPractices(d) {
    if (Array.isArray(d.practices) && d.practices.length > 0) return d.practices;
    if (d.practice) return [d.practice];
    return [];
  }

  function renderLearn(el) {
    if (!hasWeeks) return;
    const week = data.weeks[activeWeek];
    el.innerHTML = `
      ${weekSelectorHTML()}
      <div class="card" style="background:#eef2ff;border-color:#c7d2fe;">
        <h2 style="margin:0 0 0.25rem;color:#312e81;">${week.title}</h2>
        <p style="margin:0;color:#4338ca;font-size:0.95rem;">${week.goal}</p>
      </div>
      ${week.days.map((d, di) => {
        const items = getDayPractices(d);
        return `
        <section class="card">
          <div class="card-header">
            <div>
              <span class="day-tag">${d.day}</span>
              <h2>${d.topic}</h2>
            </div>
            <button class="btn-tts" data-day-tts="${di}">🔊 Listen</button>
          </div>

          <p>${d.explanation}</p>

          ${d.keyRule ? `<div class="key-rule"><strong>💡 Key Rule:</strong> ${d.keyRule}</div>` : ""}

          ${d.visual ? `
            <div class="visual-3d-wrap">
              <div style="font-size:0.78rem;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:0.6rem;">🧊 3D Visual Model</div>
              ${d.visual}
              ${d.visualCaption ? `<p style="margin:0.65rem 0 0;font-size:0.9rem;color:#334155;">${d.visualCaption}</p>` : ""}
            </div>
          ` : ""}

          ${(d.examples || []).map((ex, ei) => `
            <div class="example-box">
              <div class="example-title">
                <span>✏️ Example ${ei + 1}: ${ex.prompt}</span>
              </div>
              <div class="eq-stage" id="stage-${di}-${ei}">
                <div class="eq-current-line">${ex.equation}</div>
              </div>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;justify-content:center;">
                <button class="btn-action" id="next-${di}-${ei}">Show Next Step →</button>
                <button class="btn-secondary" id="reset-${di}-${ei}">Reset</button>
              </div>
            </div>
          `).join("")}

          ${items.length ? `
            <div class="practice-panel">
              <div class="practice-header">
                <div>
                  <h3>📝 Daily Practice — Formative Assessment (${items.length} Questions)</h3>
                  <div class="practice-note">Select an answer for each question. Results are hidden and graded by your teacher after you submit.</div>
                </div>
                <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                  <button class="btn-pdf" data-pdf-di="${di}">📄 Download Practice Sheet (PDF)</button>
                  <button class="btn-pdf" style="background:#4f46e5;" data-email-di="${di}">📧 Email to Teacher</button>
                </div>
              </div>
              ${items.map((p, pi) => {
                const key = `${activeWeek}-${di}-${pi}`;
                const chosen = studentAnswers[key];
                const pts = getPoints(p.level);
                return `
                  <div class="practice-item">
                    <div class="practice-q">
                      ${pi + 1}. ${p.question}
                      <span class="practice-diff">${p.level || "Warm-up"} • ${pts} ${pts === 1 ? "pt" : "pts"}</span>
                    </div>
                    <div class="practice-options">
                      ${p.options.map((opt, oi) => `
                        <button class="practice-opt ${chosen === oi ? "selected" : ""}" data-di="${di}" data-pi="${pi}" data-oi="${oi}">${opt}</button>
                      `).join("")}
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          ` : ""}
        </section>`;
      }).join("")}
    `;

    bindWeekSelector(el);

    el.querySelectorAll("[data-pdf-di]").forEach(btn => {
      btn.addEventListener("click", () => {
        const di = Number(btn.dataset.pdfDi);
        downloadPracticePDF(week.days[di], di, getDayPractices(week.days[di]));
      });
    });

    el.querySelectorAll("[data-email-di]").forEach(btn => {
      btn.addEventListener("click", () => {
        const di = Number(btn.dataset.emailDi);
        const dayObj = week.days[di];
        const items = getDayPractices(dayObj);
        let earned = 0, possible = 0;
        const lines = [];
        const detail = [];

        items.forEach((p, pi) => {
          const pts = getPoints(p.level);
          possible += pts;
          const chosen = studentAnswers[`${activeWeek}-${di}-${pi}`];
          const isAnswered = chosen !== undefined;
          if (isAnswered && chosen === p.answer) earned += pts;
          const letter = isAnswered ? String.fromCharCode(65 + chosen) : "Not answered";
          lines.push(`Q${pi + 1} (${p.level || "Warm-up"}): ${letter}`);
          detail.push(`Q${pi + 1}:${isAnswered ? String.fromCharCode(65 + chosen) : "-"}(${pts}pt)`);
        });

        const teacherCode = btoa(unescape(encodeURIComponent(`SCORE=${earned}/${possible}|${detail.join(",")}`)));
        const subject = encodeURIComponent(`${data.course} - ${dayObj.topic} (Formative Practice)`);
        const body = encodeURIComponent(
          `Student Name: \n\n` +
          `Selected Answers:\n${lines.join("\n")}\n\n` +
          `Please remember to attach your saved PDF worksheet before sending.\n\n` +
          `Submission Ref (Teacher Use Only):\n${teacherCode}`
        );
        window.location.href = `mailto:${TEACHER_EMAIL}?subject=${subject}&body=${body}`;
      });
    });

    el.querySelectorAll("[data-day-tts]").forEach(btn => {
      btn.addEventListener("click", () => {
        const d = week.days[Number(btn.dataset.dayTts)];
        speakText(`${d.topic}. ${d.explanation}. ${d.keyRule || ""}`, btn);
      });
    });

    week.days.forEach((d, di) => {
      (d.examples || []).forEach((ex, ei) => {
        let shown = 0;
        const stage = document.getElementById(`stage-${di}-${ei}`);
        const nextBtn = document.getElementById(`next-${di}-${ei}`);
        const resetBtn = document.getElementById(`reset-${di}-${ei}`);

        nextBtn.addEventListener("click", () => {
          if (shown < ex.steps.length) {
            const prevCurrent = stage.querySelector(".eq-current-line");
            if (prevCurrent) {
              prevCurrent.classList.remove("eq-current-line");
              prevCurrent.classList.add("eq-history-line");
            }
            const nextLine = document.createElement("div");
            nextLine.className = "eq-current-line";
            nextLine.innerHTML = ex.steps[shown];
            stage.appendChild(nextLine);
            renderMath(nextLine);
            shown++;
            if (shown === ex.steps.length) {
              nextBtn.textContent = "✓ Solved";
              nextBtn.disabled = true;
            }
          }
        });

        resetBtn.addEventListener("click", () => {
          shown = 0;
          stage.innerHTML = `<div class="eq-current-line">${ex.equation}</div>`;
          renderMath(stage);
          nextBtn.textContent = "Show Next Step →";
          nextBtn.disabled = false;
        });
      });
    });

    // Save selected answer neutrally — NEVER reveal right or wrong to student
    el.querySelectorAll(".practice-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        const di = Number(btn.dataset.di);
        const pi = Number(btn.dataset.pi);
        const oi = Number(btn.dataset.oi);
        studentAnswers[`${activeWeek}-${di}-${pi}`] = oi;

        const siblingBtns = btn.parentElement.querySelectorAll(".practice-opt");
        siblingBtns.forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
      });
    });
  }

  function renderVocab(el) {
    el.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h2>Key Vocabulary</h2>
          <p style="margin:0;font-size:0.9rem;color:#64748b;">Click Listen on any card to hear the term and definition read aloud.</p>
        </div>
        <div class="vocab-grid">
          ${data.vocabulary.map((v, vi) => `
            <div class="vocab-card">
              <div>
                <strong style="font-size:1.05rem;color:#1e293b;">${v.term}</strong>
                <p style="margin:0.35rem 0 0;font-size:0.9rem;color:#475569;">${v.definition}</p>
                ${v.example ? `<p style="margin:0.4rem 0 0;font-size:0.82rem;color:#4f46e5;"><em>Example: ${v.example}</em></p>` : ""}
              </div>
              <button class="btn-tts" style="align-self:flex-start;" data-vocab-idx="${vi}">🔊 Listen</button>
            </div>
          `).join("")}
        </div>
      </div>
    `;
    el.querySelectorAll(".btn-tts").forEach(btn => {
      btn.addEventListener("click", () => {
        const v = data.vocabulary[Number(btn.dataset.vocabIdx)];
        speakText(`${v.term}. ${v.definition}`, btn);
      });
    });
  }

  function renderLab(el) {
    if (typeof window.renderStageLab === "function") {
      el.innerHTML = `<div class="card">${window.renderStageLab()}</div>`;
      if (typeof window.initSectionLab === "function") window.initSectionLab();
    } else {
      el.innerHTML = `<div class="card"><p>Interactive lab coming soon.</p></div>`;
    }
  }

  function renderQuiz(el) {
    const questions = hasWeeks ? (data.weeks[activeWeek].quiz || []) : (data.quiz || []);
    let score = 0;
    let answered = 0;

    el.innerHTML = `
      ${weekSelectorHTML()}
      ${questions.map((q, qi) => `
        <div class="card" id="q-${qi}">
          <div class="card-header">
            <h2 style="font-size:1.1rem;">Q${qi + 1}. ${q.question}</h2>
            <div style="display:flex;gap:0.4rem;">
              ${q.hint ? `<button class="btn-secondary" data-hint-qi="${qi}" style="padding:0.3rem 0.65rem;font-size:0.8rem;">💡 Hint</button>` : ""}
              <button class="btn-tts" data-q-tts="${qi}">🔊 Listen</button>
            </div>
          </div>
          ${q.hint ? `<div class="hint-box" id="hint-${qi}"><strong>Hint:</strong> ${q.hint}</div>` : ""}
          ${q.options.map((opt, oi) => `
            <button class="quiz-option" data-qi="${qi}" data-oi="${oi}">${opt}</button>
          `).join("")}
          <p class="feedback" id="fb-${qi}"></p>
        </div>
      `).join("")}
    `;

    bindWeekSelector(el);

    el.querySelectorAll("[data-hint-qi]").forEach(btn => {
      btn.addEventListener("click", () => {
        const h = document.getElementById(`hint-${btn.dataset.hintQi}`);
        h.style.display = h.style.display === "block" ? "none" : "block";
      });
    });

    el.querySelectorAll("[data-q-tts]").forEach(btn => {
      btn.addEventListener("click", () => {
        const q = questions[Number(btn.dataset.qTts)];
        speakText(`Question: ${q.question}. Options are: ${q.options.join(", ")}`, btn);
      });
    });

    el.querySelectorAll(".quiz-option").forEach(btn => {
      btn.addEventListener("click", () => {
        const qi = Number(btn.dataset.qi);
        const oi = Number(btn.dataset.oi);
        const q = questions[qi];
        const card = document.getElementById(`q-${qi}`);
        if (card.dataset.done) return;
        card.dataset.done = "true";
        answered++;

        const fb = document.getElementById(`fb-${qi}`);
        if (oi === q.answer) {
          btn.classList.add("correct");
          fb.style.color = "#059669";
          fb.innerHTML = "✅ Correct! " + (q.explanation || "");
          score++;
        } else {
          btn.classList.add("wrong");
          card.querySelector(`[data-oi="${q.answer}"]`).classList.add("correct");
          fb.style.color = "#dc2626";
          fb.innerHTML = `❌ Not quite. ${q.explanation || ""}`;
        }
        renderMath(fb);

        if (answered === questions.length) {
          const text = `${score}/${questions.length}`;
          localStorage.setItem(progressKey, text);
          document.getElementById("status-text").textContent = text;
          document.getElementById("progressFill").style.width = `${Math.round((score / questions.length) * 100)}%`;
        }
      });
    });
  }

  render();
})();
