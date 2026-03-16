 // ── CUSTOM CURSOR ──
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursor-ring');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  (function animRing() {
    rx += (mx - rx) * .12;
    ry += (my - ry) * .12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  })();

  document.querySelectorAll('a, button, .ac, .rec-card, .side-article, .trending-item, .wl-item, .cat-pill').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width  = '16px'; cursor.style.height = '16px';
      ring.style.width    = '52px'; ring.style.height   = '52px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width  = '10px'; cursor.style.height = '10px';
      ring.style.width    = '36px'; ring.style.height   = '36px';
    });
  });

  // ── SCROLL REVEAL ──
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 70);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: .08 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

  // ── HEADER SHADOW ON SCROLL ──
  window.addEventListener('scroll', () => {
    document.getElementById('main-header').style.boxShadow =
      window.scrollY > 30 ? '0 4px 30px rgba(26,18,8,.1)' : 'none';
  });

  // ── NEWSLETTER SUBMIT ──
  function handleNL() {
    const input   = document.getElementById('nl-email');
    const form    = document.getElementById('nl-form');
    const success = document.getElementById('nl-success');
    if (!input.value || !input.value.includes('@')) {
      input.placeholder = 'Please enter a valid email';
      return;
    }
    form.classList.add('hide');
    success.classList.add('show');
  }
  document.getElementById('nl-email').addEventListener('keydown', e => {
    if (e.key === 'Enter') handleNL();
  });