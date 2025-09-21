// script.js - Generador de flores amarillas

// --- Crear flor SVG ---
function createFlowerSVG(size = 70) {
  const svgns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgns, 'svg');
  svg.setAttribute('width', size);
  svg.setAttribute('height', size);
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('aria-hidden', 'true');

  const petals = 6;
  for (let i = 0; i < petals; i++) {
    const pet = document.createElementNS(svgns, 'ellipse');
    pet.setAttribute('cx', '50');
    pet.setAttribute('cy', '26');
    pet.setAttribute('rx', '10');
    pet.setAttribute('ry', '20');
    pet.setAttribute('fill', '#FFEB8A');
    pet.setAttribute('opacity', '0.98');
    const rot = (i * (360 / petals));
    pet.setAttribute('transform', `rotate(${rot} 50 50) translate(0, -6)`);
    svg.appendChild(pet);
  }

  const center = document.createElementNS(svgns, 'circle');
  center.setAttribute('cx', '50');
  center.setAttribute('cy', '50');
  center.setAttribute('r', '12');
  center.setAttribute('fill', '#F4B400');
  svg.appendChild(center);

  return svg;
}

// --- Variables principales ---
const garden = document.getElementById('garden');
const sendBtn = document.getElementById('sendBtn');
const surpriseBtn = document.getElementById('surpriseBtn');
const bigMsg = document.getElementById('bigMsg');
const subMsg = document.getElementById('subMsg');
const florImg = document.querySelector('.flor-img');
const playBtn = document.getElementById('playBtn');
const song = document.getElementById('song');

// --- Spawner de flores ---
function spawnFlower(xPercent) {
  const wrapper = document.createElement('div');
  wrapper.className = 'flower';
  const size = Math.floor(Math.random() * 36) + 40; // 40 - 76
  const svg = createFlowerSVG(size);
  wrapper.style.width = size + 'px';
  wrapper.style.height = size + 'px';
  wrapper.style.position = 'absolute';

  const left = (typeof xPercent === 'number') ? xPercent : Math.random() * 100;
  wrapper.style.left = `calc(${left}% - ${size / 2}px)`;
  wrapper.style.top = `-120px`;

  const sway = (Math.random() * 140 - 70) + 'px';
  const x = (Math.random() * 60 - 30) + 'px';
  const rot = (Math.random() * 160 - 80) + 'deg';
  const dur = (Math.random() * 6 + 6).toFixed(2) + 's';
  const delay = (Math.random() * 1.5).toFixed(2) + 's';

  wrapper.style.setProperty('--sway', sway);
  wrapper.style.setProperty('--x', x);
  wrapper.style.setProperty('--rot', rot);
  wrapper.style.animation = `fall ${dur} linear ${delay} forwards`;

  svg.style.willChange = 'transform, opacity';
  svg.style.animation = `sway ${(Math.random() * 3 + 2).toFixed(2)}s ease-in-out infinite`;

  wrapper.appendChild(svg);
  garden.appendChild(wrapper);

  const totalMs = (parseFloat(dur) + parseFloat(delay) + 0.5) * 1000;
  setTimeout(() => { wrapper.remove(); }, totalMs + 500);

  // efecto en el botón
  sendBtn.classList.remove('bloom');
  void sendBtn.offsetWidth;
  sendBtn.classList.add('bloom');
}

function shower(count = 12) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      spawnFlower(Math.random() * 100);
    }, i * 120);
  }
}

// --- Eventos ---
sendBtn.addEventListener('click', () => {
  shower(14);
  bigMsg.textContent = '¡Feliz día, mi amor! 💛';
  subMsg.textContent = 'Estas flores son para ti, con todo mi cariño.';
});

surpriseBtn.addEventListener('click', () => {
  bigMsg.textContent = 'Sorpresa ✨';
  subMsg.textContent = 'Tengo algo especial para ti 💛';
  florImg.style.display = "none";       // ocultar imagen
  playBtn.style.display = "inline-block"; // mostrar botón
  shower(28); // lluvia extra de flores
});

// Reproducir / pausar canción
playBtn.addEventListener('click', () => {
  if (song.paused) {
    song.play();
    playBtn.textContent = "⏸ Pausar canción";
  } else {
    song.pause();
    playBtn.textContent = "▶ Reproducir canción";
  }
});

// Lluvia inicial suave
window.addEventListener('load', () => {
  shower(8);
});

// Flor en posición del clic dentro de la tarjeta
document.addEventListener('pointerdown', (e) => {
  const card = document.querySelector('.card');
  if (!card) return;
  const rect = card.getBoundingClientRect();
  if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
    const relativeX = ((e.clientX - rect.left) / rect.width) * 100;
    spawnFlower(relativeX);
  }
});

// Accesibilidad: Enter o espacio activan botones
sendBtn.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') sendBtn.click(); });
surpriseBtn.addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') surpriseBtn.click(); });
