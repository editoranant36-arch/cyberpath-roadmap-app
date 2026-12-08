(() => {
  const STORAGE_KEY = "cyberpath_state_v1";
  const ROADMAP = window.ROADMAP_DATA || [];
  const QUESTIONS = window.QUIZ_QUESTIONS || [];

  function createSevenToTenReminder() {
    const start = new Date();
    start.setHours(19, 0, 0, 0);
    if (start.getTime() < Date.now()) start.setDate(start.getDate() + 1);
    return {
      id: "rem-7pm-10pm",
      title: "Start learning (7:00 PM – 10:00 PM)",
      weekId: "week-1",
      repeat: "daily",
      dueAt: start.toISOString(),
      durationMinutes: 180,
      note: "3-hour focused study block: Roadmap topics + Quiz Lab",
      done: false,
      notified: false
    };
  }

  const defaultState = {
    completedWeeks: [],
    completedSubtopics: {},
    expandedWeeks: ["week-1"],
    quizScores: {},
    reminders: [createSevenToTenReminder()]
  };

  let state = loadState();
  let currentLevelFilter = "all";
  let quizSession = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      const merged = { ...structuredClone(defaultState), ...parsed };
      if (!Array.isArray(parsed.reminders) || parsed.reminders.length === 0) {
        merged.reminders = [createSevenToTenReminder()];
      }
      return merged;
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateProgressHeader();
    updateDueRemindersUI();
  }

  function tierClass(level) {
    if (level === "Beginner") return "tier-beginner";
    if (level === "Intermediate") return "tier-intermediate";
    if (level === "Advanced") return "tier-advanced";
    return "tier-career";
  }

  function formatDateTimeLocal(date) {
    const pad = (n) => String(n).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function switchTab(tabName) {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabName}`);
    });
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  function updateProgressHeader() {
    const total = ROADMAP.length;
    const doneCount = state.completedWeeks.length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;

    document.getElementById("completion-percent").textContent = `${pct}%`;
    const bar = document.getElementById("completion-bar");
    bar.style.width = `${pct}%`;
    bar.parentElement.setAttribute("aria-valuenow", String(pct));
    document.getElementById("weeks-done-stat").textContent = `${doneCount} / ${total} modules completed`;

    const tierPill = document.getElementById("current-tier-pill");
    let tierLabel = "Beginner";
    if (pct >= 85) tierLabel = "Job Ready";
    else if (pct >= 60) tierLabel = "Advanced";
    else if (pct >= 30) tierLabel = "Intermediate";
    tierPill.textContent = tierLabel;
    tierPill.className = `tier-pill ${
      tierLabel === "Beginner"
        ? "tier-beginner"
        : tierLabel === "Intermediate"
        ? "tier-intermediate"
        : tierLabel === "Advanced"
        ? "tier-advanced"
        : "tier-career"
    }`;

    const scores = Object.values(state.quizScores).map((s) => s.bestPct);
    const avgEl = document.getElementById("quiz-avg-stat");
    if (scores.length) {
      const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
      avgEl.textContent = `Quiz avg: ${avg}% (${scores.length} modules)`;
    } else {
      avgEl.textContent = "Quiz avg: —";
    }

    const activeCount = state.reminders.filter((r) => !r.done).length;
    document.getElementById("reminders-active-stat").textContent =
      `${activeCount} active reminder${activeCount === 1 ? "" : "s"}`;
  }

  function renderRoadmap() {
    const container = document.getElementById("roadmap-list");
    const filtered = ROADMAP.filter(
      (w) => currentLevelFilter === "all" || w.level === currentLevelFilter
    );

    container.innerHTML = filtered
      .map((week) => {
        const isDone = state.completedWeeks.includes(week.id);
        const isExpanded = state.expandedWeeks.includes(week.id);
        const subDone = state.completedSubtopics[week.id] || [];
        const quizMeta = state.quizScores[week.id];
        const quizBadge = quizMeta
          ? `<span class="tier-pill tier-beginner">Quiz: ${quizMeta.bestPct}%</span>`
          : "";

        return `
          <article class="week-card ${isDone ? "completed" : ""} ${isExpanded ? "expanded" : ""}" data-week-id="${week.id}">
            <div class="week-row">
              <div class="week-left">
                <button class="check-circle ${isDone ? "checked" : ""}" data-action="toggle-week" aria-label="Mark ${escapeHtml(week.title)} complete">
                  ${isDone ? "✓" : ""}
                </button>
                <div class="week-title-wrap">
                  <div class="week-title">${escapeHtml(week.title)}</div>
                  <div class="week-meta">
                    <span class="tier-pill ${tierClass(week.level)}">${escapeHtml(week.level)}</span>
                    <span>${escapeHtml(week.hours)}</span>
                    <span>${subDone.length}/${week.subtopics.length} topics</span>
                    ${quizBadge}
                  </div>
                </div>
              </div>
              <div class="week-actions">
                <button class="btn btn-ghost btn-sm" data-action="quiz-week">Quiz</button>
                <button class="btn btn-ghost btn-sm" data-action="remind-week">Remind</button>
                <button class="btn btn-ghost btn-sm" data-action="expand-week">${isExpanded ? "Hide" : "Topics"}</button>
              </div>
            </div>
            <div class="week-body">
              <p class="week-summary">${escapeHtml(week.summary)}</p>
              <ul class="subtopic-list">
                ${week.subtopics
                  .map((topic, idx) => {
                    const checked = subDone.includes(idx);
                    return `
                      <label class="subtopic-item ${checked ? "done" : ""}">
                        <input type="checkbox" data-action="toggle-subtopic" data-idx="${idx}" ${checked ? "checked" : ""} />
                        <span>${escapeHtml(topic)}</span>
                      </label>
                    `;
                  })
                  .join("")}
              </ul>
            </div>
          </article>
        `;
      })
      .join("");
  }

  document.getElementById("roadmap-list").addEventListener("click", (e) => {
    const card = e.target.closest(".week-card");
    if (!card) return;
    const weekId = card.dataset.weekId;
    const actionEl = e.target.closest("[data-action]");
    const action = actionEl?.dataset.action;

    if (action === "toggle-week") {
      e.stopPropagation();
      const idx = state.completedWeeks.indexOf(weekId);
      if (idx >= 0) state.completedWeeks.splice(idx, 1);
      else state.completedWeeks.push(weekId);
      saveState();
      renderRoadmap();
      return;
    }

    if (action === "quiz-week") {
      e.stopPropagation();
      document.getElementById("quiz-week-select").value = weekId;
      document.getElementById("quiz-diff-select").value = "all";
      updateMatchingCount();
      switchTab("quiz");
      return;
    }

    if (action === "remind-week") {
      e.stopPropagation();
      const week = ROADMAP.find((w) => w.id === weekId);
      document.getElementById("rem-week").value = weekId;
      document.getElementById("rem-title").value = `Study: ${week.title}`;
      switchTab("reminders");
      document.getElementById("rem-title").focus();
      return;
    }

    if (action === "toggle-subtopic") {
      const subIdx = Number(actionEl.dataset.idx);
      const list = state.completedSubtopics[weekId] || [];
      const pos = list.indexOf(subIdx);
      if (pos >= 0) list.splice(pos, 1);
      else list.push(subIdx);
      state.completedSubtopics[weekId] = list;

      const week = ROADMAP.find((w) => w.id === weekId);
      if (week && list.length === week.subtopics.length && !state.completedWeeks.includes(weekId)) {
        state.completedWeeks.push(weekId);
      }
      saveState();
      renderRoadmap();
      return;
    }

    if (!e.target.closest(".week-body")) {
      const idx = state.expandedWeeks.indexOf(weekId);
      if (idx >= 0) state.expandedWeeks.splice(idx, 1);
      else state.expandedWeeks.push(weekId);
      saveState();
      renderRoadmap();
    }
  });

  document.querySelectorAll(".filter-group .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".filter-group .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      currentLevelFilter = chip.dataset.level;
      renderRoadmap();
    });
  });

  document.getElementById("expand-all-btn").addEventListener("click", () => {
    if (state.expandedWeeks.length === ROADMAP.length) {
      state.expandedWeeks = [];
    } else {
      state.expandedWeeks = ROADMAP.map((w) => w.id);
    }
    saveState();
    renderRoadmap();
  });

  document.getElementById("reset-progress-btn").addEventListener("click", () => {
    if (!confirm("Reset all completed modules, subtopics, and quiz scores?")) return;
    state.completedWeeks = [];
    state.completedSubtopics = {};
    state.quizScores = {};
    saveState();
    renderRoadmap();
    renderQuizStatsGrid();
  });

  function populateSelects() {
    const quizSelect = document.getElementById("quiz-week-select");
    const remSelect = document.getElementById("rem-week");
    ROADMAP.forEach((w) => {
      const o1 = document.createElement("option");
      o1.value = w.id;
      o1.textContent = w.title;
      quizSelect.appendChild(o1);

      const o2 = document.createElement("option");
      o2.value = w.id;
      o2.textContent = w.title;
      remSelect.appendChild(o2);
    });
  }

  function getMatchingQuestions() {
    const weekId = document.getElementById("quiz-week-select").value;
    const diff = document.getElementById("quiz-diff-select").value;
    return QUESTIONS.filter((q) => {
      const wOk = weekId === "all" || q.weekId === weekId;
      const dOk = diff === "all" || q.difficulty === diff;
      return wOk && dOk;
    });
  }

  function updateMatchingCount() {
    const count = getMatchingQuestions().length;
    document.getElementById("matching-q-count").textContent = `${count} matching questions available`;
    document.getElementById("start-quiz-btn").disabled = count === 0;
  }

  ["quiz-week-select", "quiz-diff-select"].forEach((id) => {
    document.getElementById(id).addEventListener("change", updateMatchingCount);
  });

  function renderQuizStatsGrid() {
    const grid = document.getElementById("quiz-history-grid");
    grid.innerHTML = ROADMAP.map((w) => {
      const rec = state.quizScores[w.id];
      return `
        <div class="mini-stat">
          <div class="mini-stat-title">${escapeHtml(w.title)}</div>
          <div class="mini-stat-val">${rec ? `${rec.bestPct}% best (${rec.attempts}x)` : "Not taken"}</div>
        </div>
      `;
    }).join("");
  }

  function startQuiz() {
    const pool = [...getMatchingQuestions()];
    if (!pool.length) return;
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const countVal = document.getElementById("quiz-count-select").value;
    const limit = countVal === "all" ? pool.length : Math.min(Number(countVal), pool.length);

    quizSession = {
      weekFilter: document.getElementById("quiz-week-select").value,
      questions: pool.slice(0, limit),
      index: 0,
      score: 0,
      answers: []
    };

    document.getElementById("quiz-setup").classList.add("hidden");
    document.getElementById("quiz-results").classList.add("hidden");
    document.getElementById("quiz-runner").classList.remove("hidden");
    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    const q = quizSession.questions[quizSession.index];
    const total = quizSession.questions.length;
    document.getElementById("quiz-progress-text").textContent = `Question ${quizSession.index + 1} of ${total}`;
    document.getElementById("quiz-progress-bar").style.width = `${Math.round((quizSession.index / total) * 100)}%`;
    document.getElementById("quiz-score-live").textContent = `Score: ${quizSession.score}`;

    const meta = document.getElementById("quiz-q-meta");
    meta.textContent = q.difficulty;
    meta.className = `tier-pill ${tierClass(q.difficulty)}`;

    document.getElementById("quiz-question-text").textContent = q.question;
    document.getElementById("quiz-feedback").classList.add("hidden");
    document.getElementById("next-question-btn").classList.add("hidden");

    const optionsEl = document.getElementById("quiz-options");
    optionsEl.innerHTML = q.options
      .map(
        (opt, i) =>
          `<button class="quiz-option" data-opt-idx="${i}">${escapeHtml(opt)}</button>`
      )
      .join("");
  }

  document.getElementById("quiz-options").addEventListener("click", (e) => {
    const btn = e.target.closest(".quiz-option");
    if (!btn || btn.disabled || !quizSession) return;

    const chosen = Number(btn.dataset.optIdx);
    const q = quizSession.questions[quizSession.index];
    const isCorrect = chosen === q.answer;
    if (isCorrect) quizSession.score += 1;
    quizSession.answers.push({ question: q, chosen, isCorrect });

    document.querySelectorAll(".quiz-option").forEach((b, i) => {
      b.disabled = true;
      if (i === q.answer) b.classList.add("correct");
      else if (i === chosen && !isCorrect) b.classList.add("wrong");
    });

    const fb = document.getElementById("quiz-feedback");
    document.getElementById("quiz-feedback-title").textContent = isCorrect ? "✅ Correct!" : "❌ Not quite";
    document.getElementById("quiz-feedback-exp").textContent = q.explanation;
    fb.classList.remove("hidden");

    document.getElementById("quiz-score-live").textContent = `Score: ${quizSession.score}`;
    const nextBtn = document.getElementById("next-question-btn");
    nextBtn.textContent =
      quizSession.index + 1 >= quizSession.questions.length ? "Finish Quiz →" : "Next Question →";
    nextBtn.classList.remove("hidden");
  });

  document.getElementById("next-question-btn").addEventListener("click", () => {
    quizSession.index += 1;
    if (quizSession.index >= quizSession.questions.length) {
      finishQuiz();
    } else {
      renderCurrentQuestion();
    }
  });

  function finishQuiz() {
    const total = quizSession.questions.length;
    const pct = Math.round((quizSession.score / total) * 100);

    if (quizSession.weekFilter !== "all") {
      const prev = state.quizScores[quizSession.weekFilter] || { bestPct: 0, attempts: 0 };
      state.quizScores[quizSession.weekFilter] = {
        bestPct: Math.max(prev.bestPct, pct),
        attempts: prev.attempts + 1
      };
      if (pct >= 80 && !state.completedWeeks.includes(quizSession.weekFilter)) {
        state.completedWeeks.push(quizSession.weekFilter);
      }
      saveState();
      renderRoadmap();
      renderQuizStatsGrid();
    }

    document.getElementById("quiz-runner").classList.add("hidden");
    document.getElementById("quiz-results").classList.remove("hidden");
    document.getElementById("results-emoji").textContent = pct >= 80 ? "🏆" : pct >= 50 ? "📘" : "🛠️";
    document.getElementById("results-title").textContent =
      pct >= 80 ? "Strong Mastery!" : pct >= 50 ? "Good Progress!" : "Keep Practicing!";
    document.getElementById("results-subtitle").textContent =
      `You answered ${quizSession.score} out of ${total} questions correctly.`;
    document.getElementById("results-score-big").textContent = `${pct}%`;

    document.getElementById("results-breakdown").innerHTML = quizSession.answers
      .map(
        (a, idx) => `
        <div class="breakdown-item">
          <span>${idx + 1}. ${escapeHtml(a.question.question)}</span>
          <span>${a.isCorrect ? "✅" : "❌"}</span>
        </div>
      `
      )
      .join("");
  }

  document.getElementById("start-quiz-btn").addEventListener("click", startQuiz);
  document.getElementById("retry-quiz-btn").addEventListener("click", startQuiz);
  document.getElementById("quit-quiz-btn").addEventListener("click", () => {
    document.getElementById("quiz-runner").classList.add("hidden");
    document.getElementById("quiz-setup").classList.remove("hidden");
  });
  document.getElementById("review-quiz-btn").addEventListener("click", () => {
    document.getElementById("quiz-results").classList.add("hidden");
    document.getElementById("quiz-setup").classList.remove("hidden");
  });

  function setDefaultReminderDateTime() {
    const d = new Date(Date.now() + 60 * 60 * 1000);
    d.setMinutes(0, 0, 0);
    document.getElementById("rem-datetime").value = formatDateTimeLocal(d);
  }

  function updateNotifButton() {
    const btn = document.getElementById("notif-perm-btn");
    if (!("Notification" in window)) {
      btn.textContent = "🔔 In-App Alerts";
      return;
    }
    if (Notification.permission === "granted") {
      btn.textContent = "🔔 Alerts Enabled";
      btn.style.borderColor = "rgba(22, 199, 100, 0.45)";
    } else if (Notification.permission === "denied") {
      btn.textContent = "🔕 Alerts Blocked";
    } else {
      btn.textContent = "🔔 Enable Alerts";
    }
  }

  document.getElementById("notif-perm-btn").addEventListener("click", async () => {
    if ("Notification" in window && Notification.permission !== "granted") {
      await Notification.requestPermission();
      updateNotifButton();
    }
  });

  function fireNotification(title, body) {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(title, { body });
    }
  }

  document.getElementById("test-notif-btn").addEventListener("click", async () => {
    if ("Notification" in window && Notification.permission === "default") {
      await Notification.requestPermission();
      updateNotifButton();
    }
    fireNotification("CyberPath Reminder Test", "Alerts are working! Stay consistent with your roadmap.");
    showDueBanner({
      id: "__test__",
      title: "Test Study Reminder",
      note: "This is how due reminders appear inside CyberPath."
    });
  });

  document.getElementById("reminder-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("rem-title").value.trim();
    const weekId = document.getElementById("rem-week").value;
    const repeat = document.getElementById("rem-repeat").value;
    const dtVal = document.getElementById("rem-datetime").value;
    const note = document.getElementById("rem-note").value.trim();

    if (!title || !dtVal) return;

    state.reminders.push({
      id: `rem-${Date.now()}`,
      title,
      weekId,
      repeat,
      dueAt: new Date(dtVal).toISOString(),
      note,
      done: false,
      notified: false
    });

    saveState();
    renderReminders();
    e.target.reset();
    setDefaultReminderDateTime();
  });

  document.querySelectorAll(".preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = btn.dataset.preset;
      const now = new Date();
      if (preset === "sevenToTen") {
        now.setHours(19, 0, 0, 0);
        if (now.getTime() < Date.now()) now.setDate(now.getDate() + 1);
        document.getElementById("rem-title").value = "Start learning (7:00 PM – 10:00 PM)";
        document.getElementById("rem-repeat").value = "daily";
        document.getElementById("rem-note").value = "3-hour focused study block: Roadmap topics + Quiz Lab";
      } else if (preset === "tonight") {
        now.setHours(20, 0, 0, 0);
        if (now.getTime() < Date.now()) now.setDate(now.getDate() + 1);
        document.getElementById("rem-title").value = "Evening Cybersecurity Study (30m)";
        document.getElementById("rem-repeat").value = "once";
      } else if (preset === "weekend") {
        const day = now.getDay();
        const diff = (6 - day + 7) % 7 || 7;
        now.setDate(now.getDate() + diff);
        now.setHours(10, 0, 0, 0);
        document.getElementById("rem-title").value = "Weekend Quiz & Lab Review";
        document.getElementById("rem-repeat").value = "weekly";
      }
      document.getElementById("rem-datetime").value = formatDateTimeLocal(now);
    });
  });

  function downloadICS(rem) {
    const start = new Date(rem.dueAt);
    const mins = rem.durationMinutes || (rem.title.includes("10:00 PM") ? 180 : 30);
    const end = new Date(start.getTime() + mins * 60 * 1000);
    const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const rrule =
      rem.repeat === "daily"
        ? "RRULE:FREQ=DAILY\r\n"
        : rem.repeat === "weekly"
        ? "RRULE:FREQ=WEEKLY\r\n"
        : "";
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//CyberPath//Study Reminder//EN",
      "BEGIN:VEVENT",
      `UID:${rem.id}@cyberpath`,
      `DTSTAMP:${fmt(new Date())}`,
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:${rem.title}`,
      `DESCRIPTION:${rem.note || "CyberPath study session"}`,
      rrule.trim(),
      "END:VEVENT",
      "END:VCALENDAR"
    ]
      .filter(Boolean)
      .join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${rem.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function renderReminders() {
    const list = document.getElementById("reminders-list");
    if (!state.reminders.length) {
      list.innerHTML = `<p class="muted">No reminders yet. Add one on the left or pick a quick preset.</p>`;
      return;
    }

    const sorted = [...state.reminders].sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
    const now = Date.now();

    list.innerHTML = sorted
      .map((rem) => {
        const week = ROADMAP.find((w) => w.id === rem.weekId);
        const isDue = !rem.done && new Date(rem.dueAt).getTime() <= now;
        const dateStr = new Date(rem.dueAt).toLocaleString();
        return `
          <div class="reminder-item ${isDue ? "due" : ""} ${rem.done ? "done" : ""}" data-rem-id="${rem.id}">
            <div>
              <div class="reminder-item-title">${escapeHtml(rem.title)}</div>
              <div class="reminder-item-meta">
                ${escapeHtml(dateStr)} · ${escapeHtml(rem.repeat)} · ${escapeHtml(week ? week.title : "")}
                ${rem.note ? ` — ${escapeHtml(rem.note)}` : ""}
              </div>
            </div>
            <div class="reminder-item-actions">
              <button class="btn btn-ghost btn-sm" data-rem-action="ics">.ics</button>
              <button class="btn btn-ghost btn-sm" data-rem-action="toggle">${rem.done ? "Reopen" : "Done"}</button>
              <button class="btn btn-ghost btn-sm text-danger" data-rem-action="delete">Delete</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  document.getElementById("reminders-list").addEventListener("click", (e) => {
    const item = e.target.closest(".reminder-item");
    if (!item) return;
    const id = item.dataset.remId;
    const action = e.target.closest("[data-rem-action]")?.dataset.remAction;
    const rem = state.reminders.find((r) => r.id === id);
    if (!rem || !action) return;

    if (action === "ics") {
      downloadICS(rem);
    } else if (action === "toggle") {
      if (!rem.done && rem.repeat !== "once") {
        const next = new Date(rem.dueAt);
        next.setDate(next.getDate() + (rem.repeat === "daily" ? 1 : 7));
        rem.dueAt = next.toISOString();
        rem.notified = false;
      } else {
        rem.done = !rem.done;
      }
      saveState();
      renderReminders();
    } else if (action === "delete") {
      state.reminders = state.reminders.filter((r) => r.id !== id);
      saveState();
      renderReminders();
    }
  });

  document.getElementById("clear-done-rem-btn").addEventListener("click", () => {
    state.reminders = state.reminders.filter((r) => !r.done);
    saveState();
    renderReminders();
  });

  let activeBannerRemId = null;
  function showDueBanner(rem) {
    activeBannerRemId = rem.id;
    document.getElementById("due-banner-title").textContent = rem.title;
    document.getElementById("due-banner-msg").textContent =
      rem.note || "Time for your scheduled cybersecurity study session.";
    document.getElementById("due-banner").classList.remove("hidden");
  }

  document.getElementById("due-snooze-btn").addEventListener("click", () => {
    const rem = state.reminders.find((r) => r.id === activeBannerRemId);
    if (rem) {
      rem.dueAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();
      rem.notified = false;
      saveState();
      renderReminders();
    }
    document.getElementById("due-banner").classList.add("hidden");
  });

  document.getElementById("due-done-btn").addEventListener("click", () => {
    const rem = state.reminders.find((r) => r.id === activeBannerRemId);
    if (rem) {
      if (rem.repeat !== "once") {
        const next = new Date(rem.dueAt);
        next.setDate(next.getDate() + (rem.repeat === "daily" ? 1 : 7));
        rem.dueAt = next.toISOString();
        rem.notified = false;
      } else {
        rem.done = true;
      }
      saveState();
      renderReminders();
    }
    document.getElementById("due-banner").classList.add("hidden");
  });

  function updateDueRemindersUI() {
    const now = Date.now();
    const due = state.reminders.filter((r) => !r.done && new Date(r.dueAt).getTime() <= now);
    const badge = document.getElementById("due-badge");
    badge.textContent = String(due.length);
    badge.classList.toggle("hidden", due.length === 0);

    if (due.length > 0) {
      const first = due[0];
      showDueBanner(first);
      if (!first.notified) {
        first.notified = true;
        fireNotification(`⏰ ${first.title}`, first.note || "Scheduled study reminder");
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    }
  }

  populateSelects();
  setDefaultReminderDateTime();
  updateNotifButton();
  updateProgressHeader();
  renderRoadmap();
  updateMatchingCount();
  renderQuizStatsGrid();
  renderReminders();
  updateDueRemindersUI();
  setInterval(updateDueRemindersUI, 15000);

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
