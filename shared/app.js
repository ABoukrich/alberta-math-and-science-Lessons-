// Shared Modern Lesson Engine with Built-In Text-to-Speech Reader + KaTeX Math Rendering
(function () {
  const data = window.LESSON_DATA;
  if (!data) {
    document.body.innerHTML = "<p style='padding:2rem;font-family:sans-serif;'>Error: data.js not found.</p>";
    return;
  }

  document.title = data.title;

  // --- Load KaTeX for real textbook math symbols ---
  function loadKaTeX(callback) {
    if (window.renderMathInElement) {
      callback();
      return;
    }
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

  const tabs = [
    { id: "learn", label: "📘 1. Learn & Examples" },
    { id: "lab", label: "🧪 2. Interactive Lab" },
    { id: "vocab", label: "🗣️ 3. Vocabulary" },
    { id: "quiz", label: "✅ 4. Practice Quiz" }
  ];

  let activeTab = "learn";
  let speechRate = 1.0;
  let activeTtsBtn = null;
  const progressKey = data.storageKey || "default_lesson_progress";

  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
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
    if (activeTtsBtn === btn) {
      stopSpeech();
      return;
    }
    stopSpeech();

    // Clean LaTeX symbols for smoother speech reading
    const clean = text
      .replace(/<[^>]*>/g, " ")
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "$1 over $2")
      .replace(/\\ge/g, "greater than or equal to")
      .replace(/\\le/g, "less than or equal to")
      .replace(/\\times/g, "times")
      .replace(/\\div/g, "divided by")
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

    document.getElementById("ttsRate").addEventListener("change", (e) => {
      speechRate = Number(e.target.value);
    });
    document.getElementById("globalStopBtn").addEventListener("click", stopSpeech);

    if (saved && saved.includes("/")) {
      const [s, t] = saved.split("/").map(Number);
      document.getElementById("progressFill").style.width = `${Math.round((s / t) * 100)}%`;
    }

    document.querySelectorAll(".tab-btn[data-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        render();
      });
    });

    const content = document.getElementById("content");
    if (activeTab === "learn") renderLearn(content);
    if (activeTab === "lab") renderLab(content);
    if (activeTab === "vocab") renderVocab(content);
    if (activeTab === "quiz") renderQuiz(content);

    renderMath(content);
  }

  function renderLearn(el) {
    el.innerHTML = data.sections.map((s, si) => `
      <section class="card">
        <div class="card-header">
          <div>
            ${s.days ? `<span class="day-tag">${s.days}</span>` : ""}
            <h2>${s.heading}</h2>
          </div>
          <button class="btn-tts" data-tts-idx="${si}">🔊 Listen</button>
        </div>

        <p>${s.body}</p>

        ${s.keyRule ? `<div class="key-rule"><strong>💡 Key Rule:</strong> ${s.keyRule}</div>` : ""}

        ${s.example ? `
          <div class="example-box">
            <div class="example-title">
              <span>✏️ Worked Example: ${s.example.prompt}</span>
              <span class="math-eq">${s.example.equation}</span>
            </div>
            <ul class="step-list" id="steps-${si}"></ul>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.5rem;">
              <button class="btn-action" id="next-step-${si}">Show Next Step →</button>
              <button class="btn-secondary" id="reset-step-${si}">Reset</button>
            </div>
          </div>
        ` : ""}
      </section>
    `).join("");

    el.querySelectorAll(".btn-tts").forEach(btn => {
      btn.addEventListener("click", () => {
        const s = data.sections[Number(btn.dataset.ttsIdx)];
        const fullText = `${s.heading}. ${s.body} ${s.keyRule ? "Key Rule: " + s.keyRule : ""}`;
        speakText(fullText, btn);
      });
    });

    data.sections.forEach((s, si) => {
      if (!s.example) return;
      let shown = 0;
      const list = document.getElementById(`steps-${si}`);
      const nextBtn = document.getElementById(`next-step-${si}`);
      const resetBtn = document.getElementById(`reset-step-${si}`);

      nextBtn.addEventListener("click", () => {
        if (shown < s.example.steps.length) {
          const li = document.createElement("li");
          li.className = "step-item";
          li.innerHTML = `<strong>Step ${shown + 1}:</strong> ${s.example.steps[shown]}`;
          list.appendChild(li);
          renderMath(li);
          shown++;
          if (shown === s.example.steps.length) {
            nextBtn.textContent = "✓ All Steps Shown";
            nextBtn.disabled = true;
          }
        }
      });

      resetBtn.addEventListener("click", () => {
        shown = 0;
        list.innerHTML = "";
        nextBtn.textContent = "Show Next Step →";
        nextBtn.disabled = false;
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
    let score = 0;
    let answered = 0;
    el.innerHTML = data.quiz.map((q, qi) => `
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
    `).join("");

    el.querySelectorAll("[data-hint-qi]").forEach(btn => {
      btn.addEventListener("click", () => {
        const h = document.getElementById(`hint-${btn.dataset.hintQi}`);
        h.style.display = h.style.display === "block" ? "none" : "block";
      });
    });

    el.querySelectorAll("[data-q-tts]").forEach(btn => {
      btn.addEventListener("click", () => {
        const q = data.quiz[Number(btn.dataset.qTts)];
        speakText(`Question: ${q.question}. Options are: ${q.options.join(", ")}`, btn);
      });
    });

    el.querySelectorAll(".quiz-option").forEach(btn => {
      btn.addEventListener("click", () => {
        const qi = Number(btn.dataset.qi);
        const oi = Number(btn.dataset.oi);
        const q = data.quiz[qi];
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

        if (answered === data.quiz.length) {
          const text = `${score}/${data.quiz.length}`;
          localStorage.setItem(progressKey, text);
          document.getElementById("status-text").textContent = text;
          document.getElementById("progressFill").style.width = `${Math.round((score / data.quiz.length) * 100)}%`;
        }
      });
    });
  }

  render();
})();
