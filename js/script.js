/* ============================================
   UNTUK LINA v2 — Main JavaScript
   All features: typewriter, audio autoplay,
   love bubbles, Telegram popup, gallery
   ============================================ */
'use strict';

const State = {
  storiesData: null,
  bgMusicPlaying: false,
  bgMusic: null,
  popupShown: false,
  activeAudios: {},
};

// ============ BOOT ============
document.addEventListener('DOMContentLoaded', async () => {
  await loadStories();
  initOpeningScreen();
  createPetals();
  createParticles();
  createLoveBubbles();
  initNav();
  renderStories();
  renderGallery();
  initScrollObserver();
  initLightbox();
  initMusicControl();
  initProgressDots();
  schedulePopup();
});

// ============ LOAD DATA ============
async function loadStories() {
  const saved = localStorage.getItem('lina_stories');
  if (saved) { try { State.storiesData = JSON.parse(saved); return; } catch(e) {} }
  try {
    const r = await fetch('./data/stories.json');
    State.storiesData = await r.json();
  } catch(e) {
    State.storiesData = getDefaultData();
  }
}

function getDefaultData() {
  return {
    title:"Untuk Lina",subtitle:"Sebuah penyesalan yang terlambat",
    backgroundMusic:"",ownerPhoto:"",
    telegramBotToken:"8118603438:AAE4CCUE_VMVSSIWxWu5heAW5JwkS72wSRM",
    telegramChatId:"8118603438",
    stories:[
      {id:1,chapter:"Awal Segalanya",text:"Aku masih ingat malam itu... ketika kamu pertama kali menyapaku di Telegram. Pesan sederhana yang tidak pernah kusangka akan mengubah segalanya.",subtext:"28 Juli 2024 — hari di mana hidupku berubah selamanya.",audio:"",image:"",delay:0},
      {id:2,chapter:"Percakapan Pertama",text:"Dari Telegram ke WhatsApp... setiap pesan darimu selalu membuatku tersenyum tanpa alasan yang jelas. Aku menunggu notifikasi darimu seperti menunggu matahari terbit.",subtext:"Kita berbicara tentang segalanya dan bukan tentang apa-apa — dan itu sempurna.",audio:"",image:"",delay:400},
      {id:3,chapter:"Suki da yo",text:"Aku memberanikan diri... dengan sebuah lagu Jepang, karena kata-kataku sendiri terasa tidak cukup indah untukmu. 好きだよ — 'Aku suka kamu.' Dan ketika kamu menjawab 'iya'...",subtext:"好きだよ、Lina。Suki da yo — tiga kata yang memulai segalanya.",audio:"",image:"",delay:600},
      {id:4,chapter:"28 Juli 2024",text:"Tanggal itu terukir di hatiku seperti ukiran di batu. Kita resmi menjadi sepasang hati yang berjanji untuk saling menjaga.",subtext:"Hari paling indah yang kemudian menjadi paling menyakitkan.",audio:"",image:"",delay:500},
      {id:5,chapter:"Rahasia Uang 20 Ribu",text:"Apakah kamu ingat uang 20 ribu yang aku pinjam darimu?\n\nAku... sengaja tidak melunasinya.\n\nKetika kamu menagih dan aku berpura-pura tidak peduli — sebenarnya itu adalah cara pengecutku agar kamu tidak benar-benar bisa melupakanku. Selama kamu masih punya alasan untuk mengingatku, selama itu juga aku masih ada di benakmu.",subtext:"Hutang 20 ribu yang sebenarnya adalah cara pengecut untuk diingat.",audio:"",image:"",delay:800},
      {id:6,chapter:"Enam Bulan yang Kuhancurkan",text:"Enam bulan yang mestinya kurawat seperti bunga anggrek — dengan sabar, dengan cinta, dengan kehadiran. Tapi aku justru membiarkannya layu dengan egoisme yang memalukan.",subtext:"Bagaimana bisa aku begitu bodoh?",audio:"",image:"",delay:600},
      {id:7,chapter:"Egoku Lebih Besar dari Cintaku",text:"Aku pergi bukan karena kamu kurang baik. Aku pergi karena egoku berbisik bahwa aku tidak membutuhkan siapapun — dan aku cukup bodoh untuk mempercayainya.",subtext:"Ironisnya, cara untuk tidak kehilangan justru membuatku kehilangan segalanya.",audio:"",image:"",delay:700},
      {id:8,chapter:"28 Januari 2025",text:"Tepat enam bulan setelah kita memulai... aku mengakhirinya di tanggal yang sama. 28. Apakah semesta sedang menertawakan betapa dramatisnya keputusanku yang paling bodoh?",subtext:"28 Juli → 28 Januari. Lingkaran penuh yang menyayat.",audio:"",image:"",delay:900},
      {id:9,chapter:"Yang Tersisa",text:"Kini yang tersisa hanyalah layar kosong dan chat yang tidak pernah kubuka lagi karena aku takut membacanya. Namamu masih ada di kontakku. Tapi kamu... kamu sudah jauh.",subtext:"Setiap lagu Jepang yang terdengar membawaku kembali ke malam itu.",audio:"",image:"",delay:500},
      {id:10,chapter:"Maafkan Aku, Lina",text:"Lina... aku ingin kamu tahu — kamu tidak bersalah atas apa pun. Kamu adalah hal terlembut dan terbaik yang pernah hadir dalam hidupku. Dan aku menyia-nyiakannya karena kebodohan dan kepengecut anku sendiri.\n\nAku menyesal. Sepenuh hati, tanpa syarat, aku menyesal.",subtext:"Dan semoga dia menjagamu jauh lebih baik dari yang pernah kulakukan.",audio:"",image:"",delay:1000}
    ]
  };
}

// ============ OPENING ============
function initOpeningScreen() {
  const btn = document.getElementById('open-btn');
  const screen = document.getElementById('opening-screen');
  const main = document.getElementById('main-content');
  if (!btn) return;
  btn.addEventListener('click', () => {
    screen.classList.add('fade-out');
    setTimeout(() => {
      if (main) main.classList.add('visible');
      screen.style.display = 'none';
      if (State.storiesData?.backgroundMusic) setupBgMusic(State.storiesData.backgroundMusic);
      // Show popup after 8s
      setTimeout(showReactionPopup, 8000);
    }, 1500);
  });
}

// ============ LOVE BUBBLES ============
function createLoveBubbles() {
  const container = document.getElementById('love-bubbles');
  if (!container) return;
  const emojis = ['❤️','🌹','💕','💖','💗','💝','🌸','💞'];
  function spawnBubble() {
    const b = document.createElement('div');
    b.className = 'love-bubble';
    b.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    const size = Math.random() * 1.2 + 0.7;
    const dur = Math.random() * 6 + 7;
    const left = Math.random() * 100;
    b.style.cssText = `
      left:${left}%;
      font-size:${size}rem;
      animation-duration:${dur}s;
      animation-delay:0s;
    `;
    container.appendChild(b);
    setTimeout(() => b.remove(), dur * 1000);
  }
  // Spawn continuously
  setInterval(spawnBubble, 900);
  // Initial burst
  for (let i = 0; i < 5; i++) setTimeout(spawnBubble, i * 300);
}

// ============ PETALS ============
function createPetals() {
  const c = document.querySelector('.opening-petals');
  if (!c) return;
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    const w = Math.random() * 8 + 5, h = Math.random() * 14 + 8;
    p.style.cssText = `left:${Math.random()*100}%;width:${w}px;height:${h}px;animation-duration:${Math.random()*5+7}s;animation-delay:${Math.random()*8}s;`;
    c.appendChild(p);
  }
}

// ============ PARTICLES ============
function createParticles() {
  const c = document.querySelector('.hero-particles');
  if (!c) return;
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1;
    p.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;top:${Math.random()*100}%;animation-duration:${Math.random()*4+3}s;animation-delay:${Math.random()*4}s;`;
    c.appendChild(p);
  }
}

// ============ NAV ============
function initNav() {
  const nav = document.querySelector('nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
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

    const audioHtml = story.audio ? `
      <div class="story-audio-player">
        <button class="audio-btn" onclick="toggleAudio(${story.id}, '${esc(story.audio)}')" title="Putar Audio">▶</button>
        <div class="audio-progress-wrap">
          <div class="audio-progress-bar" onclick="seekAudio(event, ${story.id})">
            <div class="audio-progress-fill" id="apf-${story.id}"></div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="audio-label" id="albl-${story.id}">Audio kenangan</span>
            <span class="audio-time" id="atime-${story.id}">0:00</span>
          </div>
        </div>
      </div>
      <audio id="audio-${story.id}" data-src="${esc(story.audio)}" preload="none"></audio>` : '';

    const imageHtml = story.image ? `
      <img src="${esc(story.image)}" class="story-image" alt="Kenangan" loading="lazy"
        onclick="openLightbox('${esc(story.image)}')">` : '';

    card.innerHTML = `
      <div class="story-chapter">${escHtml(story.chapter || '')}</div>
      <div class="story-text" data-text="${escAttr(story.text || '')}"></div>
      ${story.subtext ? `<div class="story-subtext">${escHtml(story.subtext)}</div>` : ''}
      ${imageHtml}
      ${audioHtml}
    `;
    container.appendChild(card);
  });

  updateProgressDots(stories.length);
}

// ============ RENDER GALLERY ============
function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  const stories = State.storiesData?.stories || [];
  const images = stories.filter(s => s.image).map(s => ({ src: s.image, chapter: s.chapter }));

  if (!images.length) {
    grid.innerHTML = `<div class="gallery-empty"><div style="font-size:3rem;margin-bottom:1rem">🌹</div>
      Belum ada foto kenangan.<br><small style="font-size:0.8rem;display:block;margin-top:0.5rem">Tambahkan dari halaman admin.</small></div>`;
    return;
  }

  grid.innerHTML = '';
  images.forEach((img, i) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.style.transitionDelay = `${i * 0.08}s`;
    item.innerHTML = `
      <img src="${esc(img.src)}" alt="${escHtml(img.chapter || 'Kenangan')}" loading="lazy">
      <div class="gallery-overlay"><span class="gallery-overlay-icon">⊕</span></div>`;
    item.addEventListener('click', () => openLightbox(img.src));
    grid.appendChild(item);
  });
}

// ============ SCROLL OBSERVER ============
function initScrollObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('visible');

      if (el.classList.contains('story-card')) {
        const textEl = el.querySelector('.story-text');
        if (textEl && !textEl.dataset.done) {
          textEl.dataset.done = '1';
          const idx = parseInt(el.dataset.index);
          const story = State.storiesData?.stories?.[idx];
          const delay = story?.delay || 0;
          setTimeout(() => typewriter(textEl, textEl.dataset.text || ''), delay);
          // Auto-play audio
          if (story?.audio) {
            const audioEl = document.getElementById(`audio-${story.id}`);
            if (audioEl) {
              setTimeout(() => autoPlayStoryAudio(story.id, story.audio), delay + 600);
            }
          }
          updateActiveProgressDot(idx);
        }
      }
      observer.unobserve(el);
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.story-card, .gallery-item, .letter-paper').forEach(el => observer.observe(el));
}

// ============ TYPEWRITER ============
function typewriter(el, text, speed = 32) {
  if (!el || !text) return;
  el.innerHTML = '';
  let i = 0;
  const cur = document.createElement('span');
  cur.className = 'typewriter-cursor';
  el.appendChild(cur);
  const type = () => {
    if (i < text.length) {
      if (text[i] === '\n') {
        cur.before(document.createElement('br'));
      } else {
        cur.before(document.createTextNode(text[i]));
      }
      i++;
      setTimeout(type, speed + Math.random() * 18 - 9);
    } else {
      setTimeout(() => { cur.style.opacity = '0'; setTimeout(() => cur.remove(), 500); }, 1000);
    }
  };
  type();
}

// ============ AUDIO ============
function autoPlayStoryAudio(id, src) {
  const audioEl = document.getElementById(`audio-${id}`);
  if (!audioEl) return;
  if (!audioEl.src || audioEl.src === window.location.href) audioEl.src = src;
  audioEl.play().then(() => {
    const btn = document.querySelector(`[onclick="toggleAudio(${id}, '${esc(src)}')"]`);
    if (btn) btn.textContent = '⏸';
    trackAudioProgress(id);
  }).catch(() => {});
  State.activeAudios[id] = audioEl;
}

function toggleAudio(id, src) {
  const audioEl = document.getElementById(`audio-${id}`);
  const btn = document.querySelector(`button[onclick="toggleAudio(${id}, '${esc(src)}')"]`);
  if (!audioEl) return;
  if (!audioEl.src || audioEl.src === window.location.href) audioEl.src = src;

  if (audioEl.paused) {
    audioEl.play().then(() => { if (btn) btn.textContent = '⏸'; trackAudioProgress(id); }).catch(() => {});
  } else {
    audioEl.pause();
    if (btn) btn.textContent = '▶';
  }
  audioEl.onended = () => { if (btn) btn.textContent = '▶'; resetAudioProgress(id); };
}

function trackAudioProgress(id) {
  const audioEl = document.getElementById(`audio-${id}`);
  const fill = document.getElementById(`apf-${id}`);
  const timeEl = document.getElementById(`atime-${id}`);
  if (!audioEl) return;
  const update = () => {
    if (!audioEl.paused && audioEl.duration) {
      const pct = (audioEl.currentTime / audioEl.duration) * 100;
      if (fill) fill.style.width = pct + '%';
      if (timeEl) timeEl.textContent = formatTime(audioEl.currentTime);
      requestAnimationFrame(update);
    }
  };
  update();
  audioEl.onended = () => {
    const btn = document.querySelector(`button[onclick^="toggleAudio(${id}"]`);
    if (btn) btn.textContent = '▶';
    resetAudioProgress(id);
  };
}

function seekAudio(e, id) {
  const audioEl = document.getElementById(`audio-${id}`);
  if (!audioEl || !audioEl.duration) return;
  const bar = e.currentTarget;
  const rect = bar.getBoundingClientRect();
  const pct = (e.clientX - rect.left) / rect.width;
  audioEl.currentTime = pct * audioEl.duration;
}

function resetAudioProgress(id) {
  const fill = document.getElementById(`apf-${id}`);
  if (fill) fill.style.width = '0%';
  const timeEl = document.getElementById(`atime-${id}`);
  if (timeEl) timeEl.textContent = '0:00';
}

function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

// ============ BG MUSIC ============
function setupBgMusic(src) {
  if (!src) return;
  State.bgMusic = new Audio(src);
  State.bgMusic.loop = true;
  State.bgMusic.volume = 0.25;
  document.getElementById('music-ctrl')?.classList.add('playing');
}

function initMusicControl() {
  const btn = document.getElementById('music-ctrl');
  if (!btn) return;
  btn.addEventListener('click', () => {
    if (!State.bgMusic) return;
    if (State.bgMusicPlaying) {
      State.bgMusic.pause();
      btn.textContent = '♪';
      State.bgMusicPlaying = false;
    } else {
      State.bgMusic.play().then(() => {
        btn.textContent = '⏸';
        State.bgMusicPlaying = true;
      }).catch(() => {});
    }
  });
}

// ============ PROGRESS DOTS ============
function initProgressDots() {}
function updateProgressDots(count) {
  const c = document.querySelector('.story-progress');
  if (!c) return;
  c.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const d = document.createElement('div');
    d.className = 'progress-dot';
    d.dataset.index = i;
    d.title = `Kenangan ${i + 1}`;
    d.addEventListener('click', () => {
      document.querySelector(`.story-card[data-index="${i}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    c.appendChild(d);
  }
}
function updateActiveProgressDot(idx) {
  document.querySelectorAll('.progress-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
}

// ============ LIGHTBOX ============
function initLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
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
  document.getElementById('lightbox')?.classList.remove('active');
  document.body.style.overflow = '';
}

// ============ REACTION POPUP ============
function schedulePopup() {
  // Will be shown 8s after opening
}

function showReactionPopup() {
  if (State.popupShown) return;
  State.popupShown = true;
  const popup = document.getElementById('reaction-popup');
  if (popup) {
    setTimeout(() => popup.classList.add('show'), 100);
  }
}

function sendReaction(liked) {
  const data = State.storiesData || {};
  const token = data.telegramBotToken || '8118603438:AAE4CCUE_VMVSSIWxWu5heAW5JwkS72wSRM';
  const chatId = data.telegramChatId || '8118603438';
  const emoji = liked ? '👍' : '👎';
  const msg = liked
    ? `${emoji} *DIA SUKA!*\n\nSeseorang mengunjungi website "Untuk Lina" dan menekan *SUKA* ❤️\n\nWaktu: ${new Date().toLocaleString('id-ID')}`
    : `${emoji} Seseorang mengunjungi website "Untuk Lina" dan menekan *TIDAK SUKA* 💔\n\nWaktu: ${new Date().toLocaleString('id-ID')}`;

  fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text: msg, parse_mode: 'Markdown' })
  }).catch(() => {});

  // Show thank you
  document.getElementById('reaction-btns-wrap').style.display = 'none';
  const sent = document.getElementById('reaction-sent');
  if (sent) {
    sent.style.display = 'block';
    sent.querySelector('.reaction-sent-icon').textContent = liked ? '💖' : '💔';
    sent.querySelector('.reaction-sent-text').textContent = liked
      ? 'Terima kasih, Lina... itu saja yang aku butuhkan. 🌹'
      : 'Aku mengerti... dan aku menerima itu. Maaf.';
  }
  setTimeout(closePopup, 4000);
}

function closePopup() {
  document.getElementById('reaction-popup')?.classList.remove('show');
}

// ============ SMOOTH SCROLL ============
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  e.preventDefault();
  const target = document.querySelector(a.getAttribute('href'));
  if (target) target.scrollIntoView({ behavior: 'smooth' });
});

// ============ UTILS ============
function escHtml(s) {
  if (!s) return '';
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}
function escAttr(s) {
  if (!s) return '';
  return s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/'/g,'&#39;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function esc(s) { return escAttr(s || ''); }

// ============ EXPOSE ============
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.toggleAudio = toggleAudio;
window.seekAudio = seekAudio;
window.sendReaction = sendReaction;
window.closePopup = closePopup;
window.showReactionPopup = showReactionPopup;
