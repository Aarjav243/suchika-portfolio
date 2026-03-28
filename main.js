/**
 * Dr. Suchika Chopra — Portfolio
 * Interactions: sticky nav, mobile menu, paper accordion,
 *               field filter, scroll animations, year stamp
 */

/* ── Sticky nav ──────────────────────────────────────── */
(function () {
  const nav = document.getElementById('nav');
  if (!nav) return;
  const update = () => nav.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

/* ── Active nav link ──────────────────────────────────── */
(function () {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav__links a[href^="#"]');
  if (!sections.length || !links.length) return;

  const mark = () => {
    let current = '';
    sections.forEach(s => {
      if (s.getBoundingClientRect().top <= 120) current = s.id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  };
  window.addEventListener('scroll', mark, { passive: true });
  mark();
})();

/* ── Mobile nav toggle ────────────────────────────────── */
(function () {
  const btn   = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;
  let open = false;

  const set = (v) => {
    open = v;
    btn.setAttribute('aria-expanded', String(v));
    links.classList.toggle('open', v);
    document.body.style.overflow = v ? 'hidden' : '';
    const [s0, s1, s2] = btn.querySelectorAll('span');
    if (v) {
      s0.style.transform = 'translateY(6.5px) rotate(45deg)';
      s1.style.opacity   = '0';
      s2.style.transform = 'translateY(-6.5px) rotate(-45deg)';
    } else {
      [s0, s1, s2].forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  };

  btn.addEventListener('click', () => set(!open));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && open) set(false); });
})();

/* ── Paper row accordion ──────────────────────────────── */
(function () {
  const rows = document.querySelectorAll('.paper-row');
  if (!rows.length) return;

  rows.forEach(row => {
    const body = row.querySelector('.paper-row__body');
    if (!body) return;

    const open = (row) => {
      const body = row.querySelector('.paper-row__body');
      row.classList.add('open');
      row.setAttribute('aria-expanded', 'true');
      // Measure full height then animate
      body.style.maxHeight = body.scrollHeight + 'px';
    };

    const close = (row) => {
      const body = row.querySelector('.paper-row__body');
      row.classList.remove('open');
      row.setAttribute('aria-expanded', 'false');
      body.style.maxHeight = '0';
    };

    const toggle = (row) => {
      if (row.classList.contains('open')) {
        close(row);
      } else {
        // Close any other open row
        rows.forEach(r => { if (r !== row && r.classList.contains('open')) close(r); });
        open(row);
      }
    };

    row.addEventListener('click', (e) => {
      // Don't trigger if clicking a link inside
      if (e.target.closest('a')) return;
      toggle(row);
    });

    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle(row);
      }
    });
  });
})();

/* ── Research field filter ────────────────────────────── */
(function () {
  const btns  = document.querySelectorAll('.filter-btn');
  const rows  = document.querySelectorAll('#papersList .paper-row');
  if (!btns.length || !rows.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const field = btn.dataset.field;
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      rows.forEach(row => {
        const cardField = row.dataset.field || '';
        const visible = field === 'all' || cardField.includes(field);
        row.style.display = visible ? '' : 'none';
        // Close if hidden
        if (!visible && row.classList.contains('open')) {
          const body = row.querySelector('.paper-row__body');
          row.classList.remove('open');
          row.setAttribute('aria-expanded', 'false');
          if (body) body.style.maxHeight = '0';
        }
      });
    });
  });
})();

/* ── Scroll-in animations ─────────────────────────────── */
(function () {
  const els = document.querySelectorAll('.fade-in');
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }

  const io = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    }),
    { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
  );
  els.forEach(el => io.observe(el));
})();

/* ── Footer year ──────────────────────────────────────── */
(function () {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();

/* ── Contact form ─────────────────────────────────────── */
(function () {
  const form = document.querySelector('form[action="#"]');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Sent ✓';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.disabled = false;
      form.reset();
    }, 3000);
  });
})();
