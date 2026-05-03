// ── Custom Cursor ──────────────────────────────────────────────
const cur = document.getElementById('cursor');
const cr  = document.getElementById('cring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cur.style.cssText = `left:${mx - 4}px;top:${my - 4}px`;
});

(function loop() {
  rx += (mx - rx - 15) * 0.12;
  ry += (my - ry - 15) * 0.12;
  cr.style.cssText = `left:${rx}px;top:${ry}px`;
  requestAnimationFrame(loop);
})();


// ── Floating Particles ─────────────────────────────────────────
const pc   = document.getElementById('pc');
const cols = ['#c8784a', '#e8a878', '#f5c99a', '#d4a055', '#f0cc88'];

for (let i = 0; i < 20; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  const s = Math.random() * 2.5 + 1;
  p.style.cssText = `
    width:${s}px; height:${s}px;
    left:${Math.random() * 100}%;
    background:${cols[i % 5]};
    animation-duration:${11 + Math.random() * 15}s;
    animation-delay:${Math.random() * 12}s;
  `;
  pc.appendChild(p);
}


// ── Rose Petals ────────────────────────────────────────────────
for (let i = 0; i < 7; i++) {
  const p = document.createElement('div');
  p.className = 'petal';
  const s = 7 + Math.random() * 6;
  p.innerHTML = `<svg width="${s}" height="${s}" viewBox="0 0 16 16">
    <path d="M8,2 Q14,6 13,12 Q8,16 4,12 Q1,7 8,2Z" fill="#c8784a" opacity=".32"/>
  </svg>`;
  p.style.cssText = `
    left:${Math.random() * 100}%;
    animation-duration:${15 + Math.random() * 16}s;
    animation-delay:${Math.random() * 16}s;
  `;
  document.body.appendChild(p);
}


// ── Scroll Reveal ──────────────────────────────────────────────
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('vis'), 60);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.card, .sig, .sec-lbl').forEach((el, i) => {
  el.style.transitionDelay = (i * 0.08) + 's';
  obs.observe(el);
});
