/* ══════════════════════════════════════════════════════════════════
   OAK STORIES — ENERJİ & ÇARK SİSTEMİ
   localStorage anahtarları:
     oak_energy        : number  (0-10)
     oak_last_energy   : number  (timestamp - son enerji güncellemesi)
     oak_diamonds      : number
     oak_last_spin     : string  (YYYY-MM-DD)
     oak_spin_count    : number  (bugün kaç spin yapıldı)
══════════════════════════════════════════════════════════════════ */
 
const MAX_ENERGY       = 20;
const ENERGY_REGEN_MS  = 0.2 * 60 * 1000;   // 4 dakika = 1 enerji
const MAX_SPINS_FREE   = 2;                // günlük ücretsiz spin
const MAX_SPINS_AD     = 5;                // reklam ile +1 spin
 
// Her oyunun enerji maliyeti
const STORY_ENERGY_COST = {
  "loop-2359":           4,
  "ember-crown":         4,
  "clockwork-heist":     4,
  "signal-zero":         4,
  "dead-signal":         4,
};
 
// ── Enerji okuma/yazma ────────────────────────────────────────────
function getEnergyData() {
  const energy   = parseInt(localStorage.getItem('oak_energy')      ?? MAX_ENERGY);
  const lastTime = parseInt(localStorage.getItem('oak_last_energy') ?? Date.now());
  return { energy, lastTime };
}
 
function computeCurrentEnergy() {
  let { energy, lastTime } = getEnergyData();
  if (energy < MAX_ENERGY) {
    const elapsed   = Date.now() - lastTime;
    const gained    = Math.floor(elapsed / ENERGY_REGEN_MS);
    const newEnergy = Math.min(MAX_ENERGY, energy + gained);
    if (gained > 0) {
      const usedTime = gained * ENERGY_REGEN_MS;
      localStorage.setItem('oak_energy',      newEnergy);
      localStorage.setItem('oak_last_energy', lastTime + usedTime);
      energy = newEnergy;
      lastTime = lastTime + usedTime;
    }
  }
  return { energy, lastTime };
}
 
function setEnergy(val) {
  localStorage.setItem('oak_energy',      Math.max(0, Math.min(MAX_ENERGY, val)));
  localStorage.setItem('oak_last_energy', Date.now());
}
 
function getDiamonds() {
  return parseInt(localStorage.getItem('oak_diamonds') ?? 0);
}
function addDiamonds(n) {
  localStorage.setItem('oak_diamonds', getDiamonds() + n);
  updateTopbarUI();
}
 
// ── Topbar UI güncelle ────────────────────────────────────────────
function updateTopbarUI() {
  const { energy } = computeCurrentEnergy();
  const iconsEl    = document.getElementById('energy-icons');
  const diamondEl  = document.getElementById('diamond-count');
  if (!iconsEl) return;
 
  iconsEl.innerHTML = '';
  for (let i = 0; i < MAX_ENERGY; i++) {
    const d = document.createElement('div');
    d.className = 'energy-dot' + (i < energy ? ' filled' : '');
    iconsEl.appendChild(d);
  }
  if (diamondEl) diamondEl.textContent = getDiamonds();
}
 
// ── Geri sayım sayacı ─────────────────────────────────────────────
function startEnergyTimer() {
  setInterval(() => {
    const { energy, lastTime } = computeCurrentEnergy();
    updateTopbarUI();
    const timerEl = document.getElementById('energy-timer');
    if (!timerEl) return;
    if (energy >= MAX_ENERGY) {
      timerEl.textContent = 'FULL ⚡';
      return;
    }
    const nextRegen = ENERGY_REGEN_MS - ((Date.now() - lastTime) % ENERGY_REGEN_MS);
    const mins = Math.floor(nextRegen / 60000);
    const secs = Math.floor((nextRegen % 60000) / 1000);
    timerEl.textContent = `+1 in ${mins}:${String(secs).padStart(2,'0')}`;
  }, 1000);
}
 
// ── Enerji harcama ────────────────────────────────────────────────
function spendEnergy(amount) {
  const { energy } = computeCurrentEnergy();
  if (energy < amount) return false;
  setEnergy(energy - amount);
  updateTopbarUI();
  return true;
}
 
// ── Detay ekranında enerji durumu göster ──────────────────────────
function updateDetailEnergyCost(storyKey) {
  const cost      = STORY_ENERGY_COST[storyKey] ?? 3;
  const { energy} = computeCurrentEnergy();
  const costRow   = document.getElementById('energy-cost-row');
  const costText  = document.getElementById('energy-cost-text');
  const warning   = document.getElementById('energy-warning');
  const playBtn   = document.getElementById('play-btn');
  if (!costText) return;
 
  costText.textContent = `Costs ${cost} Energy`;
 
  if (energy < cost) {
    if (warning) {
      warning.style.display = 'block';
      // Kalan süreyi hesapla
      const { lastTime } = getEnergyData();
      const needed   = cost - energy;
      const ms       = needed * ENERGY_REGEN_MS - ((Date.now() - lastTime) % ENERGY_REGEN_MS);
      const mins     = Math.floor(ms / 60000);
      const secs     = Math.floor((ms % 60000) / 1000);
      const wTimer   = document.getElementById('warning-timer');
      if (wTimer) wTimer.textContent = `${mins}m ${secs}s`;
    }
    if (playBtn) playBtn.disabled = true;
  } else {
    if (warning) warning.style.display = 'none';
    if (playBtn) playBtn.disabled = false;
  }
}
 
/* ══════════════════════════════════════════════════════════════════
   GÜNLÜK ÇARK
══════════════════════════════════════════════════════════════════ */
 
const WHEEL_SEGMENTS = [
  { label: '⚡ +1',  color: '#2a1a4e', reward: { type: 'energy',  val: 1  } },
  { label: '💎 10',  color: '#0e2040', reward: { type: 'diamond', val: 10 } },
  { label: '⚡ +2',  color: '#1a2a1a', reward: { type: 'energy',  val: 2  } },
  { label: '💨 Empty', color: '#1a1a1a', reward: { type: 'empty',  val: 0  } },
  { label: '💎 25',  color: '#0e2040', reward: { type: 'diamond', val: 25 } },
  { label: '⚡ +3',  color: '#2a1a0e', reward: { type: 'energy',  val: 3  } },
  { label: '🎰 +Spin', color: '#2a0e2a', reward: { type: 'spin',   val: 1  } },
  { label: '💎 50',  color: '#0a1830', reward: { type: 'diamond', val: 50 } },
];
 
let wheelRotation = 0;
let isSpinning    = false;
 
function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}
function getSpinCount() {
  const today = getTodayStr();
  const saved = localStorage.getItem('oak_last_spin');
  if (saved !== today) {
    localStorage.setItem('oak_last_spin',  today);
    localStorage.setItem('oak_spin_count', '0');
    return 0;
  }
  return parseInt(localStorage.getItem('oak_spin_count') ?? '0');
}
function incrementSpin() {
  localStorage.setItem('oak_spin_count', getSpinCount() + 1);
}
 
function openSpinScreen() {
  showScreen('spin-screen');
  drawWheel(wheelRotation);
  updateSpinUI();
}
 
function updateSpinUI() {
  const count     = getSpinCount();
  const goBtn     = document.getElementById('spin-go-btn');
  const adBtn     = document.getElementById('watch-ad-btn');
  const statusEl  = document.getElementById('spin-status');
  const badgeEl   = document.getElementById('spin-badge');
 
  if (count === 0) {
    goBtn.disabled   = false;
    goBtn.querySelector('#spin-btn-text').textContent = '🎡 SPIN FREE!';
    adBtn.style.display = 'none';
    if (statusEl) statusEl.textContent = 'You have 1 free spin today!';
    if (badgeEl)  badgeEl.textContent  = 'FREE';
  } else if (count === 1) {
    goBtn.disabled   = true;
    adBtn.style.display = 'inline-block';
    if (statusEl) statusEl.textContent = 'Free spin used. Watch an ad for 1 more!';
    if (badgeEl)  badgeEl.textContent  = 'AD';
  } else {
    goBtn.disabled   = true;
    adBtn.style.display = 'none';
    if (statusEl) statusEl.textContent = 'Come back tomorrow for more spins!';
    if (badgeEl)  badgeEl.textContent  = '✓';
  }
}
 
function drawWheel(rotation) {
  const canvas  = document.getElementById('spin-wheel');
  if (!canvas) return;
  const ctx     = canvas.getContext('2d');
  const cx = 180, cy = 180, r = 168;
  const n  = WHEEL_SEGMENTS.length;
  const arc = (Math.PI * 2) / n;
  ctx.clearRect(0, 0, 360, 360);
 
  WHEEL_SEGMENTS.forEach((seg, i) => {
    const start = rotation + i * arc - Math.PI / 2;
    const end   = start + arc;
 
    // Dilim
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, end);
    ctx.closePath();
    ctx.fillStyle = seg.color;
    ctx.fill();
    ctx.strokeStyle = 'rgba(198,139,255,0.3)';
    ctx.lineWidth = 2;
    ctx.stroke();
 
    // Yazı
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(start + arc / 2);
    ctx.textAlign = 'right';
    ctx.font = 'bold 13px Inter, Arial';
    ctx.fillStyle = '#f0e8ff';
    ctx.shadowColor = 'rgba(198,139,255,0.5)';
    ctx.shadowBlur  = 4;
    ctx.fillText(seg.label, r - 12, 5);
    ctx.restore();
  });
 
  // Merkez daire
  ctx.beginPath();
  ctx.arc(cx, cy, 28, 0, Math.PI * 2);
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 28);
  grad.addColorStop(0, '#c68bff');
  grad.addColorStop(1, '#7a3aaa');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.2)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 14px Inter, Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('OAK', cx, cy);
}
 
function doSpin() {
  if (isSpinning) return;
  const count = getSpinCount();
  if (count >= MAX_SPINS_FREE + MAX_SPINS_AD) return;
  isSpinning = true;
 
  const goBtn = document.getElementById('spin-go-btn');
  if (goBtn) goBtn.disabled = true;
 
  // Hangi segmente düşeceğini seç
  const segIndex    = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
  const n           = WHEEL_SEGMENTS.length;
  const arc         = (Math.PI * 2) / n;
  // İşaretçi tepede (- π/2), seçilen segment tam işaretçinin altına gelsin
  const targetAngle = -(segIndex * arc + arc / 2);
  const spins       = 6 + Math.random() * 4; // 6-10 tam tur
  const finalRot    = targetAngle + spins * Math.PI * 2;
 
  // Canvas animasyonu
  const startRot  = wheelRotation;
  const duration  = 4000;
  const startTime = performance.now();
 
  function animate(now) {
    const t       = Math.min((now - startTime) / duration, 1);
    const eased   = 1 - Math.pow(1 - t, 4); // ease-out quartic
    const current = startRot + (finalRot - startRot) * eased;
    wheelRotation = current;
    drawWheel(current);
    if (t < 1) {
      requestAnimationFrame(animate);
    } else {
      wheelRotation = finalRot % (Math.PI * 2);
      isSpinning = false;
      incrementSpin();
      applySpinReward(WHEEL_SEGMENTS[segIndex]);
      updateSpinUI();
    }
  }
  requestAnimationFrame(animate);
}
 
function watchAd() {
  const adBtn   = document.getElementById('watch-ad-btn');
  const statusEl = document.getElementById('spin-status');
  if (adBtn)    adBtn.disabled = true;
  if (statusEl) statusEl.textContent = '📺 Ad playing... (5s)';
 
  let remaining = 5;
  const interval = setInterval(() => {
    remaining--;
    if (statusEl) statusEl.textContent = `📺 Ad playing... (${remaining}s)`;
    if (remaining <= 0) {
      clearInterval(interval);
      if (statusEl) statusEl.textContent = '✅ Ad finished! Spin again!';
      const goBtn = document.getElementById('spin-go-btn');
      if (goBtn) {
        goBtn.disabled = false;
        document.getElementById('spin-btn-text').textContent = '🎡 SPIN BONUS!';
      }
      if (adBtn) adBtn.style.display = 'none';
    }
  }, 1000);
}
 
function applySpinReward(seg) {
  const { type, val } = seg.reward;
  let icon = '', text = '';
 
  if (type === 'energy') {
    const { energy } = computeCurrentEnergy();
    setEnergy(Math.min(MAX_ENERGY, energy + val));
    updateTopbarUI();
    icon = '⚡'; text = `+${val} Energy!`;
  } else if (type === 'diamond') {
    addDiamonds(val);
    icon = '💎'; text = `+${val} Diamonds!`;
  } else if (type === 'spin') {
    // Ekstra spin: spin sayacını 1 geri al
    const c = Math.max(0, getSpinCount() - 1);
    localStorage.setItem('oak_spin_count', c);
    icon = '🎰'; text = `Extra Spin! Spin again!`;
    updateSpinUI();
  } else {
    icon = '💨'; text = `Better luck next time!`;
  }
 
  showWinPopup(icon, text);
}
 
function showWinPopup(icon, text) {
  const popup   = document.getElementById('win-popup');
  const iconEl  = document.getElementById('win-icon');
  const textEl  = document.getElementById('win-text');
  if (!popup) return;
  iconEl.textContent = icon;
  textEl.textContent = text;
  popup.style.display = 'flex';
}
 
function closeWinPopup() {
  const popup = document.getElementById('win-popup');
  if (popup) popup.style.display = 'none';
}
 
// ── Başlangıç ─────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateTopbarUI();
  startEnergyTimer();
});
 
const stories = [
  {
    key: "loop-2359",
    title: "Loop 23:59",
    category: "mystery",
    description: "You wake up at 23:59 again and again. Every choice brings you closer to the truth you tried to bury.",
    cover: "images/23_59_pic.png",
    overview: "A psychological horror mystery about memory, guilt, and a night that refuses to move forward. Strange messages, fractured reflections, and repeating choices slowly pull you toward a truth your mind has been trying to avoid.",
    characters: [
      { name: "You", role: "A restless mind trapped inside a repeating night." },
      { name: "Unknown Number", role: "A digital presence sending messages that feel impossible to ignore." },
      { name: "Older You", role: "A damaged future self who may already know the truth." },
      { name: "The Woman", role: "A fragile missing memory tied to the emotional heart of the story." }
    ],
    type: "branch"
  },
  {
    key: "signal-zero",
    title: "Signal Zero",
    category: "sci-fi",
    description: "Year 2147. You are alone at humanity's last signal station. A message arrives from 4.2 light years away — and it knows your heartbeat.",
    cover: "images/Signal_zero_pic.png",
    overview: "A lonely sci-fi thriller set at the last human signal station in the Arctic. One impossible transmission arrives from deep space, and every answer pushes you closer to first contact, paranoia, and a choice no one else is awake to make.",
    characters: [
      { name: "You", role: "The lone operator standing between silence and contact." },
      { name: "ARIA", role: "The station AI whose calm voice may be hiding too much." },
      { name: "The Signal", role: "An intelligent transmission that seems to know you personally." },
      { name: "Humanity", role: "The unseen world depending on a decision made in isolation." }
    ],
    type: "branch"
  },
  {
    key: "ember-crown",
    title: "Ember Crown",
    category: "fantasy",
    description: "A city of dragons, masks, and rebellion. At the royal eclipse ball, every choice can crown a hero or a traitor.",
    cover: "images/Ember_crown_pic.png",
    overview: "A fantasy rebellion story wrapped inside a royal ball. Beneath silk, masks, and dragon myths, every decision pushes you toward uprising, betrayal, power, or sacrifice before dawn reaches the city.",
    characters: [
      { name: "You", role: "A bold infiltrator moving between court politics and rebellion." },
      { name: "Princess Sera", role: "A hidden royal figure who may become the face of a new age." },
      { name: "Talin", role: "A charming thief who turns every plan into a riskier one." },
      { name: "The Seer", role: "A prisoner who knows more about the crown than the palace admits." }
    ],
    type: "branch"
  },
  {
    key: "clockwork-heist",
    title: "Clockwork Heist",
    category: "mystery",
    description: "Board a flying casino train, outsmart nobles and thieves, and decide whether the score is worth your heart.",
    cover: "images/Clockwork_heist_pic.png",
    overview: "A stylish sky-train caper where glamour, theft, and class tension collide above the clouds. What begins as a heist can become a revolution, a romance, or a disaster depending on how far you're willing to push the night.",
    characters: [
      { name: "You", role: "The planner holding the crew, the score, and the risk together." },
      { name: "Liora", role: "A rival thief who might become your best ally or biggest problem." },
      { name: "The Crew", role: "A chaotic team with their own hopes riding on the job." },
      { name: "The Conductor", role: "A polished enemy who knows how to lose with style." }
    ],
    type: "branch"
  },
  {
    key: "dead-signal",
    title: "Dead Signal",
    category: "sci-fi", // veya "mystery"
    description: "Voss City, 2031. Bir muhbir öldü ve son mesajını sana gönderdi.",
    cover: "images/Dead_signal_pic.png", // Buraya oyunun kapak fotoğrafının yolunu yazmalısın
    overview: "Geleceğin karanlık şehri Voss'ta geçen bir dedektiflik gizemi. Proje ECHO'nun ne olduğunu ve seninle olan bağlantısını bul.",
    characters: [
      { name: "Sen", role: "Unutulmuş bir geçmişe sahip seçilmiş kişi." },
      { name: "Aurora Voss", role: "ECHO Projesi'nin ölen baş araştırmacısı." },
      { name: "Felix Crane", role: "MERIDIAN Güvenlik Şefi." },
      { name: "Nadia Osei", role: "Korku içindeki laboratuvar asistanı." }
    ],
    type: "branch"
  }
];
 
let filteredStories = [...stories];
let selectedStory = null;
let currentItems = [];
let nextRound = [];
let currentIndex = 0;
let activeCategory = "all";
 
function createStoryCover(title, category) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1a1333"/>
          <stop offset="50%" stop-color="#1d3557"/>
          <stop offset="100%" stop-color="#0b1320"/>
        </linearGradient>
        <radialGradient id="glow" cx="30%" cy="25%" r="45%">
          <stop offset="0%" stop-color="rgba(206,147,255,0.55)"/>
          <stop offset="100%" stop-color="rgba(206,147,255,0)"/>
        </radialGradient>
      </defs>
      <rect width="900" height="600" fill="url(#bg)"/>
      <rect width="900" height="600" fill="url(#glow)"/>
      <text x="60" y="120" fill="#ffd2b0" font-size="28" font-family="Arial">OAK STORIES</text>
      <text x="60" y="300" fill="#f5e8ff" font-size="64" font-weight="700" font-family="Arial">${escapeHtml(title)}</text>
      <text x="60" y="360" fill="#d9c6ff" font-size="28" font-family="Arial">${escapeHtml(category)}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
 
function createItemCover(name) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="700" height="700" viewBox="0 0 700 700">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#24143f"/>
          <stop offset="100%" stop-color="#0f2536"/>
        </linearGradient>
      </defs>
      <rect width="700" height="700" rx="40" fill="url(#bg)"/>
      <circle cx="350" cy="240" r="120" fill="rgba(255,255,255,0.08)"/>
      <text x="350" y="420" text-anchor="middle" fill="#f5e8ff" font-size="48" font-weight="700" font-family="Arial">${escapeHtml(name)}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
 
function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
 
function showScreen(screenId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });
  document.getElementById(screenId).classList.add("active");
}
 
function renderStories(data = filteredStories) {
  const grid = document.getElementById("story-grid");
  grid.innerHTML = "";
 
  data.forEach(story => {
    const card = document.createElement("div");
    card.className = "story-card";
    card.innerHTML = `
      <img src="${story.cover}" alt="${story.title}">
      <div class="story-overlay">
        <span class="story-tag">${story.category.toUpperCase()}</span>
        <h4>${story.title}</h4>
        <button onclick="openStory('${story.key}')">Open Story</button>
      </div>
    `;
    grid.appendChild(card);
  });
 
  if (data.length === 0) {
    grid.innerHTML = `<p class="empty-text">No stories found.</p>`;
  }
}
 
function openStory(storyKey) {
  selectedStory = stories.find(story => story.key === storyKey);
  if (!selectedStory) return;
 
  document.getElementById("detail-image").src = selectedStory.cover;
  document.getElementById("detail-title").innerText = selectedStory.title;
  document.getElementById("detail-description").innerText = selectedStory.description;
  document.getElementById("detail-category").innerText = selectedStory.category.toUpperCase();
  const overviewEl = document.getElementById("detail-overview");
  if (overviewEl) {
    overviewEl.innerText = selectedStory.overview || selectedStory.description;
  }

  const charactersEl = document.getElementById("detail-characters");
  if (charactersEl) {
    const characters = selectedStory.characters || [];
    charactersEl.innerHTML = characters.map((character, index) => `
      <article class="character-card">
        <div class="character-portrait-slot" aria-label="${character.name} portrait placeholder">
          <span>${character.name.slice(0, 1).toUpperCase()}</span>
        </div>
        <div class="character-copy">
          <h3>${character.name}</h3>
          <p>${character.role}</p>
        </div>
      </article>
    `).join("");
  }
 
  const startButton = document.querySelector("#story-detail-screen .detail-info button");
  if (startButton) {
    startButton.textContent = selectedStory.type === "branch" ? "Play Story" : "Start Tournament";
  }
 
  showScreen("story-detail-screen");
  updateDetailEnergyCost(storyKey);
}
 
function goHome() {
  showScreen("home-screen");
}
 
function filterByCategory(category) {
  activeCategory = category;
 
  document.querySelectorAll(".cat-btn").forEach(btn => btn.classList.remove("active-cat"));
  const clickedButton = [...document.querySelectorAll(".cat-btn")].find(
    btn => btn.textContent.toLowerCase() === category || (category === "all" && btn.textContent === "ALL")
  );
  if (clickedButton) clickedButton.classList.add("active-cat");
 
  applyFilters();
}
 
function filterStories() {
  applyFilters();
}
 
function applyFilters() {
  const searchValue = document.getElementById("search-input").value.toLowerCase().trim();
 
  filteredStories = stories.filter(story => {
    const matchesCategory = activeCategory === "all" || story.category === activeCategory;
    const matchesSearch =
      story.title.toLowerCase().includes(searchValue) ||
      story.description.toLowerCase().includes(searchValue) ||
      story.category.toLowerCase().includes(searchValue);
 
    return matchesCategory && matchesSearch;
  });
 
  renderStories(filteredStories);
}
 
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
 
function getRandomEightItems(items) {
  return shuffleArray(items).slice(0, 8);
}
 
function startGame() {
  if (!selectedStory) return;
 
  // Enerji kontrolü
  const cost = STORY_ENERGY_COST[selectedStory.key] ?? 3;
  if (!spendEnergy(cost)) {
    updateDetailEnergyCost(selectedStory.key);
    return;
  }
 
  if (selectedStory.type === "branch") {
    if (selectedStory.key === "loop-2359") {
        window.location.href = "23_59story/story.html";
    } else if (selectedStory.key === "signal-zero") {
        window.location.href = "signal_zero/story.html";
    } else if (selectedStory.key === "ember-crown") {
        window.location.href = "ember_crown/story.html";
    } else if (selectedStory.key === "clockwork-heist") {
        window.location.href = "clockwork_heist/story.html";
    } else if (selectedStory.key === "dead-signal") {
        window.location.href = "dead-signal/story.html";
      }
    return;
}
 
  currentItems = getRandomEightItems(selectedStory.items);
  currentItems = shuffleArray(currentItems);
  nextRound = [];
  currentIndex = 0;
 
  showScreen("match-screen");
  showMatch();
}
 
function showMatch() {
  const item1 = currentItems[currentIndex];
  const item2 = currentItems[currentIndex + 1];
 
  if (!item1 || !item2) return;
 
  document.getElementById("img1").src = item1.image;
  document.getElementById("name1").innerText = item1.name;
 
  document.getElementById("img2").src = item2.image;
  document.getElementById("name2").innerText = item2.name;
 
  updateRoundTitle();
 
  document.querySelectorAll(".card").forEach(card => card.classList.remove("selected"));
}
 
function updateRoundTitle() {
  const length = currentItems.length;
  let title = "Tournament";
 
  if (length === 8) title = "Quarter Final";
  else if (length === 4) title = "Semi Final";
  else if (length === 2) title = "Final";
 
  document.getElementById("round-title").innerText = `${selectedStory.title} • ${title}`;
}
 
function selectWinner(choice) {
  const cards = document.querySelectorAll(".card");
  cards.forEach(card => card.classList.remove("selected"));
  if (cards[choice]) cards[choice].classList.add("selected");
 
  const winner = choice === 0 ? currentItems[currentIndex] : currentItems[currentIndex + 1];
  nextRound.push(winner);
  currentIndex += 2;
 
  setTimeout(() => {
    if (currentIndex >= currentItems.length) {
      startNextRound();
    } else {
      showMatch();
    }
  }, 300);
}
 
function startNextRound() {
  currentItems = [...nextRound];
  nextRound = [];
  currentIndex = 0;
 
  if (currentItems.length === 1) {
    showWinner();
  } else {
    showMatch();
  }
}
 
function showWinner() {
  const winner = currentItems[0];
  document.getElementById("winner-img").src = winner.image;
  document.getElementById("winner-name").innerText = winner.name;
  showScreen("result-screen");
}
 
function playAgain() {
  if (!selectedStory) return;
  openStory(selectedStory.key);
}
 
renderStories();

const UI_TEXTS = {
  en: {
    brand_sub: 'Interactive stories shaped by your choices.',
    search_placeholder: 'Search stories, moods, endings...',
    nav_featured: 'Featured',
    nav_rewards: 'Rewards',
    nav_about: 'About',
    energy_label: 'Energy',
    diamonds_label: 'Diamonds',
    spin_label: 'Daily Spin',
    shop_hint: 'Buy energy and bonus attempts',
    spin_hint: 'Win diamonds, energy, or extra spins',
    hero_eyebrow: 'Premium branching adventures',
    hero_title: 'CHOOSE<br><span>YOUR STORY</span>',
    hero_sub: 'Every choice shapes your journey. Build energy, spend diamonds wisely, and chase the best endings.',
    cta_explore: 'Explore Stories',
    cta_shop: 'Open Reward Shop',
    hero_note: 'Diamonds can buy energy, extra chances, and bonus spins. Watch ads to earn more without leaving the story flow.',
    reward_spin_title: 'Daily Spin Ready',
    reward_spin_sub: 'Claim your free reward from the economy hub',
    reward_energy_title: 'Recharge With Diamonds',
    reward_energy_sub: 'Trade gems for energy bundles and keep reading',
    reward_ad_title: 'Watch Ad Bonus',
    reward_ad_sub: 'Earn',
    reward_ad_sub_tail: 'up to three times a day',
    section_kicker: 'Story library',
    section_title: 'Featured Stories',
    section_copy: 'Pick a story, follow the atmosphere, and shape the ending with your choices.',
    shop_kicker: 'Economy hub',
    shop_modal_title: 'Reward Shop',
    shop_modal_sub: 'Spend diamonds on energy or come back later for free regen.',
    shop_bundle_small: '5 Energy',
    shop_bundle_small_sub: 'Fast refill for one more story run',
    shop_bundle_big: '10 Energy',
    shop_bundle_big_sub: 'Best value for long sessions',
    shop_spin_title: 'Go To Daily Spin',
    shop_spin_sub: 'Use your free spin before buying more',
    open_story: 'Open Story',
    branch_story: 'Branch Story',
    tournament: 'Tournament',
    spotlight_label: 'Tonight\'s Spotlight',
    spotlight_action: 'Open Spotlight'
  },
  tr: {
    brand_sub: 'Secimlerinle sekillenen etkilesimli hikayeler.',
    search_placeholder: 'Hikaye, tema veya son ara...',
    nav_featured: 'One Cikanlar',
    nav_rewards: 'Oduller',
    nav_about: 'Hakkinda',
    energy_label: 'Enerji',
    diamonds_label: 'Elmas',
    spin_label: 'Gunluk Spin',
    shop_hint: 'Enerji ve bonus denemeler satin al',
    spin_hint: 'Elmas, enerji veya ekstra spin kazan',
    hero_eyebrow: 'Premium dallanan maceralar',
    hero_title: 'HIKAYENI<br><span>SEC</span>',
    hero_sub: 'Her secim yolculugunu degistirir. Enerjini yonet, elmaslarini akilli kullan ve en iyi sonlari kovala.',
    cta_explore: 'Hikayeleri Kesfet',
    cta_shop: 'Odul Dukkanini Ac',
    hero_note: 'Elmaslarla enerji, ekstra sans ve bonus spin alabilirsin. Reklam odulleri akisi bozmadan ilerlemene yardim eder.',
    reward_spin_title: 'Gunluk Spin Hazir',
    reward_spin_sub: 'Ekonomi merkezinden ucretsiz odulunu al',
    reward_energy_title: 'Elmasla Enerji Doldur',
    reward_energy_sub: 'Elmaslari enerji paketlerine cevir ve okumaya devam et',
    reward_ad_title: 'Reklam Bonusu',
    reward_ad_sub: 'Kazan',
    reward_ad_sub_tail: 'gunde uc kez 20 elmas',
    section_kicker: 'Hikaye kutuphanesi',
    section_title: 'One Cikan Hikayeler',
    section_copy: 'Bir hikaye sec, atmosferine gir ve sonunu kendi secimlerinle belirle.',
    shop_kicker: 'Ekonomi merkezi',
    shop_modal_title: 'Odul Dukkani',
    shop_modal_sub: 'Elmaslarini enerjiye cevir veya ucretsiz dolum icin bekle.',
    shop_bundle_small: '5 Enerji',
    shop_bundle_small_sub: 'Bir hikaye daha icin hizli dolum',
    shop_bundle_big: '10 Enerji',
    shop_bundle_big_sub: 'Uzun oturumlar icin en iyi secenek',
    shop_spin_title: 'Gunluk Spin\'e Git',
    shop_spin_sub: 'Daha fazla harcamadan once ucretsiz spinini kullan',
    open_story: 'Hikayeyi Ac',
    branch_story: 'Secimli Hikaye',
    tournament: 'Turnuva',
    spotlight_label: 'Bu Gecenin Onerisi',
    spotlight_action: 'One Cikani Ac'
  }
};

let currentUILang = 'en';

function getUIText(key) {
  return (UI_TEXTS[currentUILang] && UI_TEXTS[currentUILang][key]) || UI_TEXTS.en[key] || key;
}

function applyUILang() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = getUIText(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    el.innerHTML = getUIText(el.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = getUIText(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('.lang-pill').forEach(btn => {
    btn.classList.toggle('active-lang', btn.textContent.toLowerCase() === currentUILang);
  });
  renderStories(filteredStories);
  renderSpotlight();
}

function setUILang(lang) {
  currentUILang = lang;
  applyUILang();
}

function renderSpotlight() {
  const card = document.getElementById('spotlight-card');
  if (!card) return;
  const spotlightStory = stories.find(story => story.type === 'branch') || stories[0];
  if (!spotlightStory) return;
  card.innerHTML = `
    <img class="spotlight-cover" src="${spotlightStory.cover}" alt="${spotlightStory.title}">
    <div class="spotlight-overlay">
      <div class="spotlight-meta">
        <span class="spotlight-pill">${getUIText('spotlight_label')}</span>
        <span class="story-mode">${spotlightStory.type === 'branch' ? getUIText('branch_story') : getUIText('tournament')}</span>
      </div>
      <h3 class="spotlight-title">${spotlightStory.title}</h3>
      <p class="spotlight-desc">${spotlightStory.description}</p>
      <button class="play-btn" onclick="openStory('${spotlightStory.key}')">${getUIText('spotlight_action')}</button>
    </div>
  `;
}

const originalUpdateTopbarUI = updateTopbarUI;
updateTopbarUI = function () {
  originalUpdateTopbarUI();
  const { energy } = computeCurrentEnergy();
  const heroEnergy = document.getElementById('hero-energy-count');
  const shopDiamond = document.getElementById('shop-diamond-count');
  if (heroEnergy) heroEnergy.textContent = `${energy}/${MAX_ENERGY}`;
  if (shopDiamond) shopDiamond.textContent = getDiamonds();
};

renderStories = function(data = filteredStories) {
  const grid = document.getElementById('story-grid');
  if (!grid) return;
  grid.innerHTML = '';

  data.forEach(story => {
    const card = document.createElement('div');
    card.className = 'story-card';
    card.innerHTML = `
      <img src="${story.cover}" alt="${story.title}">
      <div class="story-overlay">
        <span class="story-tag">${story.category.toUpperCase()}</span>
        <h4>${story.title}</h4>
        <p class="story-summary">${story.description}</p>
        <div class="story-footer">
          <button onclick="openStory('${story.key}')">${getUIText('open_story')}</button>
          <span class="story-mode">${story.type === 'branch' ? getUIText('branch_story') : getUIText('tournament')}</span>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  if (data.length === 0) {
    grid.innerHTML = `<p class="empty-text">No stories found.</p>`;
  }
};

function openShopModal() {
  const modal = document.getElementById('shop-modal');
  if (modal) modal.style.display = 'block';
  updateTopbarUI();
}

function closeShopModal() {
  const modal = document.getElementById('shop-modal');
  if (modal) modal.style.display = 'none';
}

function setDiamonds(value) {
  localStorage.setItem('oak_diamonds', Math.max(0, value));
  updateTopbarUI();
}

function buyEnergyWithDiamonds(energyAmount, diamondCost) {
  const diamonds = getDiamonds();
  if (diamonds < diamondCost) {
    alert(currentUILang === 'tr' ? 'Yeterli elmas yok.' : 'Not enough diamonds.');
    return;
  }
  const { energy } = computeCurrentEnergy();
  setDiamonds(diamonds - diamondCost);
  setEnergy(Math.min(MAX_ENERGY, energy + energyAmount));
  updateTopbarUI();
}

function getAdRewardData() {
  const today = new Date().toISOString().slice(0, 10);
  const storedDay = localStorage.getItem('oak_ad_day');
  if (storedDay !== today) {
    localStorage.setItem('oak_ad_day', today);
    localStorage.setItem('oak_ad_claims', '0');
    return 0;
  }
  return parseInt(localStorage.getItem('oak_ad_claims') ?? '0');
}

function claimAdDiamonds() {
  const claims = getAdRewardData();
  if (claims >= 3) {
    alert(currentUILang === 'tr' ? 'Bugun icin reklam odulleri bitti.' : 'You already claimed all ad rewards for today.');
    return;
  }
  localStorage.setItem('oak_ad_claims', String(claims + 1));
  addDiamonds(20);
  alert(currentUILang === 'tr' ? '20 elmas kazandin.' : 'You earned 20 diamonds.');
}

const originalOpenStory = openStory;
openStory = function(storyKey) {
  originalOpenStory(storyKey);
  const startButton = document.getElementById('play-btn');
  if (startButton && selectedStory) {
    startButton.textContent = selectedStory.type === 'branch' ? getUIText('open_story') : getUIText('tournament');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  updateTopbarUI();
  renderStories(filteredStories);
  renderSpotlight();
  applyUILang();
});
