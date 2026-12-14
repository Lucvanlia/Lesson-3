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

function parseQuestionsMd(mdText, chapterId) {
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
    });
  }

  return questions;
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
    const questions = parseQuestionsMd(mdText, ch.id);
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
