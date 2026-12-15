'use strict';
/* ---------- Code snippets shown on the page ---------- */
const S = {
fs1: `const express = require("express");
const app = express();

const modules = [
  { code: "CET138", title: "Full Stack Development" },
  { code: "CET101", title: "Programming Fundamentals" }
];

// GET /api/modules returns JSON
app.get("/api/modules", (req, res) => {
  res.status(200).json(modules);
});

app.listen(3000, () => console.log("Server on port 3000"));`,
fs2: `async function loadModules() {
  const list = document.querySelector("#modules");
  try {
    const response = await fetch("/api/modules");
    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();
    list.innerHTML = data
      .map(m => "<li>" + m.code + " - " + m.title + "</li>")
      .join("");
  } catch (error) {
    list.textContent = "Could not load modules: " + error.message;
  }
}
loadModules();`,
html1: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Page</title>
</head>
<body>
  <header><h1>My Portfolio</h1></header>
  <nav aria-label="Main">
    <a href="#about">About</a>
  </nav>
  <main>
    <article>
      <h2>Latest post</h2>
      <p>Content goes here.</p>
      <img src="photo.jpg" alt="Describe the image">
    </article>
    <aside>Related links</aside>
  </main>
  <footer>&copy; 2026 Zenith Dhakal</footer>
</body>
</html>`,
html2: `<form action="/submit" method="post">
  <label for="email">Email address</label>
  <input id="email" name="email" type="email"
         required placeholder="name@example.com">

  <label for="level">Study level</label>
  <select id="level" name="level" required>
    <option value="">Choose...</option>
    <option>Year 1</option>
  </select>

  <button type="submit">Send</button>
</form>`,
css1: `:root {
  --accent: #4f7cff;
  --gap: 1rem;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--gap);
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: var(--gap);
}

.card {
  padding: 1.25rem;
  border: 1px solid var(--accent);
  border-radius: 12px;
}
.card:hover { transform: translateY(-4px); }`,
css2: `/* Mobile first: single column by default */
.layout {
  display: grid;
  grid-template-columns: 1fr;
}

/* Two columns from 700px upward */
@media (min-width: 700px) {
  .layout {
    grid-template-columns: 2fr 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  * { animation: none; }
}`,
bs1: `<div class="container">
  <div class="row g-3">
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card p-3">Column 1</div>
    </div>
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card p-3">Column 2</div>
    </div>
    <div class="col-12 col-md-12 col-lg-4">
      <div class="card p-3">Column 3</div>
    </div>
  </div>
</div>`,
bs2: `<button class="btn btn-primary"
        data-bs-toggle="modal"
        data-bs-target="#myModal">Open modal</button>

<div class="modal fade" id="myModal" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-body">Hello from Bootstrap!</div>
      <div class="modal-footer">
        <button class="btn btn-secondary"
                data-bs-dismiss="modal">Close</button>
      </div>
    </div>
  </div>
</div>`,
js1: `let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function render() {
  const visible = tasks.filter(t =>
    filter === "all" || (filter === "done") === t.done);
  list.innerHTML = "";
  visible.forEach(t => {
    const li = document.createElement("li");
    li.textContent = t.text;
    li.addEventListener("click", () => {
      t.done = !t.done;
      save();
    });
    list.append(li);
  });
  const done = tasks.filter(t => t.done).length;
  stats.textContent = done + " of " + tasks.length + " done";
}

form.addEventListener("submit", e => {
  e.preventDefault();
  tasks.push({ text: input.value, done: false });
  input.value = "";
  save();
});

const save = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
};`,
js2: `const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function getProfile() {
  await wait(1200);            // pretend this is a network call
  return {
    name: "Zenith Dhakal",
    course: "BSc (Hons) Computer Systems Engineering",
    skills: ["HTML", "CSS", "Bootstrap", "JavaScript"]
  };
}

async function showProfile() {
  try {
    const { name, skills } = await getProfile();   // destructuring
    console.log(name + " knows " + skills.length + " technologies");
  } catch (err) {
    console.error("Failed:", err);
  }
}
showProfile();`
};

/* ---------- Lightweight syntax highlighter ---------- */
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const RULES = {
  js:[/(\/\/.*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|\b(const|let|var|function|return|if|else|for|of|in|async|await|new|class|try|catch|throw|true|false|null)\b|\b(\d+\.?\d*)\b|([A-Za-z_$][\w$]*)(?=\()/g,['t-c','t-s','t-k','t-n','t-f']],
  css:[/(\/\*[\s\S]*?\*\/)|("[^"]*"|'[^']*')|(@[\w-]+)|(#[0-9a-fA-F]{3,8}\b|\b\d+\.?\d*(?:px|rem|em|%|fr|s|ms)?\b)|(--?[\w-]+)(?=\s*:)|([.:#][\w-]+)/g,['t-c','t-s','t-k','t-n','t-a','t-f']],
  html:[/(<!--[\s\S]*?-->)|("[^"]*")|(<\/?)([A-Za-z][\w-]*)|(\s[\w:@-]+)(?==)/g,['t-c','t-s','t-k','t-t','t-a']]
};
function highlight(code, lang){
  const [re, cls] = RULES[lang]; re.lastIndex = 0;
  let out = '', last = 0, m;
  while((m = re.exec(code))){
    out += esc(code.slice(last, m.index));
    if(lang === 'html' && m[3]){ out += '<span class="t-k">'+esc(m[3])+'</span><span class="t-t">'+esc(m[4])+'</span>'; }
    else { const g = m.slice(1).findIndex(x => x !== undefined); out += '<span class="'+cls[g]+'">'+esc(m[0])+'</span>'; }
    last = re.lastIndex;
  }
  return out + esc(code.slice(last));
}
document.querySelectorAll('code[data-s]').forEach(el => {
  const src = S[el.dataset.s]; el.dataset.raw = src;
  el.innerHTML = highlight(src, el.dataset.l);
});
document.querySelectorAll('.copy').forEach(b => b.addEventListener('click', async () => {
  const raw = b.closest('figure').querySelector('code').dataset.raw;
  try { await navigator.clipboard.writeText(raw); b.textContent = 'Copied'; } catch { b.textContent = 'Press Ctrl+C'; }
  setTimeout(() => b.textContent = 'Copy', 1500);
}));

/* ---------- Splash screen ---------- */
window.addEventListener('load', () => {
  const sp = document.getElementById('splash');
  setTimeout(() => { sp.classList.add('out'); setTimeout(() => sp.remove(), 700); }, 2000);
});

/* ---------- Navigation ---------- */
const burger = document.getElementById('burger'), menu = document.getElementById('menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }));
const links = [...menu.querySelectorAll('a')];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if(e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
links.forEach(l => { const s = document.querySelector(l.getAttribute('href')); if(s) spy.observe(s); });

/* ---------- Demo 1: request/response simulation ---------- */
const sleep = ms => new Promise(r => setTimeout(r, ms));
document.getElementById('fsSend').addEventListener('click', async function(){
  const btn = this, log = document.getElementById('fsLog'), out = document.getElementById('fsJson');
  const node = n => document.querySelectorAll('.node').forEach(x => x.classList.toggle('on', x.dataset.n === n));
  btn.disabled = true; log.innerHTML = ''; out.textContent = '';
  const step = async (n, msg) => { node(n); log.insertAdjacentHTML('beforeend', '<li>' + msg + '</li>'); await sleep(750); };
  await step('client', 'Browser sends GET /api/modules');
  await step('server', 'Server receives request and matches the route');
  await step('db', 'Query: SELECT * FROM modules');
  await step('server', 'Server formats the rows as JSON');
  await step('client', 'Browser receives 200 OK and renders the data');
  out.textContent = JSON.stringify([{code:'CET138',title:'Full Stack Development'},{code:'CET101',title:'Programming Fundamentals'}], null, 2);
  node(null); btn.disabled = false;
});

/* ---------- Demo 2: semantic map + form validation ---------- */
const SEM = {
  header:'Introductory content: logo, site title or heading.',
  nav:'A block of major navigation links. Screen readers can jump to it.',
  main:'The dominant content of the page. Use only one per page.',
  article:'Self-contained content that makes sense on its own, such as a blog post.',
  section:'A thematic grouping of content, normally with a heading.',
  aside:'Content indirectly related to the main content, such as a sidebar.',
  footer:'Closing information: copyright, contact details, related links.'
};
document.querySelectorAll('#sem button').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('#sem button').forEach(x => x.classList.toggle('on', x === b));
  document.getElementById('semInfo').textContent = '<' + b.dataset.tag + '>: ' + SEM[b.dataset.tag];
}));
document.getElementById('demoForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, out = document.getElementById('dfOut');
  const bad = [...f.elements].find(x => x.willValidate && !x.checkValidity());
  if(bad){ out.textContent = 'Fix "' + bad.labels[0].textContent + '": ' + bad.validationMessage; bad.focus(); }
  else out.textContent = 'All fields are valid. A real site would now send this to the server.';
});

/* ---------- Demo 3: CSS playground ---------- */
const pg = document.getElementById('pg');
function playground(){
  const d = pgDisplay.value, j = pgJustify.value, a = pgAlign.value, g = pgGap.value, n = +pgN.value;
  pgGapV.textContent = g + 'px'; pgNV.textContent = n;
  const grid = d === 'grid';
  pg.style.cssText = 'display:' + d + ';gap:' + g + 'px;' + (grid ? 'grid-template-columns:repeat(' + Math.min(n,4) + ',1fr);' : 'justify-content:' + j + ';align-items:' + a + ';');
  pg.innerHTML = Array.from({length:n}, (_, i) => '<div>' + (i+1) + '</div>').join('');
  pgJustify.disabled = pgAlign.disabled = grid;
  pgCode.textContent = '.container {\n  display: ' + d + ';\n  gap: ' + g + 'px;\n' + (grid ? '  grid-template-columns: repeat(' + Math.min(n,4) + ', 1fr);\n' : '  justify-content: ' + j + ';\n  align-items: ' + a + ';\n') + '}';
}
['pgDisplay','pgJustify','pgAlign','pgGap','pgN'].forEach(id => document.getElementById(id).addEventListener('input', playground));
playground();

/* ---------- Demo 4: task manager ---------- */
let tasks = []; try { tasks = JSON.parse(localStorage.getItem('zd-tasks')) || []; } catch {}
if(!tasks.length) tasks = [{text:'Build the ePortfolio',done:true},{text:'Revise Flexbox and Grid',done:false}];
let filter = 'all';
const list = document.getElementById('todos'), stats = document.getElementById('todoStats');
function save(){ try { localStorage.setItem('zd-tasks', JSON.stringify(tasks)); } catch {} render(); }
function render(){
  list.innerHTML = '';
  tasks.forEach((t, i) => {
    if(filter !== 'all' && (filter === 'done') !== t.done) return;
    const li = document.createElement('li'); li.className = t.done ? 'done' : '';
    const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = t.done; cb.setAttribute('aria-label', 'Mark "' + t.text + '" as done');
    cb.addEventListener('change', () => { t.done = cb.checked; save(); });
    const sp = document.createElement('span'); sp.textContent = t.text;
    const del = document.createElement('button'); del.textContent = '×'; del.setAttribute('aria-label', 'Delete ' + t.text);
    del.addEventListener('click', () => { tasks.splice(i, 1); save(); });
    li.append(cb, sp, del); list.append(li);
  });
  const done = tasks.filter(t => t.done).length;
  stats.textContent = done + ' of ' + tasks.length + ' tasks completed';
}
document.getElementById('todoForm').addEventListener('submit', e => {
  e.preventDefault(); const v = todoIn.value.trim();
  if(v){ tasks.push({text:v, done:false}); todoIn.value = ''; save(); }
});
document.querySelectorAll('.chip').forEach(c => c.addEventListener('click', () => {
  filter = c.dataset.f; document.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x === c)); render();
}));
render();

/* ---------- Demo 5: async/await ---------- */
document.getElementById('asyncBtn').addEventListener('click', async function(){
  const out = document.getElementById('asyncOut'); this.disabled = true; out.textContent = 'Loading…';
  try {
    await sleep(1200);
    out.textContent = JSON.stringify({name:'Zenith Dhakal', course:'BSc (Hons) Computer Systems Engineering', skills:['HTML','CSS','Bootstrap','JavaScript']}, null, 2);
  } catch(err){ out.textContent = 'Failed: ' + err.message; }
  this.disabled = false;
});

/* ---------- Contact form ---------- */
const EMAIL = 'your-email@example.com'; // <-- replace with your real email address
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, out = document.getElementById('cOut');
  const bad = [...f.elements].find(x => x.willValidate && !x.checkValidity());
  if(bad){ out.textContent = bad.labels[0].textContent + ': ' + bad.validationMessage; bad.focus(); return; }
  out.textContent = 'Thanks, ' + cName.value.trim() + '. Your email app will open with the message ready to send.';
  location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Portfolio message from ' + cName.value) + '&body=' + encodeURIComponent(cMsg.value + '\n\n' + cMail.value);
});
