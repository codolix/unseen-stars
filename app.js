/* Unseen Stars client-side controller.
 * 100% local in-browser processing — zero network requests, zero tracking, zero stored personal data.
 */

(() => {
  "use strict";

  const state = {
    lang: "en",
    filter: "all",
    answers: {},
    breatheTimer: null
  };

  const t = (key) => (UI_TEXT[state.lang] && UI_TEXT[state.lang][key]) || UI_TEXT.en[key] || key;

  function escapeText(value) {
    return String(value ?? "");
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.title = state.lang === "hi"
      ? "Unseen Stars — डाँटने से पहले, उनकी परेशानी को समझें"
      : "Unseen Stars — See the struggle before the scolding";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (UI_TEXT[state.lang][key] !== undefined) {
        el.textContent = t(key);
      }
    });

    document.getElementById("btn-lang-en").setAttribute("aria-pressed", String(state.lang === "en"));
    document.getElementById("btn-lang-hi").setAttribute("aria-pressed", String(state.lang === "hi"));
  }

  function renderSigns() {
    const grid = document.getElementById("signs-grid");
    grid.replaceChildren();

    const filtered = state.filter === "all"
      ? SIGNS_DATA
      : SIGNS_DATA.filter((item) => item.category === state.filter);

    const categoryLabels = {
      literacy: t("filter_literacy"),
      numbers: t("filter_numbers"),
      attention: t("filter_attention"),
      emotion: t("filter_emotion")
    };

    for (const item of filtered) {
      const card = document.createElement("article");
      card.className = "sign-card";

      const cat = document.createElement("span");
      cat.className = "sign-category";
      cat.textContent = categoryLabels[item.category] || item.category;

      const quote = document.createElement("p");
      quote.className = "sign-quote";
      const quoteLabel = document.createElement("strong");
      quoteLabel.textContent = `${t("adult_says_label")} `;
      quote.append(quoteLabel, document.createTextNode(item.adultQuote[state.lang]));

      const h3 = document.createElement("h3");
      h3.textContent = item.title[state.lang];

      const body = document.createElement("p");
      body.className = "sign-body";
      body.textContent = item.body[state.lang];

      const tip = document.createElement("p");
      tip.className = "sign-tip";
      const tipStrong = document.createElement("strong");
      tipStrong.textContent = `${t("try_tip_label")} `;
      tip.append(tipStrong, document.createTextNode(item.tip[state.lang]));

      card.append(cat, quote, h3, body, tip);
      grid.append(card);
    }
  }

  function renderQuestions() {
    const container = document.getElementById("questions-container");
    container.replaceChildren();

    const scaleLabels = [t("opt_0"), t("opt_1"), t("opt_2")];

    for (const domain of DOMAINS) {
      const section = document.createElement("div");
      section.className = "domain-group";

      const heading = document.createElement("h3");
      heading.className = "domain-heading";
      heading.textContent = domain.title[state.lang];
      section.append(heading);

      for (const q of domain.questions) {
        const fs = document.createElement("fieldset");
        fs.className = "question-fieldset";

        const legend = document.createElement("legend");
        legend.textContent = q[state.lang];
        fs.append(legend);

        const row = document.createElement("div");
        row.className = "radio-row";

        scaleLabels.forEach((labelText, value) => {
          const id = `q-${q.id}-${value}`;
          const label = document.createElement("label");
          label.className = "radio-pill";
          label.setAttribute("for", id);

          const input = document.createElement("input");
          input.type = "radio";
          input.id = id;
          input.name = q.id;
          input.value = String(value);
          if (state.answers[q.id] === value) {
            input.checked = true;
          }
          input.addEventListener("change", () => {
            state.answers[q.id] = value;
            updateProgress();
            document.getElementById("form-error").hidden = true;
          });

          const span = document.createElement("span");
          span.textContent = labelText;

          label.append(input, span);
          row.append(label);
        });

        fs.append(row);
        section.append(fs);
      }

      container.append(section);
    }

    updateProgress();
  }

  function totalQuestions() {
    return DOMAINS.reduce((acc, d) => acc + d.questions.length, 0);
  }

  function updateProgress() {
    const total = totalQuestions();
    const done = Object.keys(state.answers).length;
    const progress = document.getElementById("checkin-progress");
    progress.max = total;
    progress.value = done;
    progress.textContent = `${Math.round((done / total) * 100)}%`;

    document.getElementById("progress-label").textContent = t("progress_fmt")
      .replace("{done}", String(done))
      .replace("{total}", String(total));
  }

  function classifyScore(score, maxScore) {
    if (score >= Math.ceil(maxScore * 0.67)) return "high";
    if (score >= 2) return "mod";
    return "low";
  }

  function renderReport(focusHeading = false) {
    const reportSection = document.getElementById("report-section");
    const roleVal = document.querySelector('input[name="observerRole"]:checked')?.value || "parent";
    const ageVal = document.getElementById("age-band").value;
    const roleText = roleVal === "teacher" ? t("role_teacher") : t("role_parent");
    const ageMap = {
      "5-7": t("age_5_7"),
      "8-11": t("age_8_11"),
      "12-15": t("age_12_15"),
      "16+": t("age_16_plus")
    };

    document.getElementById("report-meta").textContent = t("meta_fmt")
      .replace("{role}", roleText)
      .replace("{age}", ageMap[ageVal] || ageVal);

    const domainsBox = document.getElementById("report-domains");
    domainsBox.replaceChildren();

    const scoredDomains = DOMAINS.map((d) => {
      const maxScore = d.questions.length * 2;
      const score = d.questions.reduce((sum, q) => sum + (state.answers[q.id] ?? 0), 0);
      return { domain: d, score, maxScore, level: classifyScore(score, maxScore) };
    });

    const levelLabels = {
      low: t("level_low"),
      mod: t("level_mod"),
      high: t("level_high")
    };

    for (const entry of scoredDomains) {
      const row = document.createElement("div");
      row.className = "domain-result";

      const top = document.createElement("div");
      top.className = "domain-result-top";

      const title = document.createElement("span");
      title.className = "domain-result-title";
      title.textContent = entry.domain.title[state.lang];

      const badge = document.createElement("span");
      badge.className = `level-tag level-${entry.level}`;
      badge.textContent = `${levelLabels[entry.level]} (${entry.score}/${entry.maxScore})`;

      top.append(title, badge);

      const track = document.createElement("div");
      track.className = "meter-track";
      track.setAttribute("aria-hidden", "true");
      const fill = document.createElement("div");
      fill.className = "meter-fill";
      fill.style.width = `${Math.max(4, Math.round((entry.score / entry.maxScore) * 100))}%`;
      if (entry.level === "high") fill.style.background = "var(--rose)";
      else if (entry.level === "mod") fill.style.background = "var(--star)";
      else fill.style.background = "var(--sage)";
      track.append(fill);

      const note = document.createElement("p");
      note.textContent = entry.domain.summary[entry.level][state.lang];

      row.append(top, track, note);
      domainsBox.append(row);
    }

    const activeDomains = scoredDomains
      .filter((e) => e.level === "high" || e.level === "mod")
      .sort((a, b) => b.score - a.score);
    const priorityList = activeDomains.length > 0 ? activeDomains.slice(0, 2) : [scoredDomains[3]];

    const actionsList = document.getElementById("report-actions-list");
    actionsList.replaceChildren();
    const seenActions = new Set();
    for (const entry of priorityList) {
      for (const act of entry.domain.actions[state.lang]) {
        if (seenActions.has(act)) continue;
        seenActions.add(act);
        const li = document.createElement("li");
        li.textContent = act;
        actionsList.append(li);
      }
    }

    const docQList = document.getElementById("report-doctor-questions");
    docQList.replaceChildren();
    for (const entry of (activeDomains.length > 0 ? activeDomains : scoredDomains.slice(0, 2))) {
      const li = document.createElement("li");
      li.textContent = entry.domain.doctorQuestions[state.lang];
      docQList.append(li);
    }

    reportSection.hidden = false;
    if (focusHeading) {
      reportSection.focus({ preventScroll: false });
      reportSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderReframes() {
    const list = document.getElementById("reframe-list");
    list.replaceChildren();

    for (const item of REFRAME_DATA) {
      const row = document.createElement("article");
      row.className = "reframe-row";

      const bad = document.createElement("div");
      bad.className = "reframe-instead";
      const badKicker = document.createElement("span");
      badKicker.className = "reframe-kicker";
      badKicker.textContent = t("reframe_instead");
      const badPhrase = document.createElement("p");
      badPhrase.className = "reframe-phrase";
      badPhrase.textContent = item.bad[state.lang];
      bad.append(badKicker, badPhrase);

      const good = document.createElement("div");
      good.className = "reframe-try";
      const goodKicker = document.createElement("span");
      goodKicker.className = "reframe-kicker";
      goodKicker.textContent = t("reframe_try");
      const goodPhrase = document.createElement("p");
      goodPhrase.className = "reframe-phrase";
      goodPhrase.textContent = item.good[state.lang];
      const why = document.createElement("p");
      why.className = "reframe-why";
      why.textContent = item.why[state.lang];
      good.append(goodKicker, goodPhrase, why);

      row.append(bad, good);
      list.append(row);
    }
  }

  function renderToolkit() {
    const map = [
      ["acc-parents-body", TOOLKIT_DATA.parents],
      ["acc-teachers-body", TOOLKIT_DATA.teachers],
      ["acc-rpwd-body", TOOLKIT_DATA.rpwd],
      ["acc-talk-body", TOOLKIT_DATA.talk]
    ];

    for (const [id, data] of map) {
      const el = document.getElementById(id);
      el.replaceChildren();
      const ul = document.createElement("ul");
      for (const line of data[state.lang]) {
        const li = document.createElement("li");
        li.textContent = line;
        ul.append(li);
      }
      el.append(ul);
    }
  }

  function buildPlainTextSummary() {
    const lines = [
      t("report_title"),
      document.getElementById("report-meta").textContent,
      "",
      t("report_caveat"),
      ""
    ];
    document.querySelectorAll(".domain-result").forEach((node) => {
      const title = node.querySelector(".domain-result-title")?.textContent || "";
      const tag = node.querySelector(".level-tag")?.textContent || "";
      const desc = node.querySelector("p")?.textContent || "";
      lines.push(`- ${title}: ${tag} — ${desc}`);
    });
    lines.push("", t("report_next_title"));
    document.querySelectorAll("#report-actions-list li").forEach((li) => {
      lines.push(`  • ${li.textContent}`);
    });
    lines.push("", t("report_questions_title"));
    document.querySelectorAll("#report-doctor-questions li").forEach((li) => {
      lines.push(`  • ${li.textContent}`);
    });
    lines.push("", "Unseen Stars (https://github.com/codolix/unseen-stars)");
    return lines.join("\n");
  }

  function stopBreathing() {
    if (state.breatheTimer) {
      clearTimeout(state.breatheTimer);
      state.breatheTimer = null;
    }
    const orb = document.getElementById("breathe-orb");
    orb.classList.remove("inhale", "exhale");
    document.getElementById("btn-breathe").textContent = t("breathe_start");
  }

  function startBreathing() {
    if (state.breatheTimer) {
      stopBreathing();
      document.getElementById("breathe-text").textContent = t("breathe_idle");
      return;
    }
    const orb = document.getElementById("breathe-orb");
    const label = document.getElementById("breathe-text");
    const btn = document.getElementById("btn-breathe");
    btn.textContent = t("breathe_stop");

    const steps = [
      { cls: "inhale", text: t("breathe_inhale"), ms: 4000 },
      { cls: "inhale", text: t("breathe_hold"), ms: 2000 },
      { cls: "exhale", text: t("breathe_exhale"), ms: 4000 }
    ];
    let stepIndex = 0;
    const totalCycles = 3;

    const run = () => {
      if (stepIndex >= steps.length * totalCycles) {
        stopBreathing();
        label.textContent = t("breathe_done");
        return;
      }
      const step = steps[stepIndex % steps.length];
      orb.classList.remove("inhale", "exhale");
      orb.classList.add(step.cls);
      label.textContent = step.text;
      stepIndex += 1;
      state.breatheTimer = setTimeout(run, step.ms);
    };

    run();
  }

  function setLanguage(lang) {
    state.lang = lang === "hi" ? "hi" : "en";
    applyStaticTranslations();
    renderSigns();
    renderQuestions();
    renderReframes();
    renderToolkit();
    if (!document.getElementById("report-section").hidden) {
      renderReport(false);
    }
    document.getElementById("lang-status").textContent = t("lang_announced");
  }

  function initTheme() {
    const btn = document.getElementById("btn-theme");
    const root = document.documentElement;
    const prefersDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;

    const syncPressed = () => {
      const explicit = root.getAttribute("data-theme");
      const isDark = explicit ? explicit === "dark" : prefersDark();
      btn.setAttribute("aria-pressed", String(isDark));
    };

    btn.addEventListener("click", () => {
      const explicit = root.getAttribute("data-theme");
      const currentlyDark = explicit ? explicit === "dark" : prefersDark();
      root.setAttribute("data-theme", currentlyDark ? "light" : "dark");
      syncPressed();
    });

    syncPressed();
  }

  function initDialogFallback() {
    const dialog = document.getElementById("safety-dialog");
    const openers = [
      document.getElementById("open-safety-modal"),
      document.getElementById("footer-safety-btn")
    ];
    for (const btn of openers) {
      if (btn) btn.addEventListener("click", () => dialog.showModal());
    }
    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
    });
    // Fallback light-dismiss for browsers without <dialog closedby="any">
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = outside(e);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && outside(e)) dialog.close();
      });
    }
  }

  function bindEvents() {
    document.getElementById("btn-lang-en").addEventListener("click", () => setLanguage("en"));
    document.getElementById("btn-lang-hi").addEventListener("click", () => setLanguage("hi"));

    document.querySelectorAll("#sign-filters .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.getAttribute("data-filter") || "all";
        document.querySelectorAll("#sign-filters .filter-btn").forEach((b) => {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        renderSigns();
      });
    });

    document.getElementById("checkin-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const total = totalQuestions();
      const errBox = document.getElementById("form-error");
      if (Object.keys(state.answers).length < total) {
        errBox.textContent = t("error_incomplete").replace("{n}", String(total));
        errBox.hidden = false;
        return;
      }
      errBox.hidden = true;
      renderReport(true);
    });

    document.getElementById("btn-reset-form").addEventListener("click", () => {
      state.answers = {};
      document.getElementById("checkin-form").reset();
      document.getElementById("form-error").hidden = true;
      document.getElementById("report-section").hidden = true;
      document.getElementById("copy-status").textContent = "";
      renderQuestions();
    });

    document.getElementById("btn-print-report").addEventListener("click", () => {
      window.print();
    });

    document.getElementById("btn-copy-report").addEventListener("click", async () => {
      const status = document.getElementById("copy-status");
      try {
        await navigator.clipboard.writeText(buildPlainTextSummary());
        status.textContent = escapeText(t("copied_ok"));
      } catch {
        status.textContent = escapeText(t("copied_fail"));
      }
    });

    document.getElementById("btn-breathe").addEventListener("click", startBreathing);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initDialogFallback();
    applyStaticTranslations();
    renderSigns();
    renderQuestions();
    renderReframes();
    renderToolkit();
    bindEvents();
  });
})();
