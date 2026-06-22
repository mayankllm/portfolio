'use strict';
/* ================================================================
   GOLD & BLACK PORTFOLIO — script.js  (Premium Edition)
   Mayank Singh  ·  mayank.s.31r@gmail.com
   Instagram: mayank._singh31  |  Snapchat: mayanksingh31
================================================================ */

/* ───────────────────────────────────────────
   REAL SOCIAL LINKS — verified
─────────────────────────────────────────── */
const LINKS = {
  email:     'mailto:mayank.s.31r@gmail.com',
  instagram: 'https://www.instagram.com/mayank._singh31/',
  snapchat:  'https://www.snapchat.com/add/mayanksingh3.1',
  linkedin:  'https://www.linkedin.com/in/mayank-singh-b3b5b92b8/',
};

/* ───────────────────────────────────────────
   1. LOADER
─────────────────────────────────────────── */
(function () {
  const loader  = document.getElementById('loader');
  const fill    = document.getElementById('loaderFill');
  const pctEl   = document.getElementById('loaderPct');
  let pct = 0;

  document.body.style.overflow = 'hidden';

  const t = setInterval(() => {
    pct += Math.random() * 15 + 5;
    if (pct >= 100) {
      pct = 100;
      clearInterval(t);
      setTimeout(() => {
        loader.classList.add('done');
        document.body.style.overflow = '';
        animateStats();
        initReveal();
      }, 380);
    }
    const v = Math.min(Math.floor(pct), 100);
    if (fill)  fill.style.width = v + '%';
    if (pctEl) pctEl.textContent = v + '%';
  }, 75);
})();

/* ───────────────────────────────────────────
   2. CUSTOM CURSOR
─────────────────────────────────────────── */
(function () {
  const dot = document.getElementById('cursor');
  const ring = document.getElementById('cursorFollower');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function follow() {
    rx += (mx - rx) * 0.1;
    ry += (my - ry) * 0.1;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(follow);
  })();

  // Hover state
  document.addEventListener('mouseover', e => {
    const el = e.target.closest('a,button,.proj-card,.sk-card,.tl-card,.extra-card,.clink-row,.proj-cta,.proj-view-btn,.modal-close');
    if (el) { dot.classList.add('hov'); ring.classList.add('hov'); }
    else    { dot.classList.remove('hov'); ring.classList.remove('hov'); }
  });

  // Click pulse
  document.addEventListener('mousedown', () => dot.classList.add('click'));
  document.addEventListener('mouseup',   () => dot.classList.remove('click'));
})();

/* ───────────────────────────────────────────
   3. NAVBAR
─────────────────────────────────────────── */
(function () {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const mOverlay  = document.getElementById('mobileOverlay');

  // Sticky
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('stuck', window.scrollY > 55);
  }, { passive: true });

  // Hamburger
  function openMenu() {
    navLinks.classList.add('open');
    mOverlay.classList.add('show');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    const [a, b, c] = hamburger.querySelectorAll('span');
    a.style.transform = 'rotate(45deg) translate(5px,5px)';
    b.style.opacity   = '0';
    c.style.transform = 'rotate(-45deg) translate(5px,-5px)';
  }
  function closeMenu() {
    navLinks.classList.remove('open');
    mOverlay.classList.remove('show');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }

  hamburger.addEventListener('click', () => {
    navLinks.classList.contains('open') ? closeMenu() : openMenu();
  });
  mOverlay.addEventListener('click', closeMenu);
  navLinks.querySelectorAll('.nav-link').forEach(a => a.addEventListener('click', closeMenu));

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navAs    = document.querySelectorAll('.nav-link[data-section]');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        navAs.forEach(a => a.classList.toggle('act', a.dataset.section === id));
      }
    });
  }, { threshold: 0.32 });

  sections.forEach(s => obs.observe(s));
})();

/* ───────────────────────────────────────────
   4. TYPEWRITER
─────────────────────────────────────────── */
(function () {
  const el = document.getElementById('roleText');
  if (!el) return;

  const roles = [
    'B.Tech CSE Student',
    'Python & C Programmer',
    'AI & IoT Enthusiast',
    'Product Strategist',
    'Tech Speaker & Organizer',
  ];

  let ri = 0, ci = 0, del = false, paused = false;

  function run() {
    if (paused) return;
    const cur = roles[ri];
    if (!del) {
      el.textContent = cur.slice(0, ++ci);
      if (ci === cur.length) { paused = true; setTimeout(() => { paused = false; del = true; }, 2300); }
    } else {
      el.textContent = cur.slice(0, --ci);
      if (ci === 0) { del = false; ri = (ri + 1) % roles.length; }
    }
    setTimeout(run, del ? 48 : 100);
  }
  setTimeout(run, 1500);
})();

/* ───────────────────────────────────────────
   5. STAT COUNTERS
─────────────────────────────────────────── */
function animateStats() {
  document.querySelectorAll('.stat-num[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    const dur    = 1700;
    const start  = performance.now();
    const update = now => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target);
      if (p < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  });
}

/* ───────────────────────────────────────────
   6. SCROLL REVEAL
─────────────────────────────────────────── */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i % 6) * 0.08 + 's';
    obs.observe(el);
  });
}

/* ───────────────────────────────────────────
   7. SKILL BARS
─────────────────────────────────────────── */
(function () {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        setTimeout(() => { e.target.style.width = e.target.dataset.w + '%'; }, 180);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.sk-fill[data-w]').forEach(f => obs.observe(f));
})();

/* ───────────────────────────────────────────
   8. SKILL FILTER
─────────────────────────────────────────── */
(function () {
  const btns  = document.querySelectorAll('.sf-btn');
  const cards = document.querySelectorAll('.sk-card');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      cards.forEach(c => {
        const show = cat === 'all' || c.dataset.cat === cat;
        c.classList.toggle('gone', !show);
        if (show) {
          c.style.animation = 'fadeUp 0.35s both';
          setTimeout(() => { c.style.animation = ''; }, 400);
        }
      });
    });
  });
})();

/* ───────────────────────────────────────────
   9. PARTICLES
─────────────────────────────────────────── */
(function () {
  const wrap = document.getElementById('particles');
  if (!wrap) return;
  for (let i = 0; i < 26; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const s = (Math.random() * 2.5 + 1) + 'px';
    Object.assign(p.style, {
      width: s, height: s,
      left: Math.random() * 100 + '%',
      top:  Math.random() * 100 + '%',
      animationDuration: (Math.random() * 10 + 7) + 's',
      animationDelay:    (Math.random() * 8) + 's',
      opacity: 0,
    });
    wrap.appendChild(p);
  }
})();

/* ───────────────────────────────────────────
   10. PROJECT MODAL
─────────────────────────────────────────── */
(function () {
  const overlay = document.getElementById('modalOverlay');
  const modal   = document.getElementById('modal');
  const body    = document.getElementById('modalBody');
  const closeBtn = document.getElementById('modalClose');

  function open(card) {
    const title   = card.dataset.title   || '';
    const emoji   = card.dataset.emoji   || '📁';
    const tags    = (card.dataset.tags   || '').split(',').filter(Boolean);
    const desc    = card.dataset.desc    || '';
    const bullets = (card.dataset.bullets || '').split('|').filter(Boolean);

    body.innerHTML = `
      <span class="modal-emoji">${emoji}</span>
      <h2 class="modal-title">${title}</h2>
      <div class="modal-tags">${tags.map(t => `<span class="modal-tag">${t.trim()}</span>`).join('')}</div>
      <p class="modal-desc">${desc}</p>
      ${bullets.length ? `<ul class="modal-bullets">${bullets.map(b => `<li>${b.trim()}</li>`).join('')}</ul>` : ''}
      <a href="mailto:mayank.s.31r@gmail.com?subject=Interested in ${encodeURIComponent(title)}"
         class="modal-cta">
        Discuss This Project
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
      </a>
    `;

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    modal.focus();
  }

  function close() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  // All trigger buttons
  document.querySelectorAll('[data-project]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id   = btn.dataset.project;
      const card = document.getElementById(id);
      if (card) open(card);
    });
  });

  closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();

/* ───────────────────────────────────────────
   11. TOAST NOTIFICATION
─────────────────────────────────────────── */
function showToast(msg, icon = '✨', duration = 3500) {
  const wrap = document.getElementById('toastContainer');
  if (!wrap) return;

  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<span class="toast-icon">${icon}</span><span>${msg}</span>`;
  wrap.appendChild(t);

  setTimeout(() => {
    t.classList.add('removing');
    setTimeout(() => t.remove(), 320);
  }, duration);
}

/* ───────────────────────────────────────────
   12. BUTTON RIPPLE
─────────────────────────────────────────── */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const ripple = btn.querySelector('.btn-ripple');
    if (!ripple) return;
    ripple.classList.remove('animate');
    void ripple.offsetWidth;
    ripple.classList.add('animate');
    setTimeout(() => ripple.classList.remove('animate'), 600);
  });
});

/* ───────────────────────────────────────────
   13. MAGNETIC BUTTONS
─────────────────────────────────────────── */
document.querySelectorAll('.magnetic-btn').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const dx   = (e.clientX - cx) * 0.28;
    const dy   = (e.clientY - cy) * 0.28;
    btn.style.transform = `translate(${dx}px,${dy}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
    btn.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
    setTimeout(() => { btn.style.transition = ''; }, 500);
  });
});

/* ───────────────────────────────────────────
   14. SMOOTH ANCHOR SCROLL
─────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 78, behavior: 'smooth' });
    }
  });
});

/* ───────────────────────────────────────────
   15. TILT ON PROJECT CARDS
─────────────────────────────────────────── */
document.querySelectorAll('.proj-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top)  / r.height - 0.5) * -7;
    const ry = ((e.clientX - r.left) / r.width  - 0.5) *  7;
    card.style.transform = `translateY(-6px) perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    card.style.transition = 'transform 0.08s linear';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform  = '';
    card.style.transition = 'all 0.38s cubic-bezier(0.4,0,0.2,1)';
  });
});

/* ───────────────────────────────────────────
   16. HERO DYNAMIC GLOW
─────────────────────────────────────────── */
(function () {
  const hero = document.getElementById('home');
  if (!hero) return;
  hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width)  * 100;
    const y = ((e.clientY - r.top)  / r.height) * 100;
    hero.style.background = `
      radial-gradient(ellipse 40% 40% at ${x}% ${y}%,rgba(201,168,76,.06) 0%,transparent 55%),
      radial-gradient(ellipse 70% 55% at 50% -5%,rgba(201,168,76,.07) 0%,transparent 65%),
      #060606
    `;
  });
  hero.addEventListener('mouseleave', () => { hero.style.background = ''; });
})();

/* ───────────────────────────────────────────
   17. BACK TO TOP
─────────────────────────────────────────── */
(function () {
  const btn = document.getElementById('btt');
  if (!btn) return;
  window.addEventListener('scroll', () => { btn.classList.toggle('show', window.scrollY > 420); }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ───────────────────────────────────────────
   18. CONTACT FORM — sends to mayank.s.31r@gmail.com
─────────────────────────────────────────── */
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    clearErr();

    const name    = document.getElementById('nameIn').value.trim();
    const email   = document.getElementById('emailIn').value.trim();
    const subject = document.getElementById('subjectIn').value.trim();
    const msg     = document.getElementById('msgIn').value.trim();

    let ok = true;
    if (!name)         { setErr('nameIn',    'nameErr',    'Name is required'); ok = false; }
    if (!isEmail(email)){ setErr('emailIn',   'emailErr',   'Enter a valid email'); ok = false; }
    if (!subject)      { setErr('subjectIn', 'subjectErr', 'Subject is required'); ok = false; }
    if (!msg)          { setErr('msgIn',     'msgErr',     'Message is required'); ok = false; }
    if (!ok) return;

    // Build mailto link
    const mailto = `mailto:mayank.s.31r@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`)}`;
    window.location.href = mailto;

    showToast('Opening your email client… 📧', '📧', 4000);
    form.reset();
  });

  function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function setErr(inputId, errId, msg) {
    document.getElementById(inputId).classList.add('err');
    document.getElementById(errId).textContent = msg;
    document.getElementById(inputId).addEventListener('input', () => {
      document.getElementById(inputId).classList.remove('err');
      document.getElementById(errId).textContent = '';
    }, { once: true });
  }
  function clearErr() {
    document.querySelectorAll('.field-input.err').forEach(el => el.classList.remove('err'));
    document.querySelectorAll('.field-err').forEach(el => el.textContent = '');
  }
})();

/* ───────────────────────────────────────────
   19. EXTRA CARD CLICK → INSTAGRAM
─────────────────────────────────────────── */
(function () {
  document.querySelectorAll('.extra-card[data-link]').forEach(card => {
    card.addEventListener('click', () => {
      window.open(card.dataset.link, '_blank', 'noopener,noreferrer');
    });
  });
})();

/* ───────────────────────────────────────────
   20. TIMELINE CARD KEYBOARD FOCUS
─────────────────────────────────────────── */
document.querySelectorAll('.tl-card').forEach(card => {
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      card.click();
    }
  });
});

/* ───────────────────────────────────────────
   21. PAGE VISIBILITY — pause heavy animations
─────────────────────────────────────────── */
document.addEventListener('visibilitychange', () => {
  const s = document.hidden ? 'paused' : 'running';
  document.querySelectorAll('.particle,.orbit,.avatar-glow,.about-av-ring,.hero-glow-orb').forEach(el => {
    el.style.animationPlayState = s;
  });
});

/* ───────────────────────────────────────────
   22. WELCOME TOAST on load
─────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    showToast('Welcome to Mayank\'s Portfolio! 🥇', '🖤', 4000);
  }, 2800);
});

/* ───────────────────────────────────────────
   23. CLICK PARTICLE EXPLOSION
   ─────────────────────────────────────────── */
(function() {
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '99999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize, { passive: true });
  resize();

  class Particle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 3.5 + 1.5;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed - 0.8;
      this.radius = Math.random() * 2 + 1;
      this.color = Math.random() > 0.45 ? '#C9A84C' : '#FFD700';
      this.alpha = 1;
      this.decay = Math.random() * 0.025 + 0.015;
      this.gravity = 0.05;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += this.gravity;
      this.alpha -= this.decay;
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 4;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.restore();
    }
  }

  document.addEventListener('click', (e) => {
    const isInteractive = e.target.closest('a, button, .proj-card, .sk-card, .extra-card, .tl-card');
    const count = isInteractive ? 20 : 10;
    for (let i = 0; i < count; i++) {
      particles.push(new Particle(e.clientX, e.clientY));
    }
  });

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter(p => p.alpha > 0);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(tick);
  }
  tick();
})();

/* ───────────────────────────────────────────
   24. TIMELINE SCROLL PROGRESS DRAWING
   ─────────────────────────────────────────── */
(function () {
  const timeline = document.querySelector('.timeline');
  const progress = document.getElementById('timelineProgress');
  if (!timeline || !progress) return;

  function updateTimelineProgress() {
    const rect = timeline.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const triggerY = windowHeight * 0.75;
    const scrolledPx = triggerY - rect.top;
    let progressPct = (scrolledPx / rect.height) * 100;
    
    if (progressPct < 0) progressPct = 0;
    if (progressPct > 100) progressPct = 100;
    
    progress.style.height = progressPct + '%';
  }

  window.addEventListener('scroll', updateTimelineProgress, { passive: true });
  window.addEventListener('resize', updateTimelineProgress, { passive: true });
  updateTimelineProgress();
})();

/* ───────────────────────────────────────────
   25. TEXT SCRAMBLE / DECRYPT EFFECT
   ─────────────────────────────────────────── */
(function () {
  function scrambleText(element) {
    if (element.classList.contains('scrambling')) return;
    element.classList.add('scrambling');

    const textNodes = [];
    function findTextNodes(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        if (node.nodeValue.trim().length > 0) {
          textNodes.push(node);
        }
      } else {
        for (let child of node.childNodes) {
          findTextNodes(child);
        }
      }
    }
    findTextNodes(element);

    let completedCount = 0;
    textNodes.forEach(node => {
      const originalText = node.nodeValue;
      const length = originalText.length;
      const targetText = originalText;
      
      let frame = 0;
      const maxFrames = 25 + Math.floor(Math.random() * 15);
      const chars = 'XYZ!@#$-_+=[]{}0123456789/?^&*';

      function tick() {
        if (frame >= maxFrames) {
          node.nodeValue = targetText;
          completedCount++;
          if (completedCount === textNodes.length) {
            element.classList.remove('scrambling');
          }
          return;
        }
        
        let currentText = '';
        for (let i = 0; i < length; i++) {
          const progress = frame / maxFrames;
          const lockIndex = Math.floor(progress * length);
          if (i < lockIndex) {
            currentText += targetText[i];
          } else if (targetText[i] === ' ') {
            currentText += ' ';
          } else {
            currentText += chars[Math.floor(Math.random() * chars.length)];
          }
        }
        node.nodeValue = currentText;
        frame++;
        requestAnimationFrame(tick);
      }
      tick();
    });
  }

  const scrambleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        scrambleText(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.sec-title').forEach(title => {
    scrambleObserver.observe(title);
    title.style.cursor = 'default';
    title.addEventListener('mouseenter', () => scrambleText(title));
  });
})();

/* ───────────────────────────────────────────
   26. HERO 3D PARALLAX TILT
   ─────────────────────────────────────────── */
(function () {
  const container = document.querySelector('.hero-visual');
  const card = document.querySelector('.avatar-card');
  const chips = document.querySelectorAll('.chip');
  const orbits = document.querySelectorAll('.orbit');
  if (!container || !card) return;

  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    
    const tiltX = (dy / (rect.height / 2)) * -12;
    const tiltY = (dx / (rect.width / 2)) * 12;
    
    card.style.transform = `perspective(1200px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    
    chips.forEach((chip, index) => {
      const depth = (index + 1) * 6;
      const tx = (dx / (rect.width / 2)) * depth;
      const ty = (dy / (rect.height / 2)) * depth;
      chip.style.transform = `translate3d(${tx}px, ${ty}px, ${depth * 3.5}px)`;
    });
    
    orbits.forEach((orbit, index) => {
      const depth = (index + 1) * -5;
      const tx = (dx / (rect.width / 2)) * depth;
      const ty = (dy / (rect.height / 2)) * depth;
      orbit.style.transform = `translate3d(${tx}px, ${ty}px, ${depth}px) rotate(var(--rot-angle, 0deg))`;
    });
  });

  container.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    card.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
    
    chips.forEach(chip => {
      chip.style.transform = 'translate3d(0px, 0px, 0px)';
      chip.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
    });
    
    orbits.forEach(orbit => {
      orbit.style.transform = '';
      orbit.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
    });
  });
  
  container.addEventListener('mouseenter', () => {
    card.style.transition = 'none';
    chips.forEach(chip => chip.style.transition = 'none');
    orbits.forEach(orbit => orbit.style.transition = 'none');
  });
})();

/* ───────────────────────────────────────────
   DEV CONSOLE
─────────────────────────────────────────── */
console.log('%c Mayank Singh | Portfolio ', 'background:#C9A84C;color:#000;font-size:16px;font-weight:900;padding:4px 12px;border-radius:4px;');
console.log('%c B.Tech CSE · LMCST, Jodhpur, Rajasthan 🇮🇳 ', 'color:#C9A84C;font-size:12px;');
console.log('%c 📧 mayank.s.31r@gmail.com ', 'color:#888;font-size:12px;');
console.log('%c 📸 instagram.com/mayank._singh31 ', 'color:#888;font-size:12px;');
console.log('%c 👻 snapchat.com/add/mayanksingh3.1 ', 'color:#888;font-size:12px;');
