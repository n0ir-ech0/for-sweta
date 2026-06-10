/* ============================================================
   script.js — Shared logic for the "For Sweta" proposal site
   ============================================================ */

/* ── TEDDY SVG (inline animated, no external file needed) ───*/
function getTeddySVG(size = 90) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="overflow:visible;display:block">
  <style>
    .tb { animation: teddyBob 2s ease-in-out infinite; transform-origin: 50px 60px; }
    @keyframes teddyBob { 0%,100%{transform:rotate(-4deg) scale(1)} 50%{transform:rotate(4deg) scale(1.06)} }
    .el { animation: earWigL 2s ease-in-out infinite; transform-origin: 28px 22px; }
    .er { animation: earWigR 2s ease-in-out infinite; transform-origin: 72px 22px; }
    @keyframes earWigL { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(-14deg)} }
    @keyframes earWigR { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(14deg)} }
    .ey { animation: blink 4s ease-in-out infinite; transform-box:fill-box; transform-origin:50% 50%; }
    @keyframes blink { 0%,90%,100%{transform:scaleY(1)} 95%{transform:scaleY(0.08)} }
    .al { animation: armWL 2s ease-in-out infinite; transform-origin: 22px 63px; }
    .ar { animation: armWR 2s ease-in-out infinite; transform-origin: 78px 63px; }
    @keyframes armWL { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(18deg)} }
    @keyframes armWR { 0%,100%{transform:rotate(0deg)} 50%{transform:rotate(-18deg)} }
    .hb { animation: heartbeat 1.2s ease-in-out infinite; transform-origin: 50px 62px; }
    @keyframes heartbeat { 0%,100%{transform:scale(1)} 50%{transform:scale(1.3)} }
  </style>
  <g class="tb">
    <circle class="el" cx="28" cy="22" r="13" fill="#c8916a"/>
    <circle class="er" cx="72" cy="22" r="13" fill="#c8916a"/>
    <circle cx="28" cy="22" r="8"  fill="#e8b494"/>
    <circle cx="72" cy="22" r="8"  fill="#e8b494"/>
    <ellipse cx="50" cy="38" rx="28" ry="26" fill="#d4a574"/>
    <ellipse cx="44" cy="32" rx="8" ry="6"  fill="#e8c4a0" opacity="0.45"/>
    <ellipse class="ey" cx="40" cy="36" rx="4.5" ry="4.5" fill="#2d1a0e"/>
    <ellipse class="ey" cx="60" cy="36" rx="4.5" ry="4.5" fill="#2d1a0e"/>
    <circle cx="41.5" cy="34.5" r="1.5" fill="white"/>
    <circle cx="61.5" cy="34.5" r="1.5" fill="white"/>
    <ellipse cx="50" cy="46" rx="11" ry="8" fill="#e8c4a0"/>
    <ellipse cx="50" cy="43" rx="4"  ry="3" fill="#2d1a0e"/>
    <path d="M44 49 Q50 56 56 49" stroke="#7a4a2a" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="34" cy="44" r="6" fill="#ffb3c6" opacity="0.65"/>
    <circle cx="66" cy="44" r="6" fill="#ffb3c6" opacity="0.65"/>
    <ellipse cx="50" cy="72" rx="24" ry="22" fill="#d4a574"/>
    <ellipse cx="50" cy="73" rx="14" ry="13" fill="#e8c4a0"/>
    <ellipse class="al" cx="22" cy="63" rx="9" ry="14" fill="#c8916a" transform="rotate(-20,22,63)"/>
    <ellipse class="ar" cx="78" cy="63" rx="9" ry="14" fill="#c8916a" transform="rotate(20,78,63)"/>
    <ellipse cx="38" cy="90" rx="10" ry="8" fill="#c8916a"/>
    <ellipse cx="62" cy="90" rx="10" ry="8" fill="#c8916a"/>
    <g class="hb">
      <path d="M50 68 C50 68 44 62 44 58 C44 55 47 53 50 56 C53 53 56 55 56 58 C56 62 50 68 50 68Z" fill="#ff4e8c"/>
    </g>
    <path d="M42 53 L50 57 L58 53 L50 57Z" fill="#ff85b3"/>
    <path d="M42 53 L46 55 L42 57Z" fill="#ff4e8c"/>
    <path d="M58 53 L54 55 L58 57Z" fill="#ff4e8c"/>
    <circle cx="50" cy="55" r="2.5" fill="#ffcde0"/>
  </g>
</svg>`;
}

function initTeddy() {
  document.querySelectorAll('.teddy-wrap').forEach(el => {
    const size = parseInt(el.dataset.size || '90');
    el.innerHTML = getTeddySVG(size);
  });
}

/* music system removed */

/* ── PARTICLES (hearts + sparkles) ──────────────────────────*/
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });

  const HEARTS   = ['❤️','💕','💗','💓','💞','💖'];
  const SPARKLES = ['✨','⭐','💫','🌟'];

  class Particle {
    constructor() { this.reset(true); }
    reset(init = false) {
      this.x     = Math.random() * W;
      this.y     = init ? Math.random() * H : H + 30;
      this.size  = 14 + Math.random() * 18;
      this.speed = 0.6 + Math.random() * 1.1;
      this.drift = (Math.random() - 0.5) * 0.6;
      this.opacity = 0.5 + Math.random() * 0.5;
      this.angle = Math.random() * Math.PI * 2;
      this.spin  = (Math.random() - 0.5) * 0.04;
      const all  = [...HEARTS, ...SPARKLES];
      this.emoji = all[Math.floor(Math.random() * all.length)];
    }
    update() {
      this.y     -= this.speed;
      this.x     += this.drift;
      this.angle += this.spin;
      if (this.y < -40) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.font = `${this.size}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(this.emoji, 0, 0);
      ctx.restore();
    }
  }

  const particles = Array.from({ length: 38 }, () => new Particle());

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }
  loop();
}

/* ── HEART BURST (on YES click) ─────────────────────────────*/
function heartBurst(x, y, count = 18) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.classList.add('heart-burst');
    const angle = (360 / count) * i;
    const dist  = 80 + Math.random() * 100;
    const rad   = (angle * Math.PI) / 180;
    el.style.setProperty('--dx', `${Math.cos(rad) * dist}px`);
    el.style.setProperty('--dy', `${Math.sin(rad) * dist}px`);
    el.style.left = `${x}px`;
    el.style.top  = `${y}px`;
    el.textContent = ['❤️','💕','💗','💖'][Math.floor(Math.random()*4)];
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }
}

/* ── CONFETTI CANNON ─────────────────────────────────────────*/
function launchConfetti(count = 120) {
  const COLORS = ['#ff4e8c','#ff85b3','#ffb3d1','#c2185b','#e91e8c',
                  '#fff176','#ff8a65','#80cbc4','#ce93d8','#ffffff'];
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el   = document.createElement('div');
      el.classList.add('confetti-piece');
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      el.style.background = color;
      el.style.left = `${Math.random() * 100}vw`;
      el.style.top  = `-10px`;
      el.style.setProperty('--dx',   `${(Math.random()-0.5)*200}px`);
      el.style.setProperty('--dur',  `${1.2 + Math.random()*2}s`);
      el.style.setProperty('--shape', Math.random() > 0.5 ? '50%' : '2px');
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3500);
    }, i * 18);
  }
}

/* ── SCREEN SHAKE ────────────────────────────────────────────*/
function shakeScreen() {
  document.body.classList.add('shaking');
  setTimeout(() => document.body.classList.remove('shaking'), 550);
}

/* ── PAGE NAVIGATE WITH TRANSITION ──────────────────────────*/
function goTo(url, delay = 0) {
  setTimeout(() => {
    document.body.classList.add('page-exit');
    setTimeout(() => window.location.href = url, 480);
  }, delay);
}

/* ── TYPEWRITER ──────────────────────────────────────────────*/
function typewriter(el, text, speed = 38, onDone = null) {
  let i = 0;
  const cursor = document.createElement('span');
  cursor.className = 'cursor';
  el.innerHTML = '';
  el.appendChild(cursor);

  const interval = setInterval(() => {
    if (i < text.length) {
      el.insertBefore(document.createTextNode(text[i]), cursor);
      i++;
    } else {
      clearInterval(interval);
      if (onDone) onDone();
    }
  }, speed);
}

/* ── NO BUTTON RUNAWAY ───────────────────────────────────────*/
function initNoButton() {
  const btn = document.getElementById('btn-no');
  if (!btn) return;

  const msgs = [
    "Are you sure? 🥺",
    "Think again ❤️",
    "Pretty please? 💕",
    "Wrong button 😜",
    "One more chance 😇",
    "Still no? 😭",
    "That's illegal 😆",
    "You know you want to ❤️",
    "My heart is breaking 💔",
    "Reconsider? 🌸"
  ];

  let noCount = 0;
  let btnW = btn.offsetWidth;
  let btnH = btn.offsetHeight;

  // Initial placement — centre of screen
  let bx = window.innerWidth  / 2 + 90;
  let by = window.innerHeight / 2;
  btn.style.left = bx + 'px';
  btn.style.top  = by + 'px';

  function clamp(val, lo, hi) { return Math.max(lo, Math.min(hi, val)); }

  function escape(e) {
    const mx = e.clientX !== undefined ? e.clientX : e.touches?.[0]?.clientX ?? bx;
    const my = e.clientY !== undefined ? e.clientY : e.touches?.[0]?.clientY ?? by;

    const margin = 20;
    const maxX = window.innerWidth  - btnW  - margin;
    const maxY = window.innerHeight - btnH  - margin;

    // Direction away from cursor
    let dx = bx - mx;
    let dy = by - my;
    const dist = Math.hypot(dx, dy) || 1;
    const step = 140 + Math.random() * 120;
    let nx = bx + (dx / dist) * step + (Math.random() - 0.5) * 80;
    let ny = by + (dy / dist) * step + (Math.random() - 0.5) * 80;

    // Bounce off walls
    if (nx < margin) { nx = margin + Math.random() * 100; }
    if (ny < margin) { ny = margin + Math.random() * 80; }
    nx = clamp(nx, margin, maxX);
    ny = clamp(ny, margin, maxY);

    bx = nx; by = ny;
    btn.style.left = bx + 'px';
    btn.style.top  = by + 'px';
  }

  btn.addEventListener('mouseover', escape);
  btn.addEventListener('touchstart', (e) => { e.preventDefault(); escape(e); }, { passive: false });

  btn.addEventListener('click', () => {
    const msg = document.getElementById('no-msg');
    if (msg) {
      msg.textContent = msgs[noCount % msgs.length];
      msg.style.animation = 'none';
      void msg.offsetWidth;
      msg.style.animation = 'fadeIn 0.4s ease';
    }
    noCount++;
    // Grow YES button
    const yes = document.getElementById('btn-yes');
    if (yes) {
      const current = parseFloat(yes.style.fontSize || '1.1') + 0.07;
      yes.style.fontSize = clamp(current, 1.1, 1.9) + 'rem';
      yes.style.padding = `${16 + noCount * 1.5}px ${40 + noCount * 2}px`;
    }
    escape({ clientX: bx, clientY: by });
  });

  // Re-position on window resize
  window.addEventListener('resize', () => {
    btnW = btn.offsetWidth;
    btnH = btn.offsetHeight;
    bx = clamp(bx, 20, window.innerWidth  - btnW  - 20);
    by = clamp(by, 20, window.innerHeight - btnH  - 20);
    btn.style.left = bx + 'px';
    btn.style.top  = by + 'px';
  });
}

/* ── EMAILJS CONFIG ──────────────────────────────────────────*/
// EmailJS public key & IDs — fill these in after setup (see README)
const EMAILJS_PUBLIC_KEY  = 'Z171j7YQGKflFGAip';
const EMAILJS_SERVICE_ID  = 'service_mrvzlh9';
const EMAILJS_TEMPLATE_ID = 'template_2fl0mtc';
const NOTIFY_EMAIL        = 'varunduvva@gmail.com';

function sendEmail(subject, message) {
  if (typeof emailjs === 'undefined') return;
  if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') return; // not configured yet
  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
    to_email: NOTIFY_EMAIL,
    subject:  subject,
    message:  message,
    time:     new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
  }).catch(() => {}); // silent fail — never block the UI
}

/* ── YES BUTTON ──────────────────────────────────────────────*/
function initYesButton() {
  const btn = document.getElementById('btn-yes');
  if (!btn) return;

  btn.addEventListener('click', (e) => {
    heartBurst(e.clientX, e.clientY, 24);
    launchConfetti(150);
    shakeScreen();
    // 💌 Notify Varun immediately
    sendEmail(
      '💕 Sweta said YES!!!',
      `Great news Varun! 🎉\n\nSweta clicked YES to your date proposal!\n\nShe is now planning the date details — you'll get another email once she finishes.\n\nTime: {{time}}`
    );
    goTo('celebration.html', 1800);
  });
}

/* ── SEND DATE SUMMARY EMAIL ─────────────────────────────────*/
function sendSummaryEmail() {
  const rawDate     = localStorage.getItem('dateDate')     || '—';
  const rawTime     = localStorage.getItem('dateTime')     || '—';
  const rawActivity = localStorage.getItem('dateActivity') || '—';

  let displayDate = rawDate;
  if (rawDate !== '—') {
    const d = new Date(rawDate + 'T00:00:00');
    displayDate = d.toLocaleDateString('en-IN', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
  }

  let displayTime = rawTime;
  if (rawTime !== '—') {
    const [h, m] = rawTime.split(':').map(Number);
    const ampm = h >= 12 ? 'PM' : 'AM';
    displayTime = `${h % 12 || 12}:${String(m).padStart(2,'0')} ${ampm}`;
  }

  sendEmail(
    '📅 Your date details are ready!',
    `Hey Varun! Here are the date details Sweta picked:\n\n📅 Date: ${displayDate}\n⏰ Time: ${displayTime}\n❤️ Activity: ${rawActivity}\n\nDon't be late! 😄\n\n— Your proposal website 💕`
  );
}

/* ── ACTIVITY SELECTION ──────────────────────────────────────*/
function initActivityPicker() {
  const items = document.querySelectorAll('.activity-item');
  items.forEach(item => {
    item.addEventListener('click', () => {
      items.forEach(i => i.classList.remove('selected'));
      item.classList.add('selected');
      localStorage.setItem('dateActivity', item.dataset.value);
    });
  });

  // Restore selection
  const saved = localStorage.getItem('dateActivity');
  if (saved) {
    items.forEach(item => {
      if (item.dataset.value === saved) item.classList.add('selected');
    });
  }
}

/* ── INIT (runs on every page) ───────────────────────────────*/
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initTeddy();
  initNoButton();
  initYesButton();
  initActivityPicker();
});
