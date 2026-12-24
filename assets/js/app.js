/* ==========================================================================
   Course-Style Exam Study App (Warm Studio Paper + Micro-Learning Upgrade)
   - 4 Chapter Modes: Học từng chặng (default) | Lật thẻ | Toàn bộ sơ đồ | Luyện cả chương
   - Desktop Split View + Zoomable Mermaid <dialog> + Dark Mode (color-scheme)
   - Personal Notes & Red Text Highlights (localStorage + JSON backup)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "ontap_course_progress_v2";
  const NOTES_KEY = "ontap_personal_notes_v1";
  const HL_KEY = "ontap_highlights_v2";
  const PRESET_KEY = "ontap_preset_hl_v1";
  const DRILL_KEY = "ontap_drill_settings_v1";
  const EXAM_KEY = "ontap_exam_history_v1";
  const COURSE_DATA = window.COURSE_DATA || { subjects: [], byId: {} };
  const ENGINE = window.ESSAY_ENGINE;

  const ICONS = {
    diagram: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="3" width="7" height="6" rx="1.5"/><rect x="8.5" y="15" width="7" height="6" rx="1.5"/><path d="M6.5 9v3a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1V9"/><path d="M12 13v2"/></svg>`,
    notes: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
    quiz: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
    split: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="3" x2="12" y2="21"/></svg>`,
    pen: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`,
    target: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>`,
    book: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    steps: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg>`,
    tip: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/></svg>`,
    warn: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    example: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6v4l4 9a2 2 0 0 1-1.8 3H6.8A2 2 0 0 1 5 16l4-9V3z"/><line x1="9" y1="3" x2="15" y2="3"/><line x1="7.5" y1="12" x2="16.5" y2="12"/></svg>`,
    info: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="16"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
    grid: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`,
    save: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>`,
    marker: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h6l10-10a2.5 2.5 0 0 0-3.5-3.5L5 17.5z"/><path d="M12.5 6.5l3.5 3.5"/><path d="M3 21l1.5-4"/></svg>`,
    layers: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    cards: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 2h8"/><path d="M9 12h6"/></svg>`,
    zoom: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`,
    sliders: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h11"/><path d="M20 7h1"/><circle cx="17" cy="7" r="3"/><path d="M3 17h1"/><path d="M10 17h11"/><circle cx="7" cy="17" r="3"/></svg>`,
    monitor: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>`,
    sun: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m4.9 19.1 1.4-1.4"/><path d="m17.7 6.3 1.4-1.4"/></svg>`,
    moon: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`,
    flame: `<svg class="svg-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
  };

  function loadJson(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "{}");
    } catch {
      return {};
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      /* ignore quota errors */
    }
  }

  const progress = loadJson(STORAGE_KEY);
  const userNotes = loadJson(NOTES_KEY);
  const hlStore = loadJson(HL_KEY);
  // Mock-exam history: { [subjectId]: [ { id, ts, total, right, gocTotal, gocRight, byCh[], wrong[], essays{} }, ... ] }
  const examHistory = loadJson(EXAM_KEY);

  const MAX_EXAM_HISTORY = 30;

  function getExamHistory(subjectId) {
    return Array.isArray(examHistory[subjectId]) ? examHistory[subjectId] : [];
  }

  // Lưu/ghi đè một lần thi theo id (upsert). Mới nhất xếp đầu, giữ tối đa MAX_EXAM_HISTORY lần.
  function persistExamAttempt(subjectId, attempt) {
    let list = getExamHistory(subjectId).filter((a) => a.id !== attempt.id);
    list.unshift(attempt);
    if (list.length > MAX_EXAM_HISTORY) list = list.slice(0, MAX_EXAM_HISTORY);
    examHistory[subjectId] = list;
    saveJson(EXAM_KEY, examHistory);
  }

  function deleteExamAttempt(subjectId, id) {
    examHistory[subjectId] = getExamHistory(subjectId).filter((a) => a.id !== id);
    if (examHistory[subjectId].length === 0) delete examHistory[subjectId];
    saveJson(EXAM_KEY, examHistory);
  }

  function clearExamHistory(subjectId) {
    delete examHistory[subjectId];
    saveJson(EXAM_KEY, examHistory);
  }

  function fmtExamDate(ts) {
    try {
      return new Date(ts).toLocaleString("vi-VN", {
        day: "2-digit", month: "2-digit", year: "numeric",
        hour: "2-digit", minute: "2-digit",
      });
    } catch {
      return "";
    }
  }

  // Chapter view & study state
  const quizState = {
    key: "",
    viewTab: "micro", // "micro" | "flashcard" | "lesson" | "quiz"
    splitView: false,
    // Micro-learning step state
    stepIndex: 0,
    stepQIndex: 0,
    stepPendingMulti: new Set(),
    // Flashcard deck state
    fcFilter: "all", // "all" | "goc"
    fcDeck: [],
    fcTotal: 0,
    fcMastered: new Set(),
    fcFlipped: false,
    // Full quiz state
    mode: "all", // "all" | "wrong" | "goc" | "topic" | "todo"
    topicTitle: "",
    queue: [],
    index: 0,
    showResult: false,
    showRelatedNote: false,
    showQuestionNote: false,
    pendingMulti: new Set(),
    redo: new Set(), // câu đã làm từ trước, phải trả lời lại trong lượt này
    optOrder: {}, // { [questionId]: [khóa gốc theo thứ tự hiển thị] }
    drillOpen: false,
    drillDraft: null,
    // Live correct streak
    streak: 0,
  };

  // Current active chapter reference (used by keyboard handler & theme sync)
  let activeChapterCtx = null;

  // Mock Exam state
  const examState = {
    subjectId: "",
    data: null,
    qIndex: 0,
    answers: {},
    submitted: false,
    essayResults: {},
    attemptId: null,
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInlineMd(text) {
    return esc(text)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>");
  }

  /* ------------------------------------------------------------------
     DARK MODE SWITCH (Light Soft Sky & Sage <-> True Pitch Black #000)
     ------------------------------------------------------------------ */
  const THEME_KEY = "ontap_theme_v1";

  function isDarkTheme() {
    return document.documentElement.dataset.theme === "dark";
  }

  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  const THEME_MODES = {
    system: { label: "Hệ thống", icon: "monitor", next: "light" },
    light: { label: "Sáng", icon: "sun", next: "dark" },
    dark: { label: "Tối", icon: "moon", next: "system" },
  };
  let themePref = "system";

  function readThemePref() {
    try {
      const v = localStorage.getItem(THEME_KEY);
      return v === "dark" || v === "light" ? v : "system";
    } catch {
      return "system";
    }
  }

  function setThemePref(pref, persist) {
    themePref = pref;
    const mode = THEME_MODES[pref];
    const sw = document.getElementById("btn-theme-switch");
    if (sw) {
      sw.innerHTML = `${ICONS[mode.icon]}<span class="theme-switch-label">${mode.label}</span>`;
      const text = `Giao diện: ${mode.label}. Bấm để chuyển sang ${THEME_MODES[mode.next].label}`;
      sw.setAttribute("aria-label", text);
      sw.title = text;
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, pref);
      } catch {}
    }
    applyTheme(pref === "system" ? systemDark.matches : pref === "dark");
  }

  function applyTheme(dark) {
    const changed = dark !== isDarkTheme();
    if (dark) document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;

    const csMeta = document.querySelector('meta[name="color-scheme"]');
    if (csMeta) csMeta.content = dark ? "dark" : "light";
    const tcMeta = document.querySelector('meta[name="theme-color"]');
    if (tcMeta) tcMeta.content = dark ? "#000000" : "#f2f6fa";
    if (changed) reRenderVisibleMermaid();
  }

  function initThemeSwitch() {
    const sw = document.getElementById("btn-theme-switch");
    setThemePref(readThemePref(), false);
    if (sw) sw.addEventListener("click", () => setThemePref(THEME_MODES[themePref].next, true));
    systemDark.addEventListener("change", () => {
      if (themePref === "system") setThemePref("system", false);
    });
    window.addEventListener("storage", (e) => {
      if (e.key === THEME_KEY || e.key === null) setThemePref(readThemePref(), false);
    });
  }

  function setActiveSubjectTheme(subjectId) {
    if (subjectId) document.body.dataset.subject = subjectId;
    else delete document.body.dataset.subject;
  }

  /* ------------------------------------------------------------------
     DIAGRAM ZOOM LIGHTBOX (<dialog closedby="any"> + Safari fallback)
     ------------------------------------------------------------------ */
  function initDiagramModal() {
    const dialog = document.getElementById("diagram-modal");
    if (!dialog) return;
    // Mandatory Safari fallback when closedBy is unsupported
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      dialog.addEventListener("click", (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) dialog.close();
      });
    }
  }

  function openDiagramModal(title, svgEl) {
    const dialog = document.getElementById("diagram-modal");
    const titleEl = document.getElementById("diagram-modal-title");
    const bodyEl = document.getElementById("diagram-modal-body");
    if (!dialog || !titleEl || !bodyEl || !svgEl) return;
    titleEl.textContent = title || "Sơ đồ kiến thức";
    bodyEl.innerHTML = "";
    const clone = svgEl.cloneNode(true);
    clone.removeAttribute("style");
    bodyEl.appendChild(clone);
    if (typeof dialog.showModal === "function") dialog.showModal();
  }

  function bindDiagramZoomButtons(container) {
    if (!container) return;
    container.querySelectorAll("[data-zoom-diagram]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".diagram-card, .step-diagram-drawer");
        if (!card) return;
        const svg = card.querySelector(".mermaid-stage svg");
        if (svg) openDiagramModal(btn.dataset.zoomDiagram || "Sơ đồ", svg);
      });
    });
  }

  /* ------------------------------------------------------------------
     HIGHLIGHT CÁ NHÂN THEO LỰA CHỌN (ontap_highlights_v2)
     ------------------------------------------------------------------ */
  function saveHlStore() { saveJson(HL_KEY, hlStore); }
  function qHighlights(subjectId, questionId) {
    return (hlStore[subjectId] && hlStore[subjectId][questionId]) || [];
  }
  function setQHighlights(subjectId, questionId, arr) {
    if (!hlStore[subjectId]) hlStore[subjectId] = {};
    if (arr && arr.length) hlStore[subjectId][questionId] = arr;
    else {
      delete hlStore[subjectId][questionId];
      if (!Object.keys(hlStore[subjectId]).length) delete hlStore[subjectId];
    }
    saveHlStore();
  }
  function hlCount() {
    let spans = 0, qs = 0;
    for (const s of Object.values(hlStore))
      for (const arr of Object.values(s)) { qs++; spans += arr.length; }
    return { spans, qs };
  }

  function compileLiteralRegex(list) {
    if (!list || !list.length) return null;
    const alts = list
      .slice()
      .sort((a, b) => b.length - a.length)
      .map((k) =>
        esc(String(k))
          .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
          .replace(/\s+/g, "\\s+")
      )
      .filter(Boolean);
    if (!alts.length) return null;
    return new RegExp(`(${alts.join("|")})`, "g");
  }

  // Từ khóa tô sẵn & mẹo nhớ (questions/<môn>/ghi-nho.md), bật mặc định
  let presetOn = loadJson(PRESET_KEY).on !== false;

  const USER_MARK = `<mark class="hl-user" title="Bấm để bỏ tô">`;
  const KEY_MARK = `<mark class="hl-key">`;

  function wrapOutsideMarks(html, re, openTag) {
    if (!re) return html;
    return html
      .split(/(<mark[^>]*>[\s\S]*?<\/mark>)/g)
      .map((seg) =>
        seg.indexOf("<mark") === 0
          ? seg
          : seg.replace(re, (m) => `${openTag}${m}</mark>`)
      )
      .join("");
  }

  // Tô đỏ (tự bôi) trước, tô vàng (presetList) chỉ bọc phần còn lại nên không lồng nhau
  function highlightText(raw, subjectId, questionId, presetList) {
    let html = esc(String(raw == null ? "" : raw));
    if (questionId) html = wrapOutsideMarks(html, compileLiteralRegex(qHighlights(subjectId, questionId)), USER_MARK);
    if (presetOn) html = wrapOutsideMarks(html, compileLiteralRegex(presetList), KEY_MARK);
    return html;
  }

  // Chữ của một lựa chọn; chỉ truyền reveal = true khi đáp án đã được phép lộ
  function optionTextHtml(q, opt, reveal) {
    return highlightText(opt.text, null, null, reveal && q.dapAn.includes(opt.key) ? q.hlA : null);
  }

  // SVG đã vẽ của sơ đồ câu hỏi, để vẽ lại màn hình (bấm đáp án, Next) không bị nháy
  const qDiagramCache = new Map();

  // Sơ đồ của câu hỏi; chưa trả lời thì dùng bản che tên lộ đáp án
  function questionDiagramHtml(q, reveal) {
    if (!q.soDo) return "";
    const src = reveal ? q.soDo.dap : q.soDo.hoi;
    const svg = qDiagramCache.get(`${isDarkTheme() ? "dark" : "light"}|${src}`);
    const pre = svg
      ? `<pre class="mermaid" data-processed="true" data-mermaid-src="${esc(src)}">${svg}</pre>`
      : `<pre class="mermaid">${esc(src)}</pre>`;
    const note = !reveal && q.soDo.hoi !== q.soDo.dap ? `<div class="q-diagram-note">Tên lớp lộ đáp án được thay bằng X, Y; trả lời xong sẽ hiện tên thật.</div>` : "";
    return `<div class="q-diagram"><div class="mermaid-stage">${pre}</div>${note}</div>`;
  }

  function memoTipHtml(q) {
    if (!presetOn || !q.meo) return "";
    return `<div class="memo-tip">${ICONS.tip}<span><strong>Mẹo nhớ:</strong> ${esc(q.meo)}</span></div>`;
  }

  function getSelectionWithin(containerEl) {
    const sel = window.getSelection && window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return "";
    if (!containerEl || !containerEl.contains(sel.anchorNode) || !containerEl.contains(sel.focusNode)) return "";
    return sel.toString().replace(/\s+/g, " ").trim();
  }

  let hlPanelOpen = false;

  function updateHlButton() {
    const btn = document.getElementById("btn-hl-manager");
    if (!btn) return;
    const { spans } = hlCount();
    btn.innerHTML = `${ICONS.save} Highlight${spans ? ` (${spans})` : ""}`;
    btn.classList.toggle("btn-primary", hlPanelOpen);
  }

  function downloadHlJson() {
    const blob = new Blob([JSON.stringify(hlStore, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "highlight-ontap.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importHlJson(file, subj, ch) {
    const reader = new FileReader();
    reader.onload = () => {
      let data;
      try {
        data = JSON.parse(String(reader.result));
      } catch {
        alert("File JSON không hợp lệ.");
        return;
      }
      if (!data || typeof data !== "object") {
        alert("File JSON không đúng định dạng highlight.");
        return;
      }
      for (const sid of Object.keys(data)) {
        if (!data[sid] || typeof data[sid] !== "object") continue;
        if (!hlStore[sid]) hlStore[sid] = {};
        for (const qid of Object.keys(data[sid])) {
          const arr = data[sid][qid];
          if (Array.isArray(arr) && arr.length) hlStore[sid][qid] = arr.map(String);
        }
      }
      saveHlStore();
      refreshAfterHlChange(subj, ch);
      alert("Đã nhập highlight từ file. Các câu tương ứng sẽ được tô theo file của bạn.");
    };
    reader.readAsText(file);
  }

  function refreshAfterHlChange(subj, ch) {
    updateChapterWorkspace(subj, ch, false);
    updateHlButton();
    renderHlManager(subj, ch);
  }

  function renderHlManager(subj, ch) {
    const mount = document.getElementById("hl-manager-mount");
    if (!mount) return;
    if (!hlPanelOpen) { mount.innerHTML = ""; return; }
    const { spans, qs } = hlCount();
    mount.innerHTML = `
      <div class="hl-panel">
        <div class="hl-info">
          Bôi đen một đoạn trong câu hỏi rồi bấm <strong>Thêm highlight</strong> để tô đỏ đoạn đó; bấm vào đoạn đỏ để bỏ.
          Highlight lưu trên trình duyệt này${spans ? ` — hiện có <strong>${spans}</strong> đoạn trong <strong>${qs}</strong> câu` : ""}.
        </div>
        ${
          ch.questions.some((q) => q.meo)
            ? `<button type="button" class="drill-switch" id="hl-preset-toggle" role="switch" aria-checked="${presetOn}">
                 <span class="drill-switch-text"><strong>Từ khóa tô sẵn &amp; mẹo nhớ</strong><span>Tô vàng; tắt đi khi muốn tự kiểm tra như thi thật</span></span>
                 <span class="drill-switch-track" aria-hidden="true"><span class="drill-switch-thumb"></span></span>
               </button>`
            : ""
        }
        <div class="hl-add-row">
          <button type="button" class="btn btn-primary btn-sm" id="hl-export" ${spans ? "" : "disabled"}>${ICONS.save} Xuất file JSON</button>
          <button type="button" class="btn btn-sm" id="hl-import-btn">Nhập file JSON</button>
          <input type="file" id="hl-import" accept="application/json,.json" hidden>
          <button type="button" class="btn btn-sm" id="hl-clear" ${spans ? "" : "disabled"}>Xóa tất cả</button>
        </div>
        <div class="hl-hint">Mang sang điện thoại: xuất file ở máy này → mở web trên điện thoại → bấm "Nhập file JSON" và chọn file.</div>
      </div>
    `;

    const presetBtn = mount.querySelector("#hl-preset-toggle");
    if (presetBtn) {
      presetBtn.addEventListener("click", () => {
        presetOn = !presetOn;
        saveJson(PRESET_KEY, { on: presetOn });
        refreshAfterHlChange(subj, ch);
      });
    }
    mount.querySelector("#hl-export").addEventListener("click", downloadHlJson);
    const fileInput = mount.querySelector("#hl-import");
    mount.querySelector("#hl-import-btn").addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) importHlJson(f, subj, ch);
      e.target.value = "";
    });
    mount.querySelector("#hl-clear").addEventListener("click", () => {
      if (!confirm("Xóa toàn bộ highlight đã lưu trên trình duyệt này?")) return;
      for (const k of Object.keys(hlStore)) delete hlStore[k];
      saveHlStore();
      refreshAfterHlChange(subj, ch);
    });
  }

  function bindQuestionHighlightEvents(scopeEl, subj, q, onRedraw) {
    const addHlBtn = scopeEl.querySelector("[data-act='add-hl']");
    if (addHlBtn) {
      addHlBtn.addEventListener("mousedown", (e) => e.preventDefault());
      addHlBtn.addEventListener("click", () => {
        const qText = scopeEl.querySelector("[data-hl-target]");
        const picked = getSelectionWithin(qText);
        const hint = scopeEl.querySelector("[data-hl-hint]");
        if (!picked) {
          if (hint) hint.textContent = "Hãy bôi đen một đoạn chữ trong câu hỏi trước đã.";
          return;
        }
        const arr = qHighlights(subj.id, q.id).slice();
        if (!arr.includes(picked)) arr.push(picked);
        setQHighlights(subj.id, q.id, arr);
        if (window.getSelection) window.getSelection().removeAllRanges();
        updateHlButton();
        onRedraw();
      });
    }
    const clearHlBtn = scopeEl.querySelector("[data-act='clear-hl']");
    if (clearHlBtn) {
      clearHlBtn.addEventListener("click", () => {
        setQHighlights(subj.id, q.id, []);
        updateHlButton();
        onRedraw();
      });
    }
    scopeEl.querySelectorAll("mark.hl-user").forEach((mk) => {
      mk.addEventListener("click", () => {
        const t = mk.textContent.replace(/\s+/g, " ").trim();
        setQHighlights(subj.id, q.id, qHighlights(subj.id, q.id).filter((x) => x !== t));
        updateHlButton();
        onRedraw();
      });
    });
  }

  /* ------------------------------------------------------------------
     PROGRESS, MATH & MERMAID RENDERERS
     ------------------------------------------------------------------ */
  function sameSet(a, b) {
    if (a.length !== b.length) return false;
    const s = new Set(a);
    return b.every((x) => s.has(x));
  }

  function getSubjProgress(subjId) {
    if (!progress[subjId]) progress[subjId] = {};
    return progress[subjId];
  }

  function getChapterStats(subjId, chapter) {
    const sp = getSubjProgress(subjId);
    let done = 0;
    let right = 0;
    for (const q of chapter.questions) {
      const rec = sp[q.id];
      if (rec) {
        done++;
        if (rec.correct) right++;
      }
    }
    return { done, right, total: chapter.questions.length };
  }

  function recordAnswer(subjId, q, selectedKeys) {
    const sp = getSubjProgress(subjId);
    const isCorrect = sameSet(selectedKeys, q.dapAn);
    sp[q.id] = { selected: selectedKeys, correct: isCorrect };
    quizState.redo.delete(q.id);
    quizState.streak = isCorrect ? quizState.streak + 1 : 0;
    saveJson(STORAGE_KEY, progress);
    refreshSidebarStats(subjId);
    return isCorrect;
  }

  function refreshSidebarStats(subjId) {
    const subj = COURSE_DATA.byId[subjId];
    if (!subj) return;
    subj.chapters.forEach((c) => {
      const el = document.querySelector(`[data-sidebar-ch="${c.id}"] .sidebar-stat`);
      if (!el) return;
      const st = getChapterStats(subj.id, c);
      el.textContent = `${st.done}/${st.total}`;
    });
  }

  function renderMath(el) {
    if (typeof window.renderMathInElement === "function" && el) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
        ],
        throwOnError: false,
      });
    }
  }

  let mermaidRenderedMode = "";
  async function renderMermaidIn(container) {
    if (!window.mermaid || !container) return;
    const mode = isDarkTheme() ? "dark" : "light";
    if (mermaidRenderedMode !== mode) {
      mermaidRenderedMode = mode;
      window.mermaid.initialize({
        startOnLoad: false,
        securityLevel: "loose",
        theme: "base",
        themeVariables:
          mode === "dark"
            ? {
                background: "#080808",
                primaryColor: "#141414",
                primaryTextColor: "#f5f5f5",
                primaryBorderColor: "#525252",
                lineColor: "#a3a3a3",
                secondaryColor: "#1a1a1a",
                tertiaryColor: "#0d0d0d",
                clusterBkg: "#0d0d0d",
                clusterBorder: "#3a3a3a",
                edgeLabelBackground: "#0d0d0d",
                actorBkg: "#141414",
                actorBorder: "#525252",
                actorTextColor: "#f5f5f5",
                signalColor: "#d4d4d4",
                signalTextColor: "#f5f5f5",
                fontFamily: "Inter, system-ui, sans-serif",
                fontSize: "13px",
              }
            : {
                background: "#f8fbfe",
                primaryColor: "#e6f0ff",
                primaryTextColor: "#0f223a",
                primaryBorderColor: "#3b82f6",
                lineColor: "#475569",
                secondaryColor: "#e3f7f2",
                tertiaryColor: "#fef4df",
                clusterBkg: "#f2f6fa",
                clusterBorder: "#9ac2fa",
                edgeLabelBackground: "#ffffff",
                fontFamily: "Inter, system-ui, sans-serif",
                fontSize: "13px",
              },
      });
    }
    const nodes = Array.from(container.querySelectorAll(".mermaid:not([data-processed])")).filter(
      (n) => n.offsetParent !== null
    );
    if (!nodes.length) return;
    nodes.forEach((n) => {
      if (!n.dataset.mermaidSrc) n.dataset.mermaidSrc = n.textContent;
    });
    try {
      await window.mermaid.run({ nodes });
      nodes.forEach((n) => {
        if (n.closest(".q-diagram") && n.querySelector("svg")) qDiagramCache.set(`${mode}|${n.dataset.mermaidSrc}`, n.innerHTML);
      });
    } catch (err) {
      console.warn("Mermaid render warning:", err);
    }
  }

  function reRenderVisibleMermaid() {
    if (!window.mermaid) return;
    const app = document.getElementById("app");
    if (!app) return;
    app.querySelectorAll(".mermaid[data-processed]").forEach((n) => {
      if (n.dataset.mermaidSrc) {
        n.removeAttribute("data-processed");
        n.textContent = n.dataset.mermaidSrc;
      }
    });
    mermaidRenderedMode = "";
    renderMermaidIn(app);
  }

  /* ========================================================================
     SHARED INTERACTIVE ESSAY WIDGET (Used in Mock Exam & Subject Page)
     ======================================================================== */
  function mountInteractiveEssay(container, initialProblem, onScoreChange) {
    let prob = initialProblem;

    function render() {
      if (prob.type === "numeric") {
        container.innerHTML = `
          <div class="essay-practice-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <strong>${esc(prob.title)}</strong>
              <button type="button" class="btn btn-sm" data-act="regen">Đề mới</button>
            </div>
            <div class="essay-prompt">${prob.promptLatex}</div>
            <div class="essay-input-grid">
              ${prob.fields
                .map(
                  (f) => `
                    <div class="essay-field" data-fkey="${f.key}">
                      <label>${f.label}</label>
                      <div class="input-unit-row">
                        <input type="text" inputmode="decimal" data-inp="${f.key}" placeholder="Nhập số (VD: 7,98)">
                        ${
                          f.units.length > 1 || f.units[0] !== ""
                            ? `<select data-unit="${f.key}">${f.units
                                .map((u) => `<option value="${u}" ${u === f.defaultUnit ? "selected" : ""}>${u}</option>`)
                                .join("")}</select>`
                            : ""
                        }
                      </div>
                      <div class="field-hint" data-hint="${f.key}"></div>
                    </div>
                  `
                )
                .join("")}
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <button type="button" class="btn btn-primary btn-sm" data-act="check">Kiểm tra</button>
              <span data-score-badge style="font-size:13.5px;font-weight:600;"></span>
            </div>
            <div data-solution style="margin-top:12px;"></div>
          </div>
        `;

        renderMath(container);

        container.querySelector('[data-act="regen"]').addEventListener("click", () => {
          prob = ENGINE.generateById(prob.id);
          if (onScoreChange) onScoreChange(prob.id, null);
          render();
        });

        container.querySelector('[data-act="check"]').addEventListener("click", () => {
          let okCount = 0;
          prob.fields.forEach((f) => {
            const inp = container.querySelector(`[data-inp="${f.key}"]`);
            const unitSel = container.querySelector(`[data-unit="${f.key}"]`);
            const wrap = container.querySelector(`[data-fkey="${f.key}"]`);
            const hint = container.querySelector(`[data-hint="${f.key}"]`);
            const unit = unitSel ? unitSel.value : f.defaultUnit;
            const res = ENGINE.gradeField(inp.value, unit, f);

            wrap.classList.remove("is-ok", "is-err");
            hint.classList.remove("ok", "err");
            if (res.ok) {
              okCount++;
              wrap.classList.add("is-ok");
              hint.classList.add("ok");
              hint.textContent = `Đúng (đáp án: ${f.displayExp})`;
            } else {
              wrap.classList.add("is-err");
              hint.classList.add("err");
              hint.textContent = res.empty
                ? `Chưa nhập — Đáp án đúng: ${f.displayExp}`
                : `Chưa đúng — Đáp án đúng: ${f.displayExp}`;
            }
          });

          const summaryLabel = `đúng ${okCount}/${prob.fields.length} ô`;
          container.querySelector("[data-score-badge]").textContent = `Kết quả: ${summaryLabel}`;
          if (onScoreChange) onScoreChange(prob.id, summaryLabel);

          const solBox = container.querySelector("[data-solution]");
          solBox.innerHTML = prob.solutionSteps
            .map(
              (st) => `
                <div class="step-card">
                  <div class="step-label">${st.label}</div>
                  <div>${st.math}</div>
                </div>
              `
            )
            .join("");
          renderMath(solBox);
        });
      } else {
        container.innerHTML = `
          <div class="essay-practice-box">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
              <strong>${esc(prob.title)}</strong>
              <button type="button" class="btn btn-sm" data-act="regen">Đề mới</button>
            </div>
            <div class="essay-prompt">${formatInlineMd(prob.promptLatex)}</div>
            <div class="essay-textarea-group">
              <div>
                <label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px;">1. Ba nguy cơ mất an toàn thông tin:</label>
                <textarea placeholder="Nhập 3 nguy cơ..."></textarea>
              </div>
              <div>
                <label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px;">2. Ba biện pháp bảo vệ:</label>
                <textarea placeholder="Nhập 3 biện pháp..."></textarea>
              </div>
              <div>
                <label style="font-size:13px;font-weight:600;display:block;margin-bottom:4px;">3. Hai việc cần thực hiện ngay khi bị truy cập trái phép:</label>
                <textarea placeholder="Nhập 2 hành động khẩn cấp..."></textarea>
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <button type="button" class="btn btn-primary btn-sm" data-act="show-sample">Xem đáp án mẫu</button>
              <span data-self-score style="font-size:13.5px;font-weight:600;"></span>
            </div>
            <div data-sample-area></div>
          </div>
        `;

        container.querySelector('[data-act="regen"]').addEventListener("click", () => {
          prob = ENGINE.generateEssay4();
          if (onScoreChange) onScoreChange(4, null);
          render();
        });

        container.querySelector('[data-act="show-sample"]').addEventListener("click", () => {
          const area = container.querySelector("[data-sample-area]");
          const totalItems = prob.checklist.length;
          area.innerHTML = `
            <div class="checklist-box">
              <div style="font-weight:700;">Đáp án mẫu &amp; Checklist tự chấm (tick các ý bạn đã nêu):</div>
              ${prob.checklist
                .map(
                  (item, idx) => `
                    <label class="checklist-row">
                      <input type="checkbox" data-chk="${idx}">
                      <span><strong>[${esc(item.group)}]</strong> ${esc(item.text)}</span>
                    </label>
                  `
                )
                .join("")}
            </div>
          `;
          const updateSelf = () => {
            const ticked = area.querySelectorAll('input[type="checkbox"]:checked').length;
            const label = `tự chấm ${ticked}/${totalItems} ý`;
            container.querySelector("[data-self-score]").textContent = `Kết quả: ${label}`;
            if (onScoreChange) onScoreChange(4, label);
          };
          area.querySelectorAll('input[type="checkbox"]').forEach((cb) => cb.addEventListener("change", updateSelf));
          updateSelf();
        });
      }
    }

    render();
  }

  /* ========================================================================
     ROUTER
     ======================================================================== */
  function parseRoute() {
    const hash = (location.hash || "#/").replace(/^#/, "");
    const parts = hash.split("/").filter(Boolean);
    if (parts[0] === "subject" && parts[1]) {
      if (parts[2] === "chapter" && parts[3]) {
        return { screen: "chapter", subjectId: parts[1], chapterId: Number(parts[3]) };
      }
      if (parts[2] === "exam") {
        return { screen: "exam", subjectId: parts[1] };
      }
      return { screen: "subject", subjectId: parts[1] };
    }
    return { screen: "home" };
  }

  function setBreadcrumb(items) {
    const nav = document.getElementById("breadcrumb");
    nav.innerHTML = items
      .map((it, i) => {
        const isLast = i === items.length - 1;
        const sep = i > 0 ? `<span class="sep">/</span>` : "";
        return isLast
          ? `${sep}<span class="current">${esc(it.label)}</span>`
          : `${sep}<a href="${it.href}">${esc(it.label)}</a>`;
      })
      .join("");
  }

  /* ========================================================================
     SCREEN 1: HOME
     ======================================================================== */
  function renderHome() {
    activeChapterCtx = null;
    setActiveSubjectTheme("");
    setBreadcrumb([{ label: "Trang chủ", href: "#/" }]);
    const app = document.getElementById("app");

    let grandTotal = 0;
    let grandDone = 0;
    let grandRight = 0;

    const cards = COURSE_DATA.subjects
      .map((s) => {
        const full = COURSE_DATA.byId[s.id];
        let done = 0;
        let right = 0;
        for (const ch of full.chapters) {
          if (ch.excludeFromExam) continue;
          const st = getChapterStats(s.id, ch);
          done += st.done;
          right += st.right;
        }
        grandTotal += s.totalQuestions;
        grandDone += done;
        grandRight += right;

        const pct = s.totalQuestions ? Math.round((done / s.totalQuestions) * 100) : 0;
        return `
          <a class="course-card subject-card" data-subject="${esc(s.id)}" href="#/subject/${s.id}">
            <div class="card-top">
              <span class="card-code-pill">${esc(s.code)}</span>
              ${s.totalGoc > 0 ? `<span class="badge badge-goc">${s.totalGoc} câu gốc</span>` : `<span class="badge">${s.totalQuestions} câu ôn tập</span>`}
            </div>
            <h2 class="card-title">${esc(s.name)}</h2>
            <div style="font-size:13.5px;color:var(--muted);">${esc(s.subtitle)}</div>
            <div class="progress-track"><div class="progress-fill ${pct === 100 ? "done" : ""}" style="width:${pct}%"></div></div>
            <div class="card-meta">
              <span>${s.chapterCount} mục học · ${s.totalQuestions} câu</span>
              <span>Đã làm ${done}/${s.totalQuestions} (Đúng ${right})</span>
            </div>
          </a>
        `;
      })
      .join("");

    const overallPct = grandTotal ? Math.round((grandDone / grandTotal) * 100) : 0;

    app.innerHTML = `
      <div class="narrow-view">
        <section class="home-hero">
          <div>
            <div class="home-hero-kicker">${ICONS.layers} Học từng chặng · Lật thẻ · Thi thử</div>
            <h1>Khóa học ôn tập cuối kỳ</h1>
            <p>Học gọn từng chủ điểm, mở sơ đồ khi cần rồi làm ngay vài câu trắc nghiệm kế bên để nhớ sâu mà không bị ngộp chữ.</p>
          </div>
          <div class="home-stats">
            <div class="home-stat-pill">
              <div class="home-stat-val">${COURSE_DATA.subjects.length}</div>
              <div class="home-stat-lbl">Môn học</div>
            </div>
            <div class="home-stat-pill">
              <div class="home-stat-val">${grandDone}/${grandTotal}</div>
              <div class="home-stat-lbl">Đã ôn (${overallPct}%)</div>
            </div>
          </div>
        </section>

        <div class="subject-grid">${cards}</div>
      </div>
    `;
  }

  /* ========================================================================
     SCREEN 2: SUBJECT
     ======================================================================== */
  function renderSubject(subjectId) {
    const subj = COURSE_DATA.byId[subjectId];
    if (!subj) return renderHome();
    activeChapterCtx = null;
    setActiveSubjectTheme(subj.id);

    setBreadcrumb([
      { label: "Trang chủ", href: "#/" },
      { label: subj.code, href: `#/subject/${subj.id}` },
    ]);

    let totalDone = 0;
    let totalRight = 0;
    const chapterCards = subj.chapters
      .map((ch) => {
        const st = getChapterStats(subj.id, ch);
        if (!ch.excludeFromExam) {
          totalDone += st.done;
          totalRight += st.right;
        }
        const pct = st.total ? Math.round((st.done / st.total) * 100) : 0;
        const topicCount = lessonTopics(ch).length;
        const diagCount = lessonDiagrams(ch).length;
        return `
          <a class="course-card" href="#/subject/${subj.id}/chapter/${ch.id}">
            <div class="card-top">
              <span class="card-code-pill">${esc(ch.code)}</span>
              <div style="display:flex;gap:5px;flex-wrap:wrap;">
                ${topicCount > 0 ? `<span class="badge">${topicCount} chặng</span>` : ""}
                ${diagCount > 0 ? `<span class="badge">${diagCount} sơ đồ</span>` : ""}
                ${ch.gocCount > 0 ? `<span class="badge badge-goc">${ch.gocCount} câu gốc</span>` : `<span class="badge">${ch.questionCount} câu</span>`}
              </div>
            </div>
            <h3 class="card-title">${esc(ch.title)}</h3>
            ${
              ch.simpleDrill
                ? `<div style="font-size:13px;color:var(--muted);line-height:1.48;">${ch.questionCount} câu đề cương, tự chọn số câu mỗi lượt và đảo câu — bấm đáp án để xem đúng/sai ngay.</div>`
                : ch.quizOnly
                ? `<div style="font-size:13px;color:var(--muted);line-height:1.48;">Chỉ gồm ${ch.questionCount} câu hỏi và đáp án gốc để ôn tập trực tiếp.</div>`
                : ch.lesson && ch.lesson.overview
                ? `<div style="font-size:13px;color:var(--muted);line-height:1.48;">${esc(ch.lesson.overview)}</div>`
                : ""
            }
            <div class="progress-track"><div class="progress-fill ${pct === 100 ? "done" : ""}" style="width:${pct}%"></div></div>
            <div class="card-meta">
              <span>Đã làm ${st.done}/${st.total}</span>
              <span>Đúng ${st.right}/${st.done || 0}</span>
            </div>
          </a>
        `;
      })
      .join("");

    const essaysHtml = (subj.essays || [])
      .map((es) => {
        const formulaBlock = es.formulas
          ? `
            <div class="formula-card">
              <h4>Công thức cần nhớ</h4>
              <div>${es.formulas.join("")}</div>
              ${es.legend ? `<ul class="legend-list">${es.legend.map((l) => `<li>${l}</li>`).join("")}</ul>` : ""}
            </div>
          `
          : "";

        const stepsBlock = es.steps
          ? es.steps
              .map(
                (st) => `
                  <div class="step-card">
                    <div class="step-label">${esc(st.label)}</div>
                    <div>${st.math}</div>
                  </div>
                `
              )
              .join("")
          : "";

        const outlineBlock = es.outline
          ? es.outline
              .map(
                (sec) => `
                  <div class="step-card">
                    <div class="step-label">${esc(sec.heading)}</div>
                    <ul class="summary-list" style="margin-top:6px;">
                      ${sec.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}
                    </ul>
                  </div>
                `
              )
              .join("")
          : "";

        const variantsBlock = es.variants
          ? `
            <div style="margin-top:12px;">
              <div style="font-size:13.5px;font-weight:700;margin-bottom:6px;">Biến thể đổi số (bấm để xem lời giải)</div>
              ${es.variants
                .map(
                  (v) => `
                    <details class="variant-item">
                      <summary>${v.title}</summary>
                      <div class="variant-sol">${v.solution}</div>
                    </details>
                  `
                )
                .join("")}
            </div>
          `
          : "";

        return `
          <details class="essay-card">
            <summary>${esc(es.title)}</summary>
            <div class="essay-body">
              ${formulaBlock}
              <div class="essay-prompt"><strong>Đề gốc:</strong> ${es.originalPrompt}</div>
              ${stepsBlock}
              ${outlineBlock}
              ${variantsBlock}
              <div style="margin-top:14px;">
                <button type="button" class="btn btn-primary btn-sm" data-open-lab="${es.id}">Tự làm với số ngẫu nhiên</button>
                <div id="subject-essay-lab-${es.id}"></div>
              </div>
            </div>
          </details>
        `;
      })
      .join("");

    const hasEssays = Array.isArray(subj.essays) && subj.essays.length > 0;
    const app = document.getElementById("app");
    app.innerHTML = `
      <div class="narrow-view">
        <div class="page-header subject-head-row">
          <div>
            <div class="badge badge-goc" style="margin-bottom:8px;">${esc(subj.code)}</div>
            <h1>${esc(subj.name)}</h1>
            <p>${subj.totalQuestions} câu trắc nghiệm${subj.totalGoc > 0 ? ` (${subj.totalGoc} câu đề cương/gốc)` : ""} · Đã làm ${totalDone}/${subj.totalQuestions} (Đúng ${totalRight})</p>
          </div>
          <a class="btn btn-primary" href="#/subject/${subj.id}/exam" id="btn-go-exam">${ICONS.quiz} ${hasEssays ? "Thi thử (40 câu + 4 tự luận)" : "Thi thử (40 câu · 60 phút)"}</a>
        </div>

        <h2 class="section-title">Lộ trình các chương</h2>
        <div class="chapter-grid">${chapterCards}</div>

        <h2 class="section-title">Lịch sử thi thử &amp; chương cần ôn</h2>
        <section class="box" id="exam-history-box">${examHistoryHtml(subj)}</section>

        ${
          hasEssays
            ? `<h2 class="section-title">Bài tập tự luận</h2>
               <div id="essays-container">${essaysHtml}</div>`
            : ""
        }
      </div>
    `;

    document.getElementById("btn-go-exam").addEventListener("click", () => {
      examState.data = null;
    });

    app.querySelectorAll("[data-open-lab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.openLab);
        const mountEl = document.getElementById(`subject-essay-lab-${id}`);
        mountInteractiveEssay(mountEl, ENGINE.generateById(id), null);
      });
    });

    renderMath(document.getElementById("essays-container"));
    wireExamHistory(subj);
    const histBox = document.getElementById("exam-history-box");
    if (histBox) renderMath(histBox);
  }

  /* ========================================================================
     EXAM HISTORY (Lịch sử thi thử — lưu ở localStorage, xem lại câu sai)
     ======================================================================== */
  function attemptDetailsHtml(subj, a) {
    const pct = a.total ? Math.round((a.right / a.total) * 100) : 0;
    const chRows = (a.byCh || [])
      .map((c) => {
        const cpct = c.total ? c.ok / c.total : 1;
        const weakBadge = cpct < 0.7 ? `<span class="badge badge-warn">Cần ôn</span>` : "";
        return `<div class="ch-stat-item"><span><strong>${esc(c.code)}</strong> · ${esc(c.title)} ${weakBadge}</span><span style="font-family:var(--mono);font-weight:600;">${c.ok}/${c.total}</span></div>`;
      })
      .join("");

    const wrongHtml = (a.wrong || []).length
      ? (a.wrong || [])
          .map(
            (w) => `
              <div class="wrong-item">
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                  <strong>Câu ${w.examIndex}</strong>
                  <span class="badge">${esc(w.chapterCode)}</span>
                  ${w.goc ? `<span class="badge badge-goc">Câu gốc</span>` : ""}
                  <span class="badge">Bạn chọn: ${w.sel && w.sel.length ? esc(w.sel.join(", ")) : "Chưa làm"}</span>
                  <span class="badge badge-ok">Đáp án: ${esc((w.dapAn || []).join(", "))}</span>
                </div>
                <div style="font-weight:600;margin-bottom:4px;">${highlightText(w.cauHoi, subj.id, w.qid)}</div>
                <div style="color:var(--muted);">${highlightText(w.giaiThich, subj.id, w.qid)}</div>
              </div>`
          )
          .join("")
      : `<div class="explain-box ok"><strong>Không có câu sai</strong> trong lần thi này.</div>`;

    const essayChips =
      a.essays && Object.keys(a.essays).length
        ? `<div style="margin:8px 0;display:flex;gap:6px;flex-wrap:wrap;">${[1, 2, 3, 4]
            .filter((id) => a.essays[id])
            .map((id) => `<span class="badge badge-ok">Tự luận ${id}: ${esc(a.essays[id])}</span>`)
            .join("")}</div>`
        : "";

    return `
      <details class="exam-hist-item">
        <summary>
          <span class="exam-hist-date">${fmtExamDate(a.ts)}</span>
          <span class="exam-hist-score">${a.right}/${a.total} câu · ${pct}%</span>
          ${a.gocTotal ? `<span class="badge badge-goc">Gốc ${a.gocRight}/${a.gocTotal}</span>` : ""}
        </summary>
        <div class="exam-hist-body">
          <div style="font-weight:700;font-size:13.5px;margin:4px 0 6px;">Điểm theo chương:</div>
          <div class="ch-stat-grid">${chRows}</div>
          ${essayChips}
          <div style="font-weight:700;font-size:13.5px;margin:12px 0 6px;">Câu sai / chưa làm (${(a.wrong || []).length} câu):</div>
          ${wrongHtml}
          <div style="margin-top:10px;"><button type="button" class="btn btn-sm" data-del-attempt="${a.id}">Xóa lần thi này</button></div>
        </div>
      </details>`;
  }

  function examHistoryHtml(subj) {
    const list = getExamHistory(subj.id);
    if (list.length === 0) {
      return `<div class="exam-hist-empty">Chưa có lần thi thử nào được lưu. Bấm <strong>Thi thử</strong> ở trên rồi <strong>Nộp bài</strong> — kết quả (điểm, câu sai, chương cần ôn) sẽ tự lưu vào trình duyệt này để xem lại sau.</div>`;
    }

    // Gộp điểm theo chương trên tất cả lần thi để gợi ý chương cần ôn.
    const agg = {};
    list.forEach((a) =>
      (a.byCh || []).forEach((c) => {
        if (!agg[c.chapterId]) agg[c.chapterId] = { code: c.code, title: c.title, ok: 0, total: 0 };
        agg[c.chapterId].ok += c.ok;
        agg[c.chapterId].total += c.total;
      })
    );
    const weak = Object.values(agg)
      .filter((c) => c.total > 0)
      .map((c) => ({ ...c, pct: c.ok / c.total }))
      .sort((x, y) => x.pct - y.pct)
      .filter((c) => c.pct < 0.7)
      .slice(0, 4);

    const recHtml = weak.length
      ? `<div class="exam-hist-rec warn"><strong>${ICONS.target} Nên ưu tiên ôn lại:</strong> ${weak
          .map((c) => `<span class="badge badge-warn">${esc(c.code)} · ${Math.round(c.pct * 100)}%</span>`)
          .join(" ")}</div>`
      : `<div class="exam-hist-rec ok"><strong>${ICONS.target} Các chương đều ổn</strong> — đạt ≥70% trên tất cả lần thi đã lưu.</div>`;

    const items = list.map((a) => attemptDetailsHtml(subj, a)).join("");

    return `
      <div style="font-size:13px;color:var(--muted);margin-bottom:8px;">Đã lưu <strong>${list.length}</strong> lần thi gần nhất trên trình duyệt này. Bấm từng lần để xem câu sai &amp; chương cần ôn.</div>
      ${recHtml}
      <div class="exam-hist-list">${items}</div>
      <div style="margin-top:10px;"><button type="button" class="btn btn-sm" id="btn-clear-exam-hist">Xóa toàn bộ lịch sử thi</button></div>
    `;
  }

  function wireExamHistory(subj) {
    const box = document.getElementById("exam-history-box");
    if (!box) return;
    const rerender = () => {
      box.innerHTML = examHistoryHtml(subj);
      renderMath(box);
      wireExamHistory(subj);
    };
    const clearBtn = document.getElementById("btn-clear-exam-hist");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        if (!window.confirm("Xóa toàn bộ lịch sử thi thử của môn này? Không thể hoàn tác.")) return;
        clearExamHistory(subj.id);
        rerender();
      });
    }
    box.querySelectorAll("[data-del-attempt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        deleteExamAttempt(subj.id, Number(btn.dataset.delAttempt));
        rerender();
      });
    });
  }

  /* ========================================================================
     LESSON DATA HELPERS (Unified across lesson.blocks & legacy schemas)
     ======================================================================== */
  function lessonTopics(ch) {
    const l = ch.lesson || {};
    if (Array.isArray(l.blocks)) return l.blocks.filter((b) => b.type === "topic");
    return l.topics || [];
  }

  function lessonDiagrams(ch) {
    const l = ch.lesson || {};
    if (Array.isArray(l.blocks)) return l.blocks.filter((b) => b.type === "diagram");
    return l.diagrams || [];
  }

  function lessonExtraBlocks(ch) {
    const l = ch.lesson || {};
    if (Array.isArray(l.blocks)) {
      return l.blocks.filter((b) => b.type !== "topic" && b.type !== "diagram");
    }
    return [];
  }

  function getTopicQuestions(ch, topic) {
    if (!topic) return [];
    const set = new Set(topic.qRefs || []);
    return ch.questions.filter((q) => set.has(q.qLabel));
  }

  function findDiagramsForTopic(ch, topic, topicIdx, totalTopics) {
    const diagrams = lessonDiagrams(ch);
    if (!diagrams.length) return [];
    const refSet = new Set(topic.qRefs || []);
    const scored = diagrams
      .map((d) => {
        const overlap = (d.qRefs || []).filter((lbl) => refSet.has(lbl)).length;
        return { d, overlap };
      })
      .filter((x) => x.overlap > 0)
      .sort((a, b) => b.overlap - a.overlap);

    if (scored.length) return scored.map((x) => x.d);
    const fallbackIdx = Math.min(diagrams.length - 1, Math.floor((topicIdx * diagrams.length) / Math.max(1, totalTopics)));
    return [diagrams[fallbackIdx]];
  }

  function findMatchingTopic(ch, qLabel) {
    return lessonTopics(ch).find((t) => (t.qRefs || []).includes(qLabel)) || null;
  }

  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function resetFlashcardDeck(ch, filterMode, shuffle) {
    quizState.fcFilter = filterMode || "all";
    let pool = ch.questions.slice();
    if (quizState.fcFilter === "goc") {
      const gocOnly = pool.filter((q) => q.goc);
      if (gocOnly.length) pool = gocOnly;
      else quizState.fcFilter = "all";
    }
    if (shuffle) shuffleArray(pool);
    quizState.fcDeck = pool;
    quizState.fcTotal = pool.length;
    quizState.fcMastered = new Set();
    quizState.fcFlipped = false;
  }

  /* ========================================================================
     SCREEN 3: COURSE CHAPTER
     ======================================================================== */
  function initChapterState(subj, ch) {
    const key = `${subj.id}:${ch.id}`;
    if (quizState.key !== key) {
      quizState.key = key;
      const topics = lessonTopics(ch);
      quizState.viewTab = ch.quizOnly ? "quiz" : topics.length > 0 ? "micro" : "lesson";
      quizState.splitView = false;

      // Resume at the first micro-step that still has unfinished or wrong questions
      const sp = getSubjProgress(subj.id);
      let startStep = 0;
      let startStepQ = 0;
      if (topics.length > 0) {
        const incompleteIdx = topics.findIndex((t) => {
          const tqs = getTopicQuestions(ch, t);
          return tqs.some((q) => !sp[q.id] || !sp[q.id].correct);
        });
        startStep = incompleteIdx >= 0 ? incompleteIdx : 0;
        const stepQs = getTopicQuestions(ch, topics[startStep]);
        const firstUnans = stepQs.findIndex((q) => !sp[q.id]);
        startStepQ = firstUnans >= 0 ? firstUnans : 0;
      }
      quizState.stepIndex = startStep;
      quizState.stepQIndex = startStepQ;
      quizState.stepPendingMulti = new Set();

      // Flashcards
      resetFlashcardDeck(ch, "all", false);

      // Full quiz
      startDrill(subj, ch, "all", { resume: true });
      quizState.drillDraft = null;
      quizState.drillOpen = !hasSavedDrillSettings();
    }
  }

  function renderQuestionChips(qRefs, ch, sp) {
    const qByLabel = new Map(ch.questions.map((q) => [q.qLabel, q]));
    return (qRefs || [])
      .map((label) => {
        const q = qByLabel.get(label);
        if (!q) return "";
        const rec = sp[q.id];
        let cls = "q-chip";
        let mark = "";
        if (rec) {
          cls += rec.correct ? " is-ok" : " is-err";
          mark = rec.correct ? " ✓" : " ✗";
        } else if (q.goc) {
          cls += " is-goc";
        }
        const star = q.goc ? "★" : "";
        return `<button type="button" class="${cls}" data-jump-q="${esc(label)}" title="${esc(q.cauHoi.slice(0, 90))}...">${star}${esc(label)}${mark}</button>`;
      })
      .join("");
  }

  function topicCardHtml(t, ch, sp) {
    return `
      <article class="topic-card" id="topic-${esc(t.id)}">
        <div>
          <div class="topic-head">
            <h3 class="topic-title">${esc(t.title)}</h3>
            ${t.tag ? `<span class="badge">${esc(t.tag)}</span>` : ""}
          </div>
          <ul class="topic-points">
            ${(t.points || []).map((pt) => `<li>${formatInlineMd(pt)}</li>`).join("")}
          </ul>
        </div>
        <div class="topic-footer">
          <div class="q-chip-row">${renderQuestionChips(t.qRefs, ch, sp)}</div>
          ${
            (t.qRefs || []).length
              ? `<button type="button" class="btn btn-ghost btn-sm" data-practice-topic="${esc(t.id)}">Luyện mục này (${t.qRefs.length}) →</button>`
              : ""
          }
        </div>
      </article>`;
  }

  function diagramCardHtml(d, ch, sp) {
    return `
      <article class="diagram-card">
        <div class="diagram-head">
          <div>
            <h2 class="diagram-title">${ICONS.diagram} ${esc(d.title)}</h2>
            ${d.caption ? `<p class="diagram-caption">${esc(d.caption)}</p>` : ""}
          </div>
          <div class="diagram-head-actions">
            <div class="q-chip-row">${renderQuestionChips(d.qRefs, ch, sp)}</div>
            <button type="button" class="btn btn-sm" data-zoom-diagram="${esc(d.title)}" title="Phóng to sơ đồ">${ICONS.zoom} Phóng to</button>
          </div>
        </div>
        <div class="mermaid-stage"><pre class="mermaid">${esc(d.mermaid)}</pre></div>
      </article>`;
  }

  const CALLOUT_META = {
    note: { icon: "info", label: "Ghi chú" },
    tip: { icon: "tip", label: "Ghi nhớ" },
    warn: { icon: "warn", label: "Lưu ý" },
    example: { icon: "example", label: "Ví dụ" },
  };

  function calloutBodyHtml(body) {
    const paras = Array.isArray(body) ? body : [body];
    return paras.map((p) => `<p>${formatInlineMd(String(p))}</p>`).join("");
  }

  function renderBlock(b, ch, sp) {
    switch (b.type) {
      case "objectives":
        return `
          <section class="lesson-block objectives-box">
            <div class="lb-label">${ICONS.target} ${esc(b.title || "Mục tiêu bài học")}</div>
            <ul class="objectives-list">
              ${(b.items || []).map((it) => `<li>${formatInlineMd(it)}</li>`).join("")}
            </ul>
          </section>`;

      case "callout": {
        const meta = CALLOUT_META[b.variant] || CALLOUT_META.note;
        return `
          <aside class="lesson-block callout callout-${esc(b.variant || "note")}">
            <div class="callout-head">${ICONS[meta.icon]} ${esc(b.title || meta.label)}</div>
            <div class="callout-body">${calloutBodyHtml(b.body)}</div>
            ${
              (b.qRefs || []).length
                ? `<div class="q-chip-row" style="margin-top:10px;">${renderQuestionChips(b.qRefs, ch, sp)}</div>`
                : ""
            }
          </aside>`;
      }

      case "terms":
        return `
          <section class="lesson-block terms-box">
            <div class="lb-label">${ICONS.book} ${esc(b.title || "Thuật ngữ cần nhớ")}</div>
            <dl class="terms-list">
              ${(b.items || [])
                .map((t) => `<div class="term-item"><dt>${esc(t.term)}</dt><dd>${formatInlineMd(t.def)}</dd></div>`)
                .join("")}
            </dl>
          </section>`;

      case "steps":
        return `
          <section class="lesson-block steps-box">
            ${b.title ? `<div class="lb-label">${ICONS.steps} ${esc(b.title)}</div>` : ""}
            <ol class="steps-list">
              ${(b.items || [])
                .map((s) => {
                  const label = typeof s === "object" ? s.label : "";
                  const text = typeof s === "object" ? s.text : s;
                  return `<li>${label ? `<span class="step-t">${esc(label)}</span>` : ""}<span class="step-d">${formatInlineMd(String(text || ""))}</span></li>`;
                })
                .join("")}
            </ol>
          </section>`;

      case "table":
        return `
          <section class="lesson-block table-block">
            ${b.title ? `<div class="lb-label">${ICONS.grid} ${esc(b.title)}</div>` : ""}
            <div class="table-wrap">
              <table class="compare-table">
                <thead><tr>${(b.headers || []).map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
                <tbody>${(b.rows || []).map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
              </table>
            </div>
          </section>`;

      case "topic":
        return `<div class="lesson-block topic-block">${topicCardHtml(b, ch, sp)}</div>`;

      case "diagram":
        return `<div class="lesson-block diagram-block">${diagramCardHtml(b, ch, sp)}</div>`;

      case "prose":
        return `<section class="lesson-block prose-block">${calloutBodyHtml(b.body)}</section>`;

      default:
        return "";
    }
  }

  function renderLessonBlocks(blocks, ch, sp) {
    return `<div class="lesson-flow">${blocks.map((b) => renderBlock(b, ch, sp)).join("")}</div>`;
  }

  function renderChapter(subjectId, chapterId) {
    const subj = COURSE_DATA.byId[subjectId];
    if (!subj) return renderHome();
    const ch = subj.chapters.find((c) => c.id === chapterId);
    if (!ch) return renderSubject(subjectId);

    setActiveSubjectTheme(subj.id);
    activeChapterCtx = { subj, ch };
    initChapterState(subj, ch);

    setBreadcrumb([
      { label: "Trang chủ", href: "#/" },
      { label: subj.code, href: `#/subject/${subj.id}` },
      { label: ch.code, href: `#/subject/${subj.id}/chapter/${ch.id}` },
    ]);

    const sidebarHtml = subj.chapters
      .map((c) => {
        const st = getChapterStats(subj.id, c);
        const active = c.id === ch.id ? "active" : "";
        return `
          <a class="sidebar-link ${active}" data-sidebar-ch="${c.id}" href="#/subject/${subj.id}/chapter/${c.id}">
            <span style="overflow:hidden;text-overflow:ellipsis;">${esc(c.code)}</span>
            <span class="sidebar-stat">${st.done}/${st.total}</span>
          </a>
        `;
      })
      .join("");

    const app = document.getElementById("app");
    app.innerHTML = `
      <div class="course-shell">
        <aside class="course-sidebar" aria-label="Danh sách chương">
          <div class="sidebar-heading">Mục lục khóa học</div>
          ${sidebarHtml}
        </aside>

        <div class="course-main">
          <div class="chapter-banner">
            <h1>${esc(ch.code)}: ${esc(ch.title)}</h1>
            <p>${esc(ch.simpleDrill ? `Bộ ${ch.questionCount} câu, tự chọn số câu mỗi lượt và đảo câu ở Thiết lập — chọn đáp án xem đúng/sai rồi bấm Sau.` : ch.quizOnly ? `Chỉ gồm ${ch.questionCount} câu hỏi & đáp án gốc để làm và tra cứu trực tiếp.` : (ch.lesson && ch.lesson.overview) || `${ch.questionCount} câu hỏi ôn tập bám sát giáo trình`)}</p>
          </div>

          <div id="chapter-toolbar-mount"></div>
          <div id="chapter-panes" class="chapter-panes">
            <div id="micro-pane"></div>
            <div id="flashcard-pane"></div>
            <div id="qa-pane"></div>
            <div id="lesson-pane"></div>
            <div id="quiz-pane" class="quiz-sticky-pane"></div>
          </div>
        </div>
      </div>
    `;

    updateChapterWorkspace(subj, ch, true);
  }

  function updateChapterWorkspace(subj, ch, forceLesson) {
    const st = getChapterStats(subj.id, ch);
    const isSimple = !!ch.simpleDrill;
    const isQuizOnly = !!ch.quizOnly;
    const topics = isQuizOnly ? [] : lessonTopics(ch);
    const hasMicro = !isQuizOnly && topics.length > 0;
    if (isSimple) {
      quizState.splitView = false;
      quizState.viewTab = "quiz";
    } else if (isQuizOnly) {
      quizState.splitView = false;
      if (!["quiz", "qa", "flashcard"].includes(quizState.viewTab)) quizState.viewTab = "quiz";
    } else if (!hasMicro && quizState.viewTab === "micro") {
      quizState.viewTab = "lesson";
    }

    // 1. Render Toolbar
    const tb = document.getElementById("chapter-toolbar-mount");
    if (!tb) return;

    const tabsHtml = isSimple
      ? `<span class="seg-btn active" style="cursor:default;">${ICONS.quiz} Đã làm <span class="seg-count">${st.done}/${st.total}</span> · Đúng <span class="seg-count">${st.right}</span></span>`
      : isQuizOnly
      ? `
          <button type="button" class="seg-btn ${quizState.viewTab === "quiz" ? "active" : ""}" data-tab="quiz">
            ${ICONS.quiz} Làm ${ch.questionCount} câu <span class="seg-count">${st.done}/${st.total}</span>
          </button>
          <button type="button" class="seg-btn ${quizState.viewTab === "qa" ? "active" : ""}" data-tab="qa">
            ${ICONS.notes} Xem ${ch.questionCount} câu &amp; đáp án
          </button>
          <button type="button" class="seg-btn ${quizState.viewTab === "flashcard" ? "active" : ""}" data-tab="flashcard">
            ${ICONS.cards} Lật thẻ
          </button>
        `
      : `
          ${
            hasMicro
              ? `<button type="button" class="seg-btn ${!quizState.splitView && quizState.viewTab === "micro" ? "active" : ""}" data-tab="micro">
                   ${ICONS.layers} Học từng chặng <span class="seg-count">${topics.length}</span>
                 </button>`
              : ""
          }
          <button type="button" class="seg-btn ${!quizState.splitView && quizState.viewTab === "flashcard" ? "active" : ""}" data-tab="flashcard">
            ${ICONS.cards} Lật thẻ <span class="seg-count">${ch.questions.length}</span>
          </button>
          <button type="button" class="seg-btn ${!quizState.splitView && quizState.viewTab === "lesson" ? "active" : ""}" data-tab="lesson">
            ${ICONS.diagram} Toàn bộ sơ đồ
          </button>
          <button type="button" class="seg-btn ${!quizState.splitView && quizState.viewTab === "quiz" ? "active" : ""}" data-tab="quiz">
            ${ICONS.quiz} Luyện cả chương <span class="seg-count">${st.done}/${st.total}</span>
          </button>
        `;

    tb.innerHTML = `
      <div class="chapter-toolbar">
        <div class="seg-group" role="tablist" aria-label="Chế độ học trong chương" ${isSimple ? 'style="grid-template-columns:1fr;"' : ""}>
          ${tabsHtml}
        </div>

        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          ${
            quizState.streak >= 2
              ? `<span class="streak-pill" title="Số câu trả lời đúng liên tiếp">${ICONS.flame} Chuỗi ${quizState.streak}</span>`
              : ""
          }
          <button type="button" class="btn btn-sm ${hlPanelOpen ? "btn-primary" : ""}" id="btn-hl-manager">${ICONS.save} Highlight${hlCount().spans ? ` (${hlCount().spans})` : ""}</button>
          ${
            !isQuizOnly
              ? `<button type="button" class="btn btn-sm hide-tablet ${quizState.splitView ? "btn-primary" : ""}" id="btn-toggle-split" title="Mở song song Toàn bộ sơ đồ bên trái và Câu hỏi bên phải">
                   ${ICONS.split} ${quizState.splitView ? "Đang song song" : "Song song"}
                 </button>`
              : ""
          }
        </div>
      </div>
      <div id="hl-manager-mount"></div>
    `;

    const hlBtn = document.getElementById("btn-hl-manager");
    if (hlBtn) {
      hlBtn.addEventListener("click", () => {
        hlPanelOpen = !hlPanelOpen;
        updateHlButton();
        renderHlManager(subj, ch);
      });
    }
    renderHlManager(subj, ch);

    tb.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        quizState.splitView = false;
        quizState.viewTab = btn.dataset.tab;
        updateChapterWorkspace(subj, ch, false);
      });
    });

    const splitBtn = document.getElementById("btn-toggle-split");
    if (splitBtn) {
      splitBtn.addEventListener("click", () => {
        quizState.splitView = !quizState.splitView;
        updateChapterWorkspace(subj, ch, true);
      });
    }

    // 2. Toggle pane visibility
    const panes = document.getElementById("chapter-panes");
    const microPane = document.getElementById("micro-pane");
    const fcPane = document.getElementById("flashcard-pane");
    const qaPane = document.getElementById("qa-pane");
    const lessonPane = document.getElementById("lesson-pane");
    const quizPane = document.getElementById("quiz-pane");

    panes.classList.toggle("is-split", quizState.splitView);
    microPane.hidden = isQuizOnly || quizState.splitView || quizState.viewTab !== "micro";
    fcPane.hidden = quizState.splitView || quizState.viewTab !== "flashcard";
    qaPane.hidden = !isQuizOnly || quizState.viewTab !== "qa";
    lessonPane.hidden = isQuizOnly || (!quizState.splitView && quizState.viewTab !== "lesson");
    quizPane.hidden = !quizState.splitView && quizState.viewTab !== "quiz";

    if (!microPane.hidden) renderMicroPane(subj, ch);
    if (!fcPane.hidden) renderFlashcardPane(subj, ch);
    if (!qaPane.hidden) renderQaListPane(subj, ch);
    if (!lessonPane.hidden && (forceLesson || !lessonPane.innerHTML || quizState.splitView)) {
      renderLessonPane(subj, ch);
    } else if (!lessonPane.hidden) {
      renderLessonPane(subj, ch);
    }
    if (!quizPane.hidden) renderQuizPane(subj, ch);
  }

  function renderQaListPane(subj, ch) {
    const pane = document.getElementById("qa-pane");
    if (!pane) return;
    pane.innerHTML = `
      <div class="qa-list">
        ${ch.questions
          .map(
            (q) => `
              <article class="box qa-item">
                <div class="qa-item-head">
                  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                    <span class="card-code-pill">${esc(q.qLabel)}</span>
                    ${q.dapAn.length > 1 ? `<span class="badge badge-warn">Chọn ${q.dapAn.length} đáp án</span>` : ""}
                    <span class="badge badge-ok">Đáp án: ${esc(q.dapAn.join(", "))}</span>
                  </div>
                  <button type="button" class="btn btn-ghost btn-sm" data-qa-practice="${esc(q.qLabel)}">Làm câu này →</button>
                </div>
                <p class="quiz-question" style="margin:10px 0 12px;">${highlightText(q.cauHoi, subj.id, q.id, q.hlQ)}</p>
                ${questionDiagramHtml(q, true)}
                <div class="qa-opts">
                  ${q.options
                    .map((opt) => {
                      const isAns = q.dapAn.includes(opt.key);
                      return `
                        <div class="qa-opt ${isAns ? "is-ans" : ""}">
                          <span class="opt-key">${opt.key}</span>
                          <span>${optionTextHtml(q, opt, true)}${isAns ? " ✓" : ""}</span>
                        </div>
                      `;
                    })
                    .join("")}
                </div>
                ${q.giaiThich ? `<div class="explain-box ok" style="margin-top:10px;"><strong>Giải thích:</strong> ${highlightText(q.giaiThich, subj.id, q.id, q.hlA)}</div>` : ""}
                ${memoTipHtml(q)}
              </article>
            `
          )
          .join("")}
      </div>
    `;
    renderMath(pane);
    renderMermaidIn(pane);
    pane.querySelectorAll("[data-qa-practice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openQuestion(ch, btn.dataset.qaPractice);
        quizState.viewTab = "quiz";
        updateChapterWorkspace(subj, ch, false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  /* ========================================================================
     MODE 1 (DEFAULT): HỌC TỪNG CHẶNG (1 Topic -> Optional Diagram -> Mini-Quiz)
     ======================================================================== */
  function renderMicroPane(subj, ch) {
    const pane = document.getElementById("micro-pane");
    const topics = lessonTopics(ch);
    if (!topics.length) return;

    if (quizState.stepIndex >= topics.length) quizState.stepIndex = 0;
    const topic = topics[quizState.stepIndex];
    const sp = getSubjProgress(subj.id);
    const stepQs = getTopicQuestions(ch, topic);
    if (quizState.stepQIndex >= stepQs.length) quizState.stepQIndex = 0;

    // 1. Top Stepper Rail
    const railHtml = topics
      .map((t, idx) => {
        const qs = getTopicQuestions(ch, t);
        const right = qs.filter((q) => sp[q.id] && sp[q.id].correct).length;
        const allRight = qs.length > 0 && right === qs.length;
        const cls = [
          "step-pill",
          idx === quizState.stepIndex ? "active" : "",
          allRight ? "is-done" : "",
        ]
          .filter(Boolean)
          .join(" ");
        return `
          <button type="button" class="${cls}" data-step-idx="${idx}" title="${esc(t.title)}">
            <span class="step-pill-idx">${allRight ? "✓" : idx + 1}</span>
            <span class="step-pill-title">${esc(t.title)}</span>
            <span class="step-pill-stat">${right}/${qs.length}</span>
          </button>
        `;
      })
      .join("");

    // 2. Optional collapsed chapter extras (objectives / terms / table)
    const extraBlocks = lessonExtraBlocks(ch);
    const hasLegacyTable = !extraBlocks.length && ch.table;
    let extrasHtml = "";
    if (extraBlocks.length) {
      extrasHtml = `
        <details class="mini-drawer">
          <summary><span>${ICONS.book} Mục tiêu, thuật ngữ &amp; bảng tóm tắt đầu chương (${extraBlocks.length} mục)</span><span class="badge">Mở nhanh</span></summary>
          <div class="mini-drawer-body">${renderLessonBlocks(extraBlocks, ch, sp)}</div>
        </details>
      `;
    } else if (hasLegacyTable) {
      extrasHtml = `
        <details class="mini-drawer">
          <summary><span>${ICONS.grid} Bảng đối chiếu nhanh của ${esc(ch.code)}</span><span class="badge">Mở nhanh</span></summary>
          <div class="mini-drawer-body">
            <div class="table-wrap" style="margin-top:0;">
              <table class="compare-table">
                <thead><tr>${ch.table.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
                <tbody>${ch.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
              </table>
            </div>
          </div>
        </details>
      `;
    }

    // 3. Matching diagrams (on-demand collapsible drawers so screen stays uncluttered!)
    const matchedDiagrams = findDiagramsForTopic(ch, topic, quizState.stepIndex, topics.length);
    const diagDrawersHtml = matchedDiagrams
      .map(
        (d) => `
          <details class="step-diagram-drawer" data-step-diagram>
            <summary>
              <span>${ICONS.diagram} Sơ đồ liên quan: <strong>${esc(d.title)}</strong></span>
              <span class="badge">Mở sơ đồ</span>
            </summary>
            <div style="margin-top:10px;">
              ${d.caption ? `<p class="diagram-caption" style="margin-bottom:8px;">${esc(d.caption)}</p>` : ""}
              <div class="mermaid-stage"><pre class="mermaid">${esc(d.mermaid)}</pre></div>
              <div style="margin-top:8px;display:flex;justify-content:flex-end;">
                <button type="button" class="btn btn-sm" data-zoom-diagram="${esc(d.title)}">${ICONS.zoom} Phóng to toàn màn hình</button>
              </div>
            </div>
          </details>
        `
      )
      .join("");

    // 4. Quick note drawer for this topic
    const topicNoteKey = `topic_${subj.id}_${ch.id}_${topic.id}`;
    const savedTopicNote = userNotes[topicNoteKey] || "";
    const noteDrawerHtml = `
      <details class="step-diagram-drawer is-note-drawer">
        <summary>
          <span>${ICONS.pen} Ghi chú nhanh chặng này</span>
          <span class="badge ${savedTopicNote ? "badge-warn" : ""}" id="step-note-badge">${savedTopicNote ? "Đã có ghi chú ★" : "Tự động lưu"}</span>
        </summary>
        <div style="margin-top:10px;">
          <textarea class="note-textarea" id="step-note-input" placeholder="Ghi 1–2 dòng mẹo nhớ riêng cho mục '${esc(topic.title)}'...">${esc(savedTopicNote)}</textarea>
        </div>
      </details>
    `;

    // 5. Inline Mini-Quiz for ONLY this step's questions
    const stepDone = stepQs.filter((q) => sp[q.id]).length;
    const stepRight = stepQs.filter((q) => sp[q.id] && sp[q.id].correct).length;
    const stepWrong = stepQs.filter((q) => sp[q.id] && !sp[q.id].correct);
    const allAnswered = stepQs.length > 0 && stepDone === stepQs.length;
    const q = stepQs[quizState.stepQIndex];
    const rec = q ? sp[q.id] : null;
    const isMulti = q ? q.dapAn.length > 1 : false;

    const miniChipsHtml = stepQs
      .map((item, idx) => {
        const r = sp[item.id];
        let cls = "q-chip";
        let mark = "";
        if (r) {
          cls += r.correct ? " is-ok" : " is-err";
          mark = r.correct ? " ✓" : " ✗";
        } else if (item.goc) {
          cls += " is-goc";
        }
        const activeStyle = idx === quizState.stepQIndex ? "box-shadow:inset 0 0 0 1.5px var(--ink);" : "";
        return `<button type="button" class="${cls}" style="${activeStyle}" data-step-q="${idx}">${item.goc ? "★" : ""}${esc(item.qLabel)}${mark}</button>`;
      })
      .join("");

    const nextTopic = topics[quizState.stepIndex + 1] || null;
    const stepBannerHtml = allAnswered
      ? `
        <div class="step-done-banner">
          <div>
            <h3>${stepRight === stepQs.length ? `Hoàn thành Chặng ${quizState.stepIndex + 1}!` : `Đã xong lượt Chặng ${quizState.stepIndex + 1}`}</h3>
            <p>Đúng <strong>${stepRight}/${stepQs.length}</strong> câu trong mục "${esc(topic.title)}".</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${
              stepWrong.length > 0
                ? `<button type="button" class="btn btn-sm" id="btn-step-retry-wrong">Làm lại ${stepWrong.length} câu sai</button>`
                : ""
            }
            ${
              nextTopic
                ? `<button type="button" class="btn btn-primary" id="btn-next-step">Sang Chặng ${quizState.stepIndex + 2}: ${esc(nextTopic.title)} →</button>`
                : `<button type="button" class="btn btn-primary" id="btn-finish-chapter-steps">Xong hết các chặng · Lật thẻ ôn nhanh →</button>`
            }
          </div>
        </div>
      `
      : "";

    const miniQuizHtml = q
      ? `
        <section class="box micro-quiz-card">
          <div class="quiz-head">
            <div style="font-weight:700;font-size:15px;">${ICONS.quiz} Kiểm tra ngay Chặng ${quizState.stepIndex + 1}</div>
            <div class="quiz-counter">Câu ${quizState.stepQIndex + 1}/${stepQs.length} · Đúng ${stepRight}/${stepQs.length}</div>
          </div>
          <div class="progress-track"><div class="progress-fill ${stepRight === stepQs.length ? "done" : ""}" style="width:${Math.round((stepDone / stepQs.length) * 100)}%"></div></div>

          <div class="q-chip-row" style="margin:12px 0 8px;">${miniChipsHtml}</div>

          <div class="quiz-tags">
            ${q.goc ? `<span class="badge badge-goc">★ Câu gốc đề thi</span>` : ""}
            ${q.canKiemTra ? `<span class="badge badge-warn">Cần kiểm tra lại</span>` : ""}
            ${isMulti ? `<span class="badge badge-warn">Chọn ${q.dapAn.length} đáp án</span>` : ""}
            <span class="badge">${esc(q.nguon)}</span>
          </div>

          <p class="quiz-question" data-hl-target>${highlightText(q.cauHoi, subj.id, q.id, q.hlQ)}</p>
          ${questionDiagramHtml(q, !!rec)}

          <div class="hl-actions">
            <button type="button" class="btn btn-ghost btn-sm" data-act="add-hl">${ICONS.marker} Thêm highlight</button>
            ${
              qHighlights(subj.id, q.id).length
                ? `<button type="button" class="btn btn-ghost btn-sm" data-act="clear-hl">Bỏ tô (${qHighlights(subj.id, q.id).length})</button>`
                : ""
            }
            <span class="hl-actions-hint" data-hl-hint></span>
          </div>

          <div class="option-list">
            ${q.options
              .map((opt) => {
                let cls = "opt-btn";
                if (rec) {
                  if (q.dapAn.includes(opt.key)) cls += " correct";
                  else if (rec.selected.includes(opt.key)) cls += " wrong";
                } else if (quizState.stepPendingMulti.has(opt.key)) {
                  cls += " selected";
                }
                return `
                  <button type="button" class="${cls}" data-step-opt="${opt.key}" ${rec ? "disabled" : ""}>
                    <span class="opt-key">${opt.key}</span>
                    <span>${optionTextHtml(q, opt, !!rec)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>

          ${
            isMulti && !rec
              ? `<div style="margin-top:12px;">
                   <button type="button" class="btn btn-primary btn-sm" id="btn-step-confirm-multi" ${quizState.stepPendingMulti.size === 0 ? "disabled" : ""}>
                     Xác nhận đáp án (${quizState.stepPendingMulti.size}/${q.dapAn.length})
                   </button>
                 </div>`
              : ""
          }

          ${
            rec
              ? `<div class="explain-box ${rec.correct ? "ok" : "err"}">
                   <strong>${rec.correct ? "Đúng!" : `Sai — Đáp án đúng: ${q.dapAn.join(", ")}.`}</strong>
                   ${highlightText(q.giaiThich, subj.id, q.id, q.hlA)}
                 </div>${memoTipHtml(q)}`
              : ""
          }

          <div class="quiz-nav">
            <button type="button" class="btn" id="btn-step-prev" ${quizState.stepQIndex === 0 ? "disabled" : ""}>← Câu trước</button>
            <div style="display:flex;gap:8px;">
              ${
                quizState.stepQIndex < stepQs.length - 1
                  ? `<button type="button" class="btn btn-primary" id="btn-step-next">Câu tiếp →</button>`
                  : nextTopic
                  ? `<button type="button" class="btn btn-primary" id="btn-step-go-next-topic">Chặng ${quizState.stepIndex + 2} →</button>`
                  : `<button type="button" class="btn btn-primary" id="btn-step-go-quiz">Luyện cả chương →</button>`
              }
            </div>
          </div>
        </section>
      `
      : "";

    pane.innerHTML = `
      <div class="step-rail" role="navigation" aria-label="Các chặng học trong chương">${railHtml}</div>
      ${extrasHtml}
      <div class="micro-shell">
        <article class="micro-theory-card">
          <div class="micro-step-kicker">
            <span class="micro-step-tag">Chặng ${quizState.stepIndex + 1}/${topics.length}</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${topic.tag ? `<span class="badge">${esc(topic.tag)}</span>` : ""}
              <span class="badge ${stepRight === stepQs.length && stepQs.length ? "badge-ok" : ""}">Đúng ${stepRight}/${stepQs.length} câu</span>
            </div>
          </div>
          <h2 class="micro-theory-title">${esc(topic.title)}</h2>
          <ul class="topic-points">
            ${(topic.points || []).map((pt) => `<li>${formatInlineMd(pt)}</li>`).join("")}
          </ul>
          <div class="step-drawer-stack">
            ${diagDrawersHtml}
            ${noteDrawerHtml}
          </div>
        </article>

        ${stepBannerHtml}
        ${miniQuizHtml}
      </div>
    `;

    renderMath(pane);
    pane.querySelectorAll(".q-diagram").forEach((el) => renderMermaidIn(el));
    bindDiagramZoomButtons(pane);

    // Lazy-render Mermaid when user opens a diagram drawer
    pane.querySelectorAll("[data-step-diagram]").forEach((det) => {
      det.addEventListener("toggle", () => {
        if (det.open) renderMermaidIn(det);
      });
    });

    // Step pill switch
    pane.querySelectorAll("[data-step-idx]").forEach((pill) => {
      pill.addEventListener("click", () => {
        const nextIdx = Number(pill.dataset.stepIdx);
        quizState.stepIndex = nextIdx;
        const qs = getTopicQuestions(ch, topics[nextIdx]);
        const firstUnans = qs.findIndex((item) => !sp[item.id]);
        quizState.stepQIndex = firstUnans >= 0 ? firstUnans : 0;
        quizState.stepPendingMulti = new Set();
        renderMicroPane(subj, ch);
      });
    });

    // Topic quick note auto-save
    const stepNoteInput = document.getElementById("step-note-input");
    if (stepNoteInput) {
      stepNoteInput.addEventListener("input", () => {
        if (stepNoteInput.value.trim()) userNotes[topicNoteKey] = stepNoteInput.value;
        else delete userNotes[topicNoteKey];
        saveJson(NOTES_KEY, userNotes);
        const b = document.getElementById("step-note-badge");
        if (b) {
          b.textContent = stepNoteInput.value.trim() ? "Đã lưu ★" : "Tự động lưu";
          b.classList.toggle("badge-warn", !!stepNoteInput.value.trim());
        }
      });
    }

    // Mini-quiz interactions
    if (q) {
      bindQuestionHighlightEvents(pane, subj, q, () => renderMicroPane(subj, ch));

      pane.querySelectorAll("[data-step-q]").forEach((chip) => {
        chip.addEventListener("click", () => {
          quizState.stepQIndex = Number(chip.dataset.stepQ);
          quizState.stepPendingMulti = new Set();
          renderMicroPane(subj, ch);
        });
      });

      if (!rec) {
        pane.querySelectorAll("[data-step-opt]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const key = btn.dataset.stepOpt;
            if (isMulti) {
              if (quizState.stepPendingMulti.has(key)) quizState.stepPendingMulti.delete(key);
              else quizState.stepPendingMulti.add(key);
              renderMicroPane(subj, ch);
            } else {
              recordAnswer(subj.id, q, [key]);
              updateChapterWorkspace(subj, ch, false);
            }
          });
        });

        const confMulti = document.getElementById("btn-step-confirm-multi");
        if (confMulti) {
          confMulti.addEventListener("click", () => {
            const sel = [...quizState.stepPendingMulti].sort();
            quizState.stepPendingMulti = new Set();
            recordAnswer(subj.id, q, sel);
            updateChapterWorkspace(subj, ch, false);
          });
        }
      }

      const prevBtn = document.getElementById("btn-step-prev");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          if (quizState.stepQIndex > 0) {
            quizState.stepQIndex--;
            quizState.stepPendingMulti = new Set();
            renderMicroPane(subj, ch);
          }
        });
      }

      const nextBtn = document.getElementById("btn-step-next");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          quizState.stepQIndex++;
          quizState.stepPendingMulti = new Set();
          renderMicroPane(subj, ch);
        });
      }
    }

    const goNextTopic = () => {
      if (quizState.stepIndex < topics.length - 1) {
        quizState.stepIndex++;
        const nextQs = getTopicQuestions(ch, topics[quizState.stepIndex]);
        const firstUnans = nextQs.findIndex((item) => !sp[item.id]);
        quizState.stepQIndex = firstUnans >= 0 ? firstUnans : 0;
        quizState.stepPendingMulti = new Set();
        renderMicroPane(subj, ch);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    const nextStepBtn = document.getElementById("btn-next-step");
    if (nextStepBtn) nextStepBtn.addEventListener("click", goNextTopic);
    const nextTopicNavBtn = document.getElementById("btn-step-go-next-topic");
    if (nextTopicNavBtn) nextTopicNavBtn.addEventListener("click", goNextTopic);

    const retryWrongStep = document.getElementById("btn-step-retry-wrong");
    if (retryWrongStep) {
      retryWrongStep.addEventListener("click", () => {
        stepWrong.forEach((item) => delete sp[item.id]);
        saveJson(STORAGE_KEY, progress);
        refreshSidebarStats(subj.id);
        const firstIdx = stepQs.findIndex((item) => !sp[item.id]);
        quizState.stepQIndex = firstIdx >= 0 ? firstIdx : 0;
        quizState.stepPendingMulti = new Set();
        updateChapterWorkspace(subj, ch, false);
      });
    }

    const finToFc = document.getElementById("btn-finish-chapter-steps");
    if (finToFc) {
      finToFc.addEventListener("click", () => {
        quizState.viewTab = "flashcard";
        updateChapterWorkspace(subj, ch, false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const goFullQuiz = document.getElementById("btn-step-go-quiz");
    if (goFullQuiz) {
      goFullQuiz.addEventListener("click", () => {
        quizState.viewTab = "quiz";
        updateChapterWorkspace(subj, ch, false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ========================================================================
     MODE 2: LẬT THẺ NHANH (Active Recall Flashcards)
     ======================================================================== */
  function handleFlashcardAction(subj, ch, remembered) {
    if (!quizState.fcDeck.length) return;
    const current = quizState.fcDeck.shift();
    if (remembered) {
      quizState.fcMastered.add(current.id);
    } else {
      const insertAt = Math.min(3, quizState.fcDeck.length);
      quizState.fcDeck.splice(insertAt, 0, current);
    }
    quizState.fcFlipped = false;
    renderFlashcardPane(subj, ch);
  }

  function renderFlashcardPane(subj, ch) {
    const pane = document.getElementById("flashcard-pane");
    const gocCount = ch.questions.filter((q) => q.goc).length;
    const mastered = quizState.fcMastered.size;
    const total = quizState.fcTotal || ch.questions.length;
    const pct = total ? Math.round((mastered / total) * 100) : 0;

    if (!quizState.fcDeck.length) {
      pane.innerHTML = `
        <div class="fc-shell">
          <div class="step-done-banner">
            <div>
              <h3>Đã thuộc toàn bộ ${mastered}/${total} thẻ!</h3>
              <p>Bạn có thể trộn lại bộ thẻ để ôn nhanh lần nữa hoặc chuyển sang Luyện cả chương.</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="fc-restart">Trộn &amp; Học lại từ đầu</button>
              <button type="button" class="btn" id="fc-to-quiz">Sang Luyện cả chương →</button>
            </div>
          </div>
        </div>
      `;
      document.getElementById("fc-restart").addEventListener("click", () => {
        resetFlashcardDeck(ch, quizState.fcFilter, true);
        renderFlashcardPane(subj, ch);
      });
      document.getElementById("fc-to-quiz").addEventListener("click", () => {
        quizState.viewTab = "quiz";
        updateChapterWorkspace(subj, ch, false);
      });
      return;
    }

    const q = quizState.fcDeck[0];
    const correctTexts = q.options
      .filter((o) => q.dapAn.includes(o.key))
      .map((o) => `${o.key}. ${o.text}`);

    pane.innerHTML = `
      <div class="fc-shell">
        <div class="fc-topbar">
          <div class="filter-pills">
            <button type="button" class="filter-pill ${quizState.fcFilter === "all" ? "active" : ""}" data-fc-filter="all">Tất cả (${ch.questions.length})</button>
            ${
              gocCount > 0 && gocCount < ch.questions.length
                ? `<button type="button" class="filter-pill ${quizState.fcFilter === "goc" ? "active" : ""}" data-fc-filter="goc">Câu gốc (${gocCount})</button>`
                : ""
            }
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="quiz-counter">Đã thuộc ${mastered}/${total} · Còn ${quizState.fcDeck.length}</span>
            <button type="button" class="btn btn-sm" id="fc-shuffle">Trộn thẻ</button>
          </div>
        </div>

        <div class="progress-track"><div class="progress-fill ${pct === 100 ? "done" : ""}" style="width:${pct}%"></div></div>

        <button type="button" class="flashcard ${quizState.fcFlipped ? "is-back" : ""}" id="fc-card-btn" aria-pressed="${quizState.fcFlipped ? "true" : "false"}">
          <div class="fc-side-label">
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <span class="badge ${quizState.fcFlipped ? "badge-ok" : "badge-goc"}">${quizState.fcFlipped ? "Mặt sau · Đáp án" : "Mặt trước · Câu hỏi"}</span>
              <span class="badge">${esc(q.qLabel)}</span>
              ${q.goc ? `<span class="badge badge-goc">★ Câu gốc</span>` : ""}
            </div>
            <span style="font-size:12px;color:var(--muted);">${esc(q.nguon)}</span>
          </div>

          ${
            !quizState.fcFlipped
              ? `<div class="fc-prompt">${highlightText(q.cauHoi, subj.id, q.id, q.hlQ)}</div>${questionDiagramHtml(q, false)}`
              : `
                <div style="display:grid;gap:14px;">
                  <div style="font-size:14px;color:var(--muted);white-space:pre-line;">${highlightText(q.cauHoi, subj.id, q.id, q.hlQ)}</div>
                  ${questionDiagramHtml(q, true)}
                  <div class="fc-answer-box">
                    <div class="fc-answer-key">Đáp án đúng (${esc(q.dapAn.join(", "))})</div>
                    <div class="fc-answer-text">${correctTexts.map((t) => highlightText(t, null, null, q.hlA)).join("<br>")}</div>
                  </div>
                  ${q.giaiThich ? `<div class="fc-explain"><strong>Giải thích:</strong> ${highlightText(q.giaiThich, subj.id, q.id, q.hlA)}</div>` : ""}
                  ${memoTipHtml(q)}
                </div>
              `
          }

          <div class="fc-hint">
            <span>${quizState.fcFlipped ? "Bấm vào thẻ (hoặc Space) để xem lại câu hỏi" : "Bấm vào thẻ (hoặc nhấn phím Space) để lật đáp án"}</span>
            <span style="font-family:var(--mono);font-size:11.5px;">Space</span>
          </div>
        </button>

        <div class="fc-actions">
          <button type="button" class="btn btn-warn-soft" id="fc-again">Chưa nhớ — hỏi lại sau</button>
          <button type="button" class="btn btn-ok" id="fc-got-it">Đã thuộc ✓</button>
        </div>
      </div>
    `;

    renderMath(pane);
    renderMermaidIn(pane);

    document.getElementById("fc-card-btn").addEventListener("click", () => {
      quizState.fcFlipped = !quizState.fcFlipped;
      renderFlashcardPane(subj, ch);
    });

    document.getElementById("fc-again").addEventListener("click", () => handleFlashcardAction(subj, ch, false));
    document.getElementById("fc-got-it").addEventListener("click", () => handleFlashcardAction(subj, ch, true));

    document.getElementById("fc-shuffle").addEventListener("click", () => {
      resetFlashcardDeck(ch, quizState.fcFilter, true);
      renderFlashcardPane(subj, ch);
    });

    pane.querySelectorAll("[data-fc-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        resetFlashcardDeck(ch, btn.dataset.fcFilter, false);
        renderFlashcardPane(subj, ch);
      });
    });
  }

  /* ========================================================================
     MODE 3: TOÀN BỘ SƠ ĐỒ & GHI CHÚ (Full Overview / Cheat Sheet)
     ======================================================================== */
  function renderLessonPane(subj, ch) {
    const pane = document.getElementById("lesson-pane");
    const sp = getSubjProgress(subj.id);
    const lesson = ch.lesson || {};

    let lessonContentHtml;
    if (Array.isArray(lesson.blocks) && lesson.blocks.length) {
      lessonContentHtml = renderLessonBlocks(lesson.blocks, ch, sp);
    } else {
      const diagramsHtml = (lesson.diagrams || []).length
        ? `<div class="diagram-grid">${lesson.diagrams.map((d) => diagramCardHtml(d, ch, sp)).join("")}</div>`
        : "";

      const topicsHtml = (lesson.topics || []).length
        ? `<div class="topic-grid">${lesson.topics.map((t) => topicCardHtml(t, ch, sp)).join("")}</div>`
        : `<section class="box" style="margin-bottom:16px;">
             <ul class="summary-list">${(ch.summary || []).map((s) => `<li>${formatInlineMd(s)}</li>`).join("")}</ul>
           </section>`;

      const tableHtml = ch.table
        ? `<details class="box" open style="margin-bottom:16px;">
             <summary style="cursor:pointer;font-weight:700;font-size:15px;">Bảng đối chiếu nhanh</summary>
             <div class="table-wrap">
               <table class="compare-table">
                 <thead><tr>${ch.table.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
                 <tbody>${ch.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
               </table>
             </div>
           </details>`
        : "";

      lessonContentHtml = diagramsHtml + topicsHtml + tableHtml;
    }

    const noteKey = `ch_${subj.id}_${ch.id}`;
    const savedNote = userNotes[noteKey] || "";

    pane.innerHTML = `
      ${lessonContentHtml}

      <div class="note-box">
        <div class="note-head">
          <span>${ICONS.pen} Ghi chú cá nhân (${esc(ch.code)})</span>
          <span id="ch-note-status" style="font-weight:500;font-size:12px;opacity:0.85;">${savedNote ? "Đã lưu trên trình duyệt" : "Tự động lưu khi gõ"}</span>
        </div>
        <textarea class="note-textarea" id="ch-note-input" placeholder="Ghi lại mẹo nhớ riêng, từ khóa hay nhầm hoặc câu cần xem lại của chương này...">${esc(savedNote)}</textarea>
      </div>

      ${
        !quizState.splitView
          ? `<div style="margin-top:18px;display:flex;justify-content:flex-end;">
               <button type="button" class="btn btn-primary" id="btn-start-ch-quiz">${ICONS.quiz} Chuyển sang làm ${ch.questionCount} câu trắc nghiệm →</button>
             </div>`
          : ""
      }
    `;

    renderMath(pane);
    renderMermaidIn(pane);
    bindDiagramZoomButtons(pane);

    pane.querySelectorAll("[data-jump-q]").forEach((chip) => {
      chip.addEventListener("click", () => {
        openQuestion(ch, chip.dataset.jumpQ);
        if (!quizState.splitView) quizState.viewTab = "quiz";
        updateChapterWorkspace(subj, ch, false);
      });
    });

    pane.querySelectorAll("[data-practice-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.dataset.practiceTopic;
        const topic = lessonTopics(ch).find((x) => x.id === tid);
        if (!topic) return;
        const set = new Set(topic.qRefs || []);
        const filtered = ch.questions.filter((q) => set.has(q.qLabel));
        if (!filtered.length) return;
        startDrill(subj, ch, "topic", { pool: filtered, topicTitle: topic.title });
        if (!quizState.splitView) quizState.viewTab = "quiz";
        updateChapterWorkspace(subj, ch, false);
      });
    });

    const noteInput = document.getElementById("ch-note-input");
    if (noteInput) {
      noteInput.addEventListener("input", () => {
        userNotes[noteKey] = noteInput.value;
        saveJson(NOTES_KEY, userNotes);
        const stEl = document.getElementById("ch-note-status");
        if (stEl) stEl.textContent = "Đã lưu ✓";
      });
    }

    const startQuizBtn = document.getElementById("btn-start-ch-quiz");
    if (startQuizBtn) {
      startQuizBtn.addEventListener("click", () => {
        quizState.viewTab = "quiz";
        updateChapterWorkspace(subj, ch, false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ========================================================================
     MODE 4: LUYỆN CẢ CHƯƠNG (Full 1-by-1 Quiz + Filters + Highlights)
     ======================================================================== */
  /* ------------------------------------------------------------------
     THIẾT LẬP LƯỢT LUYỆN (số câu mỗi lượt, đảo câu, đảo đáp án)
     ------------------------------------------------------------------ */
  const DRILL_PRESETS = [10, 20, 30, 50];

  function loadDrillSettings() {
    const raw = loadJson(DRILL_KEY) || {};
    const n = Math.floor(Number(raw.size));
    return {
      size: raw.size === "all" ? "all" : n >= 1 ? n : 20,
      shuffleQ: raw.shuffleQ === true,
      shuffleOpt: raw.shuffleOpt === true,
    };
  }

  function hasSavedDrillSettings() {
    return Object.keys(loadJson(DRILL_KEY) || {}).length > 0;
  }

  function drillCount(size, total) {
    return size === "all" ? total : Math.min(size, total);
  }

  function drillPool(ch, sp, mode) {
    if (mode === "goc") return ch.questions.filter((q) => q.goc);
    if (mode === "todo") return ch.questions.filter((q) => !sp[q.id] || !sp[q.id].correct);
    return ch.questions.slice();
  }

  // Lựa chọn / giải thích có nhắc chữ cái đáp án ("Cả A và B", "(D)") thì giữ nguyên vị trí.
  const OPTION_LETTER_REF =
    /\([A-F](?![\p{L}\d])|(?:[Đđ]áp án|[Pp]hương án|[Ll]ựa chọn|[Cc]âu|[Ýý]|[Cc]ả) [A-F](?![\p{L}\d])|(?<![\p{L}\d])[A-F] ?(?:và|hoặc|lẫn|,|&|\/) ?[A-F](?![\p{L}\d])|(?:[Đđ]áp án|[Pp]hương án|[Ýý]) (?:ở |bên |kể |nêu )?trên/u;

  function canShuffleOptions(q) {
    return ![...q.options.map((o) => o.text), q.giaiThich || ""].some((t) => OPTION_LETTER_REF.test(t));
  }

  function orderedOptions(q) {
    const order = quizState.optOrder[q.id];
    return order ? order.map((key) => q.options.find((o) => o.key === key)) : q.options;
  }

  // Khóa gốc -> chữ cái đang hiển thị (khác nhau khi đáp án bị đảo)
  function optLabel(q, key) {
    const order = quizState.optOrder[q.id];
    const pos = order ? order.indexOf(key) : -1;
    return pos >= 0 ? q.options[pos].key : key;
  }

  function optLabels(q, keys) {
    return keys.map((k) => optLabel(q, k)).sort().join(", ");
  }

  // Câu nằm trong `redo` được coi là chưa trả lời trong lượt này (tiến độ đã lưu vẫn còn)
  function quizRec(sp, q) {
    return quizState.redo.has(q.id) ? null : sp[q.id];
  }

  function resetQuizView(queue, index) {
    quizState.queue = queue;
    quizState.index = index;
    quizState.showResult = false;
    quizState.showRelatedNote = false;
    quizState.showQuestionNote = false;
    quizState.pendingMulti = new Set();
  }

  // Tạo một lượt luyện mới. mode: "all" | "todo" | "goc" | "topic" | "wrong"
  // opts.pool: danh sách câu cố định (topic / wrong) — lấy đủ, chỉ áp dụng đảo.
  // opts.resume: vào lại chương — hiện cả câu đã làm khi luyện đủ câu theo thứ tự.
  function startDrill(subj, ch, mode, opts = {}) {
    const sp = getSubjProgress(subj.id);
    const cfg = loadDrillSettings();
    let pool = opts.pool || drillPool(ch, sp, mode);
    if (!pool.length) {
      mode = "all";
      pool = ch.questions.slice();
    }
    const count = opts.pool ? pool.length : drillCount(cfg.size, pool.length);

    const groups = [
      pool.filter((q) => !sp[q.id]),
      pool.filter((q) => sp[q.id] && !sp[q.id].correct),
      pool.filter((q) => sp[q.id] && sp[q.id].correct),
    ];
    if (cfg.shuffleQ) groups.forEach(shuffleArray);
    const picked = groups.flat().slice(0, count);
    let queue;
    if (cfg.shuffleQ) {
      queue = shuffleArray(picked);
    } else {
      const ids = new Set(picked.map((q) => q.id));
      queue = pool.filter((q) => ids.has(q.id));
    }

    const showAnswered =
      count === pool.length &&
      !cfg.shuffleQ &&
      mode !== "todo" &&
      mode !== "wrong" &&
      (opts.resume || groups[0].length > 0);
    quizState.redo = new Set(showAnswered ? [] : queue.filter((q) => sp[q.id]).map((q) => q.id));

    quizState.optOrder = {};
    if (cfg.shuffleOpt) {
      queue.filter(canShuffleOptions).forEach((q) => {
        quizState.optOrder[q.id] = shuffleArray(q.options.map((o) => o.key));
      });
    }

    quizState.mode = mode;
    quizState.topicTitle = opts.topicTitle || "";
    resetQuizView(queue, Math.max(0, queue.findIndex((q) => !quizRec(sp, q))));
  }

  // Mở toàn bộ danh sách tại đúng một câu (chip câu hỏi, "Làm câu này")
  function openQuestion(ch, qLabel) {
    quizState.mode = "all";
    quizState.topicTitle = "";
    quizState.redo = new Set();
    quizState.optOrder = {};
    resetQuizView(ch.questions.slice(), Math.max(0, ch.questions.findIndex((q) => q.qLabel === qLabel)));
  }

  // Sau khi chuyển câu: nếu đầu câu hỏi bị khuất phía trên thì cuộn về, còn thấy thì đứng yên
  function revealQuestion(scope, targetSel) {
    if (!scope) return;
    const question = scope.querySelector(".quiz-question");
    const target = scope.querySelector(targetSel) || question;
    if (!question) return;
    if (quizState.splitView && scope.id === "quiz-pane" && scope.scrollHeight > scope.clientHeight) {
      scope.scrollTop = 0;
      return;
    }
    const topbar = document.querySelector(".topbar");
    const offset = (topbar ? topbar.offsetHeight : 0) + 8;
    if (question.getBoundingClientRect().top < offset) {
      window.scrollTo({ top: window.scrollY + target.getBoundingClientRect().top - offset, behavior: "instant" });
    }
  }

  function goToQuizIndex(subj, ch, index) {
    quizState.index = index;
    quizState.showRelatedNote = false;
    quizState.showQuestionNote = false;
    quizState.pendingMulti = new Set();
    renderQuizPane(subj, ch);
    revealQuestion(document.getElementById("quiz-pane"), ".quiz-filter-bar");
  }

  function drillSettingsHtml(ch) {
    const cfg = loadDrillSettings();
    const total = ch.questions.length;
    const n = drillCount(cfg.size, total);
    const open = quizState.drillOpen;
    const draft = quizState.drillDraft || cfg;
    const presets = DRILL_PRESETS.filter((p) => p < total);
    const draftIsAll = drillCount(draft.size, total) === total;
    const isCustom = !draftIsAll && !presets.includes(draft.size);
    const switchRow = (key, title, hint) => `
      <button type="button" class="drill-switch" role="switch" aria-checked="${draft[key]}" data-drill-switch="${key}">
        <span class="drill-switch-text"><strong>${title}</strong><span>${hint}</span></span>
        <span class="drill-switch-track" aria-hidden="true"><span class="drill-switch-thumb"></span></span>
      </button>`;

    return `
      <div class="drill-settings">
        <div class="drill-summary">
          <span class="drill-summary-text">${n === total ? `Cả ${total} câu` : `${n} câu mỗi lượt`} · Đảo câu: ${cfg.shuffleQ ? "bật" : "tắt"} · Đảo đáp án: ${cfg.shuffleOpt ? "bật" : "tắt"}</span>
          <button type="button" class="btn btn-sm" id="btn-drill-toggle" aria-expanded="${open}" aria-controls="drill-panel">${ICONS.sliders} Thiết lập</button>
        </div>
        <div class="drill-panel" id="drill-panel" ${open ? "" : "hidden"}>
          <div class="drill-label" id="drill-size-label">Số câu mỗi lượt</div>
          <div class="drill-sizes" role="group" aria-labelledby="drill-size-label">
            ${presets
              .map((p) => `<button type="button" class="filter-pill ${!draftIsAll && draft.size === p ? "active" : ""}" aria-pressed="${!draftIsAll && draft.size === p}" data-drill-size="${p}">${p}</button>`)
              .join("")}
            <button type="button" class="filter-pill ${draftIsAll ? "active" : ""}" aria-pressed="${draftIsAll}" data-drill-size="all">Tất cả (${total})</button>
            <input type="number" class="drill-custom" id="drill-custom" inputmode="numeric" min="1" max="${total}" step="1" placeholder="Số khác" aria-label="Nhập số câu khác" value="${isCustom ? draft.size : ""}">
          </div>
          ${switchRow("shuffleQ", "Đảo thứ tự câu hỏi", "Câu ra ngẫu nhiên, không theo thứ tự đề cương")}
          ${switchRow("shuffleOpt", "Đảo vị trí đáp án", "Câu có đáp án kiểu “Cả A và B” được giữ nguyên")}
          <button type="button" class="btn btn-primary drill-start" id="btn-drill-start">Bắt đầu lượt mới (${drillCount(draft.size, total)} câu)</button>
          <div class="drill-hint">Ưu tiên câu chưa làm, rồi tới câu sai. Tiến độ đã làm vẫn được giữ.</div>
        </div>
      </div>
    `;
  }

  function bindDrillSettings(pane, subj, ch) {
    const total = ch.questions.length;
    const panel = pane.querySelector("#drill-panel");
    const toggle = pane.querySelector("#btn-drill-toggle");
    if (!panel || !toggle) return;
    const draft = quizState.drillDraft || (quizState.drillDraft = loadDrillSettings());
    const custom = panel.querySelector("#drill-custom");
    const startBtn = panel.querySelector("#btn-drill-start");

    const syncSize = () => {
      const isAll = drillCount(draft.size, total) === total;
      panel.querySelectorAll("[data-drill-size]").forEach((b) => {
        const on = b.dataset.drillSize === "all" ? isAll : !isAll && Number(b.dataset.drillSize) === draft.size;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      startBtn.textContent = `Bắt đầu lượt mới (${drillCount(draft.size, total)} câu)`;
    };

    toggle.addEventListener("click", () => {
      quizState.drillOpen = !quizState.drillOpen;
      // Đóng bảng lần đầu = chấp nhận mặc định, lần sau không tự mở nữa
      if (!quizState.drillOpen && !hasSavedDrillSettings()) saveJson(DRILL_KEY, loadDrillSettings());
      panel.hidden = !quizState.drillOpen;
      toggle.setAttribute("aria-expanded", String(quizState.drillOpen));
    });

    panel.querySelectorAll("[data-drill-size]").forEach((b) => {
      b.addEventListener("click", () => {
        draft.size = b.dataset.drillSize === "all" ? "all" : Number(b.dataset.drillSize);
        custom.value = "";
        syncSize();
      });
    });
    custom.addEventListener("input", () => {
      const v = Math.floor(Number(custom.value));
      draft.size = v >= 1 ? (v >= total ? "all" : v) : loadDrillSettings().size;
      syncSize();
    });
    panel.querySelectorAll("[data-drill-switch]").forEach((b) => {
      b.addEventListener("click", () => {
        const key = b.dataset.drillSwitch;
        draft[key] = !draft[key];
        b.setAttribute("aria-checked", String(draft[key]));
      });
    });
    startBtn.addEventListener("click", () => {
      saveJson(DRILL_KEY, draft);
      quizState.drillDraft = null;
      quizState.drillOpen = false;
      startDrill(subj, ch, ["todo", "goc"].includes(quizState.mode) ? quizState.mode : "all");
      updateChapterWorkspace(subj, ch, false);
      revealQuestion(document.getElementById("quiz-pane"), ".drill-settings");
    });
  }

  function renderQuizPane(subj, ch) {
    const pane = document.getElementById("quiz-pane");
    const sp = getSubjProgress(subj.id);

    if (quizState.showResult || !quizState.queue.length) {
      const list = quizState.queue.length ? quizState.queue : ch.questions;
      const isRight = (q) => !!(quizRec(sp, q) && quizRec(sp, q).correct);
      const rightList = list.filter(isRight);
      const wrongList = list.filter((q) => !isRight(q));
      const nextMode = ["todo", "goc"].includes(quizState.mode) && drillPool(ch, sp, quizState.mode).length ? quizState.mode : "all";
      const nextCount = drillCount(loadDrillSettings().size, drillPool(ch, sp, nextMode).length);
      const notDone = ch.questions.filter((q) => !sp[q.id]).length;

      pane.innerHTML = `
        <section class="box">
          ${drillSettingsHtml(ch)}
          <div class="result-summary">
            <div>
              <div style="font-size:13px;color:var(--muted);">Kết quả ${quizState.mode === "topic" ? esc(quizState.topicTitle) : ch.code}</div>
              <div class="result-score">${rightList.length}/${list.length} câu đúng</div>
              <div style="font-size:13px;color:var(--muted);">${notDone ? `Cả phần còn ${notDone}/${ch.questions.length} câu chưa làm` : `Đã làm đủ ${ch.questions.length} câu của phần này`}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="btn-next-drill">Làm tiếp ${nextCount} câu →</button>
              ${
                wrongList.length > 0
                  ? `<button type="button" class="btn" id="btn-retry-wrong">Làm lại câu sai (${wrongList.length})</button>`
                  : `<span class="badge badge-ok">Đã đúng toàn bộ!</span>`
              }
              <button type="button" class="btn" id="btn-retry-all">Làm lại từ đầu</button>
            </div>
          </div>
          ${
            wrongList.length > 0
              ? `<div style="font-weight:700;margin-bottom:8px;">Danh sách câu sai / chưa làm (${wrongList.length} câu):</div>
                 ${wrongList
                   .map((q) => {
                     const rec = quizRec(sp, q);
                     const chosenText = rec ? optLabels(q, rec.selected) : "Chưa trả lời";
                     return `
                       <div class="wrong-item">
                         <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                           <strong>${esc(q.qLabel)}</strong>
                           ${q.goc ? `<span class="badge badge-goc">Câu gốc</span>` : ""}
                           <span class="badge">Bạn chọn: ${esc(chosenText)}</span>
                           <span class="badge badge-ok">Đáp án: ${esc(optLabels(q, q.dapAn))}</span>
                         </div>
                         <div style="font-weight:600;margin-bottom:4px;">${highlightText(q.cauHoi, subj.id, q.id, q.hlQ)}</div>${questionDiagramHtml(q, true)}
                         <div style="color:var(--muted);">${highlightText(q.giaiThich, subj.id, q.id, q.hlA)}</div>${memoTipHtml(q)}
                       </div>
                     `;
                   })
                   .join("")}`
              : ""
          }
        </section>
      `;

      renderMermaidIn(pane);
      bindDrillSettings(pane, subj, ch);
      document.getElementById("btn-next-drill").addEventListener("click", () => {
        startDrill(subj, ch, nextMode);
        updateChapterWorkspace(subj, ch, false);
        revealQuestion(pane, ".drill-settings");
      });

      const retryWrongBtn = document.getElementById("btn-retry-wrong");
      if (retryWrongBtn) {
        retryWrongBtn.addEventListener("click", () => {
          startDrill(subj, ch, "wrong", { pool: wrongList });
          updateChapterWorkspace(subj, ch, false);
          revealQuestion(pane, ".drill-settings");
        });
      }

      document.getElementById("btn-retry-all").addEventListener("click", () => {
        if (!window.confirm(`Xóa tiến độ ${ch.questions.length} câu của phần này và làm lại từ đầu?`)) return;
        ch.questions.forEach((q) => delete sp[q.id]);
        saveJson(STORAGE_KEY, progress);
        refreshSidebarStats(subj.id);
        startDrill(subj, ch, "all");
        updateChapterWorkspace(subj, ch, false);
        revealQuestion(pane, ".drill-settings");
      });
      return;
    }

    if (quizState.index >= quizState.queue.length) quizState.index = 0;
    const total = quizState.queue.length;
    const q = quizState.queue[quizState.index];
    const rec = quizRec(sp, q);
    const isMulti = q.dapAn.length > 1;
    const pct = Math.round(((quizState.index + 1) / total) * 100);
    const matchedTopic = findMatchingTopic(ch, q.qLabel);
    const qNoteKey = `q_${q.id}`;
    const savedQNote = userNotes[qNoteKey] || "";

    const gocList = ch.questions.filter((x) => x.goc);
    const todoList = ch.questions.filter((x) => !sp[x.id] || !sp[x.id].correct);

    pane.innerHTML = `
      <section class="box">
        ${drillSettingsHtml(ch)}
        <div class="quiz-filter-bar">
          <div class="filter-pills">
            <button type="button" class="filter-pill ${quizState.mode === "all" ? "active" : ""}" data-filter="all">Tất cả (${ch.questions.length})</button>
            ${
              todoList.length > 0 && todoList.length < ch.questions.length
                ? `<button type="button" class="filter-pill ${quizState.mode === "todo" ? "active" : ""}" data-filter="todo">Chưa đúng (${todoList.length})</button>`
                : ""
            }
            ${
              gocList.length > 0 && gocList.length < ch.questions.length
                ? `<button type="button" class="filter-pill ${quizState.mode === "goc" ? "active" : ""}" data-filter="goc">Câu gốc (${gocList.length})</button>`
                : ""
            }
            ${
              quizState.mode === "topic"
                ? `<span class="filter-pill active">Mục: ${esc(quizState.topicTitle)} (${total})</span>`
                : ""
            }
          </div>
          <div class="quiz-counter">Câu ${quizState.index + 1}/${total} (${esc(q.qLabel)})</div>
        </div>

        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>

        ${
          ch.quizOnly && !ch.simpleDrill
            ? `<div class="q-chip-row quiz-jump-row">${quizState.queue
                .map((item, idx) => {
                  const r = quizRec(sp, item);
                  let cls = "q-chip";
                  let mark = "";
                  if (r) {
                    cls += r.correct ? " is-ok" : " is-err";
                    mark = r.correct ? " ✓" : " ✗";
                  }
                  const activeStyle = idx === quizState.index ? "box-shadow:inset 0 0 0 1.5px var(--ink);" : "";
                  return `<button type="button" class="${cls}" style="${activeStyle}" data-quiz-jump="${idx}">${esc(item.qLabel)}${mark}</button>`;
                })
                .join("")}</div>`
            : ""
        }

        <div class="quiz-tags">
          ${q.goc ? `<span class="badge badge-goc">★ Câu gốc đề thi</span>` : ""}
          ${q.canKiemTra ? `<span class="badge badge-warn">Cần kiểm tra lại</span>` : ""}
          ${isMulti ? `<span class="badge badge-warn">Chọn ${q.dapAn.length} đáp án</span>` : ""}
          <span class="badge">${esc(q.nguon)}</span>
          ${
            matchedTopic
              ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-toggle-rel-note">
                   ${ICONS.notes} ${quizState.showRelatedNote ? "Ẩn ghi chú mục này" : `Ghi chú: ${esc(matchedTopic.title)}`}
                 </button>`
              : ""
          }
          <button type="button" class="btn btn-ghost btn-sm" id="btn-toggle-q-note">
            ${ICONS.pen} ${savedQNote ? "Sửa ghi chú riêng ★" : "Ghi chú câu này"}
          </button>
        </div>

        ${
          matchedTopic && quizState.showRelatedNote
            ? `<div class="related-lesson-callout">
                 <div style="font-weight:700;margin-bottom:6px;color:var(--accent);">${esc(matchedTopic.title)}</div>
                 <ul class="topic-points">${matchedTopic.points.map((pt) => `<li>${formatInlineMd(pt)}</li>`).join("")}</ul>
               </div>`
            : ""
        }

        ${
          quizState.showQuestionNote || savedQNote
            ? `<div class="note-box" style="margin:0 0 14px;padding:10px 12px;">
                 <div class="note-head" style="margin-bottom:5px;">
                   <span>${ICONS.pen} Ghi chú của bạn cho ${esc(q.qLabel)}</span>
                   <span id="q-note-saved" style="font-weight:500;font-size:11.5px;">${savedQNote ? "Đã lưu" : ""}</span>
                 </div>
                 <textarea class="note-textarea" id="q-note-input" style="min-height:52px;" placeholder="Ghi nhanh từ khóa để nhớ câu này...">${esc(savedQNote)}</textarea>
               </div>`
            : ""
        }

        <p class="quiz-question" id="quiz-question-text" data-hl-target>${highlightText(q.cauHoi, subj.id, q.id, q.hlQ)}</p>
        ${questionDiagramHtml(q, !!rec)}

        <div class="hl-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-act="add-hl">${ICONS.marker} Thêm highlight phần đang chọn</button>
          ${
            qHighlights(subj.id, q.id).length
              ? `<button type="button" class="btn btn-ghost btn-sm" data-act="clear-hl">Bỏ tô câu này (${qHighlights(subj.id, q.id).length})</button>`
              : ""
          }
          <span class="hl-actions-hint" data-hl-hint></span>
        </div>

        <div class="option-list">
          ${orderedOptions(q)
            .map((opt) => {
              let cls = "opt-btn";
              if (rec) {
                if (q.dapAn.includes(opt.key)) cls += " correct";
                else if (rec.selected.includes(opt.key)) cls += " wrong";
              } else if (quizState.pendingMulti.has(opt.key)) {
                cls += " selected";
              }
              return `
                <button type="button" class="${cls}" data-key="${opt.key}" ${rec ? "disabled" : ""}>
                  <span class="opt-key">${optLabel(q, opt.key)}</span>
                  <span>${optionTextHtml(q, opt, !!rec)}</span>
                </button>
              `;
            })
            .join("")}
        </div>

        ${
          isMulti && !rec
            ? `<div style="margin-top:12px;">
                 <button type="button" class="btn btn-primary btn-sm" id="btn-confirm-multi" ${quizState.pendingMulti.size === 0 ? "disabled" : ""}>
                   Xác nhận đáp án (${quizState.pendingMulti.size}/${q.dapAn.length})
                 </button>
               </div>`
            : ""
        }

        ${
          rec
            ? `<div class="explain-box ${rec.correct ? "ok" : "err"}">
                 <strong>${rec.correct ? "Đúng!" : `Sai — Đáp án đúng: ${optLabels(q, q.dapAn)}.`}</strong>
                 ${highlightText(q.giaiThich, subj.id, q.id, q.hlA)}
               </div>${memoTipHtml(q)}`
            : ""
        }

        <div class="quiz-nav">
          <button type="button" class="btn" id="btn-prev" ${quizState.index === 0 ? "disabled" : ""}>← Trước</button>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn-sm" id="btn-finish">Tổng kết</button>
            ${
              quizState.index < total - 1
                ? `<button type="button" class="btn btn-primary" id="btn-next">Sau →</button>`
                : `<button type="button" class="btn btn-primary" id="btn-next-finish">Hoàn thành →</button>`
            }
          </div>
        </div>
      </section>
    `;

    renderMath(pane);
    renderMermaidIn(pane);
    bindQuestionHighlightEvents(pane, subj, q, () => renderQuizPane(subj, ch));
    bindDrillSettings(pane, subj, ch);

    const jumpRow = pane.querySelector(".quiz-jump-row");
    if (jumpRow) {
      // Trên điện thoại hàng này cuộn ngang: đưa câu hiện tại vào giữa
      const cur = jumpRow.children[quizState.index];
      jumpRow.scrollLeft = cur.offsetLeft - jumpRow.offsetLeft - (jumpRow.clientWidth - cur.offsetWidth) / 2;
    }
    pane.querySelectorAll("[data-quiz-jump]").forEach((btn) => {
      btn.addEventListener("click", () => goToQuizIndex(subj, ch, Number(btn.dataset.quizJump)));
    });

    pane.querySelectorAll("[data-filter]").forEach((fBtn) => {
      fBtn.addEventListener("click", () => {
        startDrill(subj, ch, fBtn.dataset.filter);
        renderQuizPane(subj, ch);
      });
    });

    const relBtn = document.getElementById("btn-toggle-rel-note");
    if (relBtn && matchedTopic) {
      relBtn.addEventListener("click", () => {
        if (quizState.splitView) {
          const card = document.getElementById(`topic-${matchedTopic.id}`);
          if (card) {
            card.scrollIntoView({ behavior: "smooth", block: "center" });
            card.classList.add("highlight-flash");
            setTimeout(() => card.classList.remove("highlight-flash"), 1400);
            return;
          }
        }
        quizState.showRelatedNote = !quizState.showRelatedNote;
        renderQuizPane(subj, ch);
      });
    }

    const qNoteBtn = document.getElementById("btn-toggle-q-note");
    if (qNoteBtn) {
      qNoteBtn.addEventListener("click", () => {
        quizState.showQuestionNote = !quizState.showQuestionNote;
        renderQuizPane(subj, ch);
      });
    }

    const qNoteInp = document.getElementById("q-note-input");
    if (qNoteInp) {
      qNoteInp.addEventListener("input", () => {
        if (qNoteInp.value.trim()) userNotes[qNoteKey] = qNoteInp.value;
        else delete userNotes[qNoteKey];
        saveJson(NOTES_KEY, userNotes);
        const sEl = document.getElementById("q-note-saved");
        if (sEl) sEl.textContent = "Đã lưu ✓";
      });
    }

    if (!rec) {
      pane.querySelectorAll(".opt-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.key;
          if (isMulti) {
            if (quizState.pendingMulti.has(key)) quizState.pendingMulti.delete(key);
            else quizState.pendingMulti.add(key);
            renderQuizPane(subj, ch);
          } else {
            recordAnswer(subj.id, q, [key]);
            updateChapterWorkspace(subj, ch, false);
          }
        });
      });

      const confirmMulti = document.getElementById("btn-confirm-multi");
      if (confirmMulti) {
        confirmMulti.addEventListener("click", () => {
          const sel = [...quizState.pendingMulti].sort();
          quizState.pendingMulti = new Set();
          recordAnswer(subj.id, q, sel);
          updateChapterWorkspace(subj, ch, false);
        });
      }
    }

    document.getElementById("btn-prev").addEventListener("click", () => {
      if (quizState.index > 0) goToQuizIndex(subj, ch, quizState.index - 1);
    });

    const nextBtn = document.getElementById("btn-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => goToQuizIndex(subj, ch, quizState.index + 1));
    }

    const openResult = () => {
      quizState.showResult = true;
      renderQuizPane(subj, ch);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    document.getElementById("btn-finish").addEventListener("click", openResult);
    const nextFin = document.getElementById("btn-next-finish");
    if (nextFin) nextFin.addEventListener("click", openResult);
  }

  /* ========================================================================
     MOCK EXAM SCREEN (#/subject/:id/exam — 40 MCQs + 4 Randomized Essays)
     ======================================================================== */
  function startNewExam(subj) {
    examState.subjectId = subj.id;
    examState.data = ENGINE.buildMockExam(subj);
    examState.qIndex = 0;
    examState.answers = {};
    examState.submitted = false;
    examState.essayResults = {};
    examState.attemptId = null;
  }

  function renderExam(subjectId) {
    const subj = COURSE_DATA.byId[subjectId];
    if (!subj) return renderHome();
    activeChapterCtx = null;
    setActiveSubjectTheme(subj.id);

    if (!examState.data || examState.subjectId !== subj.id) {
      startNewExam(subj);
    }

    setBreadcrumb([
      { label: "Trang chủ", href: "#/" },
      { label: subj.code, href: `#/subject/${subj.id}` },
      { label: "Thi thử", href: `#/subject/${subj.id}/exam` },
    ]);

    const hasEssays = examState.data.essays.length > 0;
    const app = document.getElementById("app");
    app.innerHTML = `
      <div class="narrow-view">
        <div class="page-header subject-head-row">
          <div>
            <h1>Thi thử — ${esc(subj.code)}</h1>
            <p>${hasEssays ? "40 câu trắc nghiệm (đủ 14 câu gốc + 26 câu random) &amp; 4 bài tự luận đổi số ngẫu nhiên." : "40 câu trắc nghiệm cân đối các chương (trộn đề cương &amp; vận dụng slide · chuẩn quy chế 60 phút)."}</p>
          </div>
          <a class="btn btn-sm" href="#/subject/${subj.id}">← Về trang môn học</a>
        </div>

        <section class="box" id="exam-mcq-box"></section>

        ${
          hasEssays
            ? `<section class="box" id="exam-essays-box">
                 <h2 style="margin:0 0 6px;font-size:17px;">Phần II — 4 Bài tập tự luận (số ngẫu nhiên)</h2>
                 <p style="margin:0 0 12px;font-size:13.5px;color:var(--muted);">Tự tính và nhập kết quả vào ô trống, sau đó bấm <strong>Kiểm tra</strong> (hoặc <strong>Xem đáp án mẫu</strong> cho Bài 4).</p>
                 <div id="exam-essay-1"></div>
                 <div id="exam-essay-2"></div>
                 <div id="exam-essay-3"></div>
                 <div id="exam-essay-4"></div>
               </section>`
            : ""
        }
      </div>
    `;

    renderExamMcqBox(subj);

    examState.data.essays.forEach((prob) => {
      const target = document.getElementById(`exam-essay-${prob.id}`);
      mountInteractiveEssay(target, prob, (id, label) => {
        if (label) examState.essayResults[id] = label;
        else delete examState.essayResults[id];
        if (examState.submitted) renderExamMcqBox(subj);
      });
    });
  }

  function renderExamMcqBox(subj) {
    const box = document.getElementById("exam-mcq-box");
    const qs = examState.data.questions;
    const total = qs.length;

    if (examState.submitted) {
      let totalRight = 0;
      let gocRight = 0;
      let gocTotal = 0;
      const byCh = {};
      subj.chapters
        .filter((c) => !c.excludeFromExam)
        .forEach((c) => {
          byCh[c.id] = { code: c.code, title: c.title, ok: 0, total: 0 };
        });
      const wrongList = [];

      qs.forEach((q) => {
        const sel = examState.answers[q.examIndex] || [];
        const ok = sameSet(sel, q.dapAn);
        byCh[q.chapterId].total++;
        if (q.goc) gocTotal++;
        if (ok) {
          totalRight++;
          byCh[q.chapterId].ok++;
          if (q.goc) gocRight++;
        } else {
          wrongList.push({ q, sel });
        }
      });

      // Lưu lại lần thi này vào trình duyệt (upsert theo attemptId) để xem lại sau.
      if (examState.attemptId) {
        persistExamAttempt(subj.id, {
          id: examState.attemptId,
          ts: examState.attemptId,
          total,
          right: totalRight,
          gocTotal,
          gocRight,
          byCh: Object.entries(byCh).map(([chapterId, c]) => ({
            chapterId,
            code: c.code,
            title: c.title,
            ok: c.ok,
            total: c.total,
          })),
          wrong: wrongList.map(({ q, sel }) => ({
            examIndex: q.examIndex,
            chapterCode: q.chapterCode,
            chapterId: q.chapterId,
            goc: !!q.goc,
            sel,
            dapAn: q.dapAn,
            cauHoi: q.cauHoi,
            giaiThich: q.giaiThich,
            qid: q.id,
          })),
          essays: { ...examState.essayResults },
        });
      }

      const essaySummaryItems = [1, 2, 3, 4].map((id) => {
        const res = examState.essayResults[id];
        return `<span class="badge ${res ? "badge-ok" : ""}">Bài ${id}: ${res ? esc(res) : "chưa chấm"}</span>`;
      });

      box.innerHTML = `
        <div class="result-summary">
          <div>
            <div style="font-size:13px;color:var(--muted);">Kết quả Phần I — Trắc nghiệm</div>
            <div class="result-score">${totalRight}/${total} câu đúng</div>
            ${gocTotal > 0 ? `<div style="font-size:13.5px;color:var(--muted);margin-top:4px;">Câu gốc trong đề thật: <strong>${gocRight}/${gocTotal}</strong></div>` : ""}
            <div style="font-size:12.5px;color:var(--muted);margin-top:6px;display:flex;align-items:center;gap:5px;">${ICONS.save} Đã lưu kết quả vào trình duyệt — xem lại ở <a href="#/subject/${subj.id}">trang môn học</a>.</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="btn-new-exam">Thi lại đề mới</button>
            <a class="btn" href="#/subject/${subj.id}">Về trang môn học</a>
          </div>
        </div>

        ${
          examState.data.essays.length > 0
            ? `<div style="margin-bottom:14px;">
                 <div style="font-weight:700;font-size:14px;margin-bottom:6px;">Kết quả Phần II — Tự luận:</div>
                 <div style="display:flex;gap:6px;flex-wrap:wrap;">${essaySummaryItems.join("")}</div>
               </div>`
            : ""
        }

        <div style="font-weight:700;font-size:14px;margin-bottom:6px;">Điểm theo từng chương:</div>
        <div class="ch-stat-grid">
          ${Object.values(byCh)
            .map(
              (c) => `
                <div class="ch-stat-item">
                  <span><strong>${esc(c.code)}</strong> · ${esc(c.title)}</span>
                  <span style="font-family:var(--mono);font-weight:600;">${c.ok}/${c.total}</span>
                </div>
              `
            )
            .join("")}
        </div>

        ${
          wrongList.length > 0
            ? `<div style="font-weight:700;margin-bottom:8px;">Danh sách câu sai / chưa làm (${wrongList.length} câu):</div>
               ${wrongList
                 .map(
                   ({ q, sel }) => `
                     <div class="wrong-item">
                       <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                         <strong>Câu ${q.examIndex}</strong>
                         <span class="badge">${esc(q.chapterCode)}</span>
                         ${q.goc ? `<span class="badge badge-goc">Câu gốc</span>` : ""}
                         <span class="badge">Bạn chọn: ${sel.length ? esc(sel.join(", ")) : "Chưa làm"}</span>
                         <span class="badge badge-ok">Đáp án: ${esc(q.dapAn.join(", "))}</span>
                       </div>
                       <div style="font-weight:600;margin-bottom:4px;">${highlightText(q.cauHoi, subj.id, q.id, q.hlQ)}</div>${questionDiagramHtml(q, true)}
                       <div style="color:var(--muted);">${highlightText(q.giaiThich, subj.id, q.id, q.hlA)}</div>${memoTipHtml(q)}
                     </div>
                   `
                 )
                 .join("")}`
            : `<div class="explain-box ok"><strong>Xuất sắc!</strong> Bạn đã làm đúng toàn bộ 40/40 câu trắc nghiệm.</div>`
        }
      `;

      renderMermaidIn(box);
      document.getElementById("btn-new-exam").addEventListener("click", () => {
        startNewExam(subj);
        renderExam(subj.id);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      return;
    }

    const q = qs[examState.qIndex];
    const sel = examState.answers[q.examIndex] || [];
    const isMulti = q.dapAn.length > 1;
    const answeredCount = qs.filter((item) => (examState.answers[item.examIndex] || []).length > 0).length;
    const unansweredCount = total - answeredCount;
    const pct = Math.round(((examState.qIndex + 1) / total) * 100);

    box.innerHTML = `
      <div class="quiz-head">
        <div style="font-weight:700;font-size:16px;">Phần I — Trắc nghiệm</div>
        <div class="quiz-counter">Câu ${examState.qIndex + 1}/${total} · Đã làm ${answeredCount}/${total}${unansweredCount > 0 ? ` (chưa làm ${unansweredCount})` : ""}</div>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>

      <div class="exam-dots" aria-label="Chuyển nhanh câu hỏi">
        ${qs
          .map((item, idx) => {
            const done = (examState.answers[item.examIndex] || []).length > 0;
            const cls = [
              "exam-dot",
              idx === examState.qIndex ? "current" : "",
              done ? "answered" : "unanswered-mark",
            ]
              .filter(Boolean)
              .join(" ");
            return `<button type="button" class="${cls}" data-jump="${idx}" title="Câu ${item.examIndex}${done ? " (đã làm)" : " (chưa làm)"}">${item.examIndex}</button>`;
          })
          .join("")}
      </div>

      ${isMulti ? `<div class="quiz-tags"><span class="badge badge-warn">Chọn ${q.dapAn.length} đáp án</span></div>` : `<div style="height:10px;"></div>`}

      <p class="quiz-question">${highlightText(q.cauHoi, subj.id, q.id)}</p>
      ${questionDiagramHtml(q, false)}

      <div class="option-list">
        ${q.options
          .map((opt) => {
            const chosen = sel.includes(opt.key);
            return `
              <button type="button" class="opt-btn ${chosen ? "selected" : ""}" data-key="${opt.key}">
                <span class="opt-key">${opt.key}</span>
                <span>${esc(opt.text)}</span>
              </button>
            `;
          })
          .join("")}
      </div>

      <div class="quiz-nav">
        <button type="button" class="btn" id="exam-prev" ${examState.qIndex === 0 ? "disabled" : ""}>← Trước</button>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${examState.qIndex < total - 1 ? `<button type="button" class="btn" id="exam-next">Sau →</button>` : ""}
          <button type="button" class="btn btn-primary" id="exam-submit">Nộp bài (${answeredCount}/${total})</button>
        </div>
      </div>
    `;

    renderMermaidIn(box);
    box.querySelectorAll(".opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.key;
        const cur = new Set(examState.answers[q.examIndex] || []);
        if (isMulti) {
          if (cur.has(key)) cur.delete(key);
          else cur.add(key);
        } else {
          cur.clear();
          cur.add(key);
        }
        examState.answers[q.examIndex] = [...cur].sort();
        renderExamMcqBox(subj);
      });
    });

    box.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        examState.qIndex = Number(btn.dataset.jump);
        renderExamMcqBox(subj);
      });
    });

    document.getElementById("exam-prev").addEventListener("click", () => {
      if (examState.qIndex > 0) {
        examState.qIndex--;
        renderExamMcqBox(subj);
        revealQuestion(box, ".quiz-question");
      }
    });

    const nextBtn = document.getElementById("exam-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        examState.qIndex++;
        renderExamMcqBox(subj);
        revealQuestion(box, ".quiz-question");
      });
    }

    document.getElementById("exam-submit").addEventListener("click", () => {
      examState.submitted = true;
      examState.attemptId = Date.now();
      renderExamMcqBox(subj);
      box.scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ========================================================================
     GLOBAL KEYBOARD SHORTCUTS (Flashcard Space / Arrows — safe when typing)
     ======================================================================== */
  document.addEventListener("keydown", (e) => {
    if (!activeChapterCtx) return;
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag && /^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;
    const dialog = document.getElementById("diagram-modal");
    if (dialog && dialog.open) return;

    if (!quizState.splitView && quizState.viewTab === "flashcard" && quizState.fcDeck.length > 0) {
      if (e.code === "Space") {
        e.preventDefault();
        quizState.fcFlipped = !quizState.fcFlipped;
        renderFlashcardPane(activeChapterCtx.subj, activeChapterCtx.ch);
      } else if (quizState.fcFlipped && e.key === "ArrowLeft") {
        e.preventDefault();
        handleFlashcardAction(activeChapterCtx.subj, activeChapterCtx.ch, false);
      } else if (quizState.fcFlipped && e.key === "ArrowRight") {
        e.preventDefault();
        handleFlashcardAction(activeChapterCtx.subj, activeChapterCtx.ch, true);
      }
    } else if (activeChapterCtx.ch.simpleDrill && quizState.viewTab === "quiz" && !quizState.showResult) {
      if (e.key === "ArrowRight" && quizState.index < quizState.queue.length - 1) {
        e.preventDefault();
        goToQuizIndex(activeChapterCtx.subj, activeChapterCtx.ch, quizState.index + 1);
      } else if (e.key === "ArrowLeft" && quizState.index > 0) {
        e.preventDefault();
        goToQuizIndex(activeChapterCtx.subj, activeChapterCtx.ch, quizState.index - 1);
      }
    }
  });

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */
  function renderCurrentRoute() {
    const r = parseRoute();
    if (r.screen === "subject") renderSubject(r.subjectId);
    else if (r.screen === "chapter") renderChapter(r.subjectId, r.chapterId);
    else if (r.screen === "exam") renderExam(r.subjectId);
    else renderHome();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  window.addEventListener("hashchange", renderCurrentRoute);
  window.addEventListener("DOMContentLoaded", () => {
    initThemeSwitch();
    initDiagramModal();
    renderCurrentRoute();
  });
  window.addEventListener("load", () => {
    renderMath(document.getElementById("app"));
    renderMermaidIn(document.getElementById("app"));
  });
})();
