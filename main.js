/* ═══════════════════════════════════════════════════════════
   JERRY ROWLINS PORTFOLIO — main.js
   ──────────────────────────────────────────────────────────
   Modules:
   1.  Page Loader
   2.  Custom Cursor
   3.  Scroll Progress Bar
   4.  Navbar (shrink + active link)
   5.  Mobile Hamburger Menu
   6.  Scroll Reveal (IntersectionObserver)
   7.  Floating Hero Particles
   8.  Hero Parallax
   9.  Mockup 3D Tilt
   10. Smooth Anchor Scroll
   11. Contact Form (Formspree AJAX)
═══════════════════════════════════════════════════════════ */

'use strict';

/* ══════════════════════════════════════════════════════════
   1. PAGE LOADER
══════════════════════════════════════════════════════════ */
(function pageLoader() {
  const loader = document.createElement('div');
  loader.id = 'pageLoader';
  loader.innerHTML = `
    <p class="ld-name">Jerry <em>Rowlins</em></p>
    <div class="ld-bar-wrap"><div class="ld-bar"></div></div>
    <p class="ld-hint">Loading the craft…</p>
  `;
  document.body.prepend(loader);
  document.body.style.overflow = 'hidden';

  function dismissLoader() {
    loader.classList.add('done');
    document.body.style.overflow = '';
    loader.addEventListener('animationend', () => loader.remove(), { once: true });
  }

  // Dismiss after bar finishes (~1.5s) + small buffer
  setTimeout(dismissLoader, 2000);
  // Also dismiss on window load in case it fires sooner
  window.addEventListener('load', () => setTimeout(dismissLoader, 400), { once: true });
})();


/* ══════════════════════════════════════════════════════════
   2. CUSTOM CURSOR
══════════════════════════════════════════════════════════ */
(function customCursor() {
  const dot  = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  // Skip on touch devices
  if ('ontouchstart' in window) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function animateRing() {
    rx += (mx - rx) * .13;
    ry += (my - ry) * .13;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  })();

  // Grow on interactive elements
  document.querySelectorAll('a, button, input, textarea, select, .skill-card, .passion-card, .proj-row').forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.style.transform  = 'translate(-50%,-50%) scale(2.5)';
      dot.style.background = 'var(--sage-light)';
      ring.style.transform = 'translate(-50%,-50%) scale(1.6)';
      ring.style.borderColor = 'var(--sage-light)';
      ring.style.opacity   = '.3';
    });
    el.addEventListener('mouseleave', () => {
      dot.style.transform  = 'translate(-50%,-50%) scale(1)';
      dot.style.background = 'var(--sage)';
      ring.style.transform = 'translate(-50%,-50%) scale(1)';
      ring.style.borderColor = 'var(--sage)';
      ring.style.opacity   = '.55';
    });
  });

  document.addEventListener('mouseleave', () => { ring.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { ring.style.opacity = '.55'; });
})();


/* ══════════════════════════════════════════════════════════
   3. SCROLL PROGRESS BAR
══════════════════════════════════════════════════════════ */
(function scrollProgress() {
  const bar = document.getElementById('scrollBar');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
    bar.style.width = Math.min(pct, 100) + '%';
  }, { passive: true });
})();


/* ══════════════════════════════════════════════════════════
   4. NAVBAR — shrink on scroll + active section highlight
══════════════════════════════════════════════════════════ */
(function navbar() {
  const nav  = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-link');
  if (!nav) return;

  // Shrink
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 55);
  }, { passive: true });

  // Active section via IntersectionObserver
  const sections = document.querySelectorAll('section[id]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id);
        });
      }
    });
  }, { threshold: .35 });

  sections.forEach(s => io.observe(s));
})();


/* ══════════════════════════════════════════════════════════
   5. MOBILE HAMBURGER
══════════════════════════════════════════════════════════ */
(function mobileMenu() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('navMenu');
  if (!btn || !menu) return;

  function toggle(force) {
    const open = force !== undefined ? force : !menu.classList.contains('open');
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';

    const spans = btn.querySelectorAll('span');
    if (open) {
      spans[0].style.cssText = 'transform: rotate(45deg) translate(4.5px, 4.5px)';
      spans[1].style.cssText = 'opacity: 0; transform: scaleX(0)';
      spans[2].style.cssText = 'transform: rotate(-45deg) translate(4.5px, -4.5px)';
    } else {
      spans.forEach(s => s.style.cssText = '');
    }
  }

  btn.addEventListener('click', () => toggle());

  // Close on link click
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => toggle(false));
  });

  // Close on ESC
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') toggle(false);
  });
})();


/* ══════════════════════════════════════════════════════════
   6. SCROLL REVEAL
══════════════════════════════════════════════════════════ */
(function scrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const delay = e.target.dataset.delay || 0;
      e.target.style.transitionDelay = delay + 'ms';
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: .1, rootMargin: '0px 0px -50px 0px' });

  els.forEach(el => io.observe(el));
})();


/* ══════════════════════════════════════════════════════════
   7. FLOATING HERO PARTICLES
══════════════════════════════════════════════════════════ */
(function heroParticles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const chars = ['✦', '◈', '◦', '✧', '·', '⁕', '○'];

  Array.from({ length: 14 }).forEach(() => {
    const p = document.createElement('span');
    p.textContent = chars[Math.floor(Math.random() * chars.length)];
    p.setAttribute('aria-hidden', 'true');
    p.style.cssText = `
      position: absolute;
      left: ${Math.random() * 95}%;
      bottom: ${Math.random() * 20}%;
      font-size: ${.5 + Math.random() * 1.1}rem;
      color: var(--sage-light);
      opacity: 0;
      pointer-events: none;
      user-select: none;
      animation: floatUp ${7 + Math.random() * 14}s linear ${Math.random() * 10}s infinite;
      z-index: 1;
    `;
    hero.appendChild(p);
  });
})();


/* ══════════════════════════════════════════════════════════
   8. HERO PARALLAX
══════════════════════════════════════════════════════════ */
(function heroParallax() {
  const word  = document.querySelector('.hero-word');
  const stamp = document.querySelector('.hero-stamp');
  if (!word) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    word.style.transform  = `translateY(${y * .16}px)`;
    if (stamp) stamp.style.transform = `translateY(${y * .07}px)`;
  }, { passive: true });
})();


/* ══════════════════════════════════════════════════════════
   9. MOCKUP 3D TILT
══════════════════════════════════════════════════════════ */
(function mockupTilt() {
  document.querySelectorAll('.mock').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r  = el.getBoundingClientRect();
      const x  = (e.clientX - r.left)  / r.width  - .5;
      const y  = (e.clientY - r.top)   / r.height - .5;
      el.style.transform = `perspective(700px) rotateY(${x*9}deg) rotateX(${-y*9}deg) translateY(-5px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(700px) rotateY(0) rotateX(0) translateY(0)';
    });
  });
})();


/* ══════════════════════════════════════════════════════════
   10. SMOOTH SCROLL FOR ANCHORS
══════════════════════════════════════════════════════════ */
(function smoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 75;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ══════════════════════════════════════════════════════════
   11. CONTACT FORM — Formspree AJAX
   ──────────────────────────────────────────────────────────
   HOW IT WORKS:
   • The form's action attribute points to Formspree's endpoint.
   • We intercept the submit event and send the form data via
     the Fetch API (AJAX) so the page never reloads/redirects.
   • Formspree receives the submission and forwards it to
     jerryrowlins24@gmail.com automatically.
   • We show a success or error banner inline.

   SETUP (one-time, takes 2 minutes):
   1. Visit  https://formspree.io  and sign up free.
   2. Create a new form → set email to jerryrowlins24@gmail.com
   3. Copy the Form ID (e.g. "xrgpkqnb").
   4. Open index.html → find the <form action="..."> tag.
   5. Replace YOUR_FORMSPREE_ID with your real ID.
   6. Done — all messages arrive in your Gmail inbox.
══════════════════════════════════════════════════════════ */
(function contactForm() {
  const form    = document.getElementById('contactForm');
  const btn     = document.getElementById('submitBtn');
  const success = document.getElementById('fSuccess');
  const fail    = document.getElementById('fFail');
  if (!form) return;

  // ── Client-side field validation ──────────────────────
  function validate() {
    let ok = true;

    const name = form.querySelector('#f-name');
    const eN   = document.getElementById('e-name');
    if (!name.value.trim()) {
      eN.textContent = '✗ Please tell me your name.';
      ok = false;
    } else { eN.textContent = ''; }

    const email = form.querySelector('#f-email');
    const eE    = document.getElementById('e-email');
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
      eE.textContent = '✗ Email address is required.';
      ok = false;
    } else if (!emailRe.test(email.value)) {
      eE.textContent = '✗ That email doesn\'t look right.';
      ok = false;
    } else { eE.textContent = ''; }

    const msg = form.querySelector('#f-message');
    const eM  = document.getElementById('e-message');
    if (!msg.value.trim() || msg.value.trim().length < 10) {
      eM.textContent = '✗ Please write at least 10 characters.';
      ok = false;
    } else { eM.textContent = ''; }

    return ok;
  }

  // ── Show / hide loading state on button ──────────────
  function setLoading(on) {
    btn.classList.toggle('loading', on);
    btn.disabled = on;
    btn.querySelector('.btn-label').textContent = on ? '' : 'Send Message →';
  }

  // ── Main submit handler ───────────────────────────────
  form.addEventListener('submit', async e => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    success.hidden = true;
    fail.hidden    = true;

    const data = new FormData(form);

    try {
      const res = await fetch(form.action, {
        method:  'POST',
        body:    data,
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        // ✅ Formspree accepted the message — it'll email Jerry
        setLoading(false);
        success.hidden = false;
        form.reset();
        success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        // Formspree returned an error (check endpoint ID)
        const json = await res.json().catch(() => ({}));
        console.error('Formspree error:', json);
        throw new Error('Server rejected the submission.');
      }
    } catch (err) {
      // Network error or bad endpoint
      console.error('Form submission failed:', err);
      setLoading(false);
      fail.hidden = false;
      fail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  // Live clear errors on input
  ['f-name','f-email','f-message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        const errId = id.replace('f-', 'e-');
        const err = document.getElementById(errId);
        if (err) err.textContent = '';
      });
    }
  });
})();


/* ══════════════════════════════════════════════════════════
   CONSOLE SIGNATURE
══════════════════════════════════════════════════════════ */
console.log(
  '%c Jerry Rowlins %c · Digital Craftsman · Nairobi ',
  'background:#3A5C3D;color:#EBF3EC;font-family:serif;font-style:italic;font-size:15px;padding:6px 10px;',
  'background:#EBF3EC;color:#3A5C3D;font-family:monospace;font-size:11px;padding:6px 10px;'
);
console.log('%c jerryrowlins24@gmail.com | +254 110 563 865 ',
  'color:#7A9E7E;font-family:monospace;font-size:10px;');
