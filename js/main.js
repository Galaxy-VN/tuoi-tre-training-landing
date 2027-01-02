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

// Consultation form: the submit button stays disabled until every required field
// is filled and valid. Submissions go to FormSubmit's AJAX endpoint so the browser
// never leaves the site for formsubmit.co; on success we open cam-nang.html
// (waiting page + auto brochure download).
const consultForm = document.getElementById('consult-form');
if (consultForm) {
  const submitButton = consultForm.querySelector('.form__submit');
  const status = document.getElementById('form-status');
  const submitLabel = submitButton.textContent;
  let sending = false;
  const isComplete = () => consultForm.checkValidity();
  const syncSubmitState = () => { submitButton.disabled = sending || !isComplete(); };
  const setStatus = (message, isError = false) => {
    status.textContent = message;
    status.hidden = !message;
    status.classList.toggle('form__status--error', isError);
  };
  consultForm.addEventListener('input', syncSubmitState);
  consultForm.addEventListener('change', syncSubmitState);
  syncSubmitState();

  consultForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending || !isComplete()) {
      consultForm.reportValidity();
      return;
    }
    sending = true;
    submitButton.textContent = 'Đang gửi yêu cầu...';
    setStatus('');
    syncSubmitState();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch('https://formsubmit.co/ajax/Tuoitretraining6724@gmail.com', {
        method: 'POST',
        body: new FormData(consultForm),
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === 'false' || result.success === false) {
        throw new Error(result.message || `HTTP ${response.status}`);
      }
      location.href = 'cam-nang.html';
      return;
    } catch (error) {
      setStatus('Không thể gửi yêu cầu. Vui lòng thử lại hoặc email Tuoitretraining6724@gmail.com.', true);
    } finally {
      clearTimeout(timeout);
      sending = false;
      submitButton.textContent = submitLabel;
      syncSubmitState();
    }
  });
}

// Legacy redirect target from earlier FormSubmit config.
if (new URLSearchParams(location.search).has('sent')) {
  location.replace('cam-nang.html');
}
