/* =============================================
   HIRENOVA AI — script.js
   "Get Hired Smarter"
   ============================================= */

'use strict';

/* ── HELPERS ─────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ── DOM READY ──────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Render all Lucide icons (replaces <i data-lucide="..."> with SVGs)
  if (window.lucide) lucide.createIcons();

  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initTypewriter();
  initScrollReveal();
  initCounters();
  initFAQ();
  initPricingToggle();
  initForm();
  initPasswordToggle();
  initPasswordStrength();
  initBackToTop();
  initActiveNavLink();
  initDemoTyping();
  initBarAnimations();
});

/* ─────────────────────────────────────────────
   1. NAVBAR — scroll behaviour
   ───────────────────────────────────────────── */
function initNavbar() {
  const navbar = $('#navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ─────────────────────────────────────────────
   2. MOBILE MENU
   ───────────────────────────────────────────── */
function initMobileMenu() {
  const hamburger = $('#hamburger');
  const mobileMenu = $('#mobile-menu');
  const overlay    = $('#overlay');
  if (!hamburger || !mobileMenu) return;

  const open  = () => {
    hamburger.classList.add('open');
    mobileMenu.classList.add('open');
    overlay.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    overlay.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () =>
    hamburger.classList.contains('open') ? close() : open()
  );
  overlay.addEventListener('click', close);

  $$('.mobile-link').forEach(link => link.addEventListener('click', close));

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
  });
}

/* ─────────────────────────────────────────────
   3. SMOOTH SCROLL
   ───────────────────────────────────────────── */
function initSmoothScroll() {
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = $(href);
      if (!target) return;
      e.preventDefault();
      const navH = $('#navbar')?.offsetHeight ?? 68;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ─────────────────────────────────────────────
   4. TYPEWRITER EFFECT
   ───────────────────────────────────────────── */
function initTypewriter() {
  const el = $('#typewriter');
  if (!el) return;

  const phrases = [
    'Works for You',
    'Knows Your Worth',
    'Beats the ATS',
    'Preps You to Win',
    'Rewrites the Rules',
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;
  let paused    = false;

  const type = () => {
    const current = phrases[phraseIdx];

    if (!deleting) {
      el.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
    } else {
      el.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }

    const speed = deleting ? 40 : charIdx < 4 ? 120 : 65;
    setTimeout(type, speed);
  };

  setTimeout(type, 800);
}

/* ─────────────────────────────────────────────
   5. SCROLL REVEAL ANIMATIONS
   ───────────────────────────────────────────── */
function initScrollReveal() {
  const targets = $$('.feature-card, .testimonial-card, .ba-card, .pricing-card, .faq-item, .ba-stat, .interview-points li');

  // Add reveal class where needed
  targets.forEach((el, i) => {
    el.classList.add('reveal');
    // stagger siblings
    const delay = (i % 4) * 100;
    el.style.transitionDelay = delay + 'ms';
  });

  // Static reveal-left / reveal-right elements
  $$('[class*="reveal-"]').forEach(el => {
    // already has class
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  $$('.reveal, .reveal-left, .reveal-right').forEach(el => io.observe(el));
}

/* ─────────────────────────────────────────────
   6. ANIMATED COUNTERS
   ───────────────────────────────────────────── */
function initCounters() {
  const stats = $$('[data-target]');
  if (!stats.length) return;

  const ease = (t) => t < .5 ? 2 * t * t : -1 + (4 - 2 * t) * t; // easeInOut

  const animateCounter = (el) => {
    const target    = parseInt(el.dataset.target, 10);
    const suffix    = el.dataset.suffix || '';
    const formatted = el.dataset.formatted === 'true';
    const duration  = 2000;
    const start     = performance.now();

    const update = (now) => {
      const elapsed  = Math.min((now - start) / duration, 1);
      const progress = ease(elapsed);
      const value    = Math.round(progress * target);

      if (formatted) {
        el.textContent = value >= 1000
          ? Math.round(value / 1000) + 'K+'
          : value;
      } else {
        el.textContent = value + suffix;
      }

      if (elapsed < 1) requestAnimationFrame(update);
      else el.textContent = formatted
        ? (target >= 1000 ? Math.round(target / 1000) + 'K+' : target)
        : target + suffix;
    };
    requestAnimationFrame(update);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  stats.forEach(el => io.observe(el));
}

/* ─────────────────────────────────────────────
   7. FAQ ACCORDION
   ───────────────────────────────────────────── */
function initFAQ() {
  $$('.faq-item').forEach(item => {
    const btn    = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      $$('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        openItem.querySelector('.faq-answer').style.maxHeight = null;
      });

      // Open clicked if it was closed
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

/* ─────────────────────────────────────────────
   8. PRICING TOGGLE (Monthly / Annual)
   ───────────────────────────────────────────── */
function initPricingToggle() {
  const toggle      = $('#billing-toggle');
  const toggleMonth = $('#toggle-month');
  const toggleYear  = $('#toggle-year');
  const amounts     = $$('.amount');
  if (!toggle) return;

  let isAnnual = false;

  toggle.addEventListener('click', () => {
    isAnnual = !isAnnual;
    toggle.classList.toggle('on', isAnnual);
    toggle.setAttribute('aria-pressed', String(isAnnual));
    toggleMonth.classList.toggle('active', !isAnnual);
    toggleYear.classList.toggle('active', isAnnual);

    amounts.forEach(el => {
      const target = isAnnual
        ? parseInt(el.dataset.annual, 10)
        : parseInt(el.dataset.monthly, 10);
      animateNumber(el, parseInt(el.textContent, 10), target, 400);
    });
  });

  function animateNumber(el, from, to, duration) {
    const start = performance.now();
    const diff  = to - from;
    const step  = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(from + diff * progress);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}

/* ─────────────────────────────────────────────
   9. SIGNUP FORM VALIDATION
   ───────────────────────────────────────────── */
function initForm() {
  const form    = $('#signup-form');
  const success = $('#form-success');
  if (!form) return;

  const rules = {
    'first-name':    { validate: v => v.trim().length >= 2, msg: 'Please enter your first name (at least 2 characters).' },
    'last-name':     { validate: v => v.trim().length >= 2, msg: 'Please enter your last name (at least 2 characters).' },
    'email':         { validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Please enter a valid email address.' },
    'career-stage':  { validate: v => v !== '', msg: 'Please select your career stage.' },
    'password':      { validate: v => v.length >= 8, msg: 'Password must be at least 8 characters.' },
  };

  // Live validation
  Object.keys(rules).forEach(id => {
    const input = $(`#${id}`, form);
    if (!input) return;
    input.addEventListener('input', () => validateField(id, input, rules[id]));
    input.addEventListener('blur',  () => validateField(id, input, rules[id]));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    // Validate all fields
    Object.keys(rules).forEach(id => {
      const input = $(`#${id}`, form);
      if (input && !validateField(id, input, rules[id])) valid = false;
    });

    // Terms
    const terms = $('#terms', form);
    const termsErr = $('#err-terms', form);
    if (!terms.checked) {
      termsErr.textContent = 'You must agree to the Terms & Privacy Policy.';
      valid = false;
    } else {
      termsErr.textContent = '';
    }

    if (!valid) return;

    // Simulate async submission
    const btn    = $('#submit-btn', form);
    const text   = $('#btn-text', btn);
    const loader = $('#btn-loader', btn);

    btn.disabled = true;
    text.hidden  = true;
    loader.hidden = false;

    setTimeout(() => {
      form.style.display = 'none';
      success.hidden = false;
    }, 1800);
  });

  function validateField(id, input, rule) {
    const err   = $(`#err-${id}`);
    const value = input.value;
    const ok    = rule.validate(value);

    input.classList.toggle('error', !ok);
    input.classList.toggle('valid', ok && value.length > 0);
    if (err) err.textContent = ok ? '' : rule.msg;
    return ok;
  }
}

/* ─────────────────────────────────────────────
   10. PASSWORD SHOW / HIDE
   ───────────────────────────────────────────── */
function initPasswordToggle() {
  const btn   = $('#toggle-password');
  const input = $('#password');
  if (!btn || !input) return;

  btn.addEventListener('click', () => {
    const isText = input.type === 'text';
    input.type   = isText ? 'password' : 'text';
    btn.setAttribute('aria-label', isText ? 'Show password' : 'Hide password');
    // Swap icon
    const icon = $('#eye-icon');
    if (icon) {
      icon.innerHTML = isText
        ? '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>'
        : '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
    }
  });
}

/* ─────────────────────────────────────────────
   11. PASSWORD STRENGTH METER
   ───────────────────────────────────────────── */
function initPasswordStrength() {
  const input = $('#password');
  const fill  = $('#strength-fill');
  const label = $('#strength-label');
  if (!input || !fill || !label) return;

  input.addEventListener('input', () => {
    const val    = input.value;
    const score  = getStrength(val);
    const levels = [
      { pct: '0%',   color: '',           text: '' },
      { pct: '25%',  color: '#ef4444',    text: 'Weak' },
      { pct: '50%',  color: '#f59e0b',    text: 'Fair' },
      { pct: '75%',  color: '#3b82f6',    text: 'Good' },
      { pct: '100%', color: '#10b981',    text: 'Strong' },
    ];
    const lv     = levels[score];
    fill.style.width      = lv.pct;
    fill.style.background = lv.color;
    label.textContent     = lv.text;
    label.style.color     = lv.color;
  });

  function getStrength(p) {
    if (!p) return 0;
    let s = 0;
    if (p.length >= 8)  s++;
    if (/[A-Z]/.test(p)) s++;
    if (/\d/.test(p))    s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  }
}

/* ─────────────────────────────────────────────
   12. BACK TO TOP
   ───────────────────────────────────────────── */
function initBackToTop() {
  const btn = $('#back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.hidden = window.scrollY < 400;
  }, { passive: true });

  btn.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  );
}

/* ─────────────────────────────────────────────
   13. ACTIVE NAV LINK ON SCROLL
   ───────────────────────────────────────────── */
function initActiveNavLink() {
  const sections = $$('section[id]');
  const navLinks = $$('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const active = navLinks.find(l => l.getAttribute('href') === '#' + entry.target.id);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => io.observe(s));
}

/* ─────────────────────────────────────────────
   14. INTERVIEW DEMO TYPING EFFECT
   ───────────────────────────────────────────── */
function initDemoTyping() {
  const el = $('#demo-typing');
  if (!el) return;

  const answer = "In my marketing internship, I used Google Analytics to identify that our Tuesday email sends had a 34% lower open rate than Thursdays. I proposed shifting our campaign schedule — the result was a 28% increase in opens over the next quarter. The data-backed decision directly contributed to us exceeding our Q3 engagement targets.";

  let i = 0;
  let started = false;

  const io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !started) {
      started = true;
      typeAnswer();
    }
  }, { threshold: 0.5 });

  const section = $('#interview');
  if (section) io.observe(section);

  function typeAnswer() {
    if (i < answer.length) {
      el.textContent += answer[i];
      i++;
      setTimeout(typeAnswer, i < 10 ? 50 : Math.random() * 40 + 20);
    }
  }
}

/* ─────────────────────────────────────────────
   15. ANIMATE FEEDBACK BARS ON SCROLL
   ───────────────────────────────────────────── */
function initBarAnimations() {
  const bars = $$('.bar-fill');
  if (!bars.length) return;

  const io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      // Small delay so user sees them animate in
      setTimeout(() => {
        bars.forEach(bar => {
          const target = bar.style.width;
          bar.style.width = '0%';
          setTimeout(() => { bar.style.width = target; }, 100);
        });
      }, 600);
      io.disconnect();
    }
  }, { threshold: 0.5 });

  const demo = $('.demo-card');
  if (demo) io.observe(demo);

  // Reset for initial render
  bars.forEach(b => { b.style.width = '0'; });
}

/* ─────────────────────────────────────────────
   16. HERO PARALLAX (subtle, perf-safe)
   ───────────────────────────────────────────── */
(function initParallax() {
  const hero = $('.hero');
  if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const orbs = $$('.orb');
        orbs.forEach((orb, i) => {
          const speed = .1 + i * .05;
          orb.style.transform = `translateY(${y * speed}px)`;
        });
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();

/* ─────────────────────────────────────────────
   17. FEATURE CARD HOVER GLOW
   ───────────────────────────────────────────── */
(function initCardGlow() {
  $$('.feature-card, .testimonial-card, .pricing-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
      const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
      card.style.setProperty('--mx', x + '%');
      card.style.setProperty('--my', y + '%');
    });
  });
})();

/* ─────────────────────────────────────────────
   18. GSAP-STYLE MICRO ENTRANCE FOR HERO
   ───────────────────────────────────────────── */
(function initHeroEntrance() {
  const items = [
    '.hero-badge',
    '.hero-headline',
    '.hero-sub',
    '.hero-cta-group',
    '.hero-social-proof',
  ];
  items.forEach((sel, i) => {
    const el = $(sel);
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity .7s ease ${200 + i * 130}ms, transform .7s ease ${200 + i * 130}ms`;
    requestAnimationFrame(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  });
})();

/* ─────────────────────────────────────────────
   19. TRUSTED LOGOS MARQUEE (auto-scroll on sm)
   ───────────────────────────────────────────── */
(function initLogoMarquee() {
  // Only on mobile
  if (window.innerWidth > 768) return;
  const logos = $('.trusted-logos');
  if (!logos) return;
  logos.style.overflowX = 'auto';
  logos.style.flexWrap  = 'nowrap';
  logos.style.scrollbarWidth = 'none';
})();

/* ─────────────────────────────────────────────
   20. FORM INPUT FOCUS LABEL ANIMATION
   ───────────────────────────────────────────── */
(function initFloatingLabels() {
  $$('.form-group input, .form-group select').forEach(input => {
    const label = input.closest('.form-group')?.querySelector('label');
    if (!label) return;

    const check = () => {
      if (input.value || document.activeElement === input) {
        label.style.color = 'var(--blue-600)';
      } else {
        label.style.color = '';
      }
    };

    input.addEventListener('focus', check);
    input.addEventListener('blur',  check);
    input.addEventListener('input', check);
  });
})();

/* ─────────────────────────────────────────────
   END OF SCRIPT
   ───────────────────────────────────────────── */
