const USERS = [
  {
    id: "John Doe",
    username: "@GlobalData",
    avatar: "images/spotify-icon.png",
    minutes: "15,800",
    totalGenres: 170,
    age: 21,
    topGenres: [
      { name: "Reggaeton", share: 32, color: "#332C8C" },
      { name: "Dance Pop", share: 25, color: "#e5f86b" },
      { name: "Latin Trap", share: 18, color: "#8aeb88" },
      { name: "Muscia Mexicana", share: 15, color: "#5850B8" },
      { name: "K-Pop", share: 10, color: "#1E1959" }
    ]
  },
  {
    id: "Athena",
    username: "@Tunasuri",
    avatar: "images/athenapfp.jpg",
    minutes: "95,947",
    totalGenres: 273,
    age: 22,
    topGenres: [
      { name: "Anime", share: 35, color: "#332C8C" },
      { name: "Dark Cabaret", share: 24, color: "#e5f86b" },
      { name: "Japanese VGM", share: 19, color: "#8aeb88" },
      { name: "Jazz Pop", share: 12, color: "#5850B8" },
      { name: "Broadway", share: 10, color: "#1E1959" }
    ]
  },
  {
    id: "Genni",
    username: "@Ghostnni",
    avatar: "images/gennipfp.jpg",
    minutes: "18,270",
    totalGenres: 303,
    age: 29,
    topGenres: [
      { name: "Europop", share: 38, color: "#332C8C" },
      { name: "Japanese VGM", share: 22, color: "#e5f86b" },
      { name: "Bedroom Pop", share: 17, color: "#8aeb88" },
      { name: "Anime Rap", share: 13, color: "#5850B8" },
      { name: "Nightcore", share: 10, color: "#1E1959" }
    ]
  },
  {
    id: "Jenicca",
    username: "@soda",
    avatar: "images/jenpfp.jpg",
    minutes: "29,723",
    totalGenres: 298,
    age: 22,
    topGenres: [
      { name: "K-Pop", share: 30, color: "#332C8C" },
      { name: "Anime", share: 26, color: "#e5f86b" },
      { name: "Japanese VGM", share: 20, color: "#8aeb88" },
      { name: "Bedroom Pop", share: 14, color: "#5850B8" },
      { name: "Trap Soul", share: 10, color: "#1E1959" }
    ]
  },
  {
    id: "Tishan",
    username: "@gyrox",
    avatar: "images/tishanpfp.jpg",
    minutes: "46,723",
    totalGenres: 250,
    age: 23,
    topGenres: [
      { name: "Underground Hip Hop", share: 34, color: "#332C8C" },
      { name: "Pop Rap", share: 24, color: "#e5f86b" },
      { name: "Hyperpop", share: 18, color: "#8aeb88" },
      { name: "Art Pop", share: 14, color: "#5850B8" },
      { name: "Bedroom Pop", share: 10, color: "#1E1959" }
    ]
  },
  {
    id: "Wendy",
    username: "@w",
    avatar: "images/wendypfp.jpg",
    minutes: "39,679",
    totalGenres: 237,
    age: 37,
    topGenres: [
      { name: "K-Pop", share: 31, color: "#332C8C" },
      { name: "Anime", share: 25, color: "#e5f86b" },
      { name: "Video Game Music", share: 20, color: "#8aeb88" },
      { name: "Spanish Pop Rock", share: 14, color: "#5850B8" },
      { name: "Bedroom Pop", share: 10, color: "#1E1959" }
    ]
  }
];

const PAGES = ["index.html", "minutes.html", "genres.html", "age.html"];
const STORAGE_KEY = "spotifyWrapped2026_userIndex";
const PAUSE_KEY = "spotifyWrapped2026_paused";

const currentPageIndex = Number(document.body.dataset.page || 0);
let currentUserIndex = Number(localStorage.getItem(STORAGE_KEY)) || 0;
if (currentUserIndex < 0 || currentUserIndex >= USERS.length) currentUserIndex = 0;

let isPaused = localStorage.getItem(PAUSE_KEY) === "true";
let progress = 0;
const SLIDE_DURATION = 6000;

// Render User Dropdown & Active Header Pill
function renderDropdown() {
  const menu = document.getElementById("dropdownMenu");
  if (!menu) return;

   menu.innerHTML = USERS.map((user, idx) => `
    <button class="dropdown-item ${idx === currentUserIndex ? 'active' : ''}" onclick="selectUser(${idx})">
      <span class="dropdown-item-left">
        <span class="avatar-badge">
          <img src="${user.avatar}" alt="${user.username}" />
        </span>
        <span>${user.username}</span>
      </span>
      <span>${idx === currentUserIndex ? '✓' : ''}</span>
    </button>
  `).join("");

   const activeUser = USERS[currentUserIndex];
  document.getElementById("currentAvatar").innerHTML = 
    `<img src="${activeUser.avatar}" alt="${activeUser.username}" />`;
  document.getElementById("currentUsername").textContent = activeUser.username;
}

function toggleDropdown() {
  document.getElementById("dropdownMenu").classList.toggle("open");
}

function selectUser(index) {
  currentUserIndex = index;
  localStorage.setItem(STORAGE_KEY, String(index));
  document.getElementById("dropdownMenu").classList.remove("open");
  progress = 0;
  renderPageData();
}

// Populate Page-Specific Metrics
function renderPageData() {
  const user = USERS[currentUserIndex];
  renderDropdown();
  renderSidebar();

  // Page 01: Dynamic Greeting on index.html
  const greetingEl = document.getElementById("introGreeting");
  if (greetingEl) greetingEl.textContent = `HELLO ${user.id}`;

  // Page 02: Total Minutes
  const minutesEl = document.getElementById("statMinutes");
  if (minutesEl) minutesEl.textContent = user.minutes;

  // Page 03: Total Genres + 5-Slice Donut Chart
  const totalGenresEl = document.getElementById("statTotalGenres");
  const pillsListEl = document.getElementById("genrePillsList");
  const donutContainerEl = document.getElementById("donutChartContainer");

  if (totalGenresEl && pillsListEl && donutContainerEl) {
    totalGenresEl.textContent = user.totalGenres;

    const totalValue = user.topGenres.reduce((sum, g) => sum + g.share, 0);

    pillsListEl.innerHTML = user.topGenres.map((g, idx) => {
      const pct = Math.round((g.share / totalValue) * 100);
      return `
        <div class="genre-pill" onmouseenter="highlightGenre(${idx}, '${g.name}', ${pct})" onmouseleave="resetGenreHighlight()">
          <span class="genre-swatch" style="background:${g.color};"></span>
          <span>${g.name}</span>
          <span class="genre-pct">${pct}%</span>
        </div>
      `;
    }).join("");

    donutContainerEl.innerHTML = `
      ${buildDonutSVG(user.topGenres, totalValue)}
      <div class="donut-center-label" id="donutCenterLabel"><span>TOP 5</span></div>
    `;
  }

  // Page 04: Listening Age
  const ageEl = document.getElementById("statListeningAge");
  if (ageEl) ageEl.textContent = `AGE ${user.age}`;
}

function buildDonutSVG(genres, totalValue) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  const slices = genres.map((g, idx) => {
    const exactPercent = (g.share / totalValue) * 100;
    const roundedPercent = Math.round(exactPercent);
    const dashLength = (exactPercent / 100) * circumference;
    const dashOffset = -((cumulativePercent / 100) * circumference);
    cumulativePercent += exactPercent;

    return `
      <circle
        class="donut-slice"
        cx="50" cy="50" r="${radius}"
        fill="transparent"
        stroke="${g.color}"
        stroke-width="20"
        stroke-dasharray="${dashLength} ${circumference}"
        stroke-dashoffset="${dashOffset}"
        transform="rotate(-90 50 50)"
        onmouseenter="highlightGenre(${idx}, '${g.name}', ${roundedPercent})"
        onmouseleave="resetGenreHighlight()"
      />
    `;
  }).join("");

  return `
    <svg viewBox="0 0 100 100" width="148" height="148">
      ${slices}
      <circle cx="50" cy="50" r="26" fill="#B8F2C8" stroke="#332C8C" stroke-width="2"/>
    </svg>
  `;
}

function highlightGenre(idx, name, share) {
  document.querySelectorAll(".genre-pill").forEach((el, i) => {
    el.classList.toggle("highlighted", i === idx);
  });
  const label = document.getElementById("donutCenterLabel");
  if (label) {
    label.innerHTML = `<span style="font-size:13px;">${share}%</span><span style="font-size:9px;opacity:0.8;">${name}</span>`;
  }
}

function resetGenreHighlight() {
  document.querySelectorAll(".genre-pill").forEach(el => el.classList.remove("highlighted"));
  const label = document.getElementById("donutCenterLabel");
  if (label) {
    label.innerHTML = `<span>TOP 5</span>`;
  }
}

// Render Right Sidebar Links (01 - 04)
function renderSidebar() {
  const sidebar = document.getElementById("rightSidebar");
  if (!sidebar) return;

  const user = USERS[currentUserIndex];
  const items = [
    { num: "01", title: "HOME", sub: "2026 Overview", href: "index.html" },
    { num: "02", title: "TOTAL MINUTES", sub: `${user.minutes} MIN`, href: "minutes.html" },
    { num: "03", title: "TOTAL GENRES", sub: `${user.totalGenres} GENRES`, href: "genres.html" },
    { num: "04", title: "LISTENING AGE", sub: `AGE: ${user.age}`, href: "age.html" }
  ];

  sidebar.innerHTML = items.map((item, idx) => `
    <a href="${item.href}" class="sidebar-card ${idx === currentPageIndex ? 'active' : ''}">
      <span class="sidebar-num">${item.num}</span>
      <div>
        <div class="sidebar-info-title">${item.title}</div>
        <div class="sidebar-info-sub">${item.sub}</div>
      </div>
    </a>
  `).join("");
}

function togglePause() {
  isPaused = !isPaused;
  localStorage.setItem(PAUSE_KEY, String(isPaused));
  updatePauseButton();
}

function updatePauseButton() {
  const btn = document.getElementById("pauseBtn");
  if (btn) btn.innerHTML = isPaused ? "▶" : "❚❚";
}

// Close dropdown on outside click
document.addEventListener("click", (e) => {
  const dropdown = document.getElementById("userDropdown");
  if (dropdown && !dropdown.contains(e.target)) {
    document.getElementById("dropdownMenu").classList.remove("open");
  }
});

// Auto-advance progress bar to the next HTML page
setInterval(() => {
  const activeFill = document.querySelector(".progress-track.active .progress-fill");
  const menuOpen = document.getElementById("dropdownMenu")?.classList.contains("open");

  if (!isPaused && !menuOpen && activeFill) {
    progress += (100 / (SLIDE_DURATION / 100));
    activeFill.style.width = `${Math.min(progress, 100)}%`;

    if (progress >= 100) {
      const nextPage = PAGES[(currentPageIndex + 1) % PAGES.length];
      window.location.href = nextPage;
    }
  }
}, 100);

// Initialize
updatePauseButton();
renderPageData();
