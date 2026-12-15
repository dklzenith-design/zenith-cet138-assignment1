# CET138 – Full Stack Development | Assignment 1 ePortfolio

**Student Author:** Zenith Dhakal  
**Programme:** BSc (Hons) Computer Systems Engineering (Year 1)  
**Institution:** ISMT College (Affiliated with the University of Sunderland)  
**Module:** CET138 – Full Stack Development  
**Assessment:** Assignment 1 – ePortfolio (30% of overall module mark)  

---

## Overview

This repository contains the complete, self-contained ePortfolio web application built to demonstrate foundational knowledge across full-stack architecture and modern front-end web engineering:

1. **Full Stack Development** — Three-tier architecture, client–server model, HTTP semantics (RFC 9110), REST constraints, SQL vs. NoSQL persistence, SSR vs. CSR, and an **interactive HTTP Request–Response Pipeline Simulator**.
2. **HTML5** — Semantic landmarks, Document Object Model (DOM), WCAG 2.2 accessibility, native form validation, and an **interactive Semantic vs. Non-Semantic DOM & A11y Inspector**.
3. **CSS3** — Cascade & specificity, Box Model (`border-box`), Flexbox vs. CSS Grid, CSS Custom Properties, responsive fluid design, and an **interactive Flexbox/Grid & Box Model Playground**.
4. **Bootstrap 5.3** — Mobile-first 12-column responsive grid, breakpoints (`xs`–`xxl`), declarative `data-bs-*` components, critical trade-offs, and a **live Grid Breakpoint Simulator + Accordion/Tabs/Toast Kit** (with built-in offline fallback).
5. **JavaScript (ES6+)** — Event loop, `Promises` / `async`–`await`, event delegation, `.filter()` / `.map()` / `.reduce()`, XSS-safe DOM updates, `localStorage` persistence, and an **interactive Study Tracker + Async Fetch Simulator**.
6. **Academic References** — Harvard (*Cite Them Right*) formatted bibliography with category filter pills.

---

## Project Structure

```text
CET138-ePortfolio-Zenith-Dhakal/
├── index.html                  # Semantic HTML5 application shell & academic modules
├── README.md                   # Documentation & local setup instructions
├── .vscode/
│   ├── settings.json           # VS Code workspace formatting & Live Server settings
│   └── extensions.json         # Recommended VS Code extensions
├── assets/
│   └── images/
│       ├── zenith-dhakal.jpg   # Student portrait displayed in About Me
│       └── favicon.svg         # ZD monogram browser tab icon
├── css/
│   ├── tokens.css              # Design tokens & dark-mode Bootstrap variable alignment
│   ├── splash.css              # Splash preloader styles & reduced-motion rules
│   ├── styles.css              # Layout, glassmorphism cards, syntax highlighter & footer
│   └── demos.css               # Interactive lab workbench styles & offline Bootstrap grid
└── js/
    ├── data-curriculum.js      # Structured datasets for simulators and layer explorer
    ├── syntax-highlight.js     # Single-pass syntax highlighter with line numbers
    ├── demos.js                # Interactive logic for all 5 live demonstrations
    └── main.js                 # Splash screen, sticky nav, scroll-spy, form validation
```

---

## How to Open & Run Locally in Visual Studio Code

1. Open **Visual Studio Code**.
2. Go to **File → Open Folder...** and select `CET138-ePortfolio-Zenith-Dhakal`.
3. Choose either option to run locally:
   - **Recommended (VS Code Live Server):** Install the recommended *Live Server* extension (`ritwickdey.LiveServer`), right-click `index.html`, and click **Open with Live Server**.
   - **Direct Browser Launch:** Double-click `index.html` in File Explorer (all scripts use standard deferred loading rather than ES modules so `file://` execution works cleanly without CORS errors).

---

## Key Features & Accessibility

- **Splash Screen:** Smooth layered intro with instant `Skip Intro` button, `Escape` key shortcut, `Replay Intro` trigger in the footer, and `prefers-reduced-motion` support.
- **Sticky Navigation & Scroll-Spy:** Smooth scrolling across all required sections plus a responsive mobile hamburger drawer.
- **Offline Resilience:** Bootstrap 5.3.3 and Inter/JetBrains Mono fonts enhance the experience online, while local CSS fallbacks and vanilla JavaScript handlers ensure every grid, tab, accordion, and demo functions properly offline.
- **Academic Integrity:** External standards and specifications (WHATWG, W3C WCAG 2.2, W3C CSS Grid/Flexbox, RFC 9110, Fielding REST dissertation, ECMA-262, Bootstrap Docs, MDN Web Docs) are cited in Harvard format.

---

&copy; 2026 **Zenith Dhakal**. All Rights Reserved. | **Made by Zenith Dhakal**
