// Shared Lesson Engine (Works for both Math and Science)
(function () {
  const data = window.LESSON_DATA;
  if (!data) {
    document.body.innerHTML = "<p style='padding:2rem;'>Error: data.js not found.</p>";
    return;
  }

  document.title = data.title;

  const tabs = [
    { id: "learn", label: "1. Learn" },
    { id: "vocab", label: "2. Vocabulary" },
    { id: "lab", label: "3. Interactive Lab" },
    { id: "quiz", label: "4. Practice Quiz" }
  ];

  let activeTab = "learn";
  const progressKey = data.storageKey || "default_lesson_progress";

  function render() {
    const app = document.getElementById("app");
    app.innerHTML = `
      <header class="app-header">
        <div>
          <span class="badge">${data.course}</span>
          <h1>${data.title}</h1>
        </div>
        <div id="status-text" style="font-size:0.85rem;color:#64748b;">
          Saved progress: ${localStorage.getItem(progressKey) || "In Progress"}
        </div>
      </header>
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

    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        render();
      });
    });

    const content = document.getElementById("content");
    if (activeTab === "learn") renderLearn(content);
    if (activeTab === "vocab") renderVocab(content);
    if (activeTab === "lab") renderLab(content);
    if (activeTab === "quiz") renderQuiz(content);
  }

  function renderLearn(el) {
    el.innerHTML = data.sections.map(s => `
      <div class="card">
        <h2>${s.heading}</h2>
        <p>${s.body}</p>
      </div>
    `).join("");
  }

  function renderVocab(el) {
    el.innerHTML = `<div class="card"><h2>Key Terms</h2>` +
      data.vocabulary.map(v => `
        <p><strong>${v.term}:</strong> ${v.definition}</p>
      `).join("") + `</div>`;
  }

  function renderLab(el) {
    if (typeof window.renderStageLab === "function") {
      el.innerHTML = `<div class="card">${window.renderStageLab()}</div>`;
      if (typeof window.initSectionLab === "function") window.initSectionLab();
    } else {
      el.innerHTML = `
        <div class="card lab-box">
          <h3>Interactive Lab</h3>
          <p>Add a <code>labs.js</code> file in this lesson folder to plug in a custom Science simulator or Math widget.</p>
        </div>`;
    }
  }

  function renderQuiz(el) {
    let score = 0;
    let answered = 0;
    el.innerHTML = data.quiz.map((q, qi) => `
      <div class="card" id="q-${qi}">
        <h3>Q${qi + 1}. ${q.question}</h3>
        ${q.options.map((opt, oi) => `
          <button class="quiz-option" data-qi="${qi}" data-oi="${oi}">${opt}</button>
        `).join("")}
        <p class="feedback" id="fb-${qi}" style="margin-top:0.5rem;font-size:0.9rem;"></p>
      </div>
    `).join("");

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
          fb.textContent = "Correct! " + (q.explanation || "");
          score++;
        } else {
          btn.classList.add("wrong");
          fb.textContent = `Not quite. The correct answer is: ${q.options[q.answer]}`;
        }

        if (answered === data.quiz.length) {
          localStorage.setItem(progressKey, `${score}/${data.quiz.length}`);
          document.getElementById("status-text").textContent = `Saved progress: ${score}/${data.quiz.length}`;
        }
      });
    });
  }

  render();
})();