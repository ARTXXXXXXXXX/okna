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

let autoSlide = setInterval(function() { setSlide(slideIdx === 0 ? 1 : 0); }, 5000);
const sliderBox = document.getElementById('sliderBox');
sliderBox.addEventListener('mouseenter', function() { clearInterval(autoSlide); });
sliderBox.addEventListener('mouseleave', function() {
  autoSlide = setInterval(function() { setSlide(slideIdx === 0 ? 1 : 0); }, 5000);
});

function openLightbox() {
  updateLightboxImage(slideIdx);
  document.getElementById('lightbox').classList.add('open');
}
function updateLightboxImage(idx) {
  slideIdx = idx;
  const lbImg = document.getElementById('lightboxImg');
  lbImg.style.opacity = '0.4';
  setTimeout(function() {
    lbImg.src = slides[slideIdx];
    lbImg.style.opacity = '1';
  }, 140);
  document.getElementById('lbDayBtn').classList.toggle('active', slideIdx === 0);
  document.getElementById('lbNightBtn').classList.toggle('active', slideIdx === 1);
  setSlide(slideIdx);
}
function closeLightbox() { document.getElementById('lightbox').classList.remove('open'); }

/* Переключатель 3 точек экранов (1 - Виджеты, 2 - Apps, 3 - Папки) */
let pageIdx = 0;
const pageNames = ['1 • Виджеты', '2 • Apps', '3 • Папки'];
function cyclePageDots() {
  pageIdx = (pageIdx + 1) % 3;
  document.getElementById('pagePillLabel').textContent = pageNames[pageIdx];
  for (let i = 0; i < 3; i++) {
    document.getElementById('pDot' + i).classList.toggle('active', i === pageIdx);
  }
}

/* Открытие и закрытие окон приложений внутри iPhone */
function openApp(id) {
  closeAllApps();
  if (id === 'calModal') buildCalendarGrid();
  document.getElementById(id).classList.add('open');
}
function closeAllApps() {
  document.getElementById('clockModal').classList.remove('open');
  document.getElementById('calModal').classList.remove('open');
}

/* Секундомер внутри приложения Часы */
let swSec = 0;
let swInterval = null;
function startStopwatch() {
  if (swInterval) return;
  swInterval = setInterval(function() {
    swSec++;
    const m = Math.floor(swSec / 60).toString().padStart(2, '0');
    const s = (swSec % 60).toString().padStart(2, '0');
    document.getElementById('swDisplay').textContent = m + ':' + s;
  }, 1000);
}
function resetStopwatch() {
  clearInterval(swInterval);
  swInterval = null;
  swSec = 0;
  document.getElementById('swDisplay').textContent = '00:00';
}

/* Генератор сетки календаря на текущий месяц */
function buildCalendarGrid() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();
  const fullMonths = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  document.getElementById('calMonthHead').textContent = fullMonths[month] + ' ' + year;

  const grid = document.getElementById('calGrid');
  grid.innerHTML = '';
  const dows = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  for (let i = 0; i < 7; i++) {
    grid.innerHTML += '<div class="cal-dow">' + dows[i] + '</div>';
  }
  let firstDay = new Date(year, month, 1).getDay();
  firstDay = firstDay === 0 ? 6 : firstDay - 1;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    grid.innerHTML += '<div class="cal-cell empty"></div>';
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const cls = d === today ? 'cal-cell today' : 'cal-cell';
    grid.innerHTML += '<div class="' + cls + '">' + d + '</div>';
  }
}

/* Живое обновление всех часов, аналоговых стрелок, календаря и отсчёта */
function updateAllClocks() {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const s = now.getSeconds();

  const timeStr = h.toString().padStart(2, '0') + ':' + m.toString().padStart(2, '0');
  document.getElementById('liveClock').textContent = timeStr;
  document.getElementById('digitalBigClock').textContent = timeStr + ':' + s.toString().padStart(2, '0');

  /* Стрелки аналоговых часов */
  const secDeg = s * 6;
  const minDeg = m * 6 + s * 0.1;
  const hourDeg = (h % 12) * 30 + m * 0.5;
  document.getElementById('secHand').style.transform = 'rotate(' + secDeg + 'deg)';
  document.getElementById('minHand').style.transform = 'rotate(' + minDeg + 'deg)';
  document.getElementById('hourHand').style.transform = 'rotate(' + hourDeg + 'deg)';

  /* Дата и виджет календаря */
  const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  const fullDays = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
  const shortDays = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  document.getElementById('liveDate').textContent = now.getDate() + ' ' + months[now.getMonth()] + ', ' + shortDays[now.getDay()];
  document.getElementById('calWidgetWeekday').textContent = fullDays[now.getDay()];
  document.getElementById('calWidgetDay').textContent = now.getDate();
  document.getElementById('calWidgetSub').textContent = months[now.getMonth()] + ' ' + now.getFullYear();

  /* Отсчёт в Dynamic Island */
  const target = new Date(now);
  if (isDayMode) {
    target.setHours(20, 0, 0, 0);
    if (now >= target) target.setDate(target.getDate() + 1);
  } else {
    target.setHours(7, 0, 0, 0);
    if (now >= target) target.setDate(target.getDate() + 1);
  }
  const diffSec = Math.max(0, Math.floor((target - now) / 1000));
  const remH = Math.floor(diffSec / 3600).toString().padStart(2, '0');
  const remM = Math.floor((diffSec % 3600) / 60).toString().padStart(2, '0');
  const remS = (diffSec % 60).toString().padStart(2, '0');
  document.getElementById('islandTimer').textContent = remH + ':' + remM + ':' + remS;
}

initSky();
updateAllClocks();
setInterval(updateAllClocks, 1000);
