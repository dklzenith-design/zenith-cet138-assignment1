/* ==========================================================================
   CET138 ePortfolio — Interactive Demonstration Engines (Labs 01–05)
   Author: Zenith Dhakal
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'cet138_zenith_mastered_topics_v1';

  /* ------------------------------------------------------------------------
     Lab 01: Full Stack HTTP Request–Response Pipeline Simulator
     ------------------------------------------------------------------------ */
  function initFullStackLab() {
    const endpoints = window.PortfolioData.fullStackEndpoints;
    const buttons = document.querySelectorAll('.fs-endpoint-btn');
    const sendBtn = document.getElementById('fs-send-btn');
    const nodes = document.querySelectorAll('.fs-node');
    const reqOut = document.getElementById('fs-request-out');
    const resOut = document.getElementById('fs-response-out');
    const statusBadge = document.getElementById('fs-status-badge');
    const latencyEl = document.getElementById('fs-latency');

    if (!buttons.length || !sendBtn) return;

    let currentKey = 'getModules';
    let timerIds = [];

    function clearTimers() {
      timerIds.forEach((id) => clearTimeout(id));
      timerIds = [];
    }

    function renderEndpoint(key, animatePipeline) {
      const ep = endpoints[key];
      if (!ep) return;
      currentKey = key;

      buttons.forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.endpoint === key);
      });

      clearTimers();
      nodes.forEach((node) => {
        node.classList.remove('is-active', 'is-done');
      });

      reqOut.textContent = ep.requestLog;
      statusBadge.textContent = ep.statusText;
      statusBadge.className = `fs-status-pill ${ep.ok ? 'fs-status-pill--ok' : 'fs-status-pill--err'}`;
      latencyEl.textContent = ep.latency;
      latencyEl.className = `fs-status-pill ${ep.ok ? 'fs-status-pill--ok' : 'fs-status-pill--err'}`;

      if (!animatePipeline) {
        nodes.forEach((node) => node.classList.add('is-done'));
        resOut.textContent = JSON.stringify(ep.responseBody, null, 2);
        return;
      }

      resOut.textContent = '// Sending HTTP request through full-stack pipeline...';
      nodes.forEach((node, idx) => {
        const t = setTimeout(() => {
          nodes.forEach((n, j) => {
            n.classList.toggle('is-active', j === idx);
            if (j < idx) n.classList.add('is-done');
          });
          if (idx === nodes.length - 1) {
            setTimeout(() => {
              node.classList.remove('is-active');
              nodes.forEach((n) => n.classList.add('is-done'));
              resOut.textContent = JSON.stringify(ep.responseBody, null, 2);
            }, 150);
          }
        }, idx * 140);
        timerIds.push(t);
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => renderEndpoint(btn.dataset.endpoint, true));
    });

    sendBtn.addEventListener('click', () => renderEndpoint(currentKey, true));

    renderEndpoint('getModules', false);
  }

  /* ------------------------------------------------------------------------
     Lab 02: Semantic HTML vs. Non-Semantic DOM & Accessibility Inspector
     ------------------------------------------------------------------------ */
  function initHtmlLab() {
    const modes = window.PortfolioData.htmlModes;
    const buttons = document.querySelectorAll('[data-html-mode]');
    const treeOut = document.getElementById('html-tree-output');
    const domTag = document.getElementById('html-dom-tag');
    const scoreEl = document.getElementById('html-audit-score');
    const subEl = document.getElementById('html-audit-sub');
    const listEl = document.getElementById('html-audit-list');

    if (!buttons.length || !treeOut) return;

    function renderMode(modeKey) {
      const data = modes[modeKey];
      if (!data) return;

      buttons.forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.htmlMode === modeKey);
      });

      treeOut.textContent = data.tree;
      domTag.textContent = data.tag;
      domTag.className = `fs-status-pill ${data.tagOk ? 'fs-status-pill--ok' : 'fs-status-pill--err'}`;

      scoreEl.textContent = data.score;
      scoreEl.className = `html-score-num ${data.scoreOk ? 'html-score-num--good' : 'html-score-num--bad'}`;
      subEl.textContent = data.subtitle;

      const items = data.checks.map((item) => {
        const li = document.createElement('li');
        const icon = document.createElement('span');
        icon.className = `html-check-icon ${item.pass ? 'html-check-icon--pass' : 'html-check-icon--fail'}`;
        icon.textContent = item.pass ? '[PASS]' : '[FAIL]';

        const text = document.createElement('span');
        text.textContent = item.text;

        li.appendChild(icon);
        li.appendChild(text);
        return li;
      });
      listEl.replaceChildren(...items);
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => renderMode(btn.dataset.htmlMode));
    });

    renderMode('semantic');
  }

  /* ------------------------------------------------------------------------
     Lab 03: CSS Flexbox, Grid & Box Model Live Playground
     ------------------------------------------------------------------------ */
  function initCssLab() {
    const modeSelect = document.getElementById('css-mode-select');
    const colsWrap = document.getElementById('css-cols-wrap');
    const colsSelect = document.getElementById('css-cols-select');
    const justifyWrap = document.getElementById('css-justify-wrap');
    const justifySelect = document.getElementById('css-justify-select');
    const gapRange = document.getElementById('css-gap-range');
    const padRange = document.getElementById('css-pad-range');
    const radRange = document.getElementById('css-rad-range');

    const modeVal = document.getElementById('css-mode-val');
    const colsVal = document.getElementById('css-cols-val');
    const justifyVal = document.getElementById('css-justify-val');
    const gapVal = document.getElementById('css-gap-val');
    const padVal = document.getElementById('css-pad-val');
    const radVal = document.getElementById('css-rad-val');

    const stage = document.getElementById('css-stage');
    const liveOut = document.getElementById('css-live-output');

    if (!modeSelect || !stage) return;

    function updatePlayground() {
      const displayMode = modeSelect.value;
      const gapPx = `${gapRange.value}px`;
      const padPx = `${padRange.value}px`;
      const radPx = `${radRange.value}px`;
      const boxes = stage.querySelectorAll('.css-box-item');

      modeVal.textContent = displayMode;
      gapVal.textContent = gapPx;
      padVal.textContent = padPx;
      radVal.textContent = radPx;

      stage.style.display = displayMode;
      stage.style.gap = gapPx;

      let containerRules = '';
      if (displayMode === 'grid') {
        colsWrap.hidden = false;
        justifyWrap.hidden = true;
        const tplCols = colsSelect.value;
        colsVal.textContent = tplCols;
        stage.style.gridTemplateColumns = tplCols;
        stage.style.flexWrap = '';
        stage.style.justifyContent = '';

        containerRules =
          `.stage {\n  display: grid;\n  grid-template-columns: ${tplCols};\n  gap: ${gapPx};\n}`;
      } else {
        colsWrap.hidden = true;
        justifyWrap.hidden = false;
        const justify = justifySelect.value;
        justifyVal.textContent = justify;
        stage.style.gridTemplateColumns = '';
        stage.style.flexWrap = 'wrap';
        stage.style.justifyContent = justify;

        containerRules =
          `.stage {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: ${justify};\n  gap: ${gapPx};\n}`;
      }

      boxes.forEach((box) => {
        box.style.padding = padPx;
        box.style.borderRadius = radPx;
        box.style.flex = displayMode === 'flex' ? '0 1 115px' : '';
      });

      liveOut.textContent =
        `${containerRules}\n\n.box-item {\n  box-sizing: border-box;\n  padding: ${padPx};\n  border-radius: ${radPx};\n}`;
    }

    [modeSelect, colsSelect, justifySelect, gapRange, padRange, radRange].forEach((el) => {
      el.addEventListener('input', updatePlayground);
      el.addEventListener('change', updatePlayground);
    });

    updatePlayground();
  }

  /* ------------------------------------------------------------------------
     Lab 04: Bootstrap 5.3 Grid Breakpoint Simulator & Component Kit
     ------------------------------------------------------------------------ */
  function initBootstrapLab() {
    const presets = window.PortfolioData.bootstrapPresets;
    const presetBtns = document.querySelectorAll('[data-bs-preset]');
    const vpBtns = document.querySelectorAll('[data-bs-vp]');
    const viewportEl = document.getElementById('bs-sim-viewport');
    const rowEl = document.getElementById('bs-sim-row');
    const toastBtn = document.getElementById('bs-toast-trigger');

    if (!viewportEl || !rowEl) return;

    let currentPreset = 'equal3';
    let currentVp = 'desktop';

    function renderGrid() {
      const preset = presets[currentPreset];
      if (!preset) return;

      viewportEl.className = `bs-sim-viewport vp-${currentVp}`;

      let simColMode = preset.colsClass;
      if (currentVp === 'mobile') simColMode = 'cols-1';
      else if (currentVp === 'tablet') simColMode = currentPreset === 'asym' ? 'cols-asym' : 'cols-2';

      rowEl.className = `row g-3 bs-sim-grid-row ${simColMode}`;

      const cols = preset.items.map((item) => {
        const col = document.createElement('div');
        col.className = item.cls.replace(/\./g, '');

        const inner = document.createElement('div');
        inner.className = 'bs-demo-col';

        const clsSpan = document.createElement('span');
        clsSpan.className = 'bs-demo-col__class';
        clsSpan.textContent = item.cls;

        const lblSpan = document.createElement('span');
        lblSpan.className = 'bs-demo-col__label';
        lblSpan.textContent = item.label;

        inner.appendChild(clsSpan);
        inner.appendChild(lblSpan);
        col.appendChild(inner);
        return col;
      });

      rowEl.replaceChildren(...cols);
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentPreset = btn.dataset.bsPreset;
        presetBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderGrid();
      });
    });

    vpBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentVp = btn.dataset.bsVp;
        vpBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderGrid();
      });
    });

    if (toastBtn) {
      toastBtn.addEventListener('click', () => {
        window.PortfolioApp.showToast(
          'Bootstrap 5.3 Live Component',
          `Active layout preset "${currentPreset}" verified under simulated "${currentVp}" viewport.`
        );
      });
    }

    // Offline resilience: if Bootstrap JS CDN did not load, power accordion & pill tabs natively
    if (typeof window.bootstrap === 'undefined') {
      document.querySelectorAll('#cet138Accordion .accordion-button').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetSel = btn.getAttribute('data-bs-target');
          const target = document.querySelector(targetSel);
          if (!target) return;
          const isOpen = target.classList.contains('show');
          document.querySelectorAll('#cet138Accordion .accordion-collapse').forEach((c) => c.classList.remove('show'));
          document.querySelectorAll('#cet138Accordion .accordion-button').forEach((b) => {
            b.classList.add('collapsed');
            b.setAttribute('aria-expanded', 'false');
          });
          if (!isOpen) {
            target.classList.add('show');
            btn.classList.remove('collapsed');
            btn.setAttribute('aria-expanded', 'true');
          }
        });
      });

      document.querySelectorAll('#bsPillsTab [data-bs-toggle="pill"]').forEach((tabBtn) => {
        tabBtn.addEventListener('click', () => {
          const targetSel = tabBtn.getAttribute('data-bs-target');
          document.querySelectorAll('#bsPillsTab .nav-link').forEach((n) => {
            n.classList.remove('active');
            n.setAttribute('aria-selected', 'false');
          });
          document.querySelectorAll('#bsPillsContent .tab-pane').forEach((p) => {
            p.classList.remove('show', 'active');
          });
          tabBtn.classList.add('active');
          tabBtn.setAttribute('aria-selected', 'true');
          const pane = document.querySelector(targetSel);
          if (pane) pane.classList.add('show', 'active');
        });
      });
    }

    renderGrid();
  }

  /* ------------------------------------------------------------------------
     Lab 05: JavaScript ES6+ Study Tracker, Filter & Async Fetch Simulator
     ------------------------------------------------------------------------ */
  function initJsLab() {
    const defaultTopics = window.PortfolioData.jsTopics;
    const searchInput = document.getElementById('js-topic-search');
    const catSelect = document.getElementById('js-topic-category');
    const listEl = document.getElementById('js-topic-list');
    const countEl = document.getElementById('js-progress-count');
    const fillEl = document.getElementById('js-progress-fill');
    const resetBtn = document.getElementById('js-reset-progress');

    const fetchOkBtn = document.getElementById('js-fetch-ok');
    const fetchErrBtn = document.getElementById('js-fetch-err');
    const asyncBadge = document.getElementById('js-async-badge');
    const asyncOut = document.getElementById('js-async-output');

    if (!listEl || !searchInput) return;

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const savedMap = JSON.parse(raw);
          return defaultTopics.map((t) => ({
            ...t,
            done: typeof savedMap[t.id] === 'boolean' ? savedMap[t.id] : t.done
          }));
        }
      } catch (_) {
        // Ignore storage restriction errors gracefully
      }
      return defaultTopics.map((t) => ({ ...t }));
    }

    let topicsState = loadState();

    function persistState() {
      try {
        const map = topicsState.reduce((acc, item) => {
          acc[item.id] = item.done;
          return acc;
        }, {});
        localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
      } catch (_) {
        // Safe no-op if storage disabled
      }
    }

    function renderTopics() {
      const query = searchInput.value.trim().toLowerCase();
      const cat = catSelect.value;

      const mastered = topicsState.reduce((sum, item) => sum + (item.done ? 1 : 0), 0);
      const total = topicsState.length;
      const pct = Math.round((mastered / total) * 100);
      countEl.textContent = `${mastered}/${total} (${pct}%)`;
      fillEl.style.width = `${pct}%`;

      const filtered = topicsState.filter((item) => {
        const matchesCat = cat === 'all' || item.category === cat;
        const matchesText =
          !query ||
          item.title.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query);
        return matchesCat && matchesText;
      });

      if (!filtered.length) {
        const empty = document.createElement('p');
        empty.style.cssText = 'margin:0.5rem 0; font-size:0.85rem; color:var(--text-muted);';
        empty.textContent = 'No study topics match the current search filter.';
        listEl.replaceChildren(empty);
        return;
      }

      const nodes = filtered.map((topic) => {
        const row = document.createElement('div');
        row.className = `js-topic-item ${topic.done ? 'is-mastered' : ''}`;

        const label = document.createElement('label');
        label.className = 'js-topic-check';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = topic.done;
        checkbox.dataset.topicId = topic.id;

        const titleSpan = document.createElement('span');
        titleSpan.style.fontSize = '0.86rem';
        titleSpan.textContent = topic.title;

        label.appendChild(checkbox);
        label.appendChild(titleSpan);

        const badge = document.createElement('span');
        badge.className = 'js-topic-meta';
        badge.textContent = topic.category;

        row.appendChild(label);
        row.appendChild(badge);
        return row;
      });

      listEl.replaceChildren(...nodes);
    }

    // Event delegation on list container
    listEl.addEventListener('change', (event) => {
      const input = event.target.closest('input[data-topic-id]');
      if (!input) return;
      const id = input.dataset.topicId;
      topicsState = topicsState.map((t) => (t.id === id ? { ...t, done: input.checked } : t));
      persistState();
      renderTopics();
    });

    searchInput.addEventListener('input', renderTopics);
    catSelect.addEventListener('change', renderTopics);

    resetBtn.addEventListener('click', () => {
      topicsState = defaultTopics.map((t) => ({ ...t }));
      persistState();
      renderTopics();
    });

    // Simulated async Promise / try-catch fetch demonstration
    function fakeFetchPromise(shouldFail) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          if (shouldFail) {
            reject(new Error('503 Service Unavailable: Simulated upstream timeout'));
          } else {
            resolve({
              module: 'CET138',
              masteredTopics: topicsState.filter((t) => t.done).length,
              totalTopics: topicsState.length,
              timestamp: new Date().toISOString()
            });
          }
        }, 550);
      });
    }

    async function runAsyncDemo(shouldFail) {
      asyncBadge.textContent = 'pending...';
      asyncBadge.className = 'js-state-badge js-state-badge--pending';
      asyncOut.textContent = '// Awaiting Promise resolution on microtask queue...';

      try {
        const data = await fakeFetchPromise(shouldFail);
        asyncBadge.textContent = 'fulfilled (200)';
        asyncBadge.className = 'js-state-badge js-state-badge--resolved';
        asyncOut.textContent = JSON.stringify(data, null, 2);
      } catch (err) {
        asyncBadge.textContent = 'rejected (caught)';
        asyncBadge.className = 'js-state-badge js-state-badge--rejected';
        asyncOut.textContent =
          `try / catch caught rejection safely:\n` +
          `Error: ${err.message}\n` +
          `UI remained responsive on the Event Loop.`;
      }
    }

    fetchOkBtn.addEventListener('click', () => runAsyncDemo(false));
    fetchErrBtn.addEventListener('click', () => runAsyncDemo(true));

    renderTopics();
  }

  window.PortfolioDemos = {
    init() {
      initFullStackLab();
      initHtmlLab();
      initCssLab();
      initBootstrapLab();
      initJsLab();
    }
  };
})();
