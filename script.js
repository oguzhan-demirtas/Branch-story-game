const MAX_ENERGY = 20;
const ENERGY_REGEN_MS = 0.2 * 60 * 1000;
const MAX_SPINS_FREE = 1;
const MAX_SPINS_AD = 1;
const LIKE_ENDPOINTS = [window.OAK_LIKES_ENDPOINT, document.body.dataset.likesEndpoint].filter(Boolean);

const STORY_ENERGY_COST = {
  "loop-2359": 4,
  "ember-crown": 4,
  "clockwork-heist": 4,
  "signal-zero": 4,
  "dead-signal": 4
};

const WHEEL_SEGMENTS = [
  { label: "1 Energy", color: "#275e47", reward: { type: "energy", val: 1 } },
  { label: "10 Diamonds", color: "#2c4965", reward: { type: "diamond", val: 10 } },
  { label: "2 Energy", color: "#50692b", reward: { type: "energy", val: 2 } },
  { label: "Empty", color: "#4d4538", reward: { type: "empty", val: 0 } },
  { label: "25 Diamonds", color: "#234a7c", reward: { type: "diamond", val: 25 } },
  { label: "3 Energy", color: "#7f5f28", reward: { type: "energy", val: 3 } },
  { label: "Extra Spin", color: "#563063", reward: { type: "spin", val: 1 } },
  { label: "Empty", color: "#3a3733", reward: { type: "empty", val: 0 } }
];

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
    type: "branch",
    seedLikes: 842,
    likes: 842
  },
  {
    key: "signal-zero",
    title: "Signal Zero",
    category: "sci-fi",
    description: "Year 2147. You are alone at humanity's last signal station. One impossible transmission learns your heartbeat.",
    cover: "images/Signal_zero_pic.png",
    overview: "A lonely sci-fi thriller set at the last human signal station in the Arctic. One impossible transmission arrives from deep space, and every answer pushes you closer to first contact, paranoia, and a choice no one else is awake to make.",
    characters: [
      { name: "You", role: "The lone operator standing between silence and contact." },
      { name: "ARIA", role: "The station AI whose calm voice may be hiding too much." },
      { name: "The Signal", role: "An intelligent transmission that seems to know you personally." },
      { name: "Humanity", role: "The unseen world depending on a decision made in isolation." }
    ],
    type: "branch",
    seedLikes: 917,
    likes: 917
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
    type: "branch",
    seedLikes: 1014,
    likes: 1014
  },
  {
    key: "clockwork-heist",
    title: "Clockwork Heist",
    category: "mystery",
    description: "Board a flying casino train, outsmart nobles and thieves, and decide whether the score is worth your heart.",
    cover: "images/Clockwork_heist_pic.png",
    overview: "A stylish sky-train caper where glamour, theft, and class tension collide above the clouds. What begins as a heist can become a revolution, a romance, or a disaster depending on how far you are willing to push the night.",
    characters: [
      { name: "You", role: "The planner holding the crew, the score, and the risk together." },
      { name: "Liora", role: "A rival thief who might become your best ally or biggest problem." },
      { name: "The Crew", role: "A chaotic team with their own hopes riding on the job." },
      { name: "The Conductor", role: "A polished enemy who knows how to lose with style." }
    ],
    type: "branch",
    seedLikes: 1262,
    likes: 1262
  },
  {
    key: "dead-signal",
    title: "Dead Signal",
    category: "sci-fi",
    description: "Voss City, 2031. A murdered informant sends you one last message and pulls you into Project ECHO.",
    cover: "images/Dead_signal_pic.png",
    overview: "A noir detective mystery set in the future city of Voss. Uncover what happened inside Project ECHO and why the last message was sent to you.",
    characters: [
      { name: "You", role: "The chosen investigator with a fragmented past." },
      { name: "Aurora Voss", role: "The dead lead researcher whose secrets are still moving the case." },
      { name: "Felix Crane", role: "The security chief who controls what others are allowed to know." },
      { name: "Nadia Osei", role: "A frightened lab assistant trapped between truth and survival." }
    ],
    type: "branch",
    seedLikes: 788,
    likes: 788
  }
];

const comingSoonItems = [
  {
    title: "Ashfall Protocol",
    badge: "Coming soon",
    detail: "Military sci-fi route teased with a locked card, blurred art, and release countdown energy.",
    status: "12 days"
  },
  {
    title: "Velvet Court",
    badge: "Locked preview",
    detail: "A romance intrigue drop reserved for a future premium season update.",
    status: "Reveal planned"
  },
  {
    title: "Night Library",
    badge: "Soon",
    detail: "Anthology-style mystery collection planned as a flexible editorial release slot.",
    status: "Editorial slot"
  }
];

const UI_TEXTS = {
  en: {
    search_placeholder: "Search stories, moods, endings...",
    open_story: "Open story",
    spotlight_label: "Featured of the Week",
    spotlight_action: "Open featured story",
    likes_suffix: "likes",
    spin_ready: "FREE SPIN",
    spin_used: "WATCH AD",
    spin_done: "DONE"
  },
  tr: {
    search_placeholder: "Hikaye, tema veya son ara...",
    open_story: "Hikayeyi ac",
    spotlight_label: "Haftanin one cikani",
    spotlight_action: "One cikan hikayeyi ac",
    likes_suffix: "begeni",
    spin_ready: "UCRETSIZ",
    spin_used: "REKLAM",
    spin_done: "BITTI"
  }
};

let currentUILang = "en";
let filteredStories = [...stories];
let selectedStory = null;
let currentItems = [];
let nextRound = [];
let currentIndex = 0;
let activeCategory = "all";
let wheelRotation = 0;
let isSpinning = false;
let activeMarketTab = "energy";
let bonusSpinUnlocked = false;

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getUIText(key) {
  return UI_TEXTS[currentUILang]?.[key] || UI_TEXTS.en[key] || key;
}

function sortStoriesByLikes() {
  stories.sort((a, b) => b.likes - a.likes);
}

function normalizeLikePayload(payload) {
  if (Array.isArray(payload)) {
    return Object.fromEntries(payload.map((item) => [item.key, Number(item.likes)]));
  }

  if (payload && Array.isArray(payload.stories)) {
    return Object.fromEntries(payload.stories.map((item) => [item.key, Number(item.likes)]));
  }

  if (payload && typeof payload === "object") {
    return Object.fromEntries(
      Object.entries(payload).map(([key, value]) => [key, Number(typeof value === "object" ? value.likes : value)])
    );
  }

  return {};
}

async function loadStoryLikes() {
  for (const endpoint of LIKE_ENDPOINTS) {
    try {
      const response = await fetch(endpoint, { cache: "no-store" });
      if (!response.ok) continue;

      const payload = await response.json();
      const likeMap = normalizeLikePayload(payload);
      let applied = false;

      stories.forEach((story) => {
        if (Number.isFinite(likeMap[story.key])) {
          story.likes = likeMap[story.key];
          applied = true;
        }
      });

      if (applied) {
        sortStoriesByLikes();
        applyFilters();
        renderSpotlight();
        return;
      }
    } catch (error) {
      console.warn("Like source unavailable:", endpoint, error);
    }
  }

  stories.forEach((story) => {
    story.likes = story.seedLikes;
  });
  sortStoriesByLikes();
  applyFilters();
  renderSpotlight();
}

function getEnergyData() {
  const energy = parseInt(localStorage.getItem("oak_energy") ?? String(MAX_ENERGY), 10);
  const lastTime = parseInt(localStorage.getItem("oak_last_energy") ?? String(Date.now()), 10);
  return { energy, lastTime };
}

function computeCurrentEnergy() {
  let { energy, lastTime } = getEnergyData();

  if (energy < MAX_ENERGY) {
    const elapsed = Date.now() - lastTime;
    const gained = Math.floor(elapsed / ENERGY_REGEN_MS);
    if (gained > 0) {
      energy = Math.min(MAX_ENERGY, energy + gained);
      lastTime += gained * ENERGY_REGEN_MS;
      localStorage.setItem("oak_energy", String(energy));
      localStorage.setItem("oak_last_energy", String(lastTime));
    }
  }

  return { energy, lastTime };
}

function setEnergy(value) {
  localStorage.setItem("oak_energy", String(Math.max(0, Math.min(MAX_ENERGY, value))));
  localStorage.setItem("oak_last_energy", String(Date.now()));
}

function spendEnergy(amount) {
  const { energy } = computeCurrentEnergy();
  if (energy < amount) return false;
  setEnergy(energy - amount);
  updateResourceUI();
  return true;
}

function getDiamonds() {
  return parseInt(localStorage.getItem("oak_diamonds") ?? "0", 10);
}

function setDiamonds(value) {
  localStorage.setItem("oak_diamonds", String(Math.max(0, value)));
  updateResourceUI();
}

function addDiamonds(amount) {
  setDiamonds(getDiamonds() + amount);
}

function updateResourceUI() {
  const { energy } = computeCurrentEnergy();
  const diamonds = getDiamonds();

  const headerEnergy = document.getElementById("header-energy-count");
  const diamondCount = document.getElementById("diamond-count");
  const marketDiamond = document.getElementById("market-diamond-count");
  const homeDiamond = document.getElementById("home-diamond-count");

  if (headerEnergy) headerEnergy.textContent = `${energy}/${MAX_ENERGY}`;
  if (diamondCount) diamondCount.textContent = String(diamonds);
  if (marketDiamond) marketDiamond.textContent = String(diamonds);
  if (homeDiamond) homeDiamond.textContent = String(diamonds);
}

function startEnergyTimer() {
  setInterval(() => {
    computeCurrentEnergy();
    updateResourceUI();
    updateDetailEnergyCost(selectedStory?.key);
  }, 1000);
}

function updateDetailEnergyCost(storyKey) {
  if (!storyKey) return;

  const cost = STORY_ENERGY_COST[storyKey] ?? 3;
  const { energy, lastTime } = computeCurrentEnergy();
  const costText = document.getElementById("energy-cost-text");
  const warning = document.getElementById("energy-warning");
  const playBtn = document.getElementById("play-btn");

  if (costText) costText.textContent = `Costs ${cost} Energy`;

  if (energy < cost) {
    const needed = cost - energy;
    const remaining = needed * ENERGY_REGEN_MS - ((Date.now() - lastTime) % ENERGY_REGEN_MS);
    const mins = Math.floor(remaining / 60000);
    const secs = Math.floor((remaining % 60000) / 1000);
    const warningTimer = document.getElementById("warning-timer");

    if (warning) warning.classList.remove("hidden");
    if (warningTimer) warningTimer.textContent = `${mins}m ${secs}s`;
    if (playBtn) playBtn.disabled = true;
    return;
  }

  if (warning) warning.classList.add("hidden");
  if (playBtn) playBtn.disabled = false;
}

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

function getSpinCount() {
  const today = getTodayStr();
  const saved = localStorage.getItem("oak_last_spin");

  if (saved !== today) {
    localStorage.setItem("oak_last_spin", today);
    localStorage.setItem("oak_spin_count", "0");
    return 0;
  }

  return parseInt(localStorage.getItem("oak_spin_count") ?? "0", 10);
}

function incrementSpin() {
  localStorage.setItem("oak_spin_count", String(getSpinCount() + 1));
}

function updateSpinUI() {
  const count = getSpinCount();
  const spinButton = document.getElementById("spin-core-btn");
  const adButton = document.getElementById("watch-ad-btn");
  const statusEl = document.getElementById("spin-status");
  const badgeEl = document.getElementById("spin-ready-label");
  const homeBadge = document.getElementById("spin-badge");

  if (!spinButton || !adButton || !statusEl || !badgeEl || !homeBadge) return;

  if (count === 0) {
    bonusSpinUnlocked = false;
    spinButton.disabled = false;
    adButton.classList.add("hidden");
    statusEl.textContent = "Your free daily spin is ready.";
    badgeEl.textContent = getUIText("spin_ready");
    homeBadge.textContent = getUIText("spin_ready");
  } else if (count < MAX_SPINS_FREE + MAX_SPINS_AD && bonusSpinUnlocked) {
    spinButton.disabled = false;
    adButton.classList.add("hidden");
    statusEl.textContent = "Bonus spin unlocked. Spin again.";
    badgeEl.textContent = "BONUS";
    homeBadge.textContent = "BONUS";
  } else if (count < MAX_SPINS_FREE + MAX_SPINS_AD) {
    spinButton.disabled = true;
    adButton.classList.remove("hidden");
    adButton.disabled = false;
    statusEl.textContent = "Free spin used. Watch an ad to unlock one more.";
    badgeEl.textContent = getUIText("spin_used");
    homeBadge.textContent = getUIText("spin_used");
  } else {
    spinButton.disabled = true;
    adButton.classList.add("hidden");
    statusEl.textContent = "All spins used today. Come back tomorrow.";
    badgeEl.textContent = getUIText("spin_done");
    homeBadge.textContent = getUIText("spin_done");
  }
}

function drawWheel(rotation) {
  const canvas = document.getElementById("spin-wheel");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const size = canvas.width;
  const cx = size / 2;
  const cy = size / 2;
  const r = 208;
  const arc = (Math.PI * 2) / WHEEL_SEGMENTS.length;

  ctx.clearRect(0, 0, size, size);

  ctx.beginPath();
  ctx.arc(cx, cy, r + 20, 0, Math.PI * 2);
  const outerGlow = ctx.createRadialGradient(cx, cy, r - 40, cx, cy, r + 28);
  outerGlow.addColorStop(0, "rgba(255, 194, 84, 0.04)");
  outerGlow.addColorStop(0.72, "rgba(255, 194, 84, 0.28)");
  outerGlow.addColorStop(1, "rgba(255, 194, 84, 0)");
  ctx.fillStyle = outerGlow;
  ctx.fill();

  WHEEL_SEGMENTS.forEach((segment, index) => {
    const start = rotation + index * arc - Math.PI / 2;
    const end = start + arc;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, end);
    ctx.closePath();
    ctx.fillStyle = segment.color;
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 216, 148, 0.26)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(start + arc / 2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#f7eddc";
    ctx.font = "700 20px Manrope";
    ctx.fillText(segment.label, r - 22, 8);
    ctx.restore();
  });

  ctx.beginPath();
  ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255, 206, 103, 0.82)";
  ctx.lineWidth = 8;
  ctx.shadowColor = "rgba(255, 196, 92, 0.36)";
  ctx.shadowBlur = 24;
  ctx.stroke();
  ctx.shadowBlur = 0;

  ctx.beginPath();
  ctx.arc(cx, cy, 58, 0, Math.PI * 2);
  const centerGradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, 58);
  centerGradient.addColorStop(0, "#ffe29a");
  centerGradient.addColorStop(1, "#d08c31");
  ctx.fillStyle = centerGradient;
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 241, 212, 0.45)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = "#171105";
  ctx.font = "700 22px Cinzel";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("SPIN", cx, cy);
}

function doSpin() {
  if (isSpinning) return;

  const count = getSpinCount();
  if (count >= MAX_SPINS_FREE + MAX_SPINS_AD) return;

  isSpinning = true;
  bonusSpinUnlocked = false;
  const spinButton = document.getElementById("spin-core-btn");
  if (spinButton) spinButton.disabled = true;

  const chosenIndex = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
  const arc = (Math.PI * 2) / WHEEL_SEGMENTS.length;
  const targetAngle = -(chosenIndex * arc + arc / 2);
  const spins = 7 + Math.random() * 3;
  const finalRotation = targetAngle + spins * Math.PI * 2;
  const startRotation = wheelRotation;
  const duration = 4200;
  const startTime = performance.now();

  function animate(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    wheelRotation = startRotation + (finalRotation - startRotation) * eased;
    drawWheel(wheelRotation);

    if (progress < 1) {
      requestAnimationFrame(animate);
      return;
    }

    wheelRotation = finalRotation % (Math.PI * 2);
    isSpinning = false;
    incrementSpin();
    applySpinReward(WHEEL_SEGMENTS[chosenIndex]);
    updateSpinUI();
  }

  requestAnimationFrame(animate);
}

function watchAd() {
  const adButton = document.getElementById("watch-ad-btn");
  const statusEl = document.getElementById("spin-status");
  const spinButton = document.getElementById("spin-core-btn");

  if (!adButton || !statusEl || !spinButton) return;

  adButton.disabled = true;
  statusEl.textContent = "Playing ad... 5s";
  let remaining = 5;

  const interval = setInterval(() => {
    remaining -= 1;
    statusEl.textContent = `Playing ad... ${remaining}s`;

    if (remaining <= 0) {
      clearInterval(interval);
      statusEl.textContent = "Ad finished. Bonus spin unlocked.";
      bonusSpinUnlocked = true;
      spinButton.disabled = false;
      adButton.classList.add("hidden");
    }
  }, 1000);
}

function applySpinReward(segment) {
  const { type, val } = segment.reward;
  let icon = "";
  let text = "";

  if (type === "energy") {
    const { energy } = computeCurrentEnergy();
    setEnergy(Math.min(MAX_ENERGY, energy + val));
    icon = "Energy";
    text = `+${val} Energy`;
  } else if (type === "diamond") {
    addDiamonds(val);
    icon = "Diamonds";
    text = `+${val} Diamonds`;
  } else if (type === "spin") {
    localStorage.setItem("oak_spin_count", String(Math.max(0, getSpinCount() - 1)));
    icon = "Spin";
    text = "Extra spin unlocked";
  } else {
    icon = "Empty";
    text = "No reward this time";
  }

  updateResourceUI();
  showWinPopup(icon, text);
}

function showWinPopup(icon, text) {
  const popup = document.getElementById("win-popup");
  const iconEl = document.getElementById("win-icon");
  const textEl = document.getElementById("win-text");
  if (!popup || !iconEl || !textEl) return;

  iconEl.textContent = icon;
  textEl.textContent = text;
  popup.classList.remove("hidden");
}

function closeWinPopup() {
  const popup = document.getElementById("win-popup");
  if (popup) popup.classList.add("hidden");
}

function applyUILang() {
  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.placeholder = getUIText("search_placeholder");

  document.querySelectorAll(".lang-pill").forEach((button) => {
    button.classList.toggle("active-lang", button.textContent.toLowerCase() === currentUILang);
  });

  renderSpotlight();
  renderStories(filteredStories);
  renderComingSoon();
  updateSpinUI();
}

function setUILang(lang) {
  currentUILang = lang;
  applyUILang();
}

function syncActiveNav(screenId) {
  document.querySelectorAll(".top-nav-link").forEach((button) => {
    button.classList.toggle("active-nav", button.dataset.target === screenId);
  });
}

function showScreen(screenId) {
  document.querySelectorAll(".page").forEach((page) => page.classList.remove("active"));
  const page = document.getElementById(screenId);
  if (page) page.classList.add("active");
  syncActiveNav(screenId);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openSpinScreen() {
  showScreen("spin-screen");
  drawWheel(wheelRotation);
  updateSpinUI();
}

function openShopModal() {
  showScreen("market-screen");
  setMarketTab(activeMarketTab);
  updateResourceUI();
}

function setMarketTab(tab) {
  activeMarketTab = tab;
  document.querySelectorAll(".market-tab").forEach((button) => {
    button.classList.toggle("active-market-tab", button.dataset.marketTab === tab);
  });

  document.querySelectorAll(".market-group").forEach((group) => {
    group.classList.toggle("active-market-group", group.dataset.marketGroup === tab);
  });
}

function renderSpotlight() {
  const card = document.getElementById("spotlight-card");
  if (!card || stories.length === 0) return;

  const story = stories[0];
  card.innerHTML = `
    <img class="spotlight-cover" src="${escapeHtml(story.cover)}" alt="${escapeHtml(story.title)}">
    <div class="spotlight-overlay">
      <div class="spotlight-meta">
        <span class="panel-label">${escapeHtml(getUIText("spotlight_label"))}</span>
        <span class="story-likes">${story.likes} ${escapeHtml(getUIText("likes_suffix"))}</span>
      </div>
      <h2 class="spotlight-title">${escapeHtml(story.title)}</h2>
      <p class="spotlight-desc">${escapeHtml(story.description)}</p>
      <div class="spotlight-meta">
        <span class="story-tag">${escapeHtml(story.category)}</span>
        <button class="story-action-button" type="button" onclick="openStory('${story.key}')">${escapeHtml(getUIText("spotlight_action"))}</button>
      </div>
    </div>
  `;
}

function renderStories(data = filteredStories) {
  const grid = document.getElementById("story-grid");
  if (!grid) return;

  if (data.length === 0) {
    grid.innerHTML = `<p class="empty-text">No stories match your filters right now.</p>`;
    return;
  }

  grid.innerHTML = data.map((story) => `
    <article class="story-card">
      <img src="${escapeHtml(story.cover)}" alt="${escapeHtml(story.title)}">
      <div class="story-overlay">
        <span class="story-tag">${escapeHtml(story.category)}</span>
        <h3>${escapeHtml(story.title)}</h3>
        <p>${escapeHtml(story.description)}</p>
        <div class="story-footer">
          <span class="story-likes">${story.likes} ${escapeHtml(getUIText("likes_suffix"))}</span>
          <button class="story-action-button" type="button" onclick="openStory('${story.key}')">${escapeHtml(getUIText("open_story"))}</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderComingSoon() {
  const grid = document.getElementById("coming-grid");
  if (!grid) return;

  grid.innerHTML = comingSoonItems.map((item) => `
    <article class="coming-card">
      <div class="blurred-art" aria-hidden="true"></div>
      <span class="panel-label">${escapeHtml(item.badge)}</span>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.detail)}</p>
      <div class="story-footer">
        <span class="locked-chip">Locked</span>
        <span class="countdown">${escapeHtml(item.status)}</span>
      </div>
    </article>
  `).join("");
}

function filterByCategory(category) {
  activeCategory = category;
  document.querySelectorAll(".filter-chip").forEach((button) => {
    button.classList.toggle("active-chip", button.dataset.category === category);
  });
  applyFilters();
}

function filterStories() {
  applyFilters();
}

function applyFilters() {
  const query = (document.getElementById("search-input")?.value || "").trim().toLowerCase();

  filteredStories = stories.filter((story) => {
    const matchesCategory = activeCategory === "all" || story.category === activeCategory;
    const matchesSearch =
      story.title.toLowerCase().includes(query) ||
      story.description.toLowerCase().includes(query) ||
      story.category.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  renderStories(filteredStories);
}

function openStory(storyKey) {
  selectedStory = stories.find((story) => story.key === storyKey);
  if (!selectedStory) return;

  const detailImage = document.getElementById("detail-image");
  const detailTitle = document.getElementById("detail-title");
  const detailDescription = document.getElementById("detail-description");
  const detailCategory = document.getElementById("detail-category");
  const detailOverview = document.getElementById("detail-overview");
  const detailLikes = document.getElementById("detail-likes");
  const charactersEl = document.getElementById("detail-characters");

  if (detailImage) detailImage.src = selectedStory.cover;
  if (detailTitle) detailTitle.textContent = selectedStory.title;
  if (detailDescription) detailDescription.textContent = selectedStory.description;
  if (detailCategory) detailCategory.textContent = selectedStory.category.toUpperCase();
  if (detailOverview) detailOverview.textContent = selectedStory.overview || selectedStory.description;
  if (detailLikes) detailLikes.textContent = `${selectedStory.likes} ${getUIText("likes_suffix")}`;

  if (charactersEl) {
    charactersEl.innerHTML = (selectedStory.characters || []).map((character) => `
      <article class="character-card">
        <div class="character-portrait-slot">${escapeHtml(character.name.slice(0, 1).toUpperCase())}</div>
        <div class="character-copy">
          <h3>${escapeHtml(character.name)}</h3>
          <p>${escapeHtml(character.role)}</p>
        </div>
      </article>
    `).join("");
  }

  showScreen("story-detail-screen");
  updateDetailEnergyCost(storyKey);
}

function goHome() {
  showScreen("home-screen");
}

function shuffleArray(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function getRandomEightItems(items) {
  return shuffleArray(items).slice(0, 8);
}

function createItemCover(name) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="700" height="700" viewBox="0 0 700 700">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1a1e27" />
          <stop offset="100%" stop-color="#0d0d0b" />
        </linearGradient>
      </defs>
      <rect width="700" height="700" rx="42" fill="url(#bg)" />
      <circle cx="350" cy="230" r="124" fill="rgba(255,209,122,0.08)" />
      <text x="350" y="420" text-anchor="middle" fill="#f8ead1" font-size="56" font-weight="700" font-family="Arial">${escapeHtml(name)}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function startGame() {
  if (!selectedStory) return;

  const cost = STORY_ENERGY_COST[selectedStory.key] ?? 3;
  if (!spendEnergy(cost)) {
    updateDetailEnergyCost(selectedStory.key);
    return;
  }

  if (selectedStory.type === "branch") {
    if (selectedStory.key === "loop-2359") window.location.href = "23_59story/story.html";
    if (selectedStory.key === "signal-zero") window.location.href = "signal_zero/story.html";
    if (selectedStory.key === "ember-crown") window.location.href = "ember_crown/story.html";
    if (selectedStory.key === "clockwork-heist") window.location.href = "clockwork_heist/story.html";
    if (selectedStory.key === "dead-signal") window.location.href = "dead-signal/story.html";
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

  document.getElementById("round-title").textContent = `Round ${Math.floor(currentIndex / 2) + 1}`;
  document.getElementById("img1").src = item1.image || createItemCover(item1.name);
  document.getElementById("img2").src = item2.image || createItemCover(item2.name);
  document.getElementById("name1").textContent = item1.name;
  document.getElementById("name2").textContent = item2.name;
}

function selectWinner(index) {
  const winner = currentItems[currentIndex + index];
  nextRound.push(winner);
  currentIndex += 2;

  if (currentIndex >= currentItems.length) {
    if (nextRound.length === 1) {
      showResult(nextRound[0]);
      return;
    }

    currentItems = shuffleArray(nextRound);
    nextRound = [];
    currentIndex = 0;
  }

  showMatch();
}

function showResult(winner) {
  document.getElementById("winner-img").src = winner.image || createItemCover(winner.name);
  document.getElementById("winner-name").textContent = winner.name;
  showScreen("result-screen");
}

function playAgain() {
  if (!selectedStory) return;
  openStory(selectedStory.key);
}

function buyEnergyWithDiamonds(energyAmount, diamondCost) {
  const diamonds = getDiamonds();
  if (diamonds < diamondCost) {
    alert(currentUILang === "tr" ? "Yeterli elmas yok." : "Not enough diamonds.");
    return;
  }

  const { energy } = computeCurrentEnergy();
  setDiamonds(diamonds - diamondCost);
  setEnergy(Math.min(MAX_ENERGY, energy + energyAmount));
  updateResourceUI();
}

function observeAnimatedCards() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.08 });

  document.querySelectorAll(".story-card, .coming-card, .store-card, .about-card").forEach((element, index) => {
    if (element.dataset.observed === "true") return;
    element.dataset.observed = "true";
    element.style.transitionDelay = `${index * 30}ms`;
    observer.observe(element);
  });
}

function initParticles() {
  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    particles = Array.from({ length: Math.floor((width * height) / 18000) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.1 + 0.5,
      speedX: (Math.random() - 0.5) * 0.22,
      speedY: (Math.random() - 0.5) * 0.22,
      hue: Math.random() > 0.45 ? "255,201,102" : "107,215,255",
      alpha: Math.random() * 0.5 + 0.12
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((particle) => {
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${particle.hue}, ${particle.alpha})`;
      ctx.fill();
      particle.x += particle.speedX;
      particle.y += particle.speedY;

      if (particle.x < -20) particle.x = width + 20;
      if (particle.x > width + 20) particle.x = -20;
      if (particle.y < -20) particle.y = height + 20;
      if (particle.y > height + 20) particle.y = -20;
    });
    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}

function initCursor() {
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  if (!dot || !ring) return;

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;

  document.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
  });

  document.addEventListener("mouseover", (event) => {
    if (event.target.closest("button, a, .story-card, .store-card, .choice-card")) {
      ring.classList.add("ring-hover");
    }
  });

  document.addEventListener("mouseout", (event) => {
    if (event.target.closest("button, a, .story-card, .store-card, .choice-card")) {
      ring.classList.remove("ring-hover");
    }
  });

  document.addEventListener("mousedown", () => ring.classList.add("ring-press"));
  document.addEventListener("mouseup", () => ring.classList.remove("ring-press"));

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate(${ringX - 21}px, ${ringY - 21}px)`;
    requestAnimationFrame(animateRing);
  }

  animateRing();
}

document.addEventListener("DOMContentLoaded", async () => {
  sortStoriesByLikes();
  filteredStories = [...stories];
  updateResourceUI();
  startEnergyTimer();
  initParticles();
  initCursor();
  renderSpotlight();
  renderStories(filteredStories);
  renderComingSoon();
  drawWheel(wheelRotation);
  updateSpinUI();
  setMarketTab(activeMarketTab);
  applyUILang();
  syncActiveNav("home-screen");
  observeAnimatedCards();
  await loadStoryLikes();
  observeAnimatedCards();
});
