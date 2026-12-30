let isDayMode = true, slideIdx = 0, animationsEnabled = true, lbAutoTimer = null;
const slides = ['day.png', 'night.png'];

function buildRightCards() {
  const col = document.getElementById('rightColumn');
  if (!col) return;
  col.innerHTML =
    '<div class="glass-card tint-violet" id="cardFeatures"><button class="expand-card-btn" onclick="expandCard(this)">⤢</button>' +
    '<div class="split-header"><span class="sh-left">Фишки сайта</span><span class="sh-center">✨</span><span class="sh-right">Интерактивы</span></div>' +
    '<div class="card-slide active"><div class="scheme-box"><div class="scheme-pill"><span>● online</span><span>•••</span></div><span style="font-size:10.5px;">Схема №1: Капсула Dynamic Island</span></div>' +
    '<p class="card-text"><strong>№1. Капсула:</strong> статус online, живой таймер до смены суток и клик для переключения дня и ночи.</p></div>' +
    '<div class="card-slide"><div class="scheme-box"><div class="scheme-house">[ ДЕНЬ ] ⇄ [ НОЧЬ ]</div><span style="font-size:10.5px;">Схема №2: Обои двора</span></div>' +
    '<p class="card-text"><strong>№2. Обои:</strong> автосмена каждые 5 сек (07:00 / 20:00) и плавное перетекание при раскрытии на весь экран.</p></div>' +
    '<div class="card-mini-nav"><span class="c-dot active" onclick="setCardSlide(\'cardFeatures\', 0)"></span><span class="c-dot" onclick="setCardSlide(\'cardFeatures\', 1)"></span></div></div>' +

    '<div class="glass-card tint-amber" id="cardUpdates"><button class="expand-card-btn" onclick="expandCard(this)">⤢</button>' +
    '<div class="split-header"><span class="sh-left">Updates</span><span class="sh-center">🚀</span><span class="sh-right">v0.7</span></div>' +
    '<div class="gta-progress-wrap"><div class="gta-prog-top"><span>OKNA OS PORT PROGRESS</span><span>38%</span></div><div class="gta-bar-bg"><div class="gta-bar-fill"></div></div></div>' +
    '<div class="card-slide active"><div class="mini-subcards">' +
    '<div class="sub-card"><div class="sub-card-head"><span>Dynamic Island</span><span>5 обновлений</span></div><p>Неоновый маячок online, анимированные эмодзи, обратный отсчёт и раскрытие.</p></div>' +
    '<div class="sub-card"><div class="sub-card-head"><span>Рабочий стол</span><span>4 обновления</span></div><p>Плавные аналоговые часы, календарь на месяц, Док и компактный индикатор страниц.</p></div></div></div>' +
    '<div class="card-slide"><div class="mini-subcards">' +
    '<div class="sub-card"><div class="sub-card-head"><span>Корпус и Обои</span><span>6 обновлений</span></div><p>Титановый iPhone 17 с тенью, логотип OKNA в стиле Nokia и ночная тема карточек.</p></div></div></div>' +
    '<div class="card-mini-nav"><span class="c-dot active" onclick="setCardSlide(\'cardUpdates\', 0)"></span><span class="c-dot" onclick="setCardSlide(\'cardUpdates\', 1)"></span></div></div>' +

    '<div class="glass-card tint-rose" id="cardRoadmap"><button class="expand-card-btn" onclick="expandCard(this)">⤢</button>' +
    '<div class="split-header"><span class="sh-left">Roadmap</span><span class="sh-center">🗺️</span><span class="sh-right">Планы</span></div>' +
    '<div class="rm-tabs"><div class="rm-tab active" onclick="setRmTab(0)">Этап 1</div><div class="rm-tab" onclick="setRmTab(1)">Этап 2</div><div class="rm-tab" onclick="setRmTab(2)">Будущее</div></div>' +
    '<div class="rm-pane"><ul class="plan-list"><li>Встроить плеер iPod / Winamp для твоих MP3-треков</li><li>Добавить мини-рисовалку в стиле Paint с сохранением</li></ul></div>' +
    '<div class="rm-pane" style="display:none;"><ul class="plan-list"><li>Заполнить нижний стеклянный Док ярлыками</li><li>Добавить карточки с личными заметками об авторе</li></ul></div>' +
    '<div class="rm-pane" style="display:none;"><ul class="plan-list"><li>Собрать отдельный модуль общения в духе старой ICQ</li><li>Подключить собственный короткий домен</li></ul></div></div>';
}

function injectModals() {
  if (!document.getElementById('lightbox')) {
    const lb = document.createElement('div');
    lb.className = 'modal-overlay'; lb.id = 'lightbox'; lb.onclick = closeLightbox;
    lb.innerHTML = '<div class="lightbox-img-wrap" onclick="event.stopPropagation()"><img id="lightboxImg" src="day.png"></div><div class="lb-bar" onclick="event.stopPropagation()"><span>Автосмена: 4 сек</span><button class="lb-btn" id="lbDayBtn" onclick="manualLbSlide(0)">☀️ День</button><button class="lb-btn" id="lbNightBtn" onclick="manualLbSlide(1)">🌙 Ночь</button><button class="lb-btn" onclick="closeLightbox()">✕</button></div>';
    document.body.appendChild(lb);
  }
  if (!document.getElementById('cardModal')) {
    const cm = document.createElement('div');
    cm.className = 'modal-overlay'; cm.id = 'cardModal'; cm.onclick = closeCardModal;
    cm.innerHTML = '<div class="modal-box" onclick="event.stopPropagation()"><button class="modal-close-x" onclick="closeCardModal()">✕</button><div id="cardModalContent"></div></div>';
    document.body.appendChild(cm);
  }
}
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
  buildRightCards();
  injectModals();
  const hour = new Date().getHours();
  isDayMode = (hour >= 7 && hour < 20);
  applySky();
  buildCalendarGrid('calMiniGrid', 'calMiniTitle', true);
}

function toggleSkyManual() { isDayMode = !isDayMode; applySky(); }

function setSlide(idx) {
  slideIdx = idx;
  const img = document.getElementById('cardHouseImg');
  if (!img) return;
  if (animationsEnabled) {
    img.style.opacity = '0.3';
    setTimeout(function() { img.src = slides[slideIdx]; img.style.opacity = '1'; }, 160);
  } else { img.src = slides[slideIdx]; img.style.opacity = '1'; }
  document.getElementById('dot0').classList.toggle('active', slideIdx === 0);
  document.getElementById('dot1').classList.toggle('active', slideIdx === 1);
}

setInterval(function() { if (animationsEnabled) setSlide(slideIdx === 0 ? 1 : 0); }, 5000);

function openLightbox() {
  syncLightboxImg(slideIdx);
  document.getElementById('lightbox').classList.add('open');
  clearInterval(lbAutoTimer);
  lbAutoTimer = setInterval(function() { if (animationsEnabled) syncLightboxImg(slideIdx === 0 ? 1 : 0); }, 4000);
}
function manualLbSlide(idx) { clearInterval(lbAutoTimer); syncLightboxImg(idx); }
function syncLightboxImg(idx) {
  slideIdx = idx;
  const lbImg = document.getElementById('lightboxImg');
  lbImg.style.opacity = '0.2'; lbImg.style.transform = 'scale(1.04)';
  setTimeout(function() { lbImg.src = slides[slideIdx]; lbImg.style.opacity = '1'; lbImg.style.transform = 'scale(1)'; }, 240);
  document.getElementById('lbDayBtn').classList.toggle('active', slideIdx === 0);
  document.getElementById('lbNightBtn').classList.toggle('active', slideIdx === 1);
  setSlide(slideIdx);
}
function closeLightbox() { clearInterval(lbAutoTimer); document.getElementById('lightbox').classList.remove('open'); }
function expandCard(btn) {
  const card = btn.closest('.glass-card');
  const clone = card.cloneNode(true);
  const b = clone.querySelector('.expand-card-btn'); if (b) b.remove();
  clone.querySelectorAll('.card-slide').forEach(function(s) { s.style.display = 'block'; });
  const nav = clone.querySelector('.card-mini-nav'); if (nav) nav.remove();
  document.getElementById('cardModalContent').innerHTML = '';
  document.getElementById('cardModalContent').appendChild(clone);
  document.getElementById('cardModal').classList.add('open');
}
function closeCardModal() { document.getElementById('cardModal').classList.remove('open'); }

function setCardSlide(cardId, idx) {
  const card = document.getElementById(cardId);
  card.querySelectorAll('.card-slide').forEach(function(el, i) { el.classList.toggle('active', i === idx); });
  card.querySelectorAll('.c-dot').forEach(function(el, i) { el.classList.toggle('active', i === idx); });
}

function setRmTab(idx) {
  document.querySelectorAll('.rm-tab').forEach(function(t, i) { t.classList.toggle('active', i === idx); });
  document.querySelectorAll('.rm-pane').forEach(function(p, i) { p.style.display = (i === idx) ? 'block' : 'none'; });
}

function toggleAllAnimations() {
  animationsEnabled = !animationsEnabled;
  document.body.classList.toggle('no-animations', !animationsEnabled);
  document.getElementById('iosToggle').classList.toggle('off', !animationsEnabled);
  document.getElementById('devAnimLabel').textContent = animationsEnabled ? 'Анимации: ВКЛ' : 'Анимации: ВЫКЛ';
}

let pageIdx = 0;
function cyclePageDots() {
  pageIdx = (pageIdx + 1) % 3;
  for (let i = 0; i < 3; i++) {
    document.getElementById('pDot' + i).classList.toggle('active', i === pageIdx);
    document.getElementById('pWord' + i).classList.toggle('active', i === pageIdx);
  }
}

function openApp(id) {
  closeAllApps();
  if (id === 'calModal') buildCalendarGrid('calGrid', 'calMonthHead', false);
  document.getElementById(id).classList.add('open');
}
function closeAllApps() { document.getElementById('clockModal').classList.remove('open'); document.getElementById('calModal').classList.remove('open'); }

let swSec = 0, swInterval = null;
function startStopwatch() {
  if (swInterval) return;
  swInterval = setInterval(function() {
    swSec++;
    document.getElementById('swDisplay').textContent = Math.floor(swSec / 60).toString().padStart(2, '0') + ':' + (swSec % 60).toString().padStart(2, '0');
  }, 1000);
}
function resetStopwatch() { clearInterval(swInterval); swInterval = null; swSec = 0; document.getElementById('swDisplay').textContent = '00:00'; }

function buildCalendarGrid(gridId, headId, isMini) {
  const now = new Date();
  const year = now.getFullYear(), month = now.getMonth(), today = now.getDate();
  const fullMonths = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  document.getElementById(headId).textContent = fullMonths[month] + (isMini ? '' : ' ' + year);
  const grid = document.getElementById(gridId); grid.innerHTML = '';
  const dows = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  for (let i = 0; i < 7; i++) grid.innerHTML += '<div class="' + (isMini ? 'cw-dow' : 'cal-dow') + '">' + dows[i] + '</div>';
  let firstDay = new Date(year, month, 1).getDay(); firstDay = firstDay === 0 ? 6 : firstDay - 1;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  for (let i = 0; i < firstDay; i++) grid.innerHTML += '<div class="' + (isMini ? 'cw-day' : 'cal-cell empty') + '"></div>';
  for (let d = 1; d <= daysInMonth; d++) grid.innerHTML += '<div class="' + (isMini ? 'cw-day' : 'cal-cell') + (d === today ? ' today' : '') + '">' + d + '</div>';
}

function smoothClockLoop() {
  const now = new Date();
  const s = now.getSeconds() + (animationsEnabled ? now.getMilliseconds() / 1000 : 0);
  const m = now.getMinutes() + s / 60;
  const h = (now.getHours() % 12) + m / 60;
  document.getElementById('secHand').style.transform = 'rotate(' + (s * 6) + 'deg)';
  document.getElementById('minHand').style.transform = 'rotate(' + (m * 6) + 'deg)';
  document.getElementById('hourHand').style.transform = 'rotate(' + (h * 30) + 'deg)';
  requestAnimationFrame(smoothClockLoop);
}

function updateTextClocks() {
  const now = new Date();
  const h = now.getHours().toString().padStart(2, '0'), m = now.getMinutes().toString().padStart(2, '0'), s = now.getSeconds().toString().padStart(2, '0');
  document.getElementById('liveClock').textContent = h + ':' + m;
  document.getElementById('digitalBigClock').textContent = h + ':' + m + ':' + s;
  const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  const shortDays = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  document.getElementById('liveDate').textContent = now.getDate() + ' ' + months[now.getMonth()] + ', ' + shortDays[now.getDay()];
  const target = new Date(now); target.setHours(isDayMode ? 20 : 7, 0, 0, 0);
  if (now >= target) target.setDate(target.getDate() + 1);
  const diff = Math.max(0, Math.floor((target - now) / 1000));
  document.getElementById('islandTimer').textContent = Math.floor(diff / 3600).toString().padStart(2, '0') + ':' + Math.floor((diff % 3600) / 60).toString().padStart(2, '0') + ':' + (diff % 60).toString().padStart(2, '0');
}

initSky(); updateTextClocks(); setInterval(updateTextClocks, 1000); requestAnimationFrame(smoothClockLoop);
