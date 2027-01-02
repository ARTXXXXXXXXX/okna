let isDay = true, animOn = true, autoSky = true, shuffleInt = null, isPlay = false;
const audio = new Audio();
const icons = {
  portal: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 3v18M3 12h18"/></svg>',
  wall: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>',
  phone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="6" y="2" width="12" height="20" rx="3"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
  clock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>',
  cal: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  music: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><circle cx="8" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><path d="M11 18V6l10-2v12"/></svg>',
  game: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4M15 11h.01M18 13h.01"/></svg>',
  video: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
  upd: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><polygon points="12 2 15 8.5 22 9.5 17 14.5 18 21.5 12 18 6 21.5 7 14.5 2 9.5 9 8.5 12 2"/></svg>',
  map: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/></svg>',
  dev: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00ff41" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
  trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/></svg>'
};
document.querySelectorAll('.ico').forEach(el => { if (icons[el.dataset.i]) el.innerHTML = icons[el.dataset.i]; });
function setSky(day) {
  isDay = day; const img = isDay ? 'day.png' : 'night.png';
  document.body.classList.toggle('night', !isDay);
  const bg = document.getElementById('siteBg'); if (bg) bg.style.backgroundImage = "url('" + img + "')";
  const wi = document.getElementById('wallImg'); if (wi) wi.src = img;
  const ip = document.getElementById('miniIpScr'); if (ip) ip.style.backgroundImage = "url('" + img + "')";
  const st = document.getElementById('devSkyState'); if (st) st.textContent = isDay ? 'День в Окнах' : 'Ночь в Окнах';
}
function setWall(src, el) { const wi = document.getElementById('wallImg'); if (wi) wi.src = src; document.querySelectorAll('.w-tag').forEach(t => t.classList.remove('active')); el.classList.add('active'); }
function buildCalendar() {
  const n = new Date(), y = n.getFullYear(), m = n.getMonth(), td = n.getDate();
  document.getElementById('calM').textContent = ['ЯНВАРЬ','ФЕВРАЛЬ','МАРТ','АПРЕЛЬ','МАЙ','ИЮНЬ','ИЮЛЬ','АВГУСТ','СЕНТЯБРЬ','ОКТЯБРЬ','НОЯБРЬ','ДЕКАБРЬ'][m] + ' ' + y;
  const g = document.getElementById('calG'); g.innerHTML = ['ПН','ВТ','СР','ЧТ','ПТ','СБ','ВС'].map((d, i) => '<span class="' + (i >= 5 ? 'wknd' : '') + '">' + d + '</span>').join('');
  let fd = new Date(y, m, 1).getDay(); fd = fd === 0 ? 6 : fd - 1;
  for (let i = 0; i < fd; i++) g.innerHTML += '<span></span>';
  for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) { const dow = (fd + d - 1) % 7; g.innerHTML += '<span class="' + (dow >= 5 ? 'wknd' : '') + ' ' + (d === td ? 'td' : '') + '">' + d + '</span>'; }
}
function initSliders() {
  const upds = ['v0.0 — Старт', 'v0.1 — Каркас', 'v0.2 — GitHub', 'v0.3 — Двор', 'v0.4 — iPhone', 'v0.5 — Остров', 'v0.6 — Часы', 'v0.7 — Стекло', 'v0.8 — Иконки', 'v0.9 — Плеер', 'v1.0 — Сетка'];
  const rms = ['Облако на 10 ГБ для миксов', 'Обои: Матрица и Полёт', 'Видео: Мини городок', 'Холст Paint', 'Новые аркады'];
  function make(bId, dId, arr, shot) {
    const b = document.getElementById(bId), d = document.getElementById(dId); let k = 0;
    b.innerHTML = arr.map((t, i) => '<div class="slide-item ' + (i === 0 ? 'on' : '') + '">' + (shot ? '<div class="shot-box">Скрин ' + t.split(' ')[0] + '</div>' : '') + '<strong>' + t + '</strong></div>').join('');
    arr.forEach((_, i) => { const s = document.createElement('span'); if (i === 0) s.className = 'on'; s.onclick = () => show(i); d.appendChild(s); });
    function show(x) { k = (x + arr.length) % arr.length; b.querySelectorAll('.slide-item').forEach((e, i) => e.classList.toggle('on', i === k)); d.querySelectorAll('span').forEach((e, i) => e.classList.toggle('on', i === k)); }
    setInterval(() => { if (animOn) show(k + 1); }, 8000);
  }
  make('updSlides', 'updDots', upds, true); make('rmSlides', 'rmDots', rms, false);
}
function initDev() {
  const box = document.getElementById('devSwitches');
  box.innerHTML = '<div style="font-size:10.5px;padding:6px 8px;border-radius:8px;background:rgba(0,255,65,0.12);border:1px dashed rgba(0,255,65,0.4);margin-bottom:4px;display:flex;justify-content:space-between;"><span id="devSkyState">День в Окнах</span><span id="devSkyTimer">00:00:00</span></div>';
  [['Анимации: ВКЛ', true, (v, l) => { animOn = v; document.body.classList.toggle('no-anim', !v); l.textContent = v ? 'Анимации: ВКЛ' : 'Анимации: ВЫКЛ'; }],
   ['Режим: День / Ночь', true, (v, l) => { setSky(v); l.textContent = v ? 'Режим: День' : 'Режим: Ночь'; }],
   ['Авто-сутки (07:00/20:00)', true, v => { autoSky = v; }],
   ['Перемещение карточек', false, v => { clearInterval(shuffleInt); if (v) shuffleInt = setInterval(() => document.querySelectorAll('#mainGrid .card').forEach(c => c.style.order = Math.floor(Math.random() * 12)), 3500); else document.querySelectorAll('#mainGrid .card').forEach(c => c.style.order = ''); }],
   ['Уменьшить карточки', false, v => document.getElementById('mainGrid').classList.toggle('compact', v)],
   ['Карточка «Корзина»', false, v => document.getElementById('cardTrash').classList.toggle('hidden-card', !v)]
  ].forEach(([txt, def, fn]) => { let st = def, r = document.createElement('div'); r.className = 'dev-row'; r.innerHTML = '<span>' + txt + '</span><div class="sw ' + (st ? 'on' : '') + '"></div>'; r.onclick = () => { st = !st; r.querySelector('.sw').classList.toggle('on', st); fn(st, r.querySelector('span')); }; box.appendChild(r); });
}
function buildCalendar() {
  const n = new Date(), y = n.getFullYear(), m = n.getMonth(), td = n.getDate();
  document.getElementById('calM').textContent = ['ЯНВАРЬ','ФЕВРАЛЬ','МАРТ','АПРЕЛЬ','МАЙ','ИЮНЬ','ИЮЛЬ','АВГУСТ','СЕНТЯБРЬ','ОКТЯБРЬ','НОЯБРЬ','ДЕКАБРЬ'][m] + ' ' + y;
  const g = document.getElementById('calG');
  g.innerHTML = ['ПН','ВТ','СР','ЧТ','ПТ','СБ','ВС'].map(function(d, i) { return '<span class="' + (i >= 5 ? 'wknd' : '') + '">' + d + '</span>'; }).join('');
  let fd = new Date(y, m, 1).getDay(); fd = fd === 0 ? 6 : fd - 1;
  for (let i = 0; i < fd; i++) g.innerHTML += '<span></span>';
  for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) {
    const dow = (fd + d - 1) % 7;
    g.innerHTML += '<span class="' + (dow >= 5 ? 'wknd' : '') + ' ' + (d === td ? 'td' : '') + '">' + d + '</span>';
  }
}

function initSliders() {
  const upds = ['v0.0 — Старт', 'v0.1 — Каркас', 'v0.2 — GitHub', 'v0.3 — Двор', 'v0.4 — iPhone', 'v0.5 — Остров', 'v0.6 — Часы', 'v0.7 — Стекло', 'v0.8 — Иконки', 'v0.9 — Плеер', 'v1.0 — Сетка'];
  const rms = ['Облако 10 ГБ для миксов', 'Обои: Матрица и Полёт', 'Видео: Мини городок', 'Холст Paint', 'Новые аркады'];
  function make(bId, dId, arr, shot) {
    const b = document.getElementById(bId), d = document.getElementById(dId); let k = 0;
    b.innerHTML = arr.map(function(t, i) { return '<div class="slide-item ' + (i === 0 ? 'on' : '') + '">' + (shot ? '<div class="shot-box">Скрин ' + t.split(' ')[0] + '</div>' : '') + '<strong>' + t + '</strong></div>'; }).join('');
    arr.forEach(function(_, i) { const s = document.createElement('span'); if (i === 0) s.className = 'on'; s.onclick = function() { show(i); }; d.appendChild(s); });
    function show(x) { k = (x + arr.length) % arr.length; b.querySelectorAll('.slide-item').forEach(function(e, i) { e.classList.toggle('on', i === k); }); d.querySelectorAll('span').forEach(function(e, i) { e.classList.toggle('on', i === k); }); }
    setInterval(function() { if (animOn) show(k + 1); }, 8000);
  }
  make('updSlides', 'updDots', upds, true);
  make('rmSlides', 'rmDots', rms, false);
}

function initDev() {
  const box = document.getElementById('devSwitches');
  box.innerHTML = '<div style="font-size:10.5px;padding:6px 8px;border-radius:8px;background:rgba(0,255,65,0.12);border:1px dashed rgba(0,255,65,0.4);margin-bottom:4px;display:flex;justify-content:space-between;"><span id="devSkyState">День в Окнах</span><span id="devSkyTimer">00:00:00</span></div>';
  var list = [
    ['Анимации: ВКЛ', true, function(v, l) { animOn = v; document.body.classList.toggle('no-anim', !v); l.textContent = v ? 'Анимации: ВКЛ' : 'Анимации: ВЫКЛ'; }],
    ['Режим: День / Ночь', true, function(v, l) { setSky(v); l.textContent = v ? 'Режим: День' : 'Режим: Ночь'; }],
    ['Авто-сутки (07:00/20:00)', true, function(v) { autoSky = v; }],
    ['Перемещение карточек', false, function(v) { clearInterval(shuffleInt); if (v) shuffleInt = setInterval(function() { document.querySelectorAll('#mainGrid .card').forEach(function(c) { c.style.order = Math.floor(Math.random() * 12); }); }, 3500); else document.querySelectorAll('#mainGrid .card').forEach(function(c) { c.style.order = ''; }); }],
    ['Уменьшить карточки', false, function(v) { document.getElementById('mainGrid').classList.toggle('compact', v); }],
    ['Карточка «Корзина»', false, function(v) { document.getElementById('cardTrash').classList.toggle('hidden-card', !v); }]
  ];
  list.forEach(function(item) {
    let st = item[1], r = document.createElement('div'); r.className = 'dev-row';
    r.innerHTML = '<span>' + item[0] + '</span><div class="sw ' + (st ? 'on' : '') + '"></div>';
    r.onclick = function() { st = !st; r.querySelector('.sw').classList.toggle('on', st); item[2](st, r.querySelector('span')); };
    box.appendChild(r);
  });
}
function ensureModal() {
  if (document.getElementById('modalBg')) return;
  const m = document.createElement('div'); m.className = 'modal-bg'; m.id = 'modalBg'; m.onclick = closeModal;
  m.innerHTML = '<div class="modal-win" onclick="event.stopPropagation()"><div class="modal-top"><strong id="mTitle">Окно</strong><button class="modal-x" onclick="closeModal()">✕</button></div><div id="mBody"></div></div>';
  document.body.appendChild(m);
}
function openWin(title, html) { ensureModal(); document.getElementById('mTitle').innerHTML = title; document.getElementById('mBody').innerHTML = html; document.getElementById('modalBg').classList.add('open'); }
function closeModal() { const m = document.getElementById('modalBg'); if (m) m.classList.remove('open'); }
function openModal(id) { const c = document.getElementById(id).cloneNode(true); const b = c.querySelector('.z-btn'); if (b) b.remove(); openWin(c.querySelector('.c-title').innerHTML, c.innerHTML); }
function openPhoneFull() { const img = isDay ? 'day.png' : 'night.png'; openWin('<b>ВАРИАНТЫ</b> <i>iPhone</i>', '<div style="display:flex;justify-content:center;"><div style="width:310px;height:610px;border-radius:46px;border:6px solid #6b7280;background:url(\'' + img + '\') center/cover;padding:16px;display:flex;flex-direction:column;justify-content:space-between;color:#fff;"><div style="background:#000;padding:6px 14px;border-radius:16px;align-self:center;font-size:11px;color:#4ade80;">● online • ' + (isDay ? 'День' : 'Ночь') + '</div><div style="text-align:center;font-size:48px;font-weight:700;text-shadow:0 2px 10px #000;">' + document.getElementById('miniIpClk').textContent + '</div><div style="background:rgba(255,255,255,0.24);backdrop-filter:blur(14px);padding:12px;border-radius:20px;text-align:center;font-size:12px;">Мобильный режим OKNA</div></div></div>'); }
function openClockFull() { const d = new Date(), fmt = function(tz) { return d.toLocaleTimeString('ru-RU', { timeZone: tz, hour: '2-digit', minute: '2-digit' }); }; openWin('<b>ЧАСЫ</b> <i>Мир, Секундомер и Таймер</i>', '<div style="padding:12px;border-radius:16px;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.3);margin-bottom:12px;"><svg viewBox="0 0 220 75" style="width:100%;height:75px;"><path d="M15,35 Q55,10 95,30 T165,25 T210,40" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="3,2"/><circle cx="122" cy="26" r="3.5" fill="#22c55e"/><circle cx="62" cy="30" r="3.5" fill="#facc15"/><circle cx="185" cy="35" r="3.5" fill="#f43f5e"/></svg><div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;"><span>Москва: ' + fmt('Europe/Moscow') + '</span><span>Нью-Йорк: ' + fmt('America/New_York') + '</span><span>Токио: ' + fmt('Asia/Tokyo') + '</span></div></div><div style="display:flex;gap:10px;"><div style="flex:1;padding:12px;border-radius:14px;background:rgba(255,255,255,0.06);text-align:center;"><div style="font-size:11px;opacity:.7;">Секундомер</div><div id="swVal" style="font-size:24px;font-weight:700;margin:6px 0;">00:00</div><button class="p-btn main" onclick="startSw()">Пуск</button> <button class="p-btn" onclick="resetSw()">Сброс</button></div><div style="flex:1;padding:12px;border-radius:14px;background:rgba(255,255,255,0.06);text-align:center;"><div style="font-size:11px;opacity:.7;">Таймер (1 мин)</div><div id="tmVal" style="font-size:24px;font-weight:700;margin:6px 0;">01:00</div><button class="p-btn main" onclick="startTm()">Старт</button> <button class="p-btn" onclick="resetTm()">Сброс</button></div></div>'); }
function openPlayerFull() { openWin('<b>ПЛЕЕР</b> <i>OKNA Hi-Fi</i>', '<p style="margin-bottom:12px;">Трек: <strong>' + document.getElementById('plTitle').textContent + '</strong></p><label class="p-btn main" style="cursor:pointer;display:inline-block;">📂 Выбрать MP3 с компьютера<input type="file" accept="audio/*" hidden onchange="loadAudio(this);closeModal();"></label>'); }
function openGameFull() { openWin('<b>ИГРЫ</b> <i>Арканоид</i>', '<iframe src="arkanoid.html" style="width:100%;height:500px;border:none;border-radius:16px;background:#05070a;"></iframe>'); }

let swS = 0, swI = null, tmS = 60, tmI = null;
function startSw() { if (!swI) swI = setInterval(function() { swS++; const e = document.getElementById('swVal'); if (e) e.textContent = String(Math.floor(swS/60)).padStart(2,'0') + ':' + String(swS%60).padStart(2,'0'); }, 1000); }
function resetSw() { clearInterval(swI); swI = null; swS = 0; const e = document.getElementById('swVal'); if (e) e.textContent = '00:00'; }
function startTm() { if (!tmI) tmI = setInterval(function() { if (tmS > 0) tmS--; const e = document.getElementById('tmVal'); if (e) e.textContent = String(Math.floor(tmS/60)).padStart(2,'0') + ':' + String(tmS%60).padStart(2,'0'); }, 1000); }
function resetTm() { clearInterval(tmI); tmI = null; tmS = 60; const e = document.getElementById('tmVal'); if (e) e.textContent = '01:00'; }

function loadAudio(inp) { const f = inp.files && inp.files[0]; if (!f) return; audio.src = URL.createObjectURL(f); document.getElementById('plTitle').textContent = f.name.replace(/\.[^/.]+$/, ''); document.getElementById('plSub').textContent = 'Локальный MP3'; isPlay = true; audio.play(); document.getElementById('playBtn').textContent = '⏸'; }
function toggleAudio() { if (!audio.src) return; isPlay = !isPlay; isPlay ? audio.play() : audio.pause(); document.getElementById('playBtn').textContent = isPlay ? '⏸' : '▶'; }
function stopAudio() { audio.pause(); audio.currentTime = 0; isPlay = false; document.getElementById('playBtn').textContent = '▶'; }
function seekAudio(v) { if (audio.duration) audio.currentTime = (v / 100) * audio.duration; }
audio.ontimeupdate = function() { if (audio.duration) document.getElementById('plSeek').value = (audio.currentTime / audio.duration) * 100; };

function tick() {
  const n = new Date(), h = n.getHours(), m = n.getMinutes();
  if (autoSky && ((h >= 7 && h < 20) !== isDay)) setSky(h >= 7 && h < 20);
  document.getElementById('miniIpClk').textContent = String(h).padStart(2,'0') + ':' + String(m).padStart(2,'0');
  document.getElementById('cDate').textContent = n.getDate() + ' ' + ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'][n.getMonth()] + ', ' + ['Вс','Пн','Вт','Ср','Чт','Пт','Сб'][n.getDay()];
  const t = new Date(n); t.setHours(isDay ? 20 : 7, 0, 0, 0); if (n >= t) t.setDate(t.getDate() + 1);
  const df = Math.max(0, Math.floor((t - n) / 1000));
  const tm = document.getElementById('devSkyTimer'); if (tm) tm.textContent = String(Math.floor(df/3600)).padStart(2,'0') + ':' + String(Math.floor((df%3600)/60)).padStart(2,'0') + ':' + String(df%60).toString().padStart(2,'0');
}
function hands() {
  const n = new Date(), s = n.getSeconds() + (animOn ? n.getMilliseconds()/1000 : 0), m = n.getMinutes() + s/60, h = (n.getHours()%12) + m/60;
  document.getElementById('hSc').style.transform = 'rotate(' + (s*6) + 'deg)';
  document.getElementById('hMn').style.transform = 'rotate(' + (m*6) + 'deg)';
  document.getElementById('hHr').style.transform = 'rotate(' + (h*30) + 'deg)';
  requestAnimationFrame(hands);
}

setSky(new Date().getHours() >= 7 && new Date().getHours() < 20);
buildCalendar(); initSliders(); initDev(); tick(); setInterval(tick, 1000); requestAnimationFrame(hands);
