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
[![Print ready](https://img.shields.io/badge/print-A4_%2F_Letter-B83A2D?style=flat-square)](#)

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
| ⌨️ | **Keyboard flow** | `1` / `2` / `3` to answer, `←` or `Backspace` to go back, `Enter` to begin. |
| 🖨 | **Print / PDF** | A dedicated one-sheet dossier layout for A4 and Letter, with a stacked fallback for narrow paper. |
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

Responses are **Agree**, **Mild / Not Sure**, and **Disagree**. Every item is weighted, so a strong answer moves the needle more than a tentative one.

### 02 — The zodiac guess

Each sign has a trait fingerprint. Your answers are matched against all twelve, normalized by the maximum possible score, then ranked. The highest ratio becomes the guessed sign; the second becomes the runner-up.

No birth date is requested. The zodiac result is an inference from behavior, not astrology's usual input — which is the point.

### 03 — The rank ladder

The composite score blends three things:

- **40%** decisiveness — how often you avoided the middle option,
- **35%** trait polarization — how far you lean on each axis,
- **25%** zodiac coherence — match strength plus separation from the runner-up.

| Rank | Score | Label |
|:---:|:---:|---|
| **SSS** | 95–100 | Ultra-Rare Clarity |
| **SS** | 88–94 | Standout Profile |
| **S** | 80–87 | Clear & Distinct |
| **AAA** | 70–79 | Strong Core Traits |
| **AA** | 60–69 | Grounded & Steady |
| **A** | 0–59 | Flexible & Balanced |

A low rank is not a bad result. It means your answers were more balanced or situational — which is its own kind of information.

## 🖨 Print & PDF

Open a completed dossier and hit **Print / Save PDF**. The print stylesheet switches to a compact editorial grid:

- **A4 / Letter:** the whole dossier fits on one sheet — header, summary, four axes, reasoning, and takeaways.
- **A5 / narrow paper:** columns stack into a clean multi-page flow instead of squeezing.
- Buttons, toasts, and animations are hidden; dark mode is forced back to ink-on-paper for readability.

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

> **Internet on first load:** the page pulls Tailwind CSS and Google Fonts from CDNs. Everything else — questions, scoring, zodiac data, profiles, and report rendering — lives in the local `script.js` file.

## 📱 Responsive

The same layout adapts from a 500 px phone viewport up to a wide desktop sheet. The report stacks its columns on small screens and keeps the full editorial grid on larger ones.

<p align="center">
  <img src="assets/screenshot-mobile.png" width="320" alt="AetherType on a narrow screen" />
</p>

## 🗂 Project layout

```text
.
├── index.html                  # page structure and content
├── styles.css                  # archival theme, components, and print rules
├── script.js                   # questions, scoring, zodiac inference, report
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

There is no build step. Edit the files, refresh the page, and you're done.

## 🎛 Demo mode

The **Run Instant Demo Result** button is intentionally hidden in this release. The generator and its five presets are still in the code.

To switch it back on, remove the `hidden` attribute from `#demo-button` in `index.html`:

```html
<button type="button" id="demo-button" onclick="quickDemoFill()" hidden>
```

## 🔒 Privacy

AetherType is a static page hosted on Vercel, with no backend and no analytics. Your answers stay in memory in your browser and are cleared when you refresh. The only external requests are the Tailwind CDN and Google Fonts.

## ⚠️ A note on accuracy

The four-letter breakdown is inspired by established Jungian and Big Five trait psychology, but this is an independent, unofficial assessment — not a clinical instrument. The zodiac guess and A–SSS rank are inferred from your selected behaviors, not from birth dates, and are meant for self-reflection and fun rather than diagnosis or prediction.

<div align="center">
  <sub>Set in Newsreader, Inter, and JetBrains Mono. Built with plain HTML, CSS, and JavaScript — no framework, no build step.</sub>
</div>
