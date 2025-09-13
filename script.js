// script.js
document.addEventListener('DOMContentLoaded', () => {
  /* ---------- Canvas background ---------- */
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Stars
  let stars = [];
  function createStars(count = 200) {
    stars = [];
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 0.5 + 0.1
      });
    }
  }
  createStars(200);

  function drawStars() {
    ctx.fillStyle = '#0b0b0b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let s of stars) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = Math.random() * 0.5 + 0.3;
      ctx.fill();
      s.y += s.speed;
      if (s.y > canvas.height) {
        s.y = 0;
        s.x = Math.random() * canvas.width;
      }
    }
    ctx.globalAlpha = 1;
  }

  // Particles (mouse trail)
  let particles = [];
  document.addEventListener('mousemove', (e) => {
    for (let i = 0; i < 3; i++) {
      particles.push({
        x: e.clientX,
        y: e.clientY,
        size: Math.random() * 6 + 2,
        alpha: 1,
        color: 'rgba(0,255,204,1)',
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4
      });
    }
  });

  function drawParticles() {
    // iterate backwards to allow safe removal
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 15;
      ctx.shadowColor = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.02;
      p.size *= 0.96;

      if (p.alpha <= 0.05 || p.size <= 0.5) {
        particles.splice(i, 1);
      }
    }
  }

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // remove hidden, add show to trigger CSS transitions
        entry.target.classList.remove('hidden');
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  // Apply 'hidden' to elements that should be revealed.
  // Exclude the hero (#home) to avoid flicker on page load.
  document.querySelectorAll('.section:not(.hero), .skill-card, .project-card').forEach((el) => {
    el.classList.add('hidden');
    revealOnScroll.observe(el);
  });

  /* ---------- Animation loop ---------- */
  function animate() {
    drawStars();
    drawParticles();
    requestAnimationFrame(animate);
  }
  animate();

  /* ---------- Contact form handling ---------- */
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const successMessage = document.getElementById('success-message');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.textContent = 'Sending...';
      const data = new FormData(form);

      try {
        const response = await fetch(form.action, {
          method: form.method || 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          status.textContent = '✅ Message sent successfully!';
          form.reset();
          if (successMessage) successMessage.style.display = 'block';
        } else {
          status.textContent = '❌ Oops! Something went wrong.';
        }
      } catch (err) {
        status.textContent = '⚠️ Network error. Please try again.';
        console.error(err);
      }
    });
  }

  /* ---------- Mobile menu toggle ---------- */
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }
});
