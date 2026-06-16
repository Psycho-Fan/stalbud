/* =============================================
   STALBUD – SKRYPT GŁÓWNY
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ── Sticky header shadow ──────────────────
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  });

  // ── Hamburger menu ────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mainNav   = document.getElementById('mainNav');

  hamburger.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ── Testimonial slider ────────────────────
  const slides    = document.querySelectorAll('.testimonial');
  const dotsWrap  = document.getElementById('testimonialDots');
  const prevBtn   = document.getElementById('prevTestimonial');
  const nextBtn   = document.getElementById('nextTestimonial');
  let current     = 0;

  // Build dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Opinia ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function goTo(idx) {
    slides[current].classList.remove('active');
    dotsWrap.querySelectorAll('.dot')[current].classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dotsWrap.querySelectorAll('.dot')[current].classList.add('active');
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  // Auto-advance every 6s
  let autoplay = setInterval(() => goTo(current + 1), 6000);
  [prevBtn, nextBtn].forEach(btn => {
    btn.addEventListener('click', () => {
      clearInterval(autoplay);
      autoplay = setInterval(() => goTo(current + 1), 6000);
    });
  });

  // ── Partner tabs ──────────────────────────
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      // In a real site, you'd filter partner logos here
    });
  });

  // ── Scroll fade-in animations ─────────────
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  // Add fade-up to key elements
  const animTargets = [
    '.about__left', '.about__right',
    '.service-card',
    '.blog-card',
    '.partner-logo',
    '.project-card',
    '.stat',
  ];

  animTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('fade-up');
      el.style.transitionDelay = (i * 0.07) + 's';
      observer.observe(el);
    });
  });

  // ── FormSubmit – AJAX (bez przekierowania) ──
  const contactForm    = document.getElementById('contactForm');
  const contactSuccess = document.getElementById('contactSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const btn = contactForm.querySelector('button[type="submit"]');
      btn.disabled    = true;
      btn.textContent = 'Wysyłanie…';

      try {
        const data = new FormData(contactForm);
        const res  = await fetch('https://formsubmit.co/ajax/zapytanie@pssyho.int.pl', {
          method:  'POST',
          headers: { 'Accept': 'application/json' },
          body:    data,
        });

        if (res.ok) {
          contactForm.style.display  = 'none';
          contactSuccess.classList.add('visible');
        } else {
          throw new Error('błąd serwera');
        }
      } catch {
        btn.disabled    = false;
        btn.textContent = 'Wyślij wiadomość';
        alert('Wystąpił błąd podczas wysyłania. Spróbuj ponownie lub napisz bezpośrednio na zapytanie@pssyho.int.pl');
      }
    });
  }

  // ── Active nav link on scroll ─────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.header__nav a[href^="#"]');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === '#' + entry.target.id
            ? 'var(--black)'
            : '';
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => navObserver.observe(s));

});