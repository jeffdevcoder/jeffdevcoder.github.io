document.getElementById('year').textContent = new Date().getFullYear();

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Terminal digitando
const lines = [
  ['<span class="t-p">$</span> whoami', 40],
  ['jefferson gonçalves lima · <span class="t-k">full stack developer</span>', 0],
  ['', 0],
  ['<span class="t-p">$</span> cat stack.json', 40],
  ['{', 0],
  ['  <span class="t-k">"backend"</span>:  [<span class="t-s">"Java"</span>, <span class="t-s">"Spring Boot"</span>],', 0],
  ['  <span class="t-k">"frontend"</span>: [<span class="t-s">"React"</span>, <span class="t-s">"JavaScript"</span>],', 0],
  ['  <span class="t-k">"database"</span>: [<span class="t-s">"PostgreSQL"</span>, <span class="t-s">"MySQL"</span>],', 0],
  ['  <span class="t-k">"devops"</span>:   [<span class="t-s">"Docker"</span>, <span class="t-s">"AWS"</span>, <span class="t-s">"CI/CD"</span>]', 0],
  ['}', 0],
  ['', 0],
  ['<span class="t-p">$</span> curl -I objetividade.dev', 40],
  ['HTTP/2 <span class="t-s">200</span> <span class="t-m"># em produção ✔</span>', 0],
];
const el = document.getElementById('termCode');
const wait = ms => new Promise(r => setTimeout(r, ms));
function stripTags(html) { const d = document.createElement('div'); d.innerHTML = html; return d.textContent; }

async function typeTerminal() {
  if (reduce) { el.innerHTML = lines.map(l => l[0]).join('\n') + '\n<span class="t-p">$</span> <span class="t-cur"></span>'; return; }
  let done = '';
  for (const [html, speed] of lines) {
    if (speed) {
      const cmd = stripTags(html).slice(2);
      for (let i = 1; i <= cmd.length; i++) {
        el.innerHTML = done + '<span class="t-p">$</span> ' + cmd.slice(0, i) + '<span class="t-cur"></span>';
        await wait(speed + Math.random() * 40);
      }
      await wait(250);
    } else {
      await wait(60);
    }
    done += html + '\n';
    el.innerHTML = done + '<span class="t-cur"></span>';
  }
  el.innerHTML = done + '<span class="t-p">$</span> <span class="t-cur"></span>';
}
typeTerminal();

// Seções: animação de entrada + marcação da seção atual nos pontos e no menu
const panels = [...document.querySelectorAll('.panel')];
const dots = [...document.querySelectorAll('.dots a')];
const navLinks = [...document.querySelectorAll('.nav-links a')];
const navMap = { objetividade: 'objetividade', outros: 'objetividade' };

const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    const id = e.target.id;
    dots.forEach(d => d.classList.toggle('active', d.getAttribute('href') === '#' + id));
    const navId = navMap[id] || id;
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + navId));
  });
}, { threshold: 0.5 });
panels.forEach(p => io.observe(p));
panels[0].classList.add('in');

// Teclado: setas / PageUp / PageDown pulam uma seção
addEventListener('keydown', e => {
  if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
  const down = ['ArrowDown', 'PageDown', ' '].includes(e.key);
  const up = ['ArrowUp', 'PageUp'].includes(e.key);
  if (!down && !up) return;
  const y = scrollY + innerHeight / 2;
  const cur = panels.findIndex(p => y >= p.offsetTop && y < p.offsetTop + p.offsetHeight);
  const next = panels[Math.max(0, Math.min(panels.length - 1, cur + (down ? 1 : -1)))];
  if (next && innerWidth > 900) { e.preventDefault(); next.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }
});

// Tema claro/escuro (padrão: escuro)
const root = document.documentElement;
const metaTheme = document.querySelector('meta[name="theme-color"]');
function syncMeta() { metaTheme.content = root.dataset.theme === 'light' ? '#ffffff' : '#000000'; }
syncMeta();
document.getElementById('themeToggle').addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  syncMeta();
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// Formulário de contato: abre o e-mail com a mensagem pronta
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  const nome = f.nome.value.trim();
  const assunto = `Contato pelo portfólio: ${nome}`;
  const corpo = `${f.mensagem.value.trim()}\n\n${nome}\n${f.email.value.trim()}`;
  location.href = `mailto:jeffdevcoder@gmail.com?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
});
