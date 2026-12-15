/* ==========================================================================
   CET138 ePortfolio — Structured Curriculum & Lab Dataset
   Author: Zenith Dhakal
   ========================================================================== */

window.PortfolioData = {
  heroLayers: {
    fullstack: {
      title: 'Layer 01 · Client–Server Request Cycle',
      code: 'GET /api/cet138/portfolio → 200 OK (JSON) · Stateless REST + Separation of Concerns'
    },
    html: {
      title: 'Layer 02 · Semantic HTML5 & Accessibility Tree',
      code: '<main><article aria-labelledby="title"> → Parsed into DOM + WCAG 2.2 Landmarks'
    },
    css: {
      title: 'Layer 03 · CSS3 Layout & Design System Tokens',
      code: 'grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)) · border-box + var(--tokens)'
    },
    bootstrap: {
      title: 'Layer 04 · Bootstrap 5.3 Mobile-First Grid',
      code: '<div class="row g-4"><div class="col-12 col-md-6 col-lg-4"> · Breakpoint-driven UI'
    },
    javascript: {
      title: 'Layer 05 · ES6+ Event Loop & Async State',
      code: 'const data = await (await fetch("/api")).json() · Safe textContent DOM updates'
    }
  },

  fullStackEndpoints: {
    getModules: {
      method: 'GET',
      path: '/api/cet138/layers',
      status: 200,
      statusText: '200 OK',
      ok: true,
      latency: '38 ms',
      requestLog:
        'GET /api/cet138/layers HTTP/1.1\n' +
        'Host: cet138.local\n' +
        'Accept: application/json\n\n' +
        '-- Executed SQL Query:\n' +
        'SELECT id, layer_name, technology FROM module_layers ORDER BY id ASC;',
      responseBody: {
        module: 'CET138 Full Stack Development',
        student: 'Zenith Dhakal',
        count: 4,
        layers: [
          { id: 1, name: 'Markup', technology: 'HTML5 Semantics' },
          { id: 2, name: 'Presentation', technology: 'CSS3 Grid & Flexbox' },
          { id: 3, name: 'Framework', technology: 'Bootstrap 5.3' },
          { id: 4, name: 'Behaviour', technology: 'JavaScript ES6+' }
        ]
      }
    },
    postNote: {
      method: 'POST',
      path: '/api/cet138/notes',
      status: 201,
      statusText: '201 Created',
      ok: true,
      latency: '54 ms',
      requestLog:
        'POST /api/cet138/notes HTTP/1.1\n' +
        'Content-Type: application/json\n' +
        'Body: { "topic": "REST Statelessness", "confidence": "High" }\n\n' +
        '-- Executed Parameterized SQL:\n' +
        'INSERT INTO study_notes (topic, confidence) VALUES ($1, $2) RETURNING id;',
      responseBody: {
        status: 'created',
        recordId: 42,
        savedAt: '2026-12-15T11:15:00Z',
        data: { topic: 'REST Statelessness', confidence: 'High' }
      }
    },
    postInvalid: {
      method: 'POST',
      path: '/api/cet138/notes',
      status: 400,
      statusText: '400 Bad Request',
      ok: false,
      latency: '19 ms',
      requestLog:
        'POST /api/cet138/notes HTTP/1.1\n' +
        'Content-Type: application/json\n' +
        'Body: { "topic": "" }\n\n' +
        '-- Validation Guard Triggered (Database Query Skipped):\n' +
        'Server rejected empty "topic" field before SQL execution.',
      responseBody: {
        status: 'error',
        code: 400,
        message: 'Validation failed: "topic" must be a non-empty string.'
      }
    },
    deleteMissing: {
      method: 'DELETE',
      path: '/api/cet138/notes/99',
      status: 404,
      statusText: '404 Not Found',
      ok: false,
      latency: '27 ms',
      requestLog:
        'DELETE /api/cet138/notes/99 HTTP/1.1\n' +
        'Accept: application/json\n\n' +
        '-- Executed Parameterized SQL:\n' +
        'DELETE FROM study_notes WHERE id = $1 RETURNING id; -- [99] -> 0 rows',
      responseBody: {
        status: 'error',
        code: 404,
        message: 'Resource /api/cet138/notes/99 does not exist.'
      }
    }
  },

  htmlModes: {
    semantic: {
      tag: 'Landmark-Rich',
      tagOk: true,
      score: '100/100',
      scoreOk: true,
      subtitle: 'Screen readers & crawlers identify every landmark cleanly',
      tree:
        'Document\n' +
        '├── <header> [banner landmark]\n' +
        '│   └── <nav aria-label="Primary"> [navigation landmark]\n' +
        '├── <main id="content"> [main landmark]\n' +
        '│   └── <article aria-labelledby="h2-title">\n' +
        '│       ├── <h2 id="h2-title">Module Reflection</h2>\n' +
        '│       ├── <figure> + <img alt="Architecture diagram">\n' +
        '│       └── <form>\n' +
        '│           ├── <label for="email">Email</label>\n' +
        '│           ├── <input id="email" type="email" required>\n' +
        '│           └── <button type="submit">Send</button>\n' +
        '└── <footer> [contentinfo landmark]',
      checks: [
        { pass: true, text: 'Explicit <main>, <nav>, <header>, and <footer> landmarks expose keyboard skip navigation.' },
        { pass: true, text: '<label for="email"> binds directly to <input id="email"> for assistive focus announcements.' },
        { pass: true, text: 'Native <button type="submit"> supports Enter/Space activation and Tab focus order.' },
        { pass: true, text: 'Descriptive alt text conveys diagram meaning if images fail to load.' }
      ]
    },
    nonsemantic: {
      tag: 'Generic <div> Soup',
      tagOk: false,
      score: '32/100',
      scoreOk: false,
      subtitle: 'Assistive technology receives zero structural landmarks',
      tree:
        'Document\n' +
        '├── <div class="top-bar"> [no landmark]\n' +
        '│   └── <div class="links"> [no navigation role]\n' +
        '├── <div class="wrapper"> [no main landmark]\n' +
        '│   └── <div class="card">\n' +
        '│       ├── <div class="big-text">Module Reflection</div>\n' +
        '│       ├── <img src="diagram.png"> [missing alt!]\n' +
        '│       └── <div class="form-box">\n' +
        '│           ├── <span>Email</span> [unlinked label!]\n' +
        '│           ├── <input type="text">\n' +
        '│           └── <div onclick="submit()">Send</div> [not keyboard-focusable!]\n' +
        '└── <div class="bottom"> [no contentinfo landmark]',
      checks: [
        { pass: false, text: 'Zero semantic landmarks: screen reader users cannot jump to main content or navigation.' },
        { pass: false, text: '<span>Email</span> is unassociated with the input, leaving screen readers guessing.' },
        { pass: false, text: 'Clickable <div onclick> is unreachable via Tab key unless manually given role & tabindex.' },
        { pass: false, text: 'Missing alt attribute causes screen readers to announce raw filenames.' }
      ]
    }
  },

  bootstrapPresets: {
    equal3: {
      colsClass: 'cols-3',
      items: [
        { cls: '.col-12 .col-md-6 .col-lg-4', label: 'Column A · Responsive Card' },
        { cls: '.col-12 .col-md-6 .col-lg-4', label: 'Column B · Responsive Card' },
        { cls: '.col-12 .col-md-12 .col-lg-4', label: 'Column C · Responsive Card' }
      ]
    },
    asym: {
      colsClass: 'cols-asym',
      items: [
        { cls: '.col-12 .col-lg-8', label: 'Primary Content Workspace (8/12)' },
        { cls: '.col-12 .col-lg-4', label: 'Supporting Sidebar (4/12)' }
      ]
    },
    quad: {
      colsClass: 'cols-4',
      items: [
        { cls: '.col-12 .col-sm-6 .col-xl-3', label: 'Metric 01' },
        { cls: '.col-12 .col-sm-6 .col-xl-3', label: 'Metric 02' },
        { cls: '.col-12 .col-sm-6 .col-xl-3', label: 'Metric 03' },
        { cls: '.col-12 .col-sm-6 .col-xl-3', label: 'Metric 04' }
      ]
    }
  },

  jsTopics: [
    { id: 't1', title: 'Client–Server HTTP Cycle & REST Methods', category: 'Architecture', done: true },
    { id: 't2', title: 'Semantic HTML5 Landmarks & Form Labels', category: 'Security & A11y', done: true },
    { id: 't3', title: 'CSS Specificity, Cascade & Border-Box', category: 'Frontend', done: true },
    { id: 't4', title: 'CSS Grid vs. Flexbox Layout Composition', category: 'Frontend', done: false },
    { id: 't5', title: 'Bootstrap 5 12-Col Breakpoints & Utilities', category: 'Frontend', done: false },
    { id: 't6', title: 'ES6+ Promises, Async/Await & XSS Prevention', category: 'Security & A11y', done: false }
  ]
};
