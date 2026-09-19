const gate = document.getElementById('gate');
const gateForm = document.getElementById('gateForm');
const gateDay = document.getElementById('gateDay');
const gateMonth = document.getElementById('gateMonth');
const gateError = document.getElementById('gateError');

gateForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const day = parseInt(gateDay.value, 10);
  const month = parseInt(gateMonth.value, 10);

  if (day === 20 && month === 9) {
    gate.classList.add('gate--unlocked');
  } else {
    gateError.classList.add('gate__error--visible');
    gateForm.classList.remove('gate__card--shake');
    void gateForm.offsetWidth;
    gateForm.classList.add('gate__card--shake');
  }
});

setTimeout(() => gateDay.focus(), 300);

const track = document.getElementById('track');
const panels = Array.from(track.children);
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('dots');

let current = 0;

panels.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goTo(i));
  dotsContainer.appendChild(dot);
});
const dots = Array.from(dotsContainer.children);

function updateUI() {
  dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === panels.length - 1;
}

function goTo(index) {
  current = Math.max(0, Math.min(panels.length - 1, index));
  panels[current].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
  updateUI();
}

prevBtn.addEventListener('click', () => goTo(current - 1));
nextBtn.addEventListener('click', () => goTo(current + 1));

document.addEventListener('keydown', (e) => {
  if (!gate.classList.contains('gate--unlocked')) return;
  if (e.key === 'ArrowRight') goTo(current + 1);
  if (e.key === 'ArrowLeft') goTo(current - 1);
});

let scrollTimeout;
track.addEventListener('scroll', () => {
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    const index = Math.round(track.scrollLeft / window.innerWidth);
    current = Math.max(0, Math.min(panels.length - 1, index));
    updateUI();
  }, 100);
});

updateUI();

const startDate = new Date(2025, 8, 20, 6, 0, 0);
const yearsEl = document.getElementById('counter-years');
const daysEl = document.getElementById('counter-days');
const hoursEl = document.getElementById('counter-hours');
const minutesEl = document.getElementById('counter-minutes');
const secondsEl = document.getElementById('counter-seconds');

function pad(n) {
  return String(n).padStart(2, '0');
}

function updateCounter() {
  const now = new Date();

  let years = now.getFullYear() - startDate.getFullYear();
  const anniversaryThisYear = new Date(startDate);
  anniversaryThisYear.setFullYear(startDate.getFullYear() + years);
  if (now < anniversaryThisYear) {
    years--;
  }

  const lastAnniversary = new Date(startDate);
  lastAnniversary.setFullYear(startDate.getFullYear() + years);

  const diff = Math.max(0, now.getTime() - lastAnniversary.getTime());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  yearsEl.textContent = Math.max(0, years);
  daysEl.textContent = days;
  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);
}

if (daysEl) {
  updateCounter();
  setInterval(updateCounter, 1000);
}
