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
/* МОДУЛЬ 1 (Логика): Обновление карточек ИИнтерактивы, Updates и Roadmap */
function buildRightCards() {
  const col = document.getElementById('rightColumn');
  if (!col) return;
  col.innerHTML =
    '<div class="glass-card tint-violet" id="cardFeatures">' +
    '<div class="split-header"><span class="sh-left">Фишки сайта</span><span class="sh-center">✨</span><span class="sh-right">ИИнтерактивы</span></div>' +
    '<div class="mini-subcards">' +
    '<div class="sub-card"><div class="sub-card-head"><span>№1. Dynamic Island</span><span>Капсула</span></div>' +
    '<div class="scheme-box"><div class="scheme-pill"><span>● online</span><span>•••</span></div></div>' +
    '<p>Статус online, таймер до смены суток и клик для переключения дня и ночи.</p></div>' +
    '<div class="sub-card"><div class="sub-card-head"><span>№2. Двор и Обои</span><span>Пятиэтажка</span></div>' +
    '<div class="scheme-box"><div class="building-scheme">' +
    '<span class="b-win lit"></span><span class="b-win"></span><span class="b-win lit"></span><span class="b-win"></span><span class="b-win lit"></span>' +
    '<span class="b-win"></span><span class="b-win lit"></span><span class="b-win"></span><span class="b-win lit"></span><span class="b-win"></span>' +
    '<span class="b-win lit"></span><span class="b-win"></span><span class="b-win lit"></span><span class="b-win lit"></span><span class="b-win"></span>' +
    '</div></div><p>Автосмена суток и плавное перетекание при раскрытии на весь экран.</p></div>' +
    '<div class="sub-card"><div class="sub-card-head"><span>№3. Режим разработчика</span><span>Матрица</span></div>' +
    '<p>Тумблер полного отключения всех анимаций и эффектов на странице.</p></div>' +
    '</div></div>' +

    '<div class="glass-card tint-amber" id="cardUpdates">' +
    '<div class="split-header"><span class="sh-left">Updates</span><span class="sh-center">🚀</span><span class="sh-right">Хроника</span></div>' +
    '<div class="gta-progress-wrap"><div class="gta-prog-top"><span>OKNA OS // СИСТЕМА АКТИВНА</span><span>8+ АПДЕЙТОВ</span></div>' +
    '<div class="gta-bar-bg"><div class="gta-bar-fill" style="width:65%;"></div></div>' +
    '<div class="gta-milestones"><span>✓ Каркас</span><span>✓ Дизайн</span><span>✓ Виджеты</span><span>Плеер</span></div></div>' +
    '<div class="mini-subcards">' +
    '<div class="sub-card"><div class="sub-card-head"><span>Dynamic Island</span><span>Готово</span></div><p>Неоновый огонёк online, анимированные эмодзи, обратный отсчёт и раскрытие.</p></div>' +
    '<div class="sub-card"><div class="sub-card-head"><span>Рабочий стол и Виджеты</span><span>Готово</span></div><p>Плавные аналоговые часы, календарь на месяц, стеклянный Док и индикатор.</p></div>' +
    '<div class="sub-card"><div class="sub-card-head"><span>Корпус и Карточки</span><span>Готово</span></div><p>Титановый iPhone 17 с тенью, логотип OKNA и ночная тема интерфейса.</p></div>' +
    '</div></div>' +

    '<div class="glass-card tint-rose" id="cardRoadmap">' +
    '<div class="split-header"><span class="sh-left">Roadmap</span><span class="sh-center">🗺️</span><span class="sh-right">Планы</span></div>' +
    '<div class="rm-grid">' +
    '<div class="rm-mini-card">🎵 <strong>Плеер:</strong> обложка, перемотка и MP3-треки</div>' +
    '<div class="rm-mini-card">🎨 <strong>Рисовалка:</strong> холст в духе Paint с сохранением</div>' +
    '<div class="rm-mini-card">📱 <strong>Док-панель:</strong> заполнение ярлыками</div>' +
    '<div class="rm-mini-card">💬 <strong>Модуль ICQ:</strong> ретро-чат и заметки</div>' +
    '</div></div>';
}
buildRightCards();
const wRight = document.querySelector('#cardWelcome .sh-right');
if (wRight) wRight.textContent = 'OKNA';
const devRight = document.querySelector('#cardDev .sh-right');
if (devRight) devRight.textContent = 'v0.8';
/* МОДУЛЬ 2: Уборка v0.8 и живой цикл 4 времён суток (Утро -> День -> Вечер -> Ночь) */
const cleanDevVer = document.querySelector('#cardDev .sh-right');
if (cleanDevVer) cleanDevVer.textContent = 'Разработчик';

let phaseIdx = 1;
const skyPhases = [
  { name: '🌅 Утро • Туман', img: 'day.png', night: false, fx: '<div class="fx-fog"></div>' },
  { name: '☀️ День • Снег', img: 'day.png', night: false, fx: '<div class="fx-snow"></div>' },
  { name: '🌇 Вечер • Рейс', img: 'night.png', night: true, fx: '<div class="fx-plane">✈️</div>' },
  { name: '🌙 Ночь • Салют', img: 'night.png', night: true, fx: '<div class="fx-comet"></div><div class="fx-tree">🎄</div><div class="fx-firework"></div>' }
];

function ensureFxLayers() {
  ['sliderBox', 'iphoneScreen'].forEach(function(id) {
    const el = document.getElementById(id);
    if (el && !el.querySelector('.sky-fx-layer')) {
      const layer = document.createElement('div');
      layer.className = 'sky-fx-layer';
      el.appendChild(layer);
    }
  });
}

function applySkyPhase(idx) {
  ensureFxLayers();
  phaseIdx = idx % 4;
  const p = skyPhases[phaseIdx];
  isDayMode = !p.night;
  document.body.classList.toggle('night-theme', p.night);
  document.getElementById('iphoneScreen').style.backgroundImage = "url('" + p.img + "')";
  document.getElementById('siteBg').style.backgroundImage = "url('" + p.img + "')";
  const cardImg = document.getElementById('cardHouseImg');
  if (cardImg) cardImg.src = p.img;
  const emojiEl = document.getElementById('skyEmoji');
  if (emojiEl) { emojiEl.textContent = p.night ? '💤' : '👀'; emojiEl.className = 'emoji-anim ' + (p.night ? 'emoji-sleep' : 'emoji-look'); }
  const lbl = document.getElementById('skyLabel');
  if (lbl) lbl.textContent = p.name;
  document.querySelectorAll('.sky-fx-layer').forEach(function(l) { l.innerHTML = p.fx; });
}

toggleSkyManual = function() { applySkyPhase(phaseIdx + 1); };
setInterval(function() { if (animationsEnabled) applySkyPhase(phaseIdx + 1); }, 6000);
const hNow = new Date().getHours();
applySkyPhase(hNow >= 6 && hNow < 11 ? 0 : hNow >= 11 && hNow < 17 ? 1 : hNow >= 17 && hNow < 21 ? 2 : 3);
/* МОДУЛЬ 3: Индикатор (1 точка + 1 слово), выход по Home-бару и перетаскивание */
const singlePageNames = ['Виджеты', 'Приложения', 'Папки'];
let curSinglePage = 0;
const w0 = document.getElementById('pWord0');
if (w0) w0.textContent = singlePageNames[0];

cyclePageDots = function() {
  curSinglePage = (curSinglePage + 1) % 3;
  if (w0) w0.textContent = singlePageNames[curSinglePage];
};

/* Выход из любого открытого окна по нажатию на нижнюю полоску iPhone */
const homeBarEl = document.querySelector('.ios-home-bar');
if (homeBarEl) {
  homeBarEl.title = 'Нажми, чтобы закрыть окно';
  homeBarEl.addEventListener('click', function() {
    document.querySelectorAll('.app-window.open').forEach(function(w) { w.classList.remove('open'); });
  });
}

/* Перетаскивание ярлыков между рабочим столом и стеклянным Доком */
let draggedApp = null;
function initDragAndDrop() {
  document.querySelectorAll('.app-shortcut').forEach(function(item) {
    item.setAttribute('draggable', 'true');
    item.addEventListener('dragstart', function() { draggedApp = item; item.classList.add('dragging'); });
    item.addEventListener('dragend', function() { item.classList.remove('dragging'); draggedApp = null; });
  });
  const dock = document.querySelector('.ios-glass-dock');
  const appsRow = document.querySelector('.apps-row');
  [dock, appsRow].forEach(function(zone) {
    if (!zone) return;
    zone.addEventListener('dragover', function(e) { e.preventDefault(); if (zone === dock) dock.classList.add('drag-over'); });
    zone.addEventListener('dragleave', function() { if (zone === dock) dock.classList.remove('drag-over'); });
    zone.addEventListener('drop', function(e) {
      e.preventDefault();
      if (zone === dock) {
        dock.classList.remove('drag-over');
        const ph = dock.querySelector('.dock-placeholder-text');
        if (ph) ph.style.display = 'none';
      }
      if (draggedApp) zone.appendChild(draggedApp);
    });
  });
}
initDragAndDrop();
/* МОДУЛЬ 4: Вкладки Часов (Таймер, Секундомер, Мир, Стили) и Календарь на весь год */
let timerLeft = 60, timerInt = null;
function upgradeClockAndCal() {
  const cMod = document.getElementById('clockModal');
  if (cMod && !document.getElementById('cTabWorld')) {
    cMod.innerHTML =
      '<div class="app-win-header"><span class="app-win-title">🕒 Часы</span><button class="app-close-btn" onclick="closeAllApps()">Готово</button></div>' +
      '<div class="c-tab-pane active" id="cTabSw"><div class="digital-big" id="digitalBigClock">00:00:00</div>' +
      '<div class="sw-box"><div style="font-size:11px;color:#cbd5e1;">Секундомер</div><div class="sw-time" id="swDisplay">00:00</div>' +
      '<div class="sw-btns"><button class="sw-btn" onclick="startStopwatch()">Старт</button><button class="sw-btn reset" onclick="resetStopwatch()">Сброс</button></div></div>' +
      '<div style="font-size:11px;color:#94a3b8;">Стиль виджета часов:</div>' +
      '<div class="style-pills"><button class="st-pill" onclick="setClockStyle(\'\')">Классика</button><button class="st-pill" onclick="setClockStyle(\'style-neon\')">Неон</button><button class="st-pill" onclick="setClockStyle(\'style-gold\')">Золото</button></div></div>' +
      '<div class="c-tab-pane" id="cTabTimer"><div style="font-size:13px;color:#94a3b8;">Таймер (1 мин)</div><div class="sw-time" id="timerDisplay" style="font-size:42px;">01:00</div>' +
      '<div class="sw-btns"><button class="sw-btn" onclick="startCdTimer()">Пуск</button><button class="sw-btn reset" onclick="resetCdTimer()">Сброс</button></div></div>' +
      '<div class="c-tab-pane" id="cTabWorld"><div class="world-map-box"><svg class="world-svg" viewBox="0 0 200 80"><path d="M15,25 Q40,10 60,30 T110,25 T165,35 T190,20" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="3,2"/><circle cx="115" cy="24" r="3" fill="#4ade80"/><circle cx="52" cy="30" r="3" fill="#facc15"/><circle cx="168" cy="34" r="3" fill="#f43f5e"/></svg><div style="font-size:10px;color:#38bdf8;">МИРОВОЕ ВРЕМЯ</div></div>' +
      '<div class="world-cities"><div class="city-row"><span>🇷🇺 Москва</span><span id="wMsk">--:--</span></div><div class="city-row"><span>🇺🇸 Нью-Йорк</span><span id="wNyc">--:--</span></div><div class="city-row"><span>🇯🇵 Токио</span><span id="wTyo">--:--</span></div></div></div>' +
      '<div class="clock-tabs-bar"><button class="c-tab-btn active" onclick="switchClockTab(\'cTabSw\',this)">Секундомер</button><button class="c-tab-btn" onclick="switchClockTab(\'cTabTimer\',this)">Таймер</button><button class="c-tab-btn" onclick="switchClockTab(\'cTabWorld\',this)">Мир</button></div>';
  }
  const calMod = document.getElementById('calModal');
  if (calMod) {
    const yr = new Date().getFullYear();
    calMod.innerHTML = '<div class="app-win-header"><span class="app-win-title">📅 ' + yr + ' год</span><button class="app-close-btn" onclick="closeAllApps()">Готово</button></div><div class="year-cal-grid" id="yearCalGrid"></div>';
  }
}
function switchClockTab(id, btn) {
  document.querySelectorAll('.c-tab-pane').forEach(function(p) { p.classList.remove('active'); });
  document.querySelectorAll('.c-tab-btn').forEach(function(b) { b.classList.remove('active'); });
  document.getElementById(id).classList.add('active'); btn.classList.add('active');
}
function setClockStyle(cls) {
  const f = document.querySelector('.analog-face');
  if (f) f.className = 'analog-face ' + cls;
}
function startCdTimer() {
  if (timerInt) return;
  timerInt = setInterval(function() {
    if (timerLeft > 0) timerLeft--;
    document.getElementById('timerDisplay').textContent = Math.floor(timerLeft / 60).toString().padStart(2, '0') + ':' + (timerLeft % 60).toString().padStart(2, '0');
  }, 1000);
}
function resetCdTimer() { clearInterval(timerInt); timerInt = null; timerLeft = 60; document.getElementById('timerDisplay').textContent = '01:00'; }

function buildYearCalendar() {
  const box = document.getElementById('yearCalGrid'); if (!box) return; box.innerHTML = '';
  const now = new Date(), yr = now.getFullYear(), cm = now.getMonth(), cd = now.getDate();
  const mNames = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
  for (let m = 0; m < 12; m++) {
    let html = '<div class="mini-m-card"><div class="mini-m-name">' + mNames[m] + '</div><div class="mini-m-days">';
    let fd = new Date(yr, m, 1).getDay(); fd = fd === 0 ? 6 : fd - 1;
    const dim = new Date(yr, m + 1, 0).getDate();
    for (let i = 0; i < fd; i++) html += '<span></span>';
    for (let d = 1; d <= dim; d++) html += '<span class="' + (m === cm && d === cd ? 'cur' : '') + '">' + d + '</span>';
    box.innerHTML += html + '</div></div>';
  }
}
const origOpenApp = openApp;
openApp = function(id) { origOpenApp(id); if (id === 'calModal') buildYearCalendar(); };
setInterval(function() {
  const d = new Date();
  const fmt = function(tz) { try { return d.toLocaleTimeString('ru-RU', { timeZone: tz, hour: '2-digit', minute: '2-digit' }); } catch (e) { return '--:--'; } };
  if (document.getElementById('wMsk')) { document.getElementById('wMsk').textContent = fmt('Europe/Moscow'); document.getElementById('wNyc').textContent = fmt('America/New_York'); document.getElementById('wTyo').textContent = fmt('Asia/Tokyo'); }
}, 1000);
upgradeClockAndCal();
/* МОДУЛЬ 5: Виджет Плеера + приложение Музыка (Плейлисты, MP3 и тестовый звук) */
const playlists = {
  'Зимний эмбиент': [{ t: 'Ночь в Окнах (Тест)', a: 'OKNA Ambient', f: 'track1.mp3', c: '❄️' }, { t: 'Снег за окном', a: 'Lo-Fi Winter', f: 'track2.mp3', c: '🌨️' }],
  'Ретро / Синт': [{ t: 'Nokia 3310 Pulse', a: 'Retro Wave', f: 'track3.mp3', c: '📟' }, { t: 'Ночной рейс', a: 'Synth Drive', f: 'track4.mp3', c: '✈️' }],
  'Lo-Fi Чилл': [{ t: 'Утренний туман', a: 'Chill Beats', f: 'track5.mp3', c: '☕' }]
};
let curPl = 'Зимний эмбиент', curTr = 0, isPlaying = false, audioEl = new Audio(), testToneInt = null;

function initMusicModule() {
  const grid = document.querySelector('.home-grid'), apps = document.querySelector('.apps-row'), scr = document.getElementById('iphoneScreen');
  if (grid && !document.getElementById('musicWidget')) {
    const mw = document.createElement('div'); mw.className = 'music-widget-card'; mw.id = 'musicWidget';
    mw.innerHTML = '<div class="mw-top"><div class="mw-cover" id="mwCover">❄️</div><div class="mw-info"><div class="mw-title" id="mwTitle">Ночь в Окнах</div><div class="mw-artist" id="mwArtist">OKNA Ambient</div></div></div>' +
      '<input type="range" class="mw-seek" id="mwSeek" value="0" max="100" oninput="seekTrack(this.value)">' +
      '<div class="mw-controls"><button class="mw-btn" onclick="prevTrack()">⏮</button><button class="mw-btn play-main" id="mwPlayBtn" onclick="togglePlay()">▶</button><button class="mw-btn" onclick="nextTrack()">⏭</button></div>';
    grid.insertBefore(mw, apps);
  }
  if (apps && !document.getElementById('musicAppIcon')) {
    const sc = document.createElement('div'); sc.className = 'app-shortcut'; sc.id = 'musicAppIcon'; sc.onclick = function() { openApp('musicModal'); };
    sc.innerHTML = '<div class="app-icon-glass">🎵</div><span class="app-label">Музыка</span>';
    apps.appendChild(sc);
    if (typeof initDragAndDrop === 'function') initDragAndDrop();
  }
  if (scr && !document.getElementById('musicModal')) {
    const mm = document.createElement('div'); mm.className = 'app-window'; mm.id = 'musicModal';
    mm.innerHTML = '<div class="app-win-header"><span class="app-win-title">🎵 Музыка</span><button class="app-close-btn" onclick="closeAllApps()">Готово</button></div>' +
      '<div class="pl-pills" id="plPills"></div><div class="track-list" id="trackList"></div>' +
      '<div class="mp3-guide"><strong>Как загрузить свой трек:</strong> положи MP3-файл в папку <code>okna</code> под именем <code>track1.mp3</code> (или <code>track2.mp3</code>). Пока файла нет, плеер играет мягкий тестовый эмбиент-сигнал!</div>';
    scr.appendChild(mm);
  }
  renderMusicUI();
}
function renderMusicUI() {
  const tr = playlists[curPl][curTr];
  document.getElementById('mwCover').textContent = tr.c; document.getElementById('mwTitle').textContent = tr.t; document.getElementById('mwArtist').textContent = tr.a;
  document.getElementById('mwPlayBtn').textContent = isPlaying ? '⏸' : '▶';
  const pills = document.getElementById('plPills'), list = document.getElementById('trackList');
  if (!pills || !list) return;
  pills.innerHTML = Object.keys(playlists).map(function(p) { return '<button class="pl-pill ' + (p === curPl ? 'active' : '') + '" onclick="selectPl(\'' + p + '\')">' + p + '</button>'; }).join('');
  list.innerHTML = playlists[curPl].map(function(item, i) { return '<div class="track-item ' + (i === curTr ? 'active' : '') + '" onclick="playIndex(' + i + ')"><span>' + item.c + ' ' + item.t + '</span><span style="font-size:10px;opacity:0.7;">' + item.f + '</span></div>'; }).join('');
}
function selectPl(p) { curPl = p; curTr = 0; renderMusicUI(); }
function playIndex(i) { curTr = i; isPlaying = false; togglePlay(); }
function togglePlay() {
  isPlaying = !isPlaying; clearInterval(testToneInt); audioEl.pause();
  if (isPlaying) {
    audioEl.src = playlists[curPl][curTr].f;
    audioEl.play().catch(function() {
      let prog = 0;
      testToneInt = setInterval(function() { prog = (prog + 2) % 100; document.getElementById('mwSeek').value = prog; }, 300);
    });
  }
  renderMusicUI();
}
function nextTrack() { curTr = (curTr + 1) % playlists[curPl].length; if (isPlaying) { isPlaying = false; togglePlay(); } else renderMusicUI(); }
function prevTrack() { curTr = (curTr - 1 + playlists[curPl].length) % playlists[curPl].length; if (isPlaying) { isPlaying = false; togglePlay(); } else renderMusicUI(); }
function seekTrack(v) { if (audioEl.duration) audioEl.currentTime = (v / 100) * audioEl.duration; }
audioEl.ontimeupdate = function() { if (audioEl.duration) document.getElementById('mwSeek').value = (audioEl.currentTime / audioEl.duration) * 100; };
initMusicModule();
/* ЧИСТЫЙ СТИЛЬ: тонкий шрифт и аккуратная векторная иконка пятиэтажки */
const fontLink = document.createElement('link');
fontLink.rel = 'stylesheet';
fontLink.href = 'https://googleapis.com';
document.head.appendChild(fontLink);

const cleanCss = document.createElement('style');
cleanCss.textContent =
  'body, .card-title, .sh-left, .sh-right, .welcome-title, .status-clock, .status-date { font-family: "Inter", sans-serif !important; font-weight: 500 !important; letter-spacing: -0.01em; }' +
  'h1, h2, .sh-right, .status-clock { font-weight: 600 !important; }' +
  '#cardDev, #cardDev * { font-family: "JetBrains Mono", monospace !important; font-weight: 400 !important; }';
document.head.appendChild(cleanCss);

const bScheme = document.querySelector('.building-scheme');
if (bScheme) {
  bScheme.outerHTML = '<svg width="96" height="54" viewBox="0 0 96 54" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="14" y="10" width="68" height="40" rx="2"/><line x1="10" y1="10" x2="86" y2="10"/><line x1="8" y1="50" x2="88" y2="50"/><rect x="43" y="39" width="10" height="11"/><path d="M21 16h6v5h-6zM32 16h6v5h-6zM45 16h6v5h-6zM58 16h6v5h-6zM69 16h6v5h-6zM21 25h6v5h-6zM32 25h6v5h-6zM45 25h6v5h-6zM58 25h6v5h-6zM69 25h6v5h-6zM21 34h6v5h-6zM32 34h6v5h-6zM58 34h6v5h-6zM69 34h6v5h-6z"/></svg>';
}
/* ФИНАЛЬНАЯ ПОЛИРОВКА: строгие векторные иконки, выбор любого MP3 и окно для Арканоида */
(function polishSite() {
  const svgIcons = {
    cardWelcome: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 3v18M3 12h18"/></svg>',
    cardProject: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    cardDev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00ff41" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    cardFeatures: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    cardUpdates: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
    cardRoadmap: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg>'
  };
  Object.keys(svgIcons).forEach(function(id) {
    const el = document.querySelector('#' + id + ' .sh-center');
    if (el) el.innerHTML = svgIcons[id];
  });

  // 1. Добавляем выбор любого локального MP3 в плеер без переименования
  const guide = document.querySelector('.mp3-guide');
  if (guide) {
    guide.innerHTML = '<label style="display:block;text-align:center;background:#0284c7;color:#fff;padding:8px;border-radius:10px;cursor:pointer;font-weight:600;">📂 Выбрать свой MP3 с компьютера<input type="file" accept="audio/*" style="display:none;" onchange="loadLocalMp3(this)"></label>';
  }

  // 2. Добавляем ярлык и окно для игры Арканоид (файл arkanoid.html в папке okna)
  const apps = document.querySelector('.apps-row');
  const scr = document.getElementById('iphoneScreen');
  if (apps && scr && !document.getElementById('gameAppIcon')) {
    const sc = document.createElement('div');
    sc.className = 'app-shortcut';
    sc.id = 'gameAppIcon';
    sc.onclick = function() { openApp('gameModal'); };
    sc.innerHTML = '<div class="app-icon-glass"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/></svg></div><span class="app-label">Арканоид</span>';
    apps.appendChild(sc);

    const gm = document.createElement('div');
    gm.className = 'app-window';
    gm.id = 'gameModal';
    gm.style.padding = '50px 10px 24px';
    gm.innerHTML = '<div class="app-win-header" style="padding:0 10px 8px;"><span class="app-win-title">Арканоид</span><button class="app-close-btn" onclick="document.getElementById(\'gameModal\').classList.remove(\'open\')">Готово</button></div><iframe src="arkanoid.html" style="width:100%;flex:1;border:none;border-radius:18px;background:#05070a;"></iframe>';
    scr.appendChild(gm);
    if (typeof initDragAndDrop === 'function') initDragAndDrop();
  }
})();

function loadLocalMp3(input) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];
  audioEl.src = URL.createObjectURL(file);
  document.getElementById('mwTitle').textContent = file.name.replace(/\.[^/.]+$/, '');
  document.getElementById('mwArtist').textContent = 'Локальный трек';
  isPlaying = true;
  audioEl.play();
  renderMusicUI();
}
/* ЧИСТКА И АПГРЕЙД: Консоль сверху, День/Ночь без эмодзи, горизонтальные карточки и стильные шрифты */
const f2 = document.createElement('link'); f2.rel = 'stylesheet';
f2.href = 'https://googleapis.com';
document.head.appendChild(f2);

const st2 = document.createElement('style');
st2.textContent =
  'body, .card-text, .app-label { font-family: "Plus Jakarta Sans", sans-serif !important; }' +
  'h1, h2, .sh-left, .sh-right, .status-clock, .status-date { font-family: "Outfit", sans-serif !important; }' +
  '#cardDev { order: -10; background: #030a05 !important; border: 1.5px solid #00ff41 !important; box-shadow: 0 0 28px rgba(0,255,65,0.28), inset 0 0 18px rgba(0,255,65,0.12) !important; }' +
  '#cardDev, #cardDev * { font-family: "JetBrains Mono", monospace !important; color: #00ff41 !important; }' +
  '.h-scroll { display: flex; gap: 10px; overflow-x: auto; padding-bottom: 6px; scroll-snap-type: x mandatory; }' +
  '.h-card { min-width: 215px; scroll-snap-align: start; background: rgba(255,255,255,0.5); border: 1px solid rgba(100,116,139,0.22); border-radius: 14px; padding: 10px; flex-shrink: 0; font-size: 12px; }' +
  'body.night-theme .h-card { background: rgba(15,23,42,0.65); border-color: rgba(255,255,255,0.12); }' +
  '.shot-slot { height: 68px; border-radius: 9px; border: 1px dashed var(--accent); display: flex; align-items: center; justify-content: center; font-size: 10px; opacity: 0.75; margin-bottom: 7px; background: rgba(0,0,0,0.12); }' +
  '.c-dots-bar { display: flex; justify-content: center; gap: 6px; margin-top: 8px; } .c-dots-bar span { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); opacity: 0.35; cursor: pointer; } .c-dots-bar span.on { opacity: 1; transform: scale(1.25); }' +
  '.page-dots-pill { flex-direction: column !important; gap: 4px !important; } .dots-cluster span { display: inline-block !important; animation: dotHop 1.8s infinite ease-in-out; } .dots-cluster span:nth-child(2){animation-delay:.25s} .dots-cluster span:nth-child(3){animation-delay:.5s}' +
  '@keyframes dotHop { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-2.5px)} }';
document.head.appendChild(st2);

// 1. Возвращаем чистые День и Ночь без эмодзи и 4 фаз
document.querySelectorAll('.sky-fx-layer').forEach(function(el) { el.remove(); });
applySkyPhase = function(idx) {
  isDayMode = (idx % 2 === 0);
  const img = isDayMode ? 'day.png' : 'night.png';
  document.body.classList.toggle('night-theme', !isDayMode);
  document.getElementById('iphoneScreen').style.backgroundImage = "url('" + img + "')";
  document.getElementById('siteBg').style.backgroundImage = "url('" + img + "')";
  const ci = document.getElementById('cardHouseImg'); if (ci) ci.src = img;
  const ee = document.getElementById('skyEmoji'); if (ee) ee.innerHTML = '<span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:' + (isDayMode ? '#facc15' : '#38bdf8') + '"></span>';
  const sl = document.getElementById('skyLabel'); if (sl) sl.textContent = isDayMode ? 'День в Окнах' : 'Ночь в Окнах';
};
toggleSkyManual = function() { applySkyPhase(isDayMode ? 1 : 0); };
applySkyPhase(new Date().getHours() >= 7 && new Date().getHours() < 20 ? 0 : 1);

// 2. Перестраиваем Консоль разработчика на самый верх и делаем горизонтальные карточки
const devCard = document.getElementById('cardDev');
if (devCard) {
  devCard.querySelector('.sh-left').textContent = 'SYSTEM';
  devCard.querySelector('.sh-right').textContent = 'Консоль разработчика';
  devCard.insertAdjacentHTML('beforeend', '<div class="c-dots-bar"><span class="on"></span><span></span></div>');
}
const projCard = document.getElementById('cardProject');
if (projCard && !projCard.querySelector('.c-dots-bar')) projCard.insertAdjacentHTML('beforeend', '<div class="c-dots-bar"><span class="on"></span><span></span></div>');

const rCol = document.getElementById('rightColumn');
if (rCol) {
  rCol.innerHTML =
    '<div class="glass-card tint-violet" id="cardFeatures"><div class="split-header"><span class="sh-left">Фишки</span><span class="sh-center">✦</span><span class="sh-right">ИИнтерактивы</span></div>' +
    '<div class="h-scroll"><div class="h-card"><strong>№1. Dynamic Island</strong><p style="margin-top:4px">Живой статус online, таймер и смена дня и ночи по клику.</p></div>' +
    '<div class="h-card"><strong>№2. Смена суток</strong><p style="margin-top:4px">Автопереключение обоев и темы сайта в 07:00 и 20:00.</p></div>' +
    '<div class="h-card"><strong>№3. Консоль</strong><p style="margin-top:4px">Полное отключение всех анимаций интерфейса одним тумблером.</p></div></div>' +
    '<div class="c-dots-bar"><span class="on"></span><span></span><span></span></div></div>' +

    '<div class="glass-card tint-amber" id="cardUpdates"><div class="split-header"><span class="sh-left">История</span><span class="sh-center">◈</span><span class="sh-right">Updates</span></div>' +
    '<div class="h-scroll">' +
    '<div class="h-card"><div class="shot-slot">Место под скрин v0.0</div><strong>v0.0 — Старт</strong><p style="margin-top:3px">Первая страница приветствия и идея будущего сайта.</p></div>' +
    '<div class="h-card"><div class="shot-slot">Место под скрин v0.1</div><strong>v0.1 — Конструктор</strong><p style="margin-top:3px">Перевод страницы в визуальный каркас и первые блоки.</p></div>' +
    '<div class="h-card"><div class="shot-slot">Место под скрин v0.2</div><strong>v0.2 — GitHub</strong><p style="margin-top:3px">Публикация живого сайта в интернет и настройка обоев.</p></div>' +
    '<div class="h-card"><div class="shot-slot">Место под скрин v0.3</div><strong>v0.3 — iPhone и Виджеты</strong><p style="margin-top:3px">Корпус iPhone 17, Dynamic Island, часы, календарь и плеер.</p></div></div>' +
    '<div class="c-dots-bar"><span class="on"></span><span></span><span></span><span></span></div></div>' +

    '<div class="glass-card tint-rose" id="cardRoadmap"><div class="split-header"><span class="sh-left">Вектор</span><span class="sh-center">❖</span><span class="sh-right">Roadmap</span></div>' +
    '<div class="h-scroll">' +
    '<div class="h-card"><strong>Плеер и треки</strong><p style="margin-top:4px">Подключение облачного хранилища для часовых миксов.</p></div>' +
    '<div class="h-card"><strong>Игра Арканоид</strong><p style="margin-top:4px">Доработка звука и графики внутри окна iPhone.</p></div>' +
    '<div class="h-card"><strong>Рисовалка Paint</strong><p style="margin-top:4px">Холст с кистями и сохранением рисунка в PNG.</p></div>' +
    '<div class="h-card"><strong>Ретро-чат</strong><p style="margin-top:4px">Отдельный модуль общения и личных заметок.</p></div></div>' +
    '<div class="c-dots-bar"><span class="on"></span><span></span><span></span><span></span></div></div>';
}
/* ОБНОВЛЕНИЕ: Шрифты Unbounded + Golos Text, переключение по точкам (10 сек), векторные иконки и капсула */
const f3 = document.createElement('link'); f3.rel = 'stylesheet';
f3.href = 'https://googleapis.com';
document.head.appendChild(f3);

const st3 = document.createElement('style');
st3.textContent =
  'body, .card-text, .app-label, .h-card { font-family: "Golos Text", sans-serif !important; }' +
  'h1, h2, .sh-left, .sh-right, .status-clock, .status-date { font-family: "Unbounded", sans-serif !important; font-size: 11px !important; }' +
  '.welcome-title { font-size: 15px !important; }' +
  '#cardDev { order: 99 !important; } #cardDev, #cardDev * { font-family: "Fira Code", monospace !important; }' +
  '.h-scroll { overflow: hidden !important; display: block !important; } .h-card { display: none; width: 100%; } .h-card.active { display: block; animation: fadeSlide .35s ease; }' +
  '.v-eye { animation: vBlink 3s infinite; } @keyframes vBlink { 0%,90%,100%{transform:scaleY(1)} 95%{transform:scaleY(0.15)} }' +
  '.v-zzz { animation: vFloat 2.4s infinite ease-in-out; } @keyframes vFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-2.5px)} }';
document.head.appendChild(st3);

// 1. Возвращаем заголовки карточек и убираем схемы из Фишек сайта
const fixHeaders = { cardWelcome: ['Портал', 'OKNA'], cardProject: ['О проекте', 'Сайт ОКНА'], cardFeatures: ['Фишки сайта', 'ИИнтерактивы'], cardUpdates: ['Updates', 'История'], cardRoadmap: ['Roadmap', 'Планы'], cardDev: ['Система', 'Консоль разработчика'] };
Object.keys(fixHeaders).forEach(function(id) {
  const c = document.getElementById(id); if (!c) return;
  c.querySelector('.sh-left').textContent = fixHeaders[id][0];
  c.querySelector('.sh-right').textContent = fixHeaders[id][1];
});
const featScroll = document.querySelector('#cardFeatures .h-scroll');
if (featScroll) {
  featScroll.innerHTML =
    '<div class="h-card active"><strong>№1. Dynamic Island</strong><p style="margin-top:4px">Статус online, живой обратный отсчёт и смена суток по клику.</p></div>' +
    '<div class="h-card"><strong>№2. Смена суток во дворе</strong><p style="margin-top:4px">Плавное переключение дня и ночи каждые 10 секунд и по расписанию.</p></div>' +
    '<div class="h-card"><strong>№3. Консоль разработчика</strong><p style="margin-top:4px">Тумблер мгновенного отключения и включения всех анимаций сайта.</p></div>';
}

// 2. Улучшенные векторные иконки в заголовках карточек
const proIcons = {
  cardWelcome: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 3v18M3 12h18"/><circle cx="16.5" cy="7.5" r="1.5" fill="currentColor"/></svg>',
  cardProject: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10l9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>',
  cardFeatures: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/></svg>',
  cardUpdates: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>',
  cardRoadmap: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>',
  cardDev: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00ff41" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="3"/><polyline points="7 10 10 13 7 16"/><line x1="12" y1="16" x2="17" y2="16"/></svg>'
};
Object.keys(proIcons).forEach(function(id) { const el = document.querySelector('#' + id + ' .sh-center'); if (el) el.innerHTML = proIcons[id]; });

// 3. Переключение окошек карточек по точкам и каждые 10 секунд (без полосы прокрутки)
document.querySelectorAll('.glass-card').forEach(function(card) {
  const items = card.querySelectorAll('.h-card');
  const dots = card.querySelectorAll('.c-dots-bar span');
  if (!items.length || !dots.length) return;
  let idx = 0;
  function showIdx(n) {
    idx = n % items.length;
    items.forEach(function(it, i) { it.classList.toggle('active', i === idx); });
    dots.forEach(function(d, i) { d.classList.toggle('on', i === idx); });
  }
  showIdx(0);
  dots.forEach(function(d, i) { d.onclick = function() { showIdx(i); }; });
  setInterval(function() { if (animationsEnabled) showIdx(idx + 1); }, 10000);
});

// 4. Анимированные векторные Глаз (День) и Zzz (Ночь) в капсуле + автосмена двора раз в 10 секунд
const origSky = applySkyPhase;
applySkyPhase = function(idx) {
  origSky(idx);
  const ee = document.getElementById('skyEmoji');
  if (ee) {
    ee.innerHTML = isDayMode
      ? '<svg class="v-eye" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#facc15" stroke-width="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3" fill="#facc15"/></svg>'
      : '<svg class="v-zzz" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"><path d="M4 14h6l-6 6h6M13 6h7l-7 7h7"/></svg>';
  }
};
applySkyPhase(isDayMode ? 0 : 1);
setInterval(function() { if (animationsEnabled) applySkyPhase(isDayMode ? 1 : 0); }, 10000);

// 5. Индикатор страниц внизу экрана: 1 точка -> 2 точки -> 3 точки
const dotsEl = [document.getElementById('pDot0'), document.getElementById('pDot1'), document.getElementById('pDot2')];
function renderPageIndicator(p) {
  dotsEl.forEach(function(d, i) { if (d) { d.style.display = (i <= p) ? 'inline-block' : 'none'; d.classList.toggle('active', i <= p); } });
  const w = document.getElementById('pWord0'); if (w) w.textContent = ['Виджеты', 'Приложения', 'Папки'][p];
}
renderPageIndicator(0);
cyclePageDots = function() { curSinglePage = (curSinglePage + 1) % 3; renderPageIndicator(curSinglePage); };
