// ── SONGS DATA ──
const songs = [
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    duration: 204,
    img: "https://picsum.photos/seed/np/56",
  },
  {
    title: "Stay",
    artist: "Kid LAROI & Justin Bieber",
    duration: 141,
    img: "https://picsum.photos/seed/s2/56",
  },
  {
    title: "Levitating",
    artist: "Dua Lipa",
    duration: 203,
    img: "https://picsum.photos/seed/s3/56",
  },
  {
    title: "Peaches",
    artist: "Justin Bieber",
    duration: 198,
    img: "https://picsum.photos/seed/s4/56",
  },
  {
    title: "Montero",
    artist: "Lil Nas X",
    duration: 137,
    img: "https://picsum.photos/seed/s5/56",
  },
];

// ── STATE ──
let currentSong = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let isLiked = false;
let currentTime = 0;
let volume = 0.7;
let progressInterval = null;

// ── ELEMENTS ──
const playBtn = document.getElementById("play-btn");
const playIcon = document.getElementById("play-icon");
const pauseIcon = document.getElementById("pause-icon");
const shuffleBtn = document.getElementById("shuffle-btn");
const repeatBtn = document.getElementById("repeat-btn");
const likeBtn = document.getElementById("like-btn");
const progressBar = document.getElementById("progress-bar");
const progressFill = document.getElementById("progress-fill");
const currentTimeEl = document.getElementById("current-time");
const totalTimeEl = document.getElementById("total-time");
const volumeBar = document.getElementById("volume-bar");
const volumeFill = document.getElementById("volume-fill");
const playerImg = document.getElementById("player-img");
const playerTitle = document.getElementById("player-title");
const playerArtist = document.getElementById("player-artist");

// ── HELPERS ──
function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function loadSong(index) {
  const song = songs[index];
  playerTitle.textContent = song.title;
  playerArtist.textContent = song.artist;
  playerImg.src = song.img;
  totalTimeEl.textContent = formatTime(song.duration);
  currentTime = 0;
  progressFill.style.width = "0%";
  currentTimeEl.textContent = "0:00";
  isLiked = false;
  likeBtn.style.color = "";
}

function updateProgress() {
  const song = songs[currentSong];
  if (currentTime >= song.duration) {
    if (isRepeat) {
      currentTime = 0;
    } else {
      nextSong();
      return;
    }
  }
  currentTime++;
  const pct = (currentTime / song.duration) * 100;
  progressFill.style.width = pct + "%";
  currentTimeEl.textContent = formatTime(currentTime);
}

function startProgress() {
  clearInterval(progressInterval);
  progressInterval = setInterval(updateProgress, 1000);
}

function stopProgress() {
  clearInterval(progressInterval);
}

// ── PLAY / PAUSE ──
function togglePlay() {
  isPlaying = !isPlaying;
  if (isPlaying) {
    playIcon.style.display = "none";
    pauseIcon.style.display = "block";
    startProgress();
  } else {
    playIcon.style.display = "block";
    pauseIcon.style.display = "none";
    stopProgress();
  }
}

playBtn.addEventListener("click", togglePlay);

// ── NEXT / PREV ──
function nextSong() {
  stopProgress();
  if (isShuffle) {
    currentSong = Math.floor(Math.random() * songs.length);
  } else {
    currentSong = (currentSong + 1) % songs.length;
  }
  loadSong(currentSong);
  if (isPlaying) startProgress();
}

function prevSong() {
  stopProgress();
  if (currentTime > 3) {
    currentTime = 0;
    progressFill.style.width = "0%";
    currentTimeEl.textContent = "0:00";
    if (isPlaying) startProgress();
    return;
  }
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(currentSong);
  if (isPlaying) startProgress();
}

document.querySelectorAll(".ctrl-btn")[1].addEventListener("click", prevSong);
document.querySelectorAll(".ctrl-btn")[2].addEventListener("click", nextSong);

// ── SHUFFLE ──
shuffleBtn.addEventListener("click", () => {
  isShuffle = !isShuffle;
  shuffleBtn.classList.toggle("active", isShuffle);
});

// ── REPEAT ──
repeatBtn.addEventListener("click", () => {
  isRepeat = !isRepeat;
  repeatBtn.classList.toggle("active", isRepeat);
});

// ── LIKE ──
likeBtn.addEventListener("click", () => {
  isLiked = !isLiked;
  likeBtn.classList.toggle("liked", isLiked);
});

// ── PROGRESS BAR CLICK ──
progressBar.addEventListener("click", (e) => {
  const rect = progressBar.getBoundingClientRect();
  const pct = (e.clientX - rect.left) / rect.width;
  currentTime = Math.floor(pct * songs[currentSong].duration);
  progressFill.style.width = pct * 100 + "%";
  currentTimeEl.textContent = formatTime(currentTime);
});

// ── VOLUME ──
volumeBar.addEventListener("click", (e) => {
  const rect = volumeBar.getBoundingClientRect();
  volume = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  volumeFill.style.width = volume * 100 + "%";
});

// ── CARD / QUICK PICK PLAY ──
document.querySelectorAll(".card-play").forEach((btn, i) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    currentSong = i % songs.length;
    loadSong(currentSong);
    isPlaying = true;
    playIcon.style.display = "none";
    pauseIcon.style.display = "block";
    startProgress();
  });
});

document.querySelectorAll(".quick-pick-item").forEach((item, i) => {
  item.addEventListener("click", () => {
    currentSong = i % songs.length;
    loadSong(currentSong);
    isPlaying = true;
    playIcon.style.display = "none";
    pauseIcon.style.display = "block";
    startProgress();
  });
});

// ── PLAYLIST ITEMS ──
document.querySelectorAll(".playlist-item").forEach((item, i) => {
  item.addEventListener("click", () => {
    currentSong = i % songs.length;
    loadSong(currentSong);
    isPlaying = true;
    playIcon.style.display = "none";
    pauseIcon.style.display = "block";
    startProgress();
  });
});

// ── NAV ACTIVE STATE ──
document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("active"));
    item.classList.add("active");
  });
});

// ── INIT ──
loadSong(currentSong);