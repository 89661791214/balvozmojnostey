/* ============================================
   БАЛ ВОЗМОЖНОСТЕЙ — логика страницы
   ============================================ */

/* ===== ТЕМА ===== */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('themeIcon');
  if (icon) icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  try { localStorage.setItem('sv_theme', theme); } catch (e) {}
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(current === 'dark' ? 'light' : 'dark');
}

/* ===== TOAST ===== */
function toast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

/* ===== FAQ ===== */
function toggleFaq(btn) {
  const item = btn.parentElement;
  item.classList.toggle('open');
}

/* ===== ОБРАТНЫЙ ОТСЧЁТ =====
   Конец регистрации: 21 ноября 2026, 23:59 МСК.
*/
const REG_END_DATE = new Date('2026-11-21T23:59:59+03:00').getTime();

function pad(n) {
  return String(n).padStart(2, '0');
}

function tickCountdown() {
  const diff = REG_END_DATE - Date.now();
  const dEl = document.getElementById('cdDays');
  const hEl = document.getElementById('cdHours');
  const mEl = document.getElementById('cdMin');
  const sEl = document.getElementById('cdSec');
  if (!dEl || !hEl || !mEl || !sEl) return;

  if (diff <= 0) {
    dEl.textContent = '0';
    hEl.textContent = '0';
    mEl.textContent = '0';
    sEl.textContent = '0';
    return;
  }

  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);

  dEl.textContent = d;
  hEl.textContent = pad(h);
  mEl.textContent = pad(m);
  sEl.textContent = pad(s);
}

/* ===== ВИДЕО-КАРУСЕЛЬ =====
   Замените src / poster / title / description на свои.
*/
const BALL_VIDEOS = [
  {
    src: 'https://github.com/89661791214/balvozmojnostey/releases/download/v1.0.0/1_Znakomstvo_s_platformoy.mp4',
    poster: 'oblozhka_1.png',
    title: 'Время знакомиться c организаторами',
    description: 'Короткое видео о том, каким будет вечер: танцы, музыка и атмосфера и что такое СТАРТ ВОЗМОЖНОСТЕЙ'
  },
  {
    src: 'videos/bal-rehearsal.mp4',
    poster: 'oblozhka_2.png',
    title: 'Начинаем учиться танцевать',
    description: 'Первое вводное видео для самостоятельной подготовки к предстоящим репетициям в паре.'
  },
  {
    src: 'videos/bal-last-year.mp4',
    poster: 'videos/bal-last-year-poster.jpg',
    title: 'Как это было',
    description: 'Фрагменты прошлых встреч и отзывы участников.'
  }
];

let videoIndex = 0;

function renderVideoCarousel() {
  const track = document.getElementById('videoTrack');
  const dots  = document.getElementById('videoDots');
  const prev  = document.getElementById('videoPrev');
  const next  = document.getElementById('videoNext');
  if (!track) return;

  track.innerHTML = BALL_VIDEOS.map((v, i) => `
    <article class="video-card" data-index="${i}">
      <div class="video-frame">
        <video
          controls
          preload="metadata"
          playsinline
          ${v.poster ? `poster="${v.poster}"` : ''}
        >
          <source src="${v.src}" type="video/mp4">
          Ваш браузер не поддерживает видео.
        </video>
      </div>
      <div class="video-body">
        <h3 class="video-title">${v.title}</h3>
        <p class="video-desc">${v.description}</p>
      </div>
    </article>
  `).join('');

  if (dots) {
    dots.innerHTML = BALL_VIDEOS.map((_, i) =>
      `<button class="video-dot${i === 0 ? ' active' : ''}" data-index="${i}" aria-label="Видео ${i + 1}" type="button"></button>`
    ).join('');
    dots.querySelectorAll('.video-dot').forEach(btn => {
      btn.addEventListener('click', () => scrollToVideo(parseInt(btn.dataset.index, 10)));
    });
  }

  if (prev) prev.addEventListener('click', () => scrollToVideo(videoIndex - 1));
  if (next) next.addEventListener('click', () => scrollToVideo(videoIndex + 1));

  track.addEventListener('scroll', () => {
    const card = track.querySelector('.video-card');
    if (!card) return;
    const cardWidth = card.getBoundingClientRect().width + 22;
    videoIndex = Math.round(track.scrollLeft / cardWidth);
    updateVideoUI();
  }, { passive: true });

  updateVideoUI();
}

function scrollToVideo(index) {
  const track = document.getElementById('videoTrack');
  if (!track) return;
  const cards = track.querySelectorAll('.video-card');
  if (!cards.length) return;

  if (index < 0) index = 0;
  if (index > cards.length - 1) index = cards.length - 1;

  const card = cards[index];
  const cardWidth = card.getBoundingClientRect().width + 22;
  track.scrollTo({ left: cardWidth * index, behavior: 'smooth' });
  videoIndex = index;
  updateVideoUI();
}

function updateVideoUI() {
  const track = document.getElementById('videoTrack');
  const prev = document.getElementById('videoPrev');
  const next = document.getElementById('videoNext');
  const dots = document.querySelectorAll('.video-dot');
  if (!track) return;

  const cards = track.querySelectorAll('.video-card');
  if (prev) prev.disabled = videoIndex <= 0;
  if (next) next.disabled = videoIndex >= cards.length - 1;

  dots.forEach((d, i) => d.classList.toggle('active', i === videoIndex));
}

/* ===== ИНИЦИАЛИЗАЦИЯ ===== */
document.addEventListener('DOMContentLoaded', () => {
  const saved = document.documentElement.getAttribute('data-theme') || 'light';
  const icon = document.getElementById('themeIcon');
  if (icon) icon.className = saved === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';

  renderVideoCarousel();
  tickCountdown();
  setInterval(tickCountdown, 1000);
});
