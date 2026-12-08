/* ReWe Master-Quiz — 8-Formate-Chaos-Engine (v1.0) */
(function () {
  const STORAGE_KEY = "rewe_master_quiz_v1";

  const TYPE_LABELS = {
    twin_matrix: "Zwillingsmatrix",
    negative_trap: "Negativ-Falle",
    all_quantor: "All-Quantor-Falle",
    weil_trap: "„Weil“-Kausalfalle",
    grid_matrix: "Antwort-Raster",
    order_chain: "Prozess-Reihenfolge",
    multi_select: "Mehrfachauswahl",
    text_minefield: "Text-Minenfeld"
  };

  const TWIN_OPTIONS = [
    "Nur Aussage I ist korrekt (Aussage II ist falsch).",
    "Nur Aussage II ist korrekt (Aussage I ist falsch).",
    "Beide Aussagen (I und II) sind korrekt.",
    "Keine der beiden Aussagen (weder I noch II) ist korrekt."
  ];

  const WEIL_OPTIONS = [
    "Beide Aussagen sind richtig UND die „weil“-Verknüpfung stimmt.",
    "Beide Aussagen sind richtig, ABER die „weil“-Verknüpfung ist FALSCH.",
    "Aussage 1 ist richtig, Aussage 2 ist FALSCH.",
    "Aussage 1 ist FALSCH, Aussage 2 ist richtig.",
    "Beide Aussagen (1 und 2) sind FALSCH."
  ];

  const LETTERS = ["A", "B", "C", "D", "E", "F"];

  function loadStore() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }

  function saveStore(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function initTheme() {
    const saved = localStorage.getItem("rewe_quiz_theme") || "dark";
    document.documentElement.setAttribute("data-theme", saved);
    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.textContent = saved === "dark" ? "☀️ Hell" : "🌙 Dunkel";
      btn.onclick = () => {
        const cur = document.documentElement.getAttribute("data-theme");
        const next = cur === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("rewe_quiz_theme", next);
        btn.textContent = next === "dark" ? "☀️ Hell" : "🌙 Dunkel";
      };
    }
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function computeStressSeconds(q, mode) {
    if (mode === "off") return 0;
    let chars = (q.prompt || "").length + (q.context || "").length;
    if (q.statement1) chars += q.statement1.length + (q.statement2 || "").length;
    if (q.options) chars += q.options.join("").length;
    if (q.rows) chars += q.rows.join("").length + (q.cols || []).join("").length;
    if (q.steps) chars += q.steps.join("").length;
    if (q.segments) chars += q.segments.map(s => s.text).join("").length;

    const typeBonus = {
      twin_matrix: 14,
      negative_trap: 12,
      all_quantor: 12,
      weil_trap: 16,
      grid_matrix: 24,
      order_chain: 22,
      multi_select: 20,
      text_minefield: 18
    }[q.type] || 14;

    const normalSec = Math.round(typeBonus + chars / 22);
    if (mode === "klausur") return Math.max(20, Math.min(95, normalSec));
    // Hardcore Stress
    return Math.max(13, Math.min(62, Math.round(normalSec * 0.65)));
  }

  window.ReWeQuizEngine = {
    TYPE_LABELS,
    loadStore,
    saveStore,
    initTheme,

    mountModule(config) {
      initTheme();
      const { moduleId, moduleTitle, questions } = config;
      const store = loadStore();
      if (!store[moduleId]) {
        store[moduleId] = { answered: {}, wrongIds: [], bestPct: 0 };
        saveStore(store);
      }

      const setupView = document.getElementById("setupView");
      const quizView = document.getElementById("quizView");
      const resultView = document.getElementById("resultView");

      const filterTypeSel = document.getElementById("filterType");
      const orderModeSel = document.getElementById("orderMode");
      const stressModeSel = document.getElementById("stressMode");
      const subsetModeSel = document.getElementById("subsetMode");
      const startBtn = document.getElementById("startQuizBtn");
      const setupMeta = document.getElementById("setupMeta");

      function updateSetupMeta() {
        const st = loadStore()[moduleId] || { answered: {}, wrongIds: [], bestPct: 0 };
        const solvedCount = Object.values(st.answered || {}).filter(Boolean).length;
        const wrongCount = (st.wrongIds || []).length;
        setupMeta.innerHTML =
          `<strong>${questions.length}</strong> Hardcore-Fragen verfügbar · ` +
          `<strong>${solvedCount}</strong> gemeistert · ` +
          `<strong>${wrongCount}</strong> offene Fehler · ` +
          `Bestleistung: <strong>${st.bestPct || 0} %</strong>`;
      }
      updateSetupMeta();

      let queue = [];
      let idx = 0;
      let score = 0;
      let streak = 0;
      let maxStreak = 0;
      let sessionWrong = [];
      let stressMode = "klausur";
      let timerHandle = null;
      let remainingSec = 0;
      let totalSec = 0;
      let locked = false;

      // Active question interaction state
      let selectedSingle = null;
      let selectedMulti = new Set();
      let selectedMatrix = [];
      let currentOrder = [];

      function stopTimer() {
        if (timerHandle) {
          clearInterval(timerHandle);
          timerHandle = null;
        }
      }

      function startTimer(q) {
        stopTimer();
        const wrap = document.getElementById("timerWrap");
        const bar = document.getElementById("timerBar");
        const label = document.getElementById("timerLabel");
        totalSec = computeStressSeconds(q, stressMode);
        if (!totalSec) {
          wrap.classList.remove("active");
          return;
        }
        remainingSec = totalSec;
        wrap.classList.add("active");
        const renderBar = () => {
          const pct = Math.max(0, (remainingSec / totalSec) * 100);
          bar.style.width = pct + "%";
          bar.classList.remove("warn", "danger");
          if (pct <= 25) bar.classList.add("danger");
          else if (pct <= 50) bar.classList.add("warn");
          label.textContent = `${remainingSec}s verbleibend (${stressMode === "hardcore" ? "HARDCORE-STRESS" : "KLAUSUR-TAKT"})`;
        };
        renderBar();
        timerHandle = setInterval(() => {
          remainingSec -= 1;
          renderBar();
          if (remainingSec <= 0) {
            stopTimer();
            if (!locked) evaluateCurrent(true);
          }
        }, 1000);
      }

      function renderQuestion() {
        locked = false;
        selectedSingle = null;
        selectedMulti = new Set();
        const q = queue[idx];

        document.getElementById("qCounter").textContent = `Frage ${idx + 1} / ${queue.length}`;
        document.getElementById("qScore").textContent = `Treffer: ${score} · Serie: ${streak}`;
        document.getElementById("progressFill").style.width = `${((idx) / queue.length) * 100}%`;

        const badges = document.getElementById("qBadges");
        badges.innerHTML =
          `<span class="badge badge-type">${TYPE_LABELS[q.type] || q.type}</span>` +
          `<span class="badge badge-hardcore">${q.difficulty || "HARDCORE"}</span>` +
          `<span class="badge badge-topic">${q.topic}</span>` +
          `<span class="badge badge-meta">#${q.id}</span>`;

        document.getElementById("qPrompt").innerHTML = q.prompt;
        const ctxEl = document.getElementById("qContext");
        if (q.context) {
          ctxEl.innerHTML = q.context;
          ctxEl.classList.remove("hidden");
        } else {
          ctxEl.classList.add("hidden");
        }

        const fb = document.getElementById("feedbackBox");
        fb.classList.remove("show", "is-correct", "is-wrong");
        const submitBtn = document.getElementById("submitBtn");
        const nextBtn = document.getElementById("nextBtn");
        submitBtn.classList.remove("hidden");
        submitBtn.disabled = false;
        nextBtn.classList.add("hidden");

        const body = document.getElementById("qInteractive");
        body.innerHTML = "";

        if (q.type === "twin_matrix") {
          body.innerHTML = `
            <div class="dual-box">
              <div class="statement-card">
                <div class="statement-label">Aussage I</div>
                <div>${q.statement1}</div>
              </div>
              <div class="statement-card">
                <div class="statement-label">Aussage II</div>
                <div>${q.statement2}</div>
              </div>
            </div>
            <div class="options-list" id="optList"></div>`;
          renderSingleChoice(TWIN_OPTIONS);
        } else if (q.type === "weil_trap") {
          body.innerHTML = `
            <div class="dual-box">
              <div class="statement-card">
                <div class="statement-label">Behauptung (Teil 1)</div>
                <div>${q.statement1}</div>
              </div>
              <div class="weil-connector">▼ WEIL ▼</div>
              <div class="statement-card">
                <div class="statement-label">Begründung (Teil 2)</div>
                <div>${q.statement2}</div>
              </div>
            </div>
            <div class="options-list" id="optList"></div>`;
          renderSingleChoice(WEIL_OPTIONS);
        } else if (q.type === "negative_trap" || q.type === "all_quantor") {
          body.innerHTML = `<div class="options-list" id="optList"></div>`;
          renderSingleChoice(q.options);
        } else if (q.type === "multi_select") {
          body.innerHTML =
            `<div class="small-muted" style="margin-bottom:10px;">⚠️ <strong>Mehrfachauswahl (Hardcore):</strong> Markiere ALLE korrekten Aussagen. Keine Teilpunkte!</div>` +
            `<div class="options-list" id="optList"></div>`;
          const list = document.getElementById("optList");
          q.options.forEach((txt, i) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "option-btn";
            btn.dataset.idx = i;
            btn.innerHTML = `<span class="opt-key">${LETTERS[i]}</span><span>${txt}</span>`;
            btn.onclick = () => {
              if (locked) return;
              if (selectedMulti.has(i)) {
                selectedMulti.delete(i);
                btn.classList.remove("selected");
              } else {
                selectedMulti.add(i);
                btn.classList.add("selected");
              }
            };
            list.appendChild(btn);
          });
        } else if (q.type === "grid_matrix") {
          selectedMatrix = q.rows.map(() => null);
          const wrap = document.createElement("div");
          wrap.className = "matrix-table-wrap";
          q.rows.forEach((rowTxt, rIdx) => {
            const row = document.createElement("div");
            row.className = "matrix-row";
            row.id = `mRow_${rIdx}`;
            const title = document.createElement("div");
            title.className = "matrix-item-text";
            title.innerHTML = `${rIdx + 1}. ${rowTxt}`;
            const chips = document.createElement("div");
            chips.className = "matrix-chips";
            q.cols.forEach((colTxt, cIdx) => {
              const chip = document.createElement("button");
              chip.type = "button";
              chip.className = "chip-btn";
              chip.dataset.r = rIdx;
              chip.dataset.c = cIdx;
              chip.textContent = colTxt;
              chip.onclick = () => {
                if (locked) return;
                selectedMatrix[rIdx] = cIdx;
                chips.querySelectorAll(".chip-btn").forEach(b => b.classList.remove("selected"));
                chip.classList.add("selected");
              };
              chips.appendChild(chip);
            });
            row.appendChild(title);
            row.appendChild(chips);
            wrap.appendChild(row);
          });
          body.appendChild(wrap);
        } else if (q.type === "order_chain") {
          // Shuffle until not identical to original
          const indexed = q.steps.map((text, origIdx) => ({ text, origIdx }));
          let shuffled = shuffle(indexed);
          let guard = 0;
          while (shuffled.every((it, p) => it.origIdx === p) && guard < 10) {
            shuffled = shuffle(indexed);
            guard++;
          }
          currentOrder = shuffled;
          body.innerHTML =
            `<div class="small-muted" style="margin-bottom:10px;">🔀 Bringe alle Schritte mit ▲ / ▼ in die exakt richtige logische bzw. chronologische Reihenfolge (1 = Anfang).</div>` +
            `<div class="order-list" id="orderList"></div>`;
          renderOrderList();
        } else if (q.type === "text_minefield") {
          const mf = document.createElement("div");
          mf.className = "minefield-box";
          mf.id = "minefieldBox";
          q.segments.forEach(seg => {
            if (seg.key === null || seg.key === undefined) {
              mf.appendChild(document.createTextNode(seg.text));
            } else {
              const sp = document.createElement("span");
              sp.className = "mine-span";
              sp.dataset.key = seg.key;
              sp.innerHTML = `<span class="mine-tag">[${LETTERS[seg.key]}]</span>${seg.text}`;
              sp.onclick = () => selectMine(seg.key);
              mf.appendChild(sp);
            }
          });
          body.appendChild(mf);
          const btnRow = document.createElement("div");
          btnRow.className = "options-list";
          btnRow.style.gridTemplateColumns = "repeat(auto-fit, minmax(140px, 1fr))";
          btnRow.id = "mineBtnRow";
          [0, 1, 2, 3].forEach(k => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "option-btn";
            btn.dataset.key = k;
            btn.innerHTML = `<span class="opt-key">${LETTERS[k]}</span><span>Fehler in [${LETTERS[k]}]</span>`;
            btn.onclick = () => selectMine(k);
            btnRow.appendChild(btn);
          });
          body.appendChild(btnRow);
        }

        startTimer(q);
      }

      function renderSingleChoice(opts) {
        const list = document.getElementById("optList");
        opts.forEach((txt, i) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "option-btn";
          btn.dataset.idx = i;
          btn.innerHTML = `<span class="opt-key">${LETTERS[i]}</span><span>${txt}</span>`;
          btn.onclick = () => {
            if (locked) return;
            selectedSingle = i;
            list.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
            btn.classList.add("selected");
          };
          list.appendChild(btn);
        });
      }

      function selectMine(k) {
        if (locked) return;
        selectedSingle = k;
        document.querySelectorAll(".mine-span").forEach(s => {
          s.classList.toggle("selected", Number(s.dataset.key) === k);
        });
        document.querySelectorAll("#mineBtnRow .option-btn").forEach(b => {
          b.classList.toggle("selected", Number(b.dataset.key) === k);
        });
      }

      function renderOrderList() {
        const list = document.getElementById("orderList");
        list.innerHTML = "";
        currentOrder.forEach((item, pos) => {
          const el = document.createElement("div");
          el.className = "order-item";
          el.id = `ord_${pos}`;
          el.innerHTML = `
            <span class="order-pos">${pos + 1}</span>
            <span class="order-text">${item.text}</span>
            <div class="order-controls">
              <button type="button" ${pos === 0 || locked ? "disabled" : ""} data-dir="-1" data-pos="${pos}">▲</button>
              <button type="button" ${pos === currentOrder.length - 1 || locked ? "disabled" : ""} data-dir="1" data-pos="${pos}">▼</button>
            </div>`;
          list.appendChild(el);
        });
        list.querySelectorAll(".order-controls button").forEach(b => {
          b.onclick = () => {
            if (locked) return;
            const p = Number(b.dataset.pos);
            const d = Number(b.dataset.dir);
            const target = p + d;
            [currentOrder[p], currentOrder[target]] = [currentOrder[target], currentOrder[p]];
            renderOrderList();
          };
        });
      }

      function evaluateCurrent(isTimeout = false) {
        const q = queue[idx];
        if (!isTimeout) {
          if (["twin_matrix", "weil_trap", "negative_trap", "all_quantor", "text_minefield"].includes(q.type)) {
            if (selectedSingle === null) {
              alert("Bitte wähle erst eine Antwort aus!");
              return;
            }
          } else if (q.type === "multi_select") {
            if (selectedMulti.size === 0) {
              alert("Bitte markiere mindestens eine Aussage!");
              return;
            }
          } else if (q.type === "grid_matrix") {
            if (selectedMatrix.some(v => v === null)) {
              alert("Bitte ordne jede der 4 Zeilen einer Spalte zu!");
              return;
            }
          }
        }

        locked = true;
        stopTimer();
        let isCorrect = false;

        if (["twin_matrix", "weil_trap", "negative_trap", "all_quantor"].includes(q.type)) {
          isCorrect = !isTimeout && selectedSingle === q.answer;
          document.querySelectorAll("#optList .option-btn").forEach((btn, i) => {
            btn.disabled = true;
            if (i === q.answer) btn.classList.add("correct");
            else if (i === selectedSingle && i !== q.answer) btn.classList.add("wrong");
          });
        } else if (q.type === "multi_select") {
          const picked = Array.from(selectedMulti).sort((a, b) => a - b);
          const expected = q.answers.slice().sort((a, b) => a - b);
          isCorrect = !isTimeout && picked.length === expected.length && picked.every((v, i) => v === expected[i]);
          document.querySelectorAll("#optList .option-btn").forEach((btn, i) => {
            btn.disabled = true;
            const shouldBe = expected.includes(i);
            const wasPicked = selectedMulti.has(i);
            if (shouldBe) btn.classList.add("correct");
            else if (wasPicked && !shouldBe) btn.classList.add("wrong");
          });
        } else if (q.type === "grid_matrix") {
          isCorrect = !isTimeout && selectedMatrix.every((v, r) => v === q.answer[r]);
          q.rows.forEach((_, rIdx) => {
            const rowEl = document.getElementById(`mRow_${rIdx}`);
            const ok = !isTimeout && selectedMatrix[rIdx] === q.answer[rIdx];
            rowEl.classList.add(ok ? "row-correct" : "row-wrong");
            rowEl.querySelectorAll(".chip-btn").forEach(b => {
              b.disabled = true;
              if (Number(b.dataset.c) === q.answer[rIdx]) b.classList.add("correct-hint");
            });
          });
        } else if (q.type === "order_chain") {
          isCorrect = !isTimeout && currentOrder.every((it, p) => it.origIdx === p);
          renderOrderList();
          currentOrder.forEach((it, p) => {
            const el = document.getElementById(`ord_${p}`);
            el.classList.add(it.origIdx === p ? "correct" : "wrong");
            if (it.origIdx !== p) {
              const hint = document.createElement("span");
              hint.className = "badge badge-meta";
              hint.textContent = `Soll: #${it.origIdx + 1}`;
              el.appendChild(hint);
            }
          });
        } else if (q.type === "text_minefield") {
          isCorrect = !isTimeout && selectedSingle === q.answer;
          document.querySelectorAll(".mine-span").forEach(s => {
            const k = Number(s.dataset.key);
            if (k === q.answer) s.classList.add("correct");
            else if (k === selectedSingle) s.classList.add("wrong");
          });
          document.querySelectorAll("#mineBtnRow .option-btn").forEach(b => {
            b.disabled = true;
            const k = Number(b.dataset.key);
            if (k === q.answer) b.classList.add("correct");
            else if (k === selectedSingle) b.classList.add("wrong");
          });
        }

        // Persist progress
        const st = loadStore();
        if (!st[moduleId]) st[moduleId] = { answered: {}, wrongIds: [], bestPct: 0 };
        st[moduleId].answered[q.id] = isCorrect;
        const wSet = new Set(st[moduleId].wrongIds || []);
        if (isCorrect) {
          score++;
          streak++;
          maxStreak = Math.max(maxStreak, streak);
          wSet.delete(q.id);
        } else {
          streak = 0;
          sessionWrong.push(q);
          wSet.add(q.id);
        }
        st[moduleId].wrongIds = Array.from(wSet);
        saveStore(st);

        document.getElementById("qScore").textContent = `Treffer: ${score} · Serie: ${streak}`;

        const fb = document.getElementById("feedbackBox");
        fb.classList.add("show", isCorrect ? "is-correct" : "is-wrong");
        const title = isTimeout
          ? "⏱️ Zeit abgelaufen! (Stress-Modus)"
          : isCorrect
            ? "✅ Korrekt gelöst!"
            : "❌ Falle zugeschnappt!";
        fb.innerHTML =
          `<div class="feedback-title">${title}</div>` +
          `<p class="feedback-body">${q.explanation}</p>` +
          (q.formula ? `<div class="feedback-formula">${q.formula}</div>` : "");

        document.getElementById("submitBtn").classList.add("hidden");
        const nextBtn = document.getElementById("nextBtn");
        nextBtn.classList.remove("hidden");
        nextBtn.textContent = idx === queue.length - 1 ? "Auswertung anzeigen →" : "Nächste Frage →";
      }

      function showResult() {
        stopTimer();
        quizView.classList.add("hidden");
        resultView.classList.remove("hidden");
        const pct = Math.round((score / queue.length) * 100);
        const st = loadStore();
        if (pct > (st[moduleId].bestPct || 0)) {
          st[moduleId].bestPct = pct;
          saveStore(st);
        }
        let grade = "Nachbessern – Fehler-Drill starten!";
        if (pct >= 92) grade = "Klausur-Boss (Note 1,0-Niveau)";
        else if (pct >= 81) grade = "Sehr sicher (Note 1,5–2,0)";
        else if (pct >= 67) grade = "Solide Basis – Fallen nochmal schärfen";
        else if (pct >= 50) grade = "Wackelig – kritische Stellen wiederholen";

        document.getElementById("resPct").textContent = `${pct} %`;
        document.getElementById("resRaw").textContent = `${score} / ${queue.length}`;
        document.getElementById("resStreak").textContent = `${maxStreak}`;
        document.getElementById("resGrade").textContent = grade;

        const drillBtn = document.getElementById("drillWrongBtn");
        if (sessionWrong.length > 0) {
          drillBtn.classList.remove("hidden");
          drillBtn.textContent = `🔥 Fehler-Drill (${sessionWrong.length} falsche Fragen wiederholen)`;
          drillBtn.onclick = () => {
            queue = shuffle(sessionWrong);
            idx = 0; score = 0; streak = 0; maxStreak = 0; sessionWrong = [];
            resultView.classList.add("hidden");
            quizView.classList.remove("hidden");
            renderQuestion();
          };
        } else {
          drillBtn.classList.add("hidden");
        }
        updateSetupMeta();
      }

      document.getElementById("submitBtn").onclick = () => evaluateCurrent(false);
      document.getElementById("nextBtn").onclick = () => {
        if (idx < queue.length - 1) {
          idx++;
          renderQuestion();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          showResult();
        }
      };

      document.getElementById("backToSetupBtn").onclick = () => {
        stopTimer();
        quizView.classList.add("hidden");
        resultView.classList.add("hidden");
        setupView.classList.remove("hidden");
        updateSetupMeta();
      };
      document.getElementById("restartBtn").onclick = () => {
        resultView.classList.add("hidden");
        setupView.classList.remove("hidden");
        updateSetupMeta();
      };

      startBtn.onclick = () => {
        const fType = filterTypeSel.value;
        const subset = subsetModeSel.value;
        stressMode = stressModeSel.value;
        const st = loadStore()[moduleId] || { answered: {}, wrongIds: [] };

        let pool = questions.slice();
        if (fType !== "all") pool = pool.filter(q => q.type === fType);
        if (subset === "wrong") {
          const wSet = new Set(st.wrongIds || []);
          pool = pool.filter(q => wSet.has(q.id));
        } else if (subset === "unsolved") {
          pool = pool.filter(q => !(st.answered && st.answered[q.id]));
        }

        if (pool.length === 0) {
          alert("Für diese Filterkombination gibt es aktuell 0 Fragen (z. B. keine offenen Fehler). Wähle 'Alle Fragen'.");
          return;
        }
        if (orderModeSel.value === "shuffle") pool = shuffle(pool);

        queue = pool;
        idx = 0; score = 0; streak = 0; maxStreak = 0; sessionWrong = [];
        setupView.classList.add("hidden");
        resultView.classList.add("hidden");
        quizView.classList.remove("hidden");
        renderQuestion();
      };

      // Keyboard shortcuts for Desktop PC
      document.addEventListener("keydown", e => {
        if (quizView.classList.contains("hidden")) return;
        const q = queue[idx];
        if (!q) return;
        if (e.key === "Enter") {
          if (!locked) evaluateCurrent(false);
          else document.getElementById("nextBtn").click();
        } else if (!locked && ["1", "2", "3", "4", "5"].includes(e.key)) {
          const n = Number(e.key) - 1;
          if (["twin_matrix", "weil_trap", "negative_trap", "all_quantor"].includes(q.type)) {
            const btn = document.querySelector(`#optList .option-btn[data-idx="${n}"]`);
            if (btn) btn.click();
          } else if (q.type === "multi_select") {
            const btn = document.querySelector(`#optList .option-btn[data-idx="${n}"]`);
            if (btn) btn.click();
          } else if (q.type === "text_minefield" && n < 4) {
            selectMine(n);
          }
        }
      });
    }
  };
})();
