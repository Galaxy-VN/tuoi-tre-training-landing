// Brochure page: animate a short "preparing" progress, then auto-download the PDF.
const DURATION = 1800; // ms
const progress = document.getElementById('brochure-progress');
const bar = progress.querySelector('span');
const loading = document.getElementById('brochure-loading');
const ready = document.getElementById('brochure-ready');
const link = document.getElementById('brochure-link');
const desc = document.getElementById('brochure-desc');

const start = performance.now();

const finish = () => {
  bar.style.width = '100%';
  progress.setAttribute('aria-valuenow', '100');
  loading.hidden = true;
  ready.hidden = false;
  desc.textContent = 'Yêu cầu của bạn đã được ghi nhận. Brochure Trung tâm Đào tạo Báo Tuổi Trẻ đã sẵn sàng.';
  link.click();
};

const tick = (now) => {
  const pct = Math.min(100, ((now - start) / DURATION) * 100);
  bar.style.width = pct + '%';
  progress.setAttribute('aria-valuenow', String(Math.round(pct)));
  if (pct < 100) requestAnimationFrame(tick);
  else finish();
};

requestAnimationFrame(tick);
