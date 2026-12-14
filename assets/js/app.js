/* ==========================================================================
   Course-Style Exam Study App (UI/UX Pro Max Upgrade)
   - Course Curriculum Sidebar + Segmented [Sơ đồ & Ghi chú | Trắc nghiệm] + Split View
   - Mermaid UML/Flow/Sequence Diagrams + Bite-sized Topic Cards mapped to Q1..Qn
   - Personal Notes (per chapter & per question) saved in localStorage
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "ontap_course_progress_v2";
  const NOTES_KEY = "ontap_personal_notes_v1";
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

  // Chapter view & quiz state
  const quizState = {
    key: "",
    viewTab: "lesson", // "lesson" | "quiz"
    splitView: false,
    mode: "all", // "all" | "wrong" | "goc" | "topic"
    topicTitle: "",
    queue: [],
    index: 0,
    showResult: false,
    showRelatedNote: false,
    showQuestionNote: false,
    pendingMulti: new Set(),
  };

  // Mock Exam state
  const examState = {
    subjectId: "",
    data: null,
    qIndex: 0,
    answers: {},
    submitted: false,
    essayResults: {},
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
     HIGHLIGHT CÁ NHÂN THEO LỰA CHỌN — người học bôi đen một đoạn trong câu
     hỏi rồi bấm "Thêm highlight"; đoạn đó của ĐÚNG câu đó được tô ĐỎ và lưu
     trên trình duyệt (localStorage). Bấm vào đoạn đỏ để bỏ. Không có tô tự
     động. Dữ liệu xuất/nhập được bằng file JSON để mang sang máy khác.
     Cấu trúc: hlStore = { [subjectId]: { [questionId]: ["đoạn đã chọn", …] } }
     ------------------------------------------------------------------ */
  const HL_KEY = "ontap_highlights_v2";
  const hlStore = loadJson(HL_KEY);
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

  // Regex khớp đúng chuỗi đã chọn; mọi khoảng trắng khớp \s+ để chịu được
  // xuống dòng / nhiều dấu cách trong văn bản gốc.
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

  // Bọc <mark> chỉ ở phần NGOÀI các <mark> đã có (tránh lồng nhau).
  function wrapOutsideMarks(html, re) {
    if (!re) return html;
    return html
      .split(/(<mark[^>]*>[\s\S]*?<\/mark>)/g)
      .map((seg) =>
        seg.indexOf("<mark") === 0
          ? seg
          : seg.replace(re, (m) => `<mark class="hl-user" title="Bấm để bỏ tô">${m}</mark>`)
      )
      .join("");
  }
  // raw = văn bản gốc; questionId có thì áp các highlight đã lưu của câu đó.
  function highlightText(raw, subjectId, questionId) {
    const html = esc(String(raw == null ? "" : raw));
    if (!questionId) return html;
    return wrapOutsideMarks(html, compileLiteralRegex(qHighlights(subjectId, questionId)));
  }

  // Lấy đoạn người dùng vừa bôi đen, nếu nằm trong phần tử cho phép.
  function getSelectionWithin(containerEl) {
    const sel = window.getSelection && window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return "";
    if (!containerEl || !containerEl.contains(sel.anchorNode) || !containerEl.contains(sel.focusNode)) return "";
    return sel.toString().replace(/\s+/g, " ").trim();
  }

  /* ---------- Panel "Sao lưu highlight" (xuất / nhập JSON / xóa) ---------- */
  let hlPanelOpen = false;

  function updateHlButton() {
    const btn = document.getElementById("btn-hl-manager");
    if (!btn) return;
    const { spans } = hlCount();
    btn.innerHTML = `${ICONS.save} Sao lưu highlight${spans ? ` (${spans})` : ""}`;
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
      // Hợp nhất: giữ highlight hiện có, bản nhập ghi đè theo từng câu.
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
    const quizPane = document.getElementById("quiz-pane");
    if (quizPane && !quizPane.hidden) renderQuizPane(subj, ch);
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
        <div class="hl-add-row">
          <button type="button" class="btn btn-primary btn-sm" id="hl-export" ${spans ? "" : "disabled"}>${ICONS.save} Xuất file JSON</button>
          <button type="button" class="btn btn-sm" id="hl-import-btn">Nhập file JSON</button>
          <input type="file" id="hl-import" accept="application/json,.json" hidden>
          <button type="button" class="btn btn-sm" id="hl-clear" ${spans ? "" : "disabled"}>Xóa tất cả</button>
        </div>
        <div class="hl-hint">Mang sang điện thoại: xuất file ở máy này → mở web trên điện thoại → bấm "Nhập file JSON" và chọn file.</div>
      </div>
    `;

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

  let mermaidReady = false;
  async function renderMermaidIn(container) {
    if (!window.mermaid || !container) return;
    if (!mermaidReady) {
      window.mermaid.initialize({
        startOnLoad: false,
        securityLevel: "loose",
        theme: "base",
        themeVariables: {
          primaryColor: "#eff6ff",
          primaryTextColor: "#0f172a",
          primaryBorderColor: "#93c5fd",
          lineColor: "#64748b",
          secondaryColor: "#f8fafc",
          tertiaryColor: "#ffffff",
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: "13px",
        },
      });
      mermaidReady = true;
    }
    const nodes = container.querySelectorAll(".mermaid:not([data-processed])");
    if (nodes.length > 0) {
      try {
        await window.mermaid.run({ nodes: Array.from(nodes) });
      } catch (err) {
        console.warn("Mermaid render warning:", err);
      }
    }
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
    setBreadcrumb([{ label: "Trang chủ", href: "#/" }]);
    const app = document.getElementById("app");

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
        const pct = s.totalQuestions ? Math.round((done / s.totalQuestions) * 100) : 0;
        return `
          <a class="course-card" href="#/subject/${s.id}">
            <div class="card-top">
              <span>${esc(s.code)}</span>
              <span class="badge badge-goc">${s.totalGoc} câu gốc</span>
            </div>
            <h2 class="card-title">${esc(s.name)}</h2>
            <div style="font-size:13.5px;color:var(--muted);">${esc(s.subtitle)}</div>
            <div class="progress-track"><div class="progress-fill ${pct === 100 ? "done" : ""}" style="width:${pct}%"></div></div>
            <div class="card-meta">
              <span>${s.chapterCount} mục học · ${s.totalQuestions} câu hỏi</span>
              <span>Đã làm ${done}/${s.totalQuestions} (Đúng ${right})</span>
            </div>
          </a>
        `;
      })
      .join("");

    app.innerHTML = `
      <div class="narrow-view">
        <div class="page-header">
          <h1>Khóa học ôn tập</h1>
          <p>Chọn môn học để xem sơ đồ kiến thức trực quan, ghi chú gắn với từng câu hỏi và thi thử cuối kỳ.</p>
        </div>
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
              <span>${esc(ch.code)}</span>
              <div style="display:flex;gap:5px;">
                ${diagCount > 0 ? `<span class="badge">${diagCount} sơ đồ</span>` : ""}
                ${ch.gocCount > 0 ? `<span class="badge badge-goc">${ch.gocCount} câu gốc</span>` : `<span class="badge">${ch.questionCount} câu</span>`}
              </div>
            </div>
            <h3 class="card-title">${esc(ch.title)}</h3>
            ${
              ch.lesson && ch.lesson.overview
                ? `<div style="font-size:13px;color:var(--muted);line-height:1.45;">${esc(ch.lesson.overview)}</div>`
                : ""
            }
            <div class="progress-track"><div class="progress-fill ${pct === 100 ? "done" : ""}" style="width:${pct}%"></div></div>
            <div class="card-meta">
              <span>${topicCount ? `${topicCount} chủ điểm · ` : ""}Đã làm ${st.done}/${st.total}</span>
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
            <h1>${esc(subj.name)}</h1>
            <p>${subj.totalQuestions} câu trắc nghiệm (${subj.totalGoc} câu đề cương/gốc) · Đã làm ${totalDone}/${subj.totalQuestions} (Đúng ${totalRight})</p>
          </div>
          <a class="btn btn-primary" href="#/subject/${subj.id}/exam" id="btn-go-exam">${ICONS.quiz} ${hasEssays ? "Thi thử (40 câu + 4 tự luận)" : "Thi thử (40 câu · 60 phút)"}</a>
        </div>

        <h2 class="section-title">Lộ trình các chương</h2>
        <div class="chapter-grid">${chapterCards}</div>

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
  }

  /* ========================================================================
     SCREEN 3: COURSE CHAPTER (Sidebar + Visual Diagrams/Notes + Linked Quiz)
     ======================================================================== */
  function initChapterState(subj, ch) {
    const key = `${subj.id}:${ch.id}`;
    if (quizState.key !== key) {
      quizState.key = key;
      quizState.viewTab = "lesson";
      quizState.mode = "all";
      quizState.topicTitle = "";
      quizState.queue = ch.questions.slice();
      const sp = getSubjProgress(subj.id);
      const firstUnanswered = quizState.queue.findIndex((q) => !sp[q.id]);
      quizState.index = firstUnanswered >= 0 ? firstUnanswered : 0;
      quizState.showResult = false;
      quizState.showRelatedNote = false;
      quizState.showQuestionNote = false;
      quizState.pendingMulti = new Set();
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

  /* ------------------------------------------------------------------
     LESSON BLOCK SYSTEM (reusable template for every subject/chapter)
     A chapter's lesson may provide `lesson.blocks: [...]`, an ordered
     list of typed blocks rendered top-to-bottom like a real course.
     Supported block types: objectives | callout | topic | diagram
     | steps | terms | table | prose. If `lesson.blocks` is absent the
     renderer falls back to the legacy topics/diagrams/table layout, so
     old chapters keep working unchanged.
     ------------------------------------------------------------------ */

  // Topics/diagrams live either inside lesson.blocks or as legacy arrays.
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
          <div class="q-chip-row">${renderQuestionChips(d.qRefs, ch, sp)}</div>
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
          <a class="sidebar-link ${active}" href="#/subject/${subj.id}/chapter/${c.id}">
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
          <div class="page-header" style="margin-bottom:14px;">
            <h1>${esc(ch.code)}: ${esc(ch.title)}</h1>
            <p>${esc((ch.lesson && ch.lesson.overview) || `${ch.questionCount} câu hỏi ôn tập bám sát giáo trình`)}</p>
          </div>

          <div id="chapter-toolbar-mount"></div>
          <div id="chapter-panes" class="chapter-panes">
            <div id="lesson-pane"></div>
            <div id="quiz-pane" class="quiz-sticky-pane"></div>
          </div>
        </div>
      </div>
    `;

    updateChapterWorkspace(subj, ch, true);
  }

  function updateChapterWorkspace(subj, ch, renderLessonToo) {
    const st = getChapterStats(subj.id, ch);
    const topicCount = lessonTopics(ch).length || (ch.summary || []).length;

    // 1. Render Toolbar
    const tb = document.getElementById("chapter-toolbar-mount");
    tb.innerHTML = `
      <div class="chapter-toolbar">
        <div class="seg-group" role="tablist" aria-label="Chế độ học trong chương">
          <button type="button" class="seg-btn ${!quizState.splitView && quizState.viewTab === "lesson" ? "active" : ""}" data-tab="lesson">
            ${ICONS.diagram} Sơ đồ &amp; Ghi chú <span class="seg-count">${topicCount}</span>
          </button>
          <button type="button" class="seg-btn ${!quizState.splitView && quizState.viewTab === "quiz" ? "active" : ""}" data-tab="quiz">
            ${ICONS.quiz} Làm trắc nghiệm <span class="seg-count">${st.done}/${st.total}</span>
          </button>
        </div>

        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <button type="button" class="btn btn-sm ${hlPanelOpen ? "btn-primary" : ""}" id="btn-hl-manager">${ICONS.save} Sao lưu highlight${hlCount().spans ? ` (${hlCount().spans})` : ""}</button>
          <button type="button" class="btn btn-sm hide-tablet ${quizState.splitView ? "btn-primary" : ""}" id="btn-toggle-split" title="Mở song song Sơ đồ bên trái và Câu hỏi bên phải">
            ${ICONS.split} ${quizState.splitView ? "Đang mở song song" : "Xem song song"}
          </button>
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

    // 2. Visibility of panes
    const panes = document.getElementById("chapter-panes");
    const lessonPane = document.getElementById("lesson-pane");
    const quizPane = document.getElementById("quiz-pane");

    panes.classList.toggle("is-split", quizState.splitView);
    lessonPane.hidden = !quizState.splitView && quizState.viewTab !== "lesson";
    quizPane.hidden = !quizState.splitView && quizState.viewTab !== "quiz";

    if (renderLessonToo || !lessonPane.innerHTML) {
      renderLessonPane(subj, ch);
    } else {
      // Refresh chip status colors inside lessonPane lightly if visible
      if (!lessonPane.hidden) renderLessonPane(subj, ch);
    }

    if (!quizPane.hidden) {
      renderQuizPane(subj, ch);
    }
  }

  function renderLessonPane(subj, ch) {
    const pane = document.getElementById("lesson-pane");
    const sp = getSubjProgress(subj.id);
    const lesson = ch.lesson || {};

    let lessonContentHtml;
    if (Array.isArray(lesson.blocks) && lesson.blocks.length) {
      // New template path: ordered lesson blocks.
      lessonContentHtml = renderLessonBlocks(lesson.blocks, ch, sp);
    } else {
      // Legacy path: diagrams grid + topic grid (or summary) + comparison table.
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

    // Personal chapter note (saved in localStorage)
    const noteKey = `ch_${subj.id}_${ch.id}`;
    const savedNote = userNotes[noteKey] || "";

    pane.innerHTML = `
      ${lessonContentHtml}

      <div class="note-box">
        <div class="note-head">
          <span>${ICONS.pen} Ghi chú cá nhân (${esc(ch.code)})</span>
          <span id="ch-note-status" style="font-weight:500;font-size:12px;opacity:0.8;">${savedNote ? "Đã lưu trên trình duyệt" : "Tự động lưu khi gõ"}</span>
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

    // Bind Q chip click -> jump directly to that question in Quiz!
    pane.querySelectorAll("[data-jump-q]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const label = chip.dataset.jumpQ;
        quizState.mode = "all";
        quizState.topicTitle = "";
        quizState.queue = ch.questions.slice();
        const idx = quizState.queue.findIndex((q) => q.qLabel === label);
        quizState.index = idx >= 0 ? idx : 0;
        quizState.showResult = false;
        quizState.pendingMulti = new Set();
        if (!quizState.splitView) quizState.viewTab = "quiz";
        updateChapterWorkspace(subj, ch, false);
      });
    });

    // Bind "Luyện mục này" -> filter quiz to that topic's qRefs!
    pane.querySelectorAll("[data-practice-topic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.dataset.practiceTopic;
        const topic = lessonTopics(ch).find((x) => x.id === tid);
        if (!topic) return;
        const set = new Set(topic.qRefs || []);
        const filtered = ch.questions.filter((q) => set.has(q.qLabel));
        if (!filtered.length) return;
        quizState.mode = "topic";
        quizState.topicTitle = topic.title;
        quizState.queue = filtered;
        quizState.index = 0;
        quizState.showResult = false;
        quizState.pendingMulti = new Set();
        if (!quizState.splitView) quizState.viewTab = "quiz";
        updateChapterWorkspace(subj, ch, false);
      });
    });

    // Bind personal note auto-save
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

  function findMatchingTopic(ch, qLabel) {
    return lessonTopics(ch).find((t) => (t.qRefs || []).includes(qLabel)) || null;
  }

  function renderQuizPane(subj, ch) {
    const pane = document.getElementById("quiz-pane");
    const sp = getSubjProgress(subj.id);

    if (quizState.showResult) {
      const list = quizState.queue;
      const rightList = list.filter((q) => sp[q.id] && sp[q.id].correct);
      const wrongList = list.filter((q) => !sp[q.id] || !sp[q.id].correct);

      pane.innerHTML = `
        <section class="box">
          <div class="result-summary">
            <div>
              <div style="font-size:13px;color:var(--muted);">Kết quả ${quizState.mode === "topic" ? esc(quizState.topicTitle) : ch.code}</div>
              <div class="result-score">${rightList.length}/${list.length} câu đúng</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${
                wrongList.length > 0
                  ? `<button type="button" class="btn btn-primary" id="btn-retry-wrong">Làm lại câu sai (${wrongList.length})</button>`
                  : `<span class="badge badge-ok">Đã đúng toàn bộ!</span>`
              }
              <button type="button" class="btn" id="btn-retry-all">Làm lại cả chương (${ch.questions.length})</button>
            </div>
          </div>
          ${
            wrongList.length > 0
              ? `<div style="font-weight:700;margin-bottom:8px;">Danh sách câu sai / chưa làm (${wrongList.length} câu):</div>
                 ${wrongList
                   .map((q) => {
                     const rec = sp[q.id];
                     const chosenText = rec ? rec.selected.join(", ") : "Chưa trả lời";
                     return `
                       <div class="wrong-item">
                         <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                           <strong>${esc(q.qLabel)}</strong>
                           ${q.goc ? `<span class="badge badge-goc">Câu gốc</span>` : ""}
                           <span class="badge">Bạn chọn: ${esc(chosenText)}</span>
                           <span class="badge badge-ok">Đáp án: ${esc(q.dapAn.join(", "))}</span>
                         </div>
                         <div style="font-weight:600;margin-bottom:4px;">${highlightText(q.cauHoi, subj.id, q.id)}</div>
                         <div style="color:var(--muted);">${highlightText(q.giaiThich, subj.id, q.id)}</div>
                       </div>
                     `;
                   })
                   .join("")}`
              : ""
          }
        </section>
      `;

      const retryWrongBtn = document.getElementById("btn-retry-wrong");
      if (retryWrongBtn) {
        retryWrongBtn.addEventListener("click", () => {
          wrongList.forEach((q) => delete sp[q.id]);
          saveJson(STORAGE_KEY, progress);
          quizState.mode = "wrong";
          quizState.queue = wrongList;
          quizState.index = 0;
          quizState.showResult = false;
          quizState.pendingMulti = new Set();
          updateChapterWorkspace(subj, ch, false);
        });
      }

      document.getElementById("btn-retry-all").addEventListener("click", () => {
        ch.questions.forEach((q) => delete sp[q.id]);
        saveJson(STORAGE_KEY, progress);
        quizState.mode = "all";
        quizState.topicTitle = "";
        quizState.queue = ch.questions.slice();
        quizState.index = 0;
        quizState.showResult = false;
        quizState.pendingMulti = new Set();
        updateChapterWorkspace(subj, ch, false);
      });
      return;
    }

    const total = quizState.queue.length;
    const q = quizState.queue[quizState.index];
    const rec = sp[q.id];
    const isMulti = q.dapAn.length > 1;
    const pct = Math.round(((quizState.index + 1) / total) * 100);
    const matchedTopic = findMatchingTopic(ch, q.qLabel);
    const qNoteKey = `q_${q.id}`;
    const savedQNote = userNotes[qNoteKey] || "";

    const gocList = ch.questions.filter((x) => x.goc);

    pane.innerHTML = `
      <section class="box">
        <div class="quiz-filter-bar">
          <div class="filter-pills">
            <button type="button" class="filter-pill ${quizState.mode === "all" ? "active" : ""}" data-filter="all">Tất cả (${ch.questions.length})</button>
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

        <p class="quiz-question" id="quiz-question-text">${highlightText(q.cauHoi, subj.id, q.id)}</p>

        <div class="hl-actions">
          <button type="button" class="btn btn-ghost btn-sm" id="btn-add-hl">${ICONS.marker} Thêm highlight phần đang chọn</button>
          ${
            qHighlights(subj.id, q.id).length
              ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-clear-hl">Bỏ tô câu này (${qHighlights(subj.id, q.id).length})</button>`
              : ""
          }
          <span class="hl-actions-hint" id="hl-hint"></span>
        </div>

        <div class="option-list">
          ${q.options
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
                  <span class="opt-key">${opt.key}</span>
                  <span>${esc(opt.text)}</span>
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
                 <strong>${rec.correct ? "Đúng!" : `Sai — Đáp án đúng: ${q.dapAn.join(", ")}.`}</strong>
                 ${highlightText(q.giaiThich, subj.id, q.id)}
               </div>`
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

    // Highlight cá nhân: thêm theo vùng bôi đen, bấm đoạn đỏ để bỏ.
    const addHlBtn = document.getElementById("btn-add-hl");
    if (addHlBtn) {
      // Giữ vùng bôi đen: không để nút cướp focus làm mất selection khi bấm.
      addHlBtn.addEventListener("mousedown", (e) => e.preventDefault());
      addHlBtn.addEventListener("click", () => {
        const qText = document.getElementById("quiz-question-text");
        const picked = getSelectionWithin(qText);
        const hint = document.getElementById("hl-hint");
        if (!picked) {
          if (hint) hint.textContent = "Hãy bôi đen một đoạn chữ trong câu hỏi trước đã.";
          return;
        }
        const arr = qHighlights(subj.id, q.id).slice();
        if (!arr.includes(picked)) arr.push(picked);
        setQHighlights(subj.id, q.id, arr);
        if (window.getSelection) window.getSelection().removeAllRanges();
        updateHlButton();
        renderQuizPane(subj, ch);
      });
    }
    const clearHlBtn = document.getElementById("btn-clear-hl");
    if (clearHlBtn) {
      clearHlBtn.addEventListener("click", () => {
        setQHighlights(subj.id, q.id, []);
        updateHlButton();
        renderQuizPane(subj, ch);
      });
    }
    pane.querySelectorAll("mark.hl-user").forEach((mk) => {
      mk.addEventListener("click", () => {
        const t = mk.textContent.replace(/\s+/g, " ").trim();
        setQHighlights(subj.id, q.id, qHighlights(subj.id, q.id).filter((x) => x !== t));
        updateHlButton();
        renderQuizPane(subj, ch);
      });
    });

    // Filter pills
    pane.querySelectorAll("[data-filter]").forEach((fBtn) => {
      fBtn.addEventListener("click", () => {
        const f = fBtn.dataset.filter;
        quizState.mode = f;
        quizState.topicTitle = "";
        quizState.queue = f === "goc" ? gocList : ch.questions.slice();
        quizState.index = 0;
        quizState.showResult = false;
        quizState.pendingMulti = new Set();
        renderQuizPane(subj, ch);
      });
    });

    // Related topic note button (in Split View, also scrolls/flashes the topic card!)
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

    // Per-question personal note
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
            sp[q.id] = { selected: [key], correct: sameSet([key], q.dapAn) };
            saveJson(STORAGE_KEY, progress);
            updateChapterWorkspace(subj, ch, false);
          }
        });
      });

      const confirmMulti = document.getElementById("btn-confirm-multi");
      if (confirmMulti) {
        confirmMulti.addEventListener("click", () => {
          const sel = [...quizState.pendingMulti].sort();
          sp[q.id] = { selected: sel, correct: sameSet(sel, q.dapAn) };
          quizState.pendingMulti = new Set();
          saveJson(STORAGE_KEY, progress);
          updateChapterWorkspace(subj, ch, false);
        });
      }
    }

    document.getElementById("btn-prev").addEventListener("click", () => {
      if (quizState.index > 0) {
        quizState.index--;
        quizState.showRelatedNote = false;
        quizState.showQuestionNote = false;
        quizState.pendingMulti = new Set();
        renderQuizPane(subj, ch);
      }
    });

    const nextBtn = document.getElementById("btn-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        quizState.index++;
        quizState.showRelatedNote = false;
        quizState.showQuestionNote = false;
        quizState.pendingMulti = new Set();
        renderQuizPane(subj, ch);
      });
    }

    const openResult = () => {
      quizState.showResult = true;
      renderQuizPane(subj, ch);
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
  }

  function renderExam(subjectId) {
    const subj = COURSE_DATA.byId[subjectId];
    if (!subj) return renderHome();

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

      const essaySummaryItems = [1, 2, 3, 4].map((id) => {
        const res = examState.essayResults[id];
        return `<span class="badge ${res ? "badge-ok" : ""}">Bài ${id}: ${res ? esc(res) : "chưa chấm"}</span>`;
      });

      box.innerHTML = `
        <div class="result-summary">
          <div>
            <div style="font-size:13px;color:var(--muted);">Kết quả Phần I — Trắc nghiệm</div>
            <div class="result-score">${totalRight}/${total} câu đúng</div>
            <div style="font-size:13.5px;color:var(--muted);margin-top:4px;">Câu gốc trong đề thật: <strong>${gocRight}/${gocTotal}</strong></div>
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
                       <div style="font-weight:600;margin-bottom:4px;">${highlightText(q.cauHoi, subj.id, q.id)}</div>
                       <div style="color:var(--muted);">${highlightText(q.giaiThich, subj.id, q.id)}</div>
                     </div>
                   `
                 )
                 .join("")}`
            : `<div class="explain-box ok"><strong>Xuất sắc!</strong> Bạn đã làm đúng toàn bộ 40/40 câu trắc nghiệm.</div>`
        }
      `;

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
      }
    });

    const nextBtn = document.getElementById("exam-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        examState.qIndex++;
        renderExamMcqBox(subj);
      });
    }

    document.getElementById("exam-submit").addEventListener("click", () => {
      examState.submitted = true;
      renderExamMcqBox(subj);
      box.scrollIntoView({ behavior: "smooth" });
    });
  }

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
  window.addEventListener("DOMContentLoaded", renderCurrentRoute);
  window.addEventListener("load", () => {
    renderMath(document.getElementById("app"));
    renderMermaidIn(document.getElementById("app"));
  });
})();
