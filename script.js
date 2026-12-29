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
  document.getElementById('islandTimer').textContent = isDayMode ? 'до 20:00' : 'до 07:00';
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

let autoSlide = setInterval(function() {
  setSlide(slideIdx === 0 ? 1 : 0);
}, 5000);

const sliderBox = document.getElementById('sliderBox');
sliderBox.addEventListener('mouseenter', function() { clearInterval(autoSlide); });
sliderBox.addEventListener('mouseleave', function() {
  autoSlide = setInterval(function() { setSlide(slideIdx === 0 ? 1 : 0); }, 5000);
});

function openLightbox() {
  document.getElementById('lightboxImg').src = slides[slideIdx];
  document.getElementById('lightbox').classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

function updateClockAndDate() {
  const now = new Date();
  document.getElementById('liveClock').textContent = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
  const days = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  document.getElementById('liveDate').textContent = now.getDate() + ' ' + days[now.getDay()];
}

initSky();
updateClockAndDate();
setInterval(updateClockAndDate, 1000);
