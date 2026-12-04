<div align="center">

<img src="assets/icon.svg" width="104" height="104" alt="AetherType circular monogram" />

# AetherType

**Personality & Zodiac Dossier**

Fifty questions. One editorial dossier.  
Your 16-type mind, your closest zodiac match, and a rank from **A** to **SSS**.

[![Live demo](https://img.shields.io/badge/live_demo-aethertype--mu.vercel.app-B83A2D?style=flat-square&logo=vercel&logoColor=white)](https://aethertype-mu.vercel.app/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](#)
[![No build step](https://img.shields.io/badge/no_build_step-141413?style=flat-square)](#)
[![Save PNG / PDF](https://img.shields.io/badge/export-PNG_%2F_PDF-B83A2D?style=flat-square)](#)

<p align="center">
  <a href="https://aethertype-mu.vercel.app/">
    <img src="https://img.shields.io/badge/OPEN_THE_LIVE_ASSESSMENT-B83A2D?style=for-the-badge&logo=vercel&logoColor=white" alt="Open the live AetherType assessment" />
  </a>
</p>

</div>

---

## 🖼 Preview

<p align="center">
  <em>From the front sheet to the finished dossier.</em><br />
  <a href="https://aethertype-mu.vercel.app/"><strong>Try the live version →</strong></a>
</p>

<table>
  <tr>
    <td width="50%"><img src="assets/screenshot-start.png" alt="AetherType front sheet" /></td>
    <td width="50%"><img src="assets/screenshot-quiz.png" alt="AetherType question sheet" /></td>
  </tr>
  <tr>
    <td align="center"><sub><strong>The front sheet</strong> — name optional, no sign picker.</sub></td>
    <td align="center"><sub><strong>The question sheet</strong> — one statement at a time.</sub></td>
  </tr>
</table>

<p align="center">
  <img src="assets/screenshot-report.png" width="760" alt="AetherType finished dossier" />
  <br />
  <sub><strong>The finished dossier</strong> — type, zodiac guess, four axes, rank, and takeaways on one editorial sheet.</sub>
</p>

## 🧭 The idea

AetherType is a browser-based personality assessment dressed like an archival specimen sheet. You answer fifty short statements about everyday habits and instincts — no birthday, no zodiac picker, no account. The dossier reads the pattern in your answers and returns:

- a **four-letter personality type** with a named archetype,
- a **blind zodiac guess** based purely on behavior,
- and a **Class A–SSS rank** for how clearly those patterns stand out.

It is part personality quiz, part editorial experiment, and part excuse to use hairline rules.

## ✨ What's inside

| | Feature | Details |
|---|---|---|
| 🧠 | **16-type inference** | Four Jungian axes produce one of sixteen personality codes, each with its own title, summary, and practical read. |
| ♏ | **Blind zodiac guess** | All twelve signs are scored against your answers. The report shows the best match, confidence, element, and runner-up. |
| 🏅 | **Class A–SSS rank** | A clarity score — not a measure of worth — rewards decisive, consistent answers. |
| 🖋 | **Archival design** | Warm paper, sharp rules, serif headlines, and specimen-stamp ranks. No gradients, no glassmorphism, no generic dashboard. |
| 🌗 | **Light / dark mode** | Warm archival paper by day, true off-black by night. |
| ⌨️ | **Keyboard flow** | `1`–`5` to answer, `←` or `Backspace` to go back, `Enter` to begin. |
| 🔀 | **Interleaved item order** | Axes and poles rotate so you never answer a long run from the same trait. |
| 📄 | **Save PNG / PDF** | Direct browser downloads of a clean, light-paper dossier. No print dialog, no screenshots. |
| 🔒 | **Private by design** | Static site, no backend. Answers stay in memory in your browser; no tracking and no upload. |

## 🖋 How it works

### 01 — Fifty statements

Each statement maps to one pole of four axes:

| Axis | Trait | What it reads |
|---|---|---|
| **E / I** | Social Energy | Where you recharge and how you engage with people |
| **N / S** | How You Think | Big-picture patterns versus concrete details |
| **T / F** | How You Decide | Objective logic versus human impact |
| **J / P** | How You Plan | Settled structure versus open-ended flexibility |

Responses are **Strongly Agree**, **Agree**, **Neutral / Not Sure**, **Disagree**, and **Strongly Disagree**. Every item is weighted, so a strong answer moves the needle more than a tentative one.

The bank is balanced across the four axes — 13 E/I items, 13 N/S items, 12 T/F items, and 12 J/P items. Items are presented in an interleaved order: the axes rotate, and within each axis the poles alternate. This follows the administration style used by open personality inventories to reduce response sets and stop one trait from dominating a run of questions.

### 02 — The zodiac guess

Each sign has a trait fingerprint. Your answers are matched against all twelve, normalized by the maximum possible score, then ranked. The highest ratio becomes the guessed sign; the second becomes the runner-up.

No birth date is requested. The zodiac result is an inference from behavior, not astrology's usual input — which is the point.

### 03 — The rank ladder

The composite score blends three things:

- **30%** decisiveness — how strongly you used the full five-point scale,
- **45%** answer consistency — whether the items on each axis point toward the same pole,
- **25%** zodiac coherence — match strength plus separation from the runner-up.

| Rank | Score | Label |
|:---:|:---:|---|
| **SSS** | 95–100 | Ultra-Rare Clarity |
| **SS** | 88–94 | Standout Profile |
| **S** | 80–87 | Clear & Distinct |
| **AAA** | 70–79 | Strong Core Traits |
| **AA** | 60–69 | Grounded & Steady |
| **A** | 0–59 | Flexible & Balanced |

A low rank is not a bad result. It means your answers were more balanced, situational, or mixed — which is its own kind of information.

### 04 — Open psychometrics, adapted

The assessment borrows the *method*, not the items, from open psychometric projects:

- **Balanced coverage** — each trait has a dedicated cluster of items, with heavier weights on the clearest markers.
- **Five-point intensity** — answers capture how strongly you agree, not just which side you lean toward.
- **Interleaved administration** — axes and poles rotate so consecutive questions do not cue a pattern.
- **Internal consistency** — the rank checks whether your answers within each trait actually point in the same direction.

These practices are informed by the public-domain IPIP Big Five markers and the Open Extended Jungian Type Scales (OEJTS) published by [OpenPsychometrics.org](https://openpsychometrics.org/). AetherType's 50 statements, zodiac affinities, and A–SSS scoring are original. This is not an official MBTI instrument, and it is not a clinical assessment.

**Supporting studies**

- Jorgenson, E. (2014). [Development of the Open Extended Jungian Type Scales](https://openpsychometrics.org/tests/OJTS/development/). Open-Source Psychometrics Project.
- Goldberg, L. R. (1992). [The development of markers for the Big-Five factor structure](https://doi.org/10.1037/1040-3590.4.1.26). *Psychological Assessment, 4*(1), 26–42.
- Goldberg, L. R., Johnson, J. A., Eber, H. W., Hogan, R., Ashton, M. C., Cloninger, C. R., & Gough, H. G. (2006). [The International Personality Item Pool and the future of public-domain personality measures](https://doi.org/10.1016/j.jrp.2005.08.007). *Journal of Research in Personality, 40*(1), 84–96.
- Reference implementations: [IPIP Big-Five Factor Markers, 50-item set](https://openpsychometrics.org/tests/IPIP-BFFM/) and the [OEJTS interactive test](https://openpsychometrics.org/tests/OEJTS/).

These sources describe the methods and models that informed AetherType. They do not validate this specific inventory or its zodiac and rank layers.

## 📄 Save PNG & PDF

Open a completed dossier and choose **Save PDF** or **Save PNG**. Both files are generated directly in the browser — no print dialog, no screenshot tool.

- **PDF:** A4 pages with 10 mm margins. Page breaks land on section boundaries so paragraphs are not cut in half, and each page gets a number footer.
- **PNG:** one high-resolution image of the full report, sized for sharing or archiving.
- **Always light paper:** exports use the warm paper palette even if you are browsing in dark mode, so saved files stay readable.
- **Clean capture:** the toolbar and screen-only chrome are omitted; the file opens with a dedicated masthead and colophon.

## 🚀 Run it

### Online

The fastest way to try it: **[aethertype-mu.vercel.app](https://aethertype-mu.vercel.app/)**

### Locally

No install, no build step.

```bash
# Option 1 — just open it
start index.html        # Windows
open index.html         # macOS

# Option 2 — serve it locally
python -m http.server 8000
# then visit http://localhost:8000
```

> **Internet on first load:** the page pulls Tailwind CSS, Google Fonts, html2canvas-pro, and jsPDF from CDNs. Everything else — questions, scoring, zodiac data, profiles, report rendering, and export logic — lives in the local files.

## 📱 Responsive

The same layout adapts from a 500 px phone viewport up to a wide desktop sheet. The report stacks its columns on small screens and keeps the full editorial grid on larger ones.

<p align="center">
  <img src="assets/screenshot-mobile.png" width="320" alt="AetherType on a narrow screen" />
</p>

## 🗂 Project layout

```text
.
├── index.html                  # page structure and content
├── styles.css                  # archival theme, components, and export stage
├── script.js                   # questions, interleaved order, scoring, report, exports
├── tailwind.config.js          # Tailwind CDN theme (fonts, dark mode)
├── README.md
└── assets/
    ├── icon.svg                # monogram / favicon
    ├── questions.txt           # readable 50-question reference for contributors
    ├── screenshot-start.png
    ├── screenshot-quiz.png
    ├── screenshot-mobile.png
    └── screenshot-report.png
```

## 🤝 Contributing

The question bank is defined in `script.js` under `QUESTIONS`. A plain-text mirror lives in [`assets/questions.txt`](assets/questions.txt) for review, translation, and quick reference.

When rewording an item:

- keep its `id`, `axis`, `pole`, and `weight` unchanged,
- keep the statement in first person, plain language, and one clear idea,
- review the item's `agreeZodiac` / `disagreeZodiac` weights if the meaning changes,
- update `assets/questions.txt` to match.

The on-screen order is generated automatically from the axis and pole metadata, so you do not need to reorder the `QUESTIONS` array. There is no build step. Edit the files, refresh the page, and you're done.

## 🎛 Demo mode

The **Run Instant Demo Result** button is intentionally hidden in this release. The generator and its five presets are still in the code.

To switch it back on, remove the `hidden` attribute from `#demo-button` in `index.html`:

```html
<button type="button" id="demo-button" onclick="quickDemoFill()" hidden>
```

## 🔒 Privacy

AetherType is a static page hosted on Vercel, with no backend and no analytics. Your answers stay in memory in your browser and are cleared when you refresh. The only external requests are the Tailwind CDN, Google Fonts, and the export libraries loaded from jsDelivr. The PNG and PDF are rendered locally; nothing is uploaded.

## ⚠️ A note on accuracy

The four-letter breakdown is inspired by established Jungian and Big Five trait psychology and open psychometric practice, but this is an independent, unofficial assessment — not a clinical instrument or an official MBTI product. The zodiac guess and A–SSS rank are inferred from your selected behaviors, not from birth dates, and are meant for self-reflection and fun rather than diagnosis or prediction. See [OpenPsychometrics.org](https://openpsychometrics.org/) for the open IPIP and OEJTS projects that informed the method.

<div align="center">
  <sub>Set in Newsreader, Inter, and JetBrains Mono. Built with plain HTML, CSS, and JavaScript — no framework, no build step.</sub>
</div>
