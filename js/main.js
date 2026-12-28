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

// Static site: validate the form with the browser, then show a confirmation.
// shortcut: no backend yet — wire this handler to the real CRM/API when available.
const consultForm = document.getElementById('consult-form');
const formStatus = document.getElementById('form-status');

consultForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.textContent = 'Cảm ơn bạn! Tuổi Trẻ Training sẽ liên hệ tư vấn trong 24 giờ làm việc.';
  formStatus.hidden = false;
  consultForm.reset();
});
