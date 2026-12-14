#!/usr/bin/env python3
"""
Deterministic Slide/PDF Extractor (.pptx via python-pptx, .pdf via pypdf)
Outputs clean Markdown files with per-slide/per-page headers and tables.
Usage: python scripts/extract-slides.py <input_path> <output_dir>
"""

import logging
import os
import sys

logging.getLogger("pypdf").setLevel(logging.ERROR)


def extract_pptx(file_path: str) -> str:
    from pptx import Presentation

    prs = Presentation(file_path)
    out = [f"# {os.path.basename(file_path)}\n"]
    for idx, slide in enumerate(prs.slides, 1):
        out.append(f"## Slide {idx}\n")
        for shape in slide.shapes:
            if shape.has_text_frame:
                for p in shape.text_frame.paragraphs:
                    txt = p.text.strip()
                    if txt:
                        out.append(txt)
            if shape.has_table:
                rows = [
                    [cell.text.strip().replace("\n", " ") for cell in row.cells]
                    for row in shape.table.rows
                ]
                if rows:
                    out.append("")
                    out.append("| " + " | ".join(rows[0]) + " |")
                    out.append("| " + " | ".join(["---"] * len(rows[0])) + " |")
                    for r in rows[1:]:
                        out.append("| " + " | ".join(r) + " |")
                    out.append("")
        if slide.has_notes_slide and slide.notes_slide.notes_text_frame:
            notes = slide.notes_slide.notes_text_frame.text.strip()
            if notes:
                out.append(f"\n> **Speaker Notes:** {notes}\n")
        out.append("")
    return "\n".join(out)


def extract_pdf(file_path: str) -> str:
    import pypdf

    reader = pypdf.PdfReader(file_path)
    out = [f"# {os.path.basename(file_path)} ({len(reader.pages)} pages)\n"]
    for idx, page in enumerate(reader.pages, 1):
        txt = (page.extract_text() or "").strip()
        out.append(f"--- PAGE {idx} ---\n{txt}\n")
    return "\n".join(out)


def main():
    if len(sys.argv) < 3:
        print("Usage: python scripts/extract-slides.py <input_path> <output_dir>")
        sys.exit(1)

    src = sys.argv[1]
    out_dir = sys.argv[2]
    os.makedirs(out_dir, exist_ok=True)

    files = []
    if os.path.isdir(src):
        for fn in sorted(os.listdir(src)):
            if fn.lower().endswith((".pdf", ".pptx")):
                files.append(os.path.join(src, fn))
    else:
        files.append(src)

    for fp in files:
        base = os.path.splitext(os.path.basename(fp))[0]
        out_path = os.path.join(out_dir, base + ".md")
        if fp.lower().endswith(".pptx"):
            md = extract_pptx(fp)
        else:
            md = extract_pdf(fp)
        with open(out_path, "w", encoding="utf-8") as f:
            f.write(md)
        print(f"OK: {os.path.basename(fp)} -> {os.path.basename(out_path)} ({len(md)} chars)")


if __name__ == "__main__":
    main()
