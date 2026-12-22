// Shared Week-by-Week Digital Textbook Engine (TTS without dates + KaTeX + 3D Visuals + Visual Red-Bar Equation Stepper)
(function () {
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

  // Inject CSS for 3D pictorial models & equation stage
  const extraStyle = document.createElement("style");
  extraStyle.textContent = `
    .eq-stage {
      background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
      border: 2px solid #c7d2fe;
      border-radius: 14px;
      padding: 1.15rem 1.25rem;
      margin: 0.75rem 0;
      text-align: center;
      font-size: 1.45rem;
      min-height: 76px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.45rem;
      box-shadow: inset 0 2px 6px rgba(15, 23, 42, 0.04);
    }
    .eq-history-line {
      font-size: 1.15rem;
      color: #64748b;
      opacity: 0.85;
    }
    .eq-current-line {
      font-size: 1.55rem;
      font-weight: 700;
      color: #1e1b4b;
      animation: fadeSlide 0.25s ease;
    }
    .visual-3d-wrap {
      background: radial-gradient(circle at 50% 25%, #ffffff 0%, #e2e8f0 100%);
      border: 1px solid #cbd5e1;
      border-radius: 16px;
      padding: 1.25rem 1rem;
      margin: 1rem 0;
      text-align: center;
      box-shadow: 0 10px 25px -10px rgba(15, 23, 42, 0.18), inset 0 1px 0 rgba(255,255,255,0.9);
      perspective: 700px;
    }
    .cancel-red {
      position: relative;
      display: inline-block;
      color: #1e293b;
      padding: 0 2px;
    }
    .cancel-red::after {
      content: "";
      position: absolute;
      left: -3px;
      right: -3px;
      top: 50%;
      height: 3.5px;
      background: #ef4444;
      border-radius: 2px;
      transform: rotate(-18deg);
      box-shadow: 0 1px 2px rgba(239, 68, 68, 0.35);
    }
    .op-red {
      color: #dc2626;
      font-weight: 800;
    }
  `;
  document.head.appendChild(extraStyle);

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

  function renderLearn(el) {
    if (!hasWeeks) return;
    const week = data.weeks[activeWeek];
    el.innerHTML = `
      ${weekSelectorHTML()}
      <div class="card" style="background:#eef2ff;border-color:#c7d2fe;">
        <h2 style="margin:0 0 0.25rem;color:#312e81;">${week.title}</h2>
        <p style="margin:0;color:#4338ca;font-size:0.95rem;">${week.goal}</p>
      </div>
      ${week.days.map((d, di) => `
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

          ${d.practice ? `
            <div class="example-box" style="background:#ecfdf5;border-color:#a7f3d0;margin-top:1rem;">
              <div style="font-weight:800;color:#065f46;margin-bottom:0.4rem;">🎯 Quick Daily Practice: ${d.practice.question}</div>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                ${d.practice.options.map((opt, oi) => `
                  <button class="btn-secondary daily-opt" data-di="${di}" data-oi="${oi}" style="margin:0;">${opt}</button>
                `).join("")}
              </div>
              <div class="feedback" id="daily-fb-${di}"></div>
            </div>
          ` : ""}
        </section>
      `).join("")}
    `;

    bindWeekSelector(el);

    // TTS reads topic, explanation, and keyRule — NEVER the date
    el.querySelectorAll("[data-day-tts]").forEach(btn => {
      btn.addEventListener("click", () => {
        const d = week.days[Number(btn.dataset.dayTts)];
        speakText(`${d.topic}. ${d.explanation}. ${d.keyRule || ""}`, btn);
      });
    });

    // Visual Equation Stepper: transforms right on the original equation with red bars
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

    el.querySelectorAll(".daily-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        const di = Number(btn.dataset.di);
        const oi = Number(btn.dataset.oi);
        const p = week.days[di].practice;
        const fb = document.getElementById(`daily-fb-${di}`);
        if (oi === p.answer) {
          btn.style.background = "#10b981";
          btn.style.color = "#fff";
          fb.style.color = "#065f46";
          fb.innerHTML = "✅ Correct! " + (p.explanation || "");
        } else {
          btn.style.background = "#ef4444";
          btn.style.color = "#fff";
          fb.style.color = "#991b1b";
          fb.innerHTML = "❌ Try again! Hint: " + (p.hint || "");
        }
        renderMath(fb);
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
