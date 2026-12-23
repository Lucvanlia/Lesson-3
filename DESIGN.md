# DESIGN.md — Ôn Tập Học Phần (Soft Sky & Sage Study System)

> Light-only academic study design system (inspired by [designmd.app](https://designmd.app.br/library/)). Built for long exam-prep sessions: cool eye-friendly sky/sage surfaces (zero dark mode, zero pink cast, zero glare), vivid per-subject color identities, and color-coded micro-learning zones.

---

## 1. Visual Theme & Atmosphere

- **Light Mode (Default):** *Soft Sky & Sage* (`color-scheme: light`) — cool, airy mist-blue page canvas (`#F2F6FA` → `#F3F7F5`) with vivid per-subject accents, zero pink cast.
- **Dark Mode (Switch in Topbar):** *True Pitch Black* (`[data-theme="dark"]`, `color-scheme: dark`, persisted in `ontap_theme_v1`) — pure neutral OLED black `#000000` canvas, `#0D0D0D` obsidian cards, `#141414` inset surfaces, `#262626` neutral borders (strictly zero dark-blue/navy tint), crisp `#F5F5F5` ink, and pure-black Mermaid diagrams.

---

## 2. Color System

### Base Surfaces & Ink
| Token | Value | Role |
|---|---|---|
| `--bg` | `#F2F6FA` | Main cool sky canvas (with subtle sky→sage gradient) |
| `--card` | `#FFFFFF` | Primary elevated cards & quiz containers |
| `--card-subtle` | `#F6F9FC` | Soft inset surfaces, answer choices, code/formula blocks |
| `--surface` | `#E7EEF5` | Segmented tab tracks, progress tracks, table headers |
| `--surface-hover` | `#DCE6F1` | Hover states on neutral interactive controls |
| `--ink` | `#0F223A` | Deep navy primary headings & question text |
| `--ink-secondary` | `#314862` | Lesson bullet text & explanations |
| `--muted` | `#58708A` | Metadata, counters, source badges |
| `--border` | `#D5E2EE` | Crisp sky-tinted card dividers |
| `--border-strong` | `#B6CADF` | Buttons, inputs, focused borders |

### Per-Subject Color Identities (`data-subject`)
| Subject | Theme | `--accent` | `--accent-soft` | `--accent-border` |
|---|---|---|---|---|
| Home / Default | Cobalt Sky | `#1D63DC` | `#E5F0FF` | `#9AC2FA` |
| `attt-koday` | Ocean Blue | `#1D5BD6` | `#E6F0FF` | `#93B8FA` |
| `des-oop` | Emerald Teal | `#0D8A72` | `#E3F7F2` | `#7AD6C2` |
| `iot` | Warm Amber | `#D97706` | `#FEF4DF` | `#F5C36B` |

### Functional Zone Colors
| Zone | Surface | Accent / Text |
|---|---|---|
| Correct / Completed Step | `#E3F7EF` | `#0D8A5F` / `#065F46` |
| Wrong Feedback | `#FFF4F2` | `#DC2626` / `#991B1B` |
| Diagram Drawer | `#EEF6FC` | `#1D63DC` / `#B8D7F0` |
| Personal Notes & Streak | `#FFFBEB` | `#B45309` / `#F5D076` |
| Example Callout | `#EEF2FF` | `#4338CA` / `#C7D2FE` |

---

## 3. Typography & Micro-Learning Layout

- **Display & Headings:** `"Plus Jakarta Sans", "Inter", system-ui, sans-serif` (600–800).
- **Body & Questions:** `"Inter", system-ui, sans-serif` (`15px`, `line-height: 1.62`).
- **Counters & Codes:** `"JetBrains Mono", ui-monospace, monospace`.
- **4 Chapter Modes:** `Học từng chặng` (default: 1 topic with soft tinted header → collapsible zoomable Mermaid diagram → inline mini-quiz → next step), `Lật thẻ` (Sky front / Mint back Active Recall deck), `Toàn bộ sơ đồ`, and `Luyện cả chương` (+ desktop Split View).
- **Responsive Mobile (`<= 640px`):** Obeys `.agents/rules/mobile-responsive-course.md` (zero footer, `overflow-x: clip`, `>= 44px` tap targets, `16px` inputs, native `<dialog closedby="any">` zoom modal).
