let isDayMode = true;
let slideIdx = 0;
const slides = ['day.png', 'night.png'];

function applySky() {
  const imgFile = isDayMode ? 'day.png' : 'night.png';
  document.body.classList.toggle('night-theme', !isDayMode);
  document.getElementById('iphoneScreen').style.backgroundImage = "url('" + imgFile + "')";
  document.getElementById('siteBg').style.backgroundImage = "url('" + imgFile + "')";

  const emojiEl = document.getElementById('skyEmoji');
  emojiEl.textContent = isDayMode ? '👀' : '💤';
  emojiEl.className = 'emoji-anim ' + (isDayMode ? 'emoji-look' : 'emoji-sleep');

  document.getElementById('skyLabel').textContent = isDayMode ? 'День в Окнах' : 'Ночь в Окнах';
  setSlide(isDayMode ? 0 : 1);
  updateCountdown();
}

function initSky() {
  const hour = new Date().getHours();
  isDayMode = (hour >= 7 && hour < 20);
  applySky();
}

function toggleSkyManual() {
  isDayMode = !isDayMode;
  applySky();
}

function setSlide(idx) {
  slideIdx = idx;
  const img = document.getElementById('cardHouseImg');
  img.style.opacity = '0.35';
  setTimeout(function() {
    img.src = slides[slideIdx];
    img.style.opacity = '1';
  }, 150);
  document.getElementById('dot0').classList.toggle('active', slideIdx === 0);
  document.getElementById('dot1').classList.toggle('active', slideIdx === 1);
}

let autoSlide = setInterval(function() {
  setSlide(slideIdx === 0 ? 1 : 0);
}, 5000);

const sliderBox = document.getElementById('sliderBox');
sliderBox.addEventListener('mouseenter', function() { clearInterval(autoSlide); });
sliderBox.addEventListener('mouseleave', function() {
  autoSlide = setInterval(function() { setSlide(slideIdx === 0 ? 1 : 0); }, 5000);
});

/* Раскрытие картинки на весь экран и переключение День/Ночь внутри просмотра */
function openLightbox() {
  document.getElementById('lightboxImg').src = slides[slideIdx];
  document.getElementById('lightbox').classList.add('open');
}

function toggleLightboxSlide(event) {
  event.stopPropagation();
  const nextIdx = slideIdx === 0 ? 1 : 0;
  setSlide(nextIdx);
  const lbImg = document.getElementById('lightboxImg');
  lbImg.style.opacity = '0.3';
  lbImg.style.transform = 'scale(0.96)';
  setTimeout(function() {
    lbImg.src = slides[nextIdx];
    lbImg.style.opacity = '1';
    lbImg.style.transform = 'scale(1)';
  }, 160);
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

/* Живой обратный отсчёт до смены времени суток */
function updateCountdown() {
  const now = new Date();
  const target = new Date(now);
  if (isDayMode) {
    target.setHours(20, 0, 0, 0);
    if (now >= target) target.setDate(target.getDate() + 1);
  } else {
    target.setHours(7, 0, 0, 0);
    if (now >= target) target.setDate(target.getDate() + 1);
  }
  const diffSec = Math.max(0, Math.floor((target - now) / 1000));
  const h = Math.floor(diffSec / 3600).toString().padStart(2, '0');
  const m = Math.floor((diffSec % 3600) / 60).toString().padStart(2, '0');
  const s = (diffSec % 60).toString().padStart(2, '0');
  document.getElementById('islandTimer').textContent = h + ':' + m + ':' + s;
}

/* Часы и дата с месяцем справа */
function updateClockAndDate() {
  const now = new Date();
  document.getElementById('liveClock').textContent = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
  const days = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  document.getElementById('liveDate').textContent = now.getDate() + ' ' + months[now.getMonth()] + ', ' + days[now.getDay()];
  updateCountdown();
}

initSky();
updateClockAndDate();
setInterval(updateClockAndDate, 1000);

