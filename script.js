// script.js - fanmade Lolla Brasil
// funcionalidades: menu mobile, carrossel com autoplay/pause, tabs e ajustes de acessibilidade.

document.addEventListener('DOMContentLoaded', () => {

  // atualiza ano no footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ====== Mobile menu ====== */
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      menuToggle.classList.toggle('open');
    });
  }

  /* ====== Carousel ====== */
  const track = document.querySelector('.carousel-track');
  const items = document.querySelectorAll('.carousel-card');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');

  let index = 0;
  let autoTimer = null;
  const total = items.length || 1;

  function updateCarousel() {
    if (!track) return;
    track.style.transform = `translateX(-${index * 100}%)`;
    // update aria-hidden for slides
    items.forEach((it, i) => {
      it.setAttribute('aria-hidden', i !== index);
    });
  }

  function next() {
    index = (index + 1) % total;
    updateCarousel();
  }
  function prev() {
    index = (index - 1 + total) % total;
    updateCarousel();
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { next(); resetAuto(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prev(); resetAuto(); });

  function startAuto() {
    stopAuto();
    autoTimer = setInterval(next, 5000);
  }
  function stopAuto() {
    if (autoTimer) clearInterval(autoTimer);
  }
  function resetAuto() {
    stopAuto();
    startAuto();
  }

  if (track) {
    startAuto();
    track.addEventListener('mouseenter', stopAuto);
    track.addEventListener('mouseleave', startAuto);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { next(); resetAuto(); }
      if (e.key === 'ArrowLeft') { prev(); resetAuto(); }
    });
    // initialize aria-hidden
    updateCarousel();
  }

  /* ====== Tabs de programação ====== */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      this.classList.add('active');
      const id = this.dataset.day;
      const el = document.getElementById(id);
      if (el) el.classList.add('active');
    });
  });

  /* ====== Smooth anchor offset for fixed header ====== */
  const anchors = document.querySelectorAll('a[href^="#"]');
  anchors.forEach(a => {
    a.addEventListener('click', function(e){
      const hash = this.getAttribute('href');
      if (hash && hash.length > 1) {
        const target = document.querySelector(hash);
        if (target) {
          e.preventDefault();
          const headerOffset = document.querySelector('header').offsetHeight + 12;
          const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
          const offsetPosition = elementPosition - headerOffset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
          // close mobile menu if open
          if (navLinks.classList.contains('open')) {
            navLinks.classList.remove('open');
            menuToggle.classList.remove('open');
          }
        }
      }
    })
  });

});
