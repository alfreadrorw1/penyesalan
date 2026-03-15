/* ============================================
   UNTUK LINA - Main JavaScript
   Cinematic & Emotional Experience
   ============================================ */

'use strict';

// ============ STATE ============
const State = {
  storiesData: null,
  currentStoryIndex: 0,
  bgMusicPlaying: false,
  bgMusic: null,
  typewriterTimeouts: [],
};

// ============ DOM READY ============
document.addEventListener('DOMContentLoaded', async () => {
  await loadStories();
  initOpeningScreen();
  createParticles();
  createPetals();
  initNav();
  initScrollObserver();
  initGallery();
  initLightbox();
  initMusicControl();
  initProgressDots();
  renderStories();
  renderGallery();
  renderLetter();
});

// ============ LOAD STORIES ============
async function loadStories() {
  // Try LocalStorage first
  const saved = localStorage.getItem('lina_stories');
  if (saved) {
    try {
      State.storiesData = JSON.parse(saved);
      return;
    } catch(e) {}
  }
  // Fall back to JSON file
  try {
    const res = await fetch('./data/stories.json');
    State.storiesData = await res.json();
  } catch(e) {
    State.storiesData = getDefaultData();
  }
}

function getDefaultData() {
  return {
    title: "Untuk Lina",
    subtitle: "Sebuah penyesalan yang terlambat",
    backgroundMusic: "",
    stories: [
      {
        id: 1, chapter: "Awal Segalanya",
        text: "Aku masih ingat malam itu... ketika kamu pertama kali menyapaku di Telegram. Pesan sederhana yang tidak pernah kusangka akan mengubah segalanya.",
        subtext: "28 Juli 2024 — hari di mana hidupku berubah selamanya.",
        audio: "", image: "", delay: 0
      },
      {
        id: 2, chapter: "Percakapan Pertama",
        text: "Dari Telegram ke WhatsApp... setiap pesan darimu selalu membuatku tersenyum tanpa alasan yang jelas. Aku menunggu notifikasi darimu seperti menunggu matahari terbit.",
        subtext: "Kita berbicara tentang segalanya dan bukan tentang apa-apa — dan itu sempurna.",
        audio: "", image: "", delay: 500
      },
      {
        id: 3, chapter: "Pengakuan Cinta",
        text: "Aku memberanikan diri... dengan sebuah lagu Jepang yang mengungkapkan semua yang tidak mampu kukatakan dengan kata-kataku sendiri. Dan kamu menjawabnya dengan 'iya'.",
        subtext: "Suki da yo — tiga kata yang memulai segalanya.",
        audio: "", image: "", delay: 800
      },
      {
        id: 4, chapter: "Enam Bulan Bersama",
        text: "Enam bulan yang mestinya kurawat seperti bunga... bukan kuhancurkan dengan egoku sendiri. Kamu selalu ada, dan aku justru memilih untuk pergi.",
        subtext: "Bagaimana bisa aku begitu bodoh?",
        audio: "", image: "", delay: 600
      },
      {
        id: 5, chapter: "Kesalahan Terbesar",
        text: "Egoku bicara lebih keras dari hati nuraniku. Aku pergi bukan karena tidak mencintaimu, Lina — aku pergi karena aku pengecut yang takut mengakui betapa aku membutuhkanmu.",
        subtext: "Dan kini penyesalan ini menjadi bayangan yang tidak bisa pergi.",
        audio: "", image: "", delay: 700
      },
      {
        id: 6, chapter: "28 Januari 2025",
        text: "Tepat enam bulan setelah kita memulai... aku mengakhirinya. Angka yang sama. Tanggal yang sama. Seolah semesta pun menertawakan kebodohanku.",
        subtext: "28 Juli → 28 Januari. Sebuah lingkaran yang menyayat.",
        audio: "", image: "", delay: 900
      },
      {
        id: 7, chapter: "Yang Tersisa",
        text: "Kini yang tersisa hanyalah layar kosong dan notifikasi yang tidak pernah datang lagi darimu. Aku mencari namamu di kontakku — masih ada. Tapi kamu sudah jauh.",
        subtext: "Setiap lagu Jepang yang kudengar membawaku kembali ke malam itu.",
        audio: "", image: "", delay: 500
      },
      {
        id: 8, chapter: "Maafkan Aku, Lina",
        text: "Lina... jika kata-kata ini bisa sampai padamu, aku ingin kamu tahu — kamu bukan yang salah. Egoku yang menghancurkan sesuatu yang paling indah dalam hidupku. Kamu layak mendapatkan seseorang yang lebih baik dariku.",
        subtext: "Dan semoga dia menjagamu lebih baik dari yang pernah kulakukan.",
        audio: "", image: "", delay: 1000
      }
    ]
  };
}

// ============ OPENING SCREEN ============
function initOpeningScreen() {
  const openBtn = document.getElementById('open-btn');
  const openScreen = document.getElementById('opening-screen');
  const mainContent = document.getElementById('main-content');

  if (!openBtn || !openScreen || !mainContent) return;

  openBtn.addEventListener('click', () => {
    openScreen.classList.add('fade-out');
    setTimeout(() => {
      mainContent.classList.add('visible');
      openScreen.style.display = 'none';
      // Start bg music if configured
      if (State.storiesData?.backgroundMusic) {
        setupBgMusic(State.storiesData.backgroundMusic);
      }
    }, 1500);
  });
}

// ============ PARTICLES ============
function createParticles() {
  const container = document.querySelector('.hero-particles');
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 4 + 3}s;
      animation-delay: ${Math.random() * 3}s;
    `;
    container.appendChild(p);
  }
}

// ============ FALLING PETALS ============
function createPetals() {
  const container = document.querySelector('.opening-petals');
  if (!container) return;
  for (let i = 0; i < 15; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${Math.random() * 8 + 4}px;
      height: ${Math.random() * 14 + 8}px;
      animation-duration: ${Math.random() * 5 + 6}s;
      animation-delay: ${Math.random() * 8}s;
    `;
    container.appendChild(p);
  }
}

// ============ NAV ============
function initNav() {
  const nav = document.querySelector('nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }, { passive: true });
}

// ============ RENDER STORIES ============
function renderStories() {
  const container = document.getElementById('stories-container');
  if (!container || !State.storiesData) return;

  const stories = State.storiesData.stories || [];
  container.innerHTML = '';

  stories.forEach((story, idx) => {
    const card = document.createElement('div');
    card.className = 'story-card';
    card.dataset.index = idx;
    card.id = `story-${story.id}`;

    let audioHtml = '';
    if (story.audio) {
      audioHtml = `
        <div class="story-audio-player">
          <button class="audio-btn" onclick="toggleStoryAudio(this, '${story.audio}')" title="Putar Audio">
            ▶
          </button>
          <span class="audio-label">Audio kenangan</span>
          <audio data-src="${story.audio}" preload="none"></audio>
        </div>`;
    }

    let imageHtml = '';
    if (story.image) {
      imageHtml = `<img src="${story.image}" class="story-image" alt="Kenangan" loading="lazy" onclick="openLightbox('${story.image}')">`;
    }

    card.innerHTML = `
      <div class="story-chapter">${escapeHtml(story.chapter || '')}</div>
      <div class="story-text" data-text="${escapeAttr(story.text)}"></div>
      ${story.subtext ? `<div class="story-subtext">${escapeHtml(story.subtext)}</div>` : ''}
      ${imageHtml}
      ${audioHtml}
    `;

    container.appendChild(card);
  });

  // Update progress dots
  updateProgressDots(stories.length);
}

// ============ SCROLL OBSERVER ============
function initScrollObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.classList.add('visible');

        // Typewriter for story cards
        if (el.classList.contains('story-card')) {
          const textEl = el.querySelector('.story-text');
          if (textEl && !textEl.dataset.animated) {
            textEl.dataset.animated = 'true';
            const idx = parseInt(el.dataset.index);
            const delay = (State.storiesData?.stories?.[idx]?.delay) || 0;
            setTimeout(() => {
              typewriterEffect(textEl, textEl.dataset.text || '', 35);
            }, delay);

            // Auto-play audio if exists
            const audio = el.querySelector('audio');
            if (audio && audio.dataset.src) {
              audio.src = audio.dataset.src;
              setTimeout(() => {
                audio.play().catch(() => {});
              }, delay + 500);
            }

            // Update active progress dot
            updateActiveProgressDot(idx);
          }
        }

        observer.unobserve(el);
      }
    });
  }, { threshold: 0.25 });

  // Observe story cards
  document.querySelectorAll('.story-card').forEach(el => observer.observe(el));

  // Observe gallery items
  document.querySelectorAll('.gallery-item').forEach(el => observer.observe(el));

  // Observe letter
  const letter = document.querySelector('.letter-paper');
  if (letter) observer.observe(letter);
}

// Reinit observer after render
function reinitObserver() {
  setTimeout(initScrollObserver, 100);
}

// ============ TYPEWRITER EFFECT ============
function typewriterEffect(el, text, speed = 40) {
  if (!el || !text) return;
  el.innerHTML = '';
  let i = 0;
  const cursor = document.createElement('span');
  cursor.className = 'typewriter-cursor';
  el.appendChild(cursor);

  const type = () => {
    if (i < text.length) {
      cursor.before(document.createTextNode(text[i]));
      i++;
      const t = setTimeout(type, speed + (Math.random() * 20 - 10));
      State.typewriterTimeouts.push(t);
    } else {
      // Fade out cursor after done
      setTimeout(() => {
        cursor.style.opacity = '0';
        setTimeout(() => cursor.remove(), 600);
      }, 800);
    }
  };
  type();
}

// ============ STORY AUDIO ============
function toggleStoryAudio(btn, src) {
  const player = btn.parentElement.querySelector('audio');
  if (!player) return;
  if (!player.src || player.src === window.location.href) {
    player.src = src;
  }
  if (player.paused) {
    player.play().then(() => { btn.textContent = '⏸'; }).catch(() => {});
  } else {
    player.pause();
    btn.textContent = '▶';
  }
  player.onended = () => { btn.textContent = '▶'; };
}

// ============ GALLERY ============
function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  const stories = State.storiesData?.stories || [];
  const images = stories.filter(s => s.image).map(s => s.image);

  if (images.length === 0) {
    grid.innerHTML = `<div class="gallery-empty">
      <div style="font-size:3rem;margin-bottom:1rem">🌹</div>
      Belum ada foto kenangan.<br>
      <small style="font-size:0.8rem;margin-top:0.5rem;display:block">Tambahkan dari halaman admin.</small>
    </div>`;
    return;
  }

  grid.innerHTML = '';
  images.forEach((src, idx) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.style.animationDelay = `${idx * 0.1}s`;
    item.innerHTML = `
      <img src="${src}" alt="Kenangan ${idx + 1}" loading="lazy">
      <div class="gallery-overlay">
        <span class="gallery-overlay-icon">⊕</span>
      </div>
    `;
    item.addEventListener('click', () => openLightbox(src));
    grid.appendChild(item);
  });
}

function initGallery() {
  // Will be called after renderGallery
}

// ============ LIGHTBOX ============
function initLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.addEventListener('click', (e) => {
    if (e.target === lb) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}

function openLightbox(src) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  if (!lb || !img) return;
  img.src = src;
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.remove('active');
  document.body.style.overflow = '';
}

// ============ LETTER ============
function renderLetter() {
  // Letter content is static HTML, just animate it
  const letter = document.querySelector('.letter-paper');
  if (!letter) return;
  // Will be observed by scroll observer
}

// ============ BG MUSIC ============
function setupBgMusic(src) {
  if (!src) return;
  State.bgMusic = new Audio(src);
  State.bgMusic.loop = true;
  State.bgMusic.volume = 0.3;
  const btn = document.getElementById('music-ctrl');
  if (btn) btn.style.opacity = '1';
}

function initMusicControl() {
  const btn = document.getElementById('music-ctrl');
  if (!btn) return;
  btn.addEventListener('click', () => {
    if (!State.bgMusic) return;
    if (State.bgMusicPlaying) {
      State.bgMusic.pause();
      btn.textContent = '♪';
      btn.title = 'Putar Musik';
      State.bgMusicPlaying = false;
    } else {
      State.bgMusic.play().then(() => {
        btn.textContent = '⏸';
        btn.title = 'Pause Musik';
        State.bgMusicPlaying = true;
      }).catch(() => {});
    }
  });
}

// ============ PROGRESS DOTS ============
function initProgressDots() {
  const container = document.querySelector('.story-progress');
  if (!container) return;
}

function updateProgressDots(count) {
  const container = document.querySelector('.story-progress');
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('div');
    dot.className = 'progress-dot';
    dot.dataset.index = i;
    dot.addEventListener('click', () => {
      const card = document.querySelector(`[data-index="${i}"]`);
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    container.appendChild(dot);
  }
}

function updateActiveProgressDot(idx) {
  document.querySelectorAll('.progress-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === idx);
  });
}

// ============ SMOOTH SCROLL NAV ============
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ============ UTILS ============
function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function escapeAttr(str) {
  if (!str) return '';
  return str.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// ============ EXPOSE GLOBALS ============
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.toggleStoryAudio = toggleStoryAudio;
