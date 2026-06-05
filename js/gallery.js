// Gallery Media Database
const galleryData = [
  {
    id: 0,
    type: "image",
    category: "dj",
    src: "assets/dj_decks.png",
    title: "Pulsar Festival Live",
    desc: "Closing out the main stage with high-tempo club edits under cyan laser beams."
  },
  {
    id: 1,
    type: "image",
    category: "studio",
    src: "assets/studio_console.png",
    title: "Abbey Recording Studio",
    desc: "Tracking string sections and mixing console parameters for film compositions."
  },
  {
    id: 2,
    type: "image",
    category: "concert",
    src: "assets/live_singer.png",
    title: "Vocal Tour Kickoff",
    desc: "Singing acoustic melodies under spotlights before transitioning to the deck mixers."
  },
  {
    id: 3,
    type: "image",
    category: "dj",
    src: "assets/hero_dj.png",
    title: "Late Night Synthetics",
    desc: "Live DJ and modular synthesizer performance, creating dynamic dance floor loops."
  },
  {
    id: 4,
    type: "video",
    category: "video",
    src: "assets/dj_decks.png",
    videoUrl: "https://www.youtube.com/embed/ysz5S6PUM-U", // Lofi hip hop / electronic beat stream example
    title: "Club Live Recap (Video)",
    desc: "Official recap video showcasing crowd response and track transitions in Ibiza."
  },
  {
    id: 5,
    type: "image",
    category: "studio",
    src: "assets/hero_dj.png",
    title: "Synth Console Tracking",
    desc: "Configuring analog oscillators and MIDI routing on the Moog One Synthesizer."
  },
  {
    id: 6,
    type: "image",
    category: "concert",
    src: "assets/live_singer.png",
    title: "Symphony Orchestra Collab",
    desc: "Aria conducting and performing vocals alongside the London Metropolitan Orchestra."
  },
  {
    id: 7,
    type: "video",
    category: "video",
    src: "assets/studio_console.png",
    videoUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
    title: "Film Score Scoring Session (Video)",
    desc: "Behind the scenes orchestrating the brass section and sound designing at the console."
  }
];

// Gallery state
let activeFilter = 'all';
let currentMediaIndex = 0;
let filteredItems = [];

// DOM Elements
const galleryGrid = document.getElementById('gallery-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxMediaContainer = document.getElementById('lightbox-media-container');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxDesc = document.getElementById('lightbox-desc');
const btnClose = document.getElementById('lightbox-close');
const btnPrev = document.getElementById('lightbox-prev');
const btnNext = document.getElementById('lightbox-next');

document.addEventListener('DOMContentLoaded', () => {
  renderGallery(activeFilter);
  setupGalleryListeners();
});

// Setup click and keyboard listeners
function setupGalleryListeners() {
  // Category Filtering
  filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      activeFilter = btn.getAttribute('data-filter');
      renderGallery(activeFilter);
    });
  });

  // Lightbox close click
  btnClose.addEventListener('click', closeLightbox);
  
  // Close when clicking lightbox backdrop
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Next/Prev Buttons
  btnPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    navigateLightbox(-1);
  });
  
  btnNext.addEventListener('click', (e) => {
    e.stopPropagation();
    navigateLightbox(1);
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });
}

// Render filtered cards to Grid
function renderGallery(filter) {
  galleryGrid.innerHTML = '';
  
  filteredItems = filter === 'all'
    ? galleryData
    : galleryData.filter(item => item.category === filter || (filter === 'video' && item.type === 'video'));

  filteredItems.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = 'gallery-item animate-on-scroll';
    card.setAttribute('data-index', index);
    
    let playIndicator = '';
    if (item.type === 'video') {
      playIndicator = `<div class="video-play-indicator" aria-hidden="true">▶</div>`;
    }
    
    card.innerHTML = `
      <img src="${item.src}" alt="${item.title}">
      ${playIndicator}
      <div class="gallery-overlay">
        <h4 class="gallery-item-title">${item.title}</h4>
        <span class="gallery-item-category">${item.category === 'dj' ? 'DJ Live' : item.category === 'studio' ? 'Studio' : item.category === 'concert' ? 'Concert' : 'Video Highlight'}</span>
      </div>
    `;
    
    // Clicking card opens Lightbox
    card.addEventListener('click', () => {
      openLightbox(index);
    });
    
    galleryGrid.appendChild(card);
  });
  
  // Refresh scroll animations for newly created items
  if (window.initScrollAnimations) {
    window.initScrollAnimations();
  }
}

// Lightbox controller
function openLightbox(index) {
  currentMediaIndex = index;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden'; // Stop page scroll
  loadLightboxMedia();
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = 'auto'; // Restore scroll
  
  // Clear container to stop playing running YouTube videos
  lightboxMediaContainer.innerHTML = '';
}

// Load current media index into lightbox
function loadLightboxMedia() {
  const item = filteredItems[currentMediaIndex];
  lightboxMediaContainer.innerHTML = '';
  
  lightboxTitle.textContent = item.title;
  lightboxDesc.textContent = item.desc;
  
  if (item.type === 'image') {
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.title;
    img.className = 'lightbox-img';
    lightboxMediaContainer.appendChild(img);
  } else if (item.type === 'video') {
    const iframe = document.createElement('iframe');
    iframe.src = item.videoUrl;
    iframe.className = 'lightbox-iframe';
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    lightboxMediaContainer.appendChild(iframe);
  }
}

// Next/prev lightbox controls
function navigateLightbox(direction) {
  currentMediaIndex += direction;
  
  if (currentMediaIndex < 0) {
    currentMediaIndex = filteredItems.length - 1;
  } else if (currentMediaIndex >= filteredItems.length) {
    currentMediaIndex = 0;
  }
  
  loadLightboxMedia();
}
