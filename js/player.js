// Track Database
const trackList = [
  {
    id: 0,
    title: "Neon Eclipse (Radio Edit)",
    artist: "Aria Vance",
    category: "dj",
    duration: "6:12",
    file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "assets/album_art.png"
  },
  {
    id: 1,
    title: "Chasing Shadows (Main Theme)",
    artist: "Aria Vance",
    category: "score",
    duration: "7:05",
    file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "assets/studio_console.png"
  },
  {
    id: 2,
    title: "Ocean Breeze",
    artist: "Aria Vance feat. Lyla",
    category: "singer",
    duration: "5:02",
    file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    cover: "assets/live_singer.png"
  },
  {
    id: 3,
    title: "Ibiza Opening Mix 2026",
    artist: "Aria Vance Live",
    category: "dj",
    duration: "6:03",
    file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    cover: "assets/dj_decks.png"
  },
  {
    id: 4,
    title: "Symphony of the Night",
    artist: "Aria Vance",
    category: "score",
    duration: "9:42",
    file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    cover: "assets/studio_console.png"
  },
  {
    id: 5,
    title: "Lost in Your Gaze",
    artist: "Aria Vance",
    category: "singer",
    duration: "5:38",
    file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    cover: "assets/hero_dj.png"
  }
];

// Player State variables
let currentTrackIndex = 0;
let isPlaying = false;
let isLooping = false;
let isShuffling = false;

// DOM Elements
const audio = document.getElementById('main-audio-element');
const btnPlay = document.getElementById('btn-play');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnLoop = document.getElementById('btn-loop');
const btnShuffle = document.getElementById('btn-shuffle');
const volumeSlider = document.getElementById('volume-slider');

const playerArt = document.getElementById('player-art');
const playerTitle = document.getElementById('player-title');
const playerArtist = document.getElementById('player-artist');
const visualizer = document.getElementById('visualizer');
const visualizerBars = document.querySelectorAll('.visualizer-bar');

const progressWrap = document.getElementById('progress-wrap');
const progressFill = document.getElementById('progress-fill');
const timeCurrent = document.getElementById('time-current');
const timeDuration = document.getElementById('time-duration');

const trackListContainer = document.getElementById('track-list-container');
const tabButtons = document.querySelectorAll('.music-tab');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderTrackList('all');
  loadTrack(currentTrackIndex);
  setupEventListeners();
});

// Load Track details into elements
function loadTrack(index) {
  currentTrackIndex = index;
  const track = trackList[currentTrackIndex];
  
  audio.src = track.file;
  playerTitle.textContent = track.title;
  playerArtist.textContent = track.artist;
  playerArt.src = track.cover;
  
  timeCurrent.textContent = "0:00";
  timeDuration.textContent = track.duration;
  progressFill.style.width = "0%";
  
  // Highlight active track item in lists
  const trackItems = document.querySelectorAll('.track-item');
  trackItems.forEach(item => {
    if (parseInt(item.getAttribute('data-id')) === currentTrackIndex) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
}

// Play/Pause Action
function togglePlay() {
  if (isPlaying) {
    pauseTrack();
  } else {
    playTrack();
  }
}

function playTrack() {
  isPlaying = true;
  audio.play().catch(e => console.log("Audio play failed or interrupted:", e));
  btnPlay.textContent = "⏸";
  playerArt.classList.add('playing');
  visualizerBars.forEach(bar => bar.classList.add('playing'));
}

function pauseTrack() {
  isPlaying = false;
  audio.pause();
  btnPlay.textContent = "▶";
  playerArt.classList.remove('playing');
  visualizerBars.forEach(bar => bar.classList.remove('playing'));
}

// Next/Prev Navigation
function prevTrack() {
  let prevIndex = currentTrackIndex - 1;
  if (prevIndex < 0) {
    prevIndex = trackList.length - 1;
  }
  loadTrack(prevIndex);
  if (isPlaying) playTrack();
}

function nextTrack() {
  if (isShuffling) {
    let randomIndex = currentTrackIndex;
    while (randomIndex === currentTrackIndex && trackList.length > 1) {
      randomIndex = Math.floor(Math.random() * trackList.length);
    }
    loadTrack(randomIndex);
  } else {
    let nextIndex = currentTrackIndex + 1;
    if (nextIndex >= trackList.length) {
      nextIndex = 0;
    }
    loadTrack(nextIndex);
  }
  if (isPlaying) playTrack();
}

// Format seconds into MM:SS
function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// Setup Event Listeners
function setupEventListeners() {
  // Play button
  btnPlay.addEventListener('click', togglePlay);
  
  // Previous / Next
  btnPrev.addEventListener('click', prevTrack);
  btnNext.addEventListener('click', nextTrack);
  
  // Repeat/Loop Mode
  btnLoop.addEventListener('click', () => {
    isLooping = !isLooping;
    btnLoop.classList.toggle('active', isLooping);
    showNotification(isLooping ? "Track Repeat Enabled" : "Track Repeat Disabled");
  });
  
  // Shuffle Mode
  btnShuffle.addEventListener('click', () => {
    isShuffling = !isShuffling;
    btnShuffle.classList.toggle('active', isShuffling);
    showNotification(isShuffling ? "Shuffle Playlist Enabled" : "Shuffle Playlist Disabled");
  });
  
  // Audio playback progress
  audio.addEventListener('timeupdate', () => {
    const currentTime = audio.currentTime;
    const duration = audio.duration;
    
    if (duration) {
      const progressPercent = (currentTime / duration) * 100;
      progressFill.style.width = `${progressPercent}%`;
      timeCurrent.textContent = formatTime(currentTime);
      timeDuration.textContent = formatTime(duration);
    }
  });
  
  // Track ends behavior
  audio.addEventListener('ended', () => {
    if (isLooping) {
      audio.currentTime = 0;
      playTrack();
    } else {
      nextTrack();
    }
  });

  // Clicking/seeking progress bar
  progressWrap.addEventListener('click', (e) => {
    const width = progressWrap.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    if (duration) {
      audio.currentTime = (clickX / width) * duration;
    }
  });

  // Volume Slider change
  volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value;
  });

  // Playlist category tabs switching
  tabButtons.forEach(tab => {
    tab.addEventListener('click', (e) => {
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tab.classList.add('active');
      
      const category = tab.getAttribute('data-category');
      renderTrackList(category);
    });
  });
}

// Render the playlist tracks to UI
function renderTrackList(category) {
  trackListContainer.innerHTML = '';
  
  const filteredTracks = category === 'all' 
    ? trackList 
    : trackList.filter(t => t.category === category);
    
  if (filteredTracks.length === 0) {
    trackListContainer.innerHTML = '<p style="color:var(--text-muted); text-align:center; padding: 2rem;">No tracks found in this category.</p>';
    return;
  }
  
  filteredTracks.forEach((track, i) => {
    const item = document.createElement('div');
    item.className = 'track-item';
    item.setAttribute('data-id', track.id);
    if (track.id === currentTrackIndex) {
      item.classList.add('active');
    }
    
    // Nice friendly label names for categories
    const catLabel = track.category === 'score' ? 'Film Score' : track.category === 'singer' ? 'Vocal Performance' : 'DJ / Remix';
    
    item.innerHTML = `
      <div class="track-num">${String(i + 1).padStart(2, '0')}</div>
      <div class="track-info">
        <h4 class="track-title">${track.title}</h4>
        <span class="track-category">${catLabel}</span>
      </div>
      <div class="track-duration">${track.duration}</div>
      <button class="track-play-btn" aria-label="Play track">▶</button>
    `;
    
    // Add Click listener to play this track
    item.addEventListener('click', () => {
      if (currentTrackIndex === track.id) {
        togglePlay();
      } else {
        loadTrack(track.id);
        playTrack();
      }
    });
    
    trackListContainer.appendChild(item);
  });
}
