/* ============================================================
   TRAINING PROYECT – main.js
   Advanced Animations & Interactions
============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     LOADER
  ============================================================ */
  const loader     = document.getElementById('loader');
  const loaderFill = document.getElementById('loader-fill');
  let progress = 0;

  const loaderInterval = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loaderInterval);
      setTimeout(() => loader.classList.add('hidden'), 300);
    }
    loaderFill.style.width = progress + '%';
  }, 80);

  /* ============================================================
     CUSTOM CURSOR
  ============================================================ */
  const cursor         = document.getElementById('cursor');
  const cursorFollower = document.getElementById('cursor-follower');
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Smooth follower
  function animateCursor() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top  = followerY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover effect on interactive elements
  const hoverTargets = document.querySelectorAll('a, button, .service-card, .team-card, .faq-q, .testi-btn, .pricing-card, .blog-card');
  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
      cursorFollower.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
      cursorFollower.classList.remove('hover');
    });
  });

  /* ============================================================
     MAGNETIC BUTTONS
  ============================================================ */
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect   = btn.getBoundingClientRect();
      const x      = e.clientX - rect.left - rect.width  / 2;
      const y      = e.clientY - rect.top  - rect.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  /* ============================================================
     PARTICLES CANVAS
  ============================================================ */
  const canvas = document.getElementById('particles-canvas');
  const ctx    = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x     = Math.random() * canvas.width;
      this.y     = Math.random() * canvas.height;
      this.vx    = (Math.random() - 0.5) * 0.4;
      this.vy    = -Math.random() * 0.6 - 0.2;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.size  = Math.random() * 2 + 0.5;
      this.color = Math.random() > 0.5 ? '108,99,255' : '240,111,216';
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.alpha -= 0.0015;
      if (this.alpha <= 0 || this.y < -10) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 80; i++) particles.push(new Particle());

  // Draw connection lines between nearby particles
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          const alpha = (1 - dist / 100) * 0.08;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(108,99,255,${alpha})`;
          ctx.lineWidth   = 0.8;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  /* ============================================================
     STICKY HEADER
  ============================================================ */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });

  /* ============================================================
     MOBILE HAMBURGER
  ============================================================ */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });

  /* ============================================================
     ACTIVE NAV LINK ON SCROLL
  ============================================================ */
  const sections  = document.querySelectorAll('section[id]');
  const allLinks  = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        allLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => sectionObserver.observe(s));

  /* ============================================================
     SCROLL REVEAL
  ============================================================ */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('visible'), parseInt(delay));
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach(el => revealObs.observe(el));

  /* ============================================================
     COUNTER ANIMATION (hero + any .count)
  ============================================================ */
  function animateCount(el, target, duration = 1800) {
    const start     = performance.now();
    const startVal  = 0;
    function step(now) {
      const t        = Math.min((now - start) / duration, 1);
      const eased    = 1 - Math.pow(1 - t, 4);
      el.textContent = Math.round(startVal + eased * (target - startVal));
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const heroSection = document.querySelector('.hero');
  let heroCountDone = false;

  const heroObs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !heroCountDone) {
      heroCountDone = true;
      document.querySelectorAll('.hero .count').forEach(el => {
        animateCount(el, parseInt(el.dataset.target));
      });
    }
  }, { threshold: 0.3 });

  if (heroSection) heroObs.observe(heroSection);

  /* ============================================================
     TESTIMONIAL SLIDER
  ============================================================ */
  const track    = document.getElementById('testi-track');
  const dotsWrap = document.getElementById('testi-dots');
  const prevBtn  = document.getElementById('testi-prev');
  const nextBtn  = document.getElementById('testi-next');

  if (track) {
    const slides  = track.querySelectorAll('.testi-card');
    let current   = 0;
    let autoplay;

    // Build dots
    slides.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dotsWrap.querySelectorAll('.testi-dot').forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
    }

    prevBtn.addEventListener('click', () => { goTo(current - 1); resetAutoplay(); });
    nextBtn.addEventListener('click', () => { goTo(current + 1); resetAutoplay(); });

    function startAutoplay() {
      autoplay = setInterval(() => goTo(current + 1), 5000);
    }
    function resetAutoplay() {
      clearInterval(autoplay);
      startAutoplay();
    }
    startAutoplay();

    // Touch/swipe support
    let touchStartX = 0;
    track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; });
    track.addEventListener('touchend',   e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) { diff > 0 ? goTo(current + 1) : goTo(current - 1); }
    });
  }

  /* ============================================================
     PRICING TOGGLE
  ============================================================ */
  const priceToggle = document.getElementById('price-toggle');
  const tlMensual   = document.getElementById('tl-mensual');
  const tlAnual     = document.getElementById('tl-anual');
  let isAnnual      = false;

  if (priceToggle) {
    priceToggle.addEventListener('click', () => {
      isAnnual = !isAnnual;
      priceToggle.classList.toggle('on', isAnnual);
      tlMensual.classList.toggle('active', !isAnnual);
      tlAnual.classList.toggle('active',   isAnnual);

      document.querySelectorAll('.plan-price .amount').forEach(el => {
        const monthly = el.dataset.monthly;
        const annual  = el.dataset.annual;
        if (!monthly) return;
        el.textContent = isAnnual ? annual : monthly;
      });
    });
  }

  /* ============================================================
     FAQ ACCORDION
  ============================================================ */
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item   = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-a');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item').forEach(fi => {
        fi.classList.remove('open');
        fi.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        fi.querySelector('.faq-a').classList.remove('open');
      });

      // Toggle current
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        answer.classList.add('open');
      }
    });
  });

  /* ============================================================
     CONTACT FORM
  ============================================================ */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;

      contactForm.querySelectorAll('[required]').forEach(field => {
        field.classList.remove('error');
        if (!field.value.trim()) {
          field.classList.add('error');
          valid = false;
        }
      });

      const emailField = contactForm.querySelector('#email');
      if (emailField && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailField.value)) {
        emailField.classList.add('error');
        valid = false;
      }

      if (!valid) {
        // Shake animation on invalid fields
        contactForm.querySelectorAll('.error').forEach(el => {
          el.style.animation = 'none';
          el.offsetHeight; // reflow
          el.style.animation = 'shake 0.4s ease';
        });
        return;
      }

      const submitBtn = contactForm.querySelector('.btn-submit');
      submitBtn.disabled     = true;
      submitBtn.innerHTML    = '<span>Enviando...</span><i class="ti ti-loader-2" style="animation:spin 1s linear infinite"></i>';

      setTimeout(() => {
        contactForm.reset();
        submitBtn.disabled  = false;
        submitBtn.innerHTML = '<span>Enviar solicitud</span><i class="ti ti-send"></i>';
        formSuccess.classList.add('visible');
        setTimeout(() => formSuccess.classList.remove('visible'), 6000);
      }, 1400);
    });

    contactForm.querySelectorAll('input, textarea').forEach(f => {
      f.addEventListener('input', () => f.classList.remove('error'));
    });
  }

  /* ============================================================
     NEWSLETTER FORM
  ============================================================ */
  const newsletterBtn = document.querySelector('.newsletter-form button');
  if (newsletterBtn) {
    newsletterBtn.addEventListener('click', () => {
      const input = document.querySelector('.newsletter-form input');
      if (input && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        newsletterBtn.innerHTML = '<i class="ti ti-check"></i>';
        newsletterBtn.style.background = '#22c55e';
        input.value = '';
        setTimeout(() => {
          newsletterBtn.innerHTML = '<i class="ti ti-arrow-right"></i>';
          newsletterBtn.style.background = '';
        }, 3000);
      } else if (input) {
        input.style.color = '#E25252';
        setTimeout(() => { input.style.color = ''; }, 1500);
      }
    });
  }

  /* ============================================================
     BACK TO TOP
  ============================================================ */
  const backTop = document.getElementById('back-top');
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('visible', window.scrollY > 500);
  });
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ============================================================
     LOGOS INFINITE SCROLL – pause on hover
  ============================================================ */
  const logoTrack = document.getElementById('logos-track');
  if (logoTrack) {
    logoTrack.addEventListener('mouseenter', () => logoTrack.style.animationPlayState = 'paused');
    logoTrack.addEventListener('mouseleave', () => logoTrack.style.animationPlayState = 'running');
  }

  /* ============================================================
     PARALLAX ORBS on mousemove
  ============================================================ */
  const orbs = document.querySelectorAll('.hero-gradient-orb');
  document.addEventListener('mousemove', e => {
    const xPct = (e.clientX / window.innerWidth  - 0.5) * 2;
    const yPct = (e.clientY / window.innerHeight - 0.5) * 2;
    orbs.forEach((orb, i) => {
      const factor = (i + 1) * 12;
      orb.style.transform = `translate(${xPct * factor}px, ${yPct * factor}px)`;
    });
  });

  /* ============================================================
     CSS KEYFRAMES (injected)
  ============================================================ */
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%,100%{transform:translateX(0)}
      20%{transform:translateX(-6px)}
      40%{transform:translateX(6px)}
      60%{transform:translateX(-4px)}
      80%{transform:translateX(4px)}
    }
    @keyframes spin {
      to{transform:rotate(360deg)}
    }
  `;
  document.head.appendChild(style);

});
