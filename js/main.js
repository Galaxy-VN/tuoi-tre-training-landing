// Filter course cards by direction.
const filterButtons = document.querySelectorAll('[data-filter]');
const courseCards = document.querySelectorAll('.course-card[data-category]');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((b) => {
      const active = b === button;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    courseCards.forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

// Pre-fill the "interest" field from course / pricing links, then let the anchor scroll to #tu-van.
const interestInput = document.getElementById('f-interest');
document.querySelectorAll('[data-program]').forEach((link) => {
  link.addEventListener('click', () => {
    interestInput.value = link.dataset.program;
  });
});

// Mobile menu toggle.
const navToggle = document.querySelector('.nav__toggle');
const navMenu = document.getElementById('mobile-menu');

navToggle.addEventListener('click', () => {
  const open = navMenu.hidden;
  navMenu.hidden = !open;
  navToggle.setAttribute('aria-expanded', String(open));
});

navMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.hidden = true;
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Image slider: arrows, dots, swipe and autoplay (paused on hover/focus or when reduced motion is on).
document.querySelectorAll('[data-slider]').forEach((slider) => {
  const slides = [...slider.querySelectorAll('.slider__slide')];
  const dots = [...slider.querySelectorAll('.slider__dot')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let timer = null;

  const go = (next) => {
    index = (next + slides.length) % slides.length;
    slider.style.setProperty('--slide', index);
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === index);
      if (i === index) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  };

  const stop = () => {
    clearInterval(timer);
    timer = null;
  };
  const play = () => {
    stop();
    if (reducedMotion.matches) return;
    timer = setInterval(() => go(index + 1), 4500);
  };

  slider.querySelector('.slider__btn--prev').addEventListener('click', () => go(index - 1));
  slider.querySelector('.slider__btn--next').addEventListener('click', () => go(index + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => go(i)));

  let startX = null;
  slider.addEventListener('pointerdown', (e) => { startX = e.clientX; });
  slider.addEventListener('pointerup', (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  });

  slider.addEventListener('pointerenter', stop);
  slider.addEventListener('pointerleave', play);
  slider.addEventListener('focusin', stop);
  slider.addEventListener('focusout', play);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
  play();
});

// Consultation form: fields are only a required gate to unlock the brochure page;
// no data is sent anywhere. The submit button stays disabled until all fields are valid.
const consultForm = document.getElementById('consult-form');
if (consultForm) {
  const submitButton = consultForm.querySelector('.form__submit');
  const syncSubmitState = () => { submitButton.disabled = !consultForm.checkValidity(); };
  consultForm.addEventListener('input', syncSubmitState);
  consultForm.addEventListener('change', syncSubmitState);
  syncSubmitState();

  consultForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!consultForm.checkValidity()) {
      consultForm.reportValidity();
      return;
    }
    location.href = 'cam-nang.html';
  });
}

// Legacy redirect target from earlier FormSubmit config.
if (new URLSearchParams(location.search).has('sent')) {
  location.replace('cam-nang.html');
}
