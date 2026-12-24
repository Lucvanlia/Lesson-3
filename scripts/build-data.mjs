/**
 * Build script: parses questions/*.md (single source of truth) + assets/js/subjects-meta.json
 * and outputs assets/js/data/subjects.json, assets/js/data/<subject>.json, and assets/js/data/bundle.js
 * Usage: node scripts/build-data.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const META_PATH = path.join(ROOT, "assets", "js", "subjects-meta.json");
const OUT_DIR = path.join(ROOT, "assets", "js", "data");

fs.mkdirSync(OUT_DIR, { recursive: true });

// Sơ đồ Mermaid của câu hỏi (- so-do: đường/dẫn.mmd). Dòng "%% che: Tên=X, ..." liệt kê các tên
// lộ đáp án: `hoi` là bản đã che (khi chưa trả lời), `dap` là bản tên thật.
function loadDiagram(file) {
  const src = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const che = src.match(/^%% che:\s*(.+)$/m);
  const dap = src.replace(/^%% che:.*\n/m, "").trim();
  let hoi = dap;
  const pairs = (che ? che[1].split(",") : []).map((p) => p.trim().split("=")).sort((a, b) => b[0].length - a[0].length);
  for (const [name, mask] of pairs) hoi = hoi.split(name).join(mask);
  return { hoi, dap };
}

function parseQuestionsMd(mdText, chapterId, qDir) {
  const blocks = mdText.split(/^###\s+/m).slice(1);
  const questions = [];

  for (const block of blocks) {
    const lines = block.split(/\r?\n/);
    const qId = lines[0].trim();
    const fields = {};
    const options = {};

    for (let i = 1; i < lines.length; i++) {
      const m = lines[i].match(/^-\s*([A-Za-z-]+)\s*:\s*(.*)$/);
      if (!m) continue;
      const key = m[1].trim();
      const val = m[2].trim();
      if (/^[A-F]$/.test(key)) {
        options[key] = val;
      } else {
        fields[key] = val;
      }
    }

    if (!fields["cau-hoi"]) continue;

    const optionKeys = ["A", "B", "C", "D", "E", "F"].filter((k) => k in options);
    const answerKeys = (fields["dap-an"] || "")
      .split(",")
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);

    questions.push({
      id: `C${chapterId}-${qId}`,
      qLabel: qId,
      nguon: fields["nguon"] || "",
      goc: fields["goc"] === "true",
      canKiemTra: fields["can-kiem-tra"] === "true",
      cauHoi: fields["cau-hoi"],
      options: optionKeys.map((k) => ({ key: k, text: options[k] })),
      dapAn: answerKeys,
      giaiThich: fields["giai-thich"] || "",
      ...(fields["so-do"] ? { soDo: loadDiagram(path.join(qDir, fields["so-do"])) } : {}),
    });
  }

  return questions;
}

// Ghép từ khóa tô sẵn & mẹo nhớ (chapter.memoFile, đánh số theo câu của chương đó) vào
// mọi câu trùng câu hỏi + đáp án đúng trong cùng môn. Cụm từ không khớp nguyên văn => dừng build.
function correctText(q) {
  return q.options.filter((o) => q.dapAn.includes(o.key)).map((o) => o.text).join("\n");
}

function applyMemo(chapters, qDir) {
  for (const src of chapters.filter((c) => c.memoFile)) {
    const errors = [];
    const byLabel = new Map();
    const mdText = fs.readFileSync(path.join(qDir, src.memoFile), "utf8");
    for (const block of mdText.split(/^###\s+/m).slice(1)) {
      const [label, ...lines] = block.split(/\r?\n/);
      const f = {};
      for (const line of lines) {
        const m = line.match(/^-\s*(tu-khoa|nhan|meo)\s*:\s*(.+)$/);
        if (m) f[m[1]] = m[2].trim();
      }
      const qLabel = label.trim();
      if (byLabel.has(qLabel)) errors.push(`${qLabel}: trùng số câu`);
      if (!src.questions.some((q) => q.qLabel === qLabel)) errors.push(`${qLabel}: không có câu này`);
      const list = (s) => (s || "").split(";;").map((x) => x.trim()).filter(Boolean);
      byLabel.set(qLabel, { hlQ: list(f["tu-khoa"]), hlA: list(f.nhan), meo: f.meo || "" });
    }

    const keyOf = (q) => `${q.cauHoi}\n${correctText(q)}`;
    const byKey = new Map();
    for (const q of src.questions) {
      const memo = byLabel.get(q.qLabel);
      if (!memo || !memo.hlQ.length || !memo.hlA.length || !memo.meo) {
        errors.push(`${q.qLabel}: thiếu tu-khoa / nhan / meo`);
        continue;
      }
      byKey.set(keyOf(q), memo);
    }

    for (const ch of chapters) {
      for (const q of ch.questions) {
        const memo = byKey.get(keyOf(q));
        if (!memo) continue;
        const answer = `${correctText(q)}\n${q.giaiThich}`;
        for (const p of memo.hlQ) if (!q.cauHoi.includes(p)) errors.push(`${ch.code} ${q.qLabel}: câu hỏi không có "${p}"`);
        for (const p of memo.hlA) if (!answer.includes(p)) errors.push(`${ch.code} ${q.qLabel}: đáp án/giải thích không có "${p}"`);
        Object.assign(q, memo);
      }
    }
    if (errors.length) {
      console.error(`Lỗi trong ${src.memoFile}:\n- ${errors.join("\n- ")}`);
      process.exit(1);
    }
  }
}

const meta = JSON.parse(fs.readFileSync(META_PATH, "utf8"));
const subjectsIndex = [];
const bundle = { subjects: [], byId: {} };

for (const subj of meta.subjects) {
  const qDir = path.join(ROOT, subj.questionsDir);
  let totalQuestions = 0;
  let totalGoc = 0;

  const chapters = subj.chapters.map((ch) => {
    const mdPath = path.join(qDir, ch.file);
    const mdText = fs.readFileSync(mdPath, "utf8");
    const questions = parseQuestionsMd(mdText, ch.id, qDir);
    if (!ch.excludeFromExam) {
      totalQuestions += questions.length;
      totalGoc += questions.filter((q) => q.goc).length;
    }
    return {
      ...ch,
      questionCount: questions.length,
      gocCount: questions.filter((q) => q.goc).length,
      questions,
    };
  });

  applyMemo(chapters, qDir);

  const subjectFull = {
    id: subj.id,
    code: subj.code,
    name: subj.name,
    subtitle: subj.subtitle,
    chapterCount: chapters.length,
    totalQuestions,
    totalGoc,
    chapters,
    essays: subj.essays || [],
    keywords: subj.keywords || [],
  };

  subjectsIndex.push({
    id: subj.id,
    code: subj.code,
    name: subj.name,
    subtitle: subj.subtitle,
    chapterCount: chapters.length,
    totalQuestions,
    totalGoc,
  });

  fs.writeFileSync(
    path.join(OUT_DIR, `${subj.id}.json`),
    JSON.stringify(subjectFull, null, 2),
    "utf8"
  );

  bundle.subjects.push(subjectsIndex[subjectsIndex.length - 1]);
  bundle.byId[subj.id] = subjectFull;
}

fs.writeFileSync(
  path.join(OUT_DIR, "subjects.json"),
  JSON.stringify(subjectsIndex, null, 2),
  "utf8"
);

fs.writeFileSync(
  path.join(OUT_DIR, "bundle.js"),
  `window.COURSE_DATA = ${JSON.stringify(bundle)};\n`,
  "utf8"
);

console.log(
  `Built ${subjectsIndex.length} subject(s):`,
  subjectsIndex.map((s) => `${s.code} (${s.chapterCount} ch, ${s.totalQuestions} Q, ${s.totalGoc} goc)`).join(", ")
);
