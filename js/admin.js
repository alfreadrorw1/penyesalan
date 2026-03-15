/* ============================================
   ADMIN DASHBOARD - JavaScript
   Full CRUD with LocalStorage
   ============================================ */

'use strict';

// ============ CONSTANTS ============
const STORAGE_KEY = 'lina_stories';
const ADMIN_USERNAME = 'admin';

// ============ STATE ============
const AdminState = {
  data: null,
  editingId: null,
  currentView: 'dashboard',
};

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  initLogin();
  checkSession();
});

// ============ LOGIN ============
function initLogin() {
  const form = document.getElementById('login-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value.trim();
    if (username === ADMIN_USERNAME && password.length >= 1) {
      sessionStorage.setItem('lina_admin', '1');
      showDashboard();
    } else {
      const err = document.getElementById('login-error');
      if (err) { err.style.display = 'block'; err.textContent = 'Username atau password salah.'; }
    }
  });
}

function checkSession() {
  if (sessionStorage.getItem('lina_admin') === '1') {
    showDashboard();
  }
}

function showDashboard() {
  document.getElementById('login-page').style.display = 'none';
  document.getElementById('dashboard-page').style.display = 'block';
  AdminState.data = loadData();
  renderDashboard();
  bindNav();
}

function logout() {
  sessionStorage.removeItem('lina_admin');
  location.reload();
}

// ============ DATA ============
function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try { return JSON.parse(saved); } catch(e) {}
  }
  // Load default from JSON — fallback inline
  return {
    title: "Untuk Lina",
    subtitle: "Sebuah penyesalan yang terlambat",
    backgroundMusic: "",
    stories: [
      { id: 1, chapter: "Awal Segalanya", text: "Aku masih ingat malam itu... ketika kamu pertama kali menyapaku di Telegram. Pesan sederhana yang tidak pernah kusangka akan mengubah segalanya.", subtext: "28 Juli 2024 — hari di mana hidupku berubah selamanya.", audio: "", image: "", delay: 0 },
      { id: 2, chapter: "Percakapan Pertama", text: "Dari Telegram ke WhatsApp... setiap pesan darimu selalu membuatku tersenyum tanpa alasan yang jelas. Aku menunggu notifikasi darimu seperti menunggu matahari terbit.", subtext: "Kita berbicara tentang segalanya dan bukan tentang apa-apa — dan itu sempurna.", audio: "", image: "", delay: 500 },
      { id: 3, chapter: "Pengakuan Cinta", text: "Aku memberanikan diri... dengan sebuah lagu Jepang yang mengungkapkan semua yang tidak mampu kukatakan dengan kata-kataku sendiri. Dan kamu menjawabnya dengan 'iya'.", subtext: "Suki da yo — tiga kata yang memulai segalanya.", audio: "", image: "", delay: 800 },
      { id: 4, chapter: "Enam Bulan Bersama", text: "Enam bulan yang mestinya kurawat seperti bunga... bukan kuhancurkan dengan egoku sendiri. Kamu selalu ada, dan aku justru memilih untuk pergi.", subtext: "Bagaimana bisa aku begitu bodoh?", audio: "", image: "", delay: 600 },
      { id: 5, chapter: "Kesalahan Terbesar", text: "Egoku bicara lebih keras dari hati nuraniku. Aku pergi bukan karena tidak mencintaimu, Lina — aku pergi karena aku pengecut yang takut mengakui betapa aku membutuhkanmu.", subtext: "Dan kini penyesalan ini menjadi bayangan yang tidak bisa pergi.", audio: "", image: "", delay: 700 },
      { id: 6, chapter: "28 Januari 2025", text: "Tepat enam bulan setelah kita memulai... aku mengakhirinya. Angka yang sama. Tanggal yang sama. Seolah semesta pun menertawakan kebodohanku.", subtext: "28 Juli → 28 Januari. Sebuah lingkaran yang menyayat.", audio: "", image: "", delay: 900 },
      { id: 7, chapter: "Yang Tersisa", text: "Kini yang tersisa hanyalah layar kosong dan notifikasi yang tidak pernah datang lagi darimu. Aku mencari namamu di kontakku — masih ada. Tapi kamu sudah jauh.", subtext: "Setiap lagu Jepang yang kudengar membawaku kembali ke malam itu.", audio: "", image: "", delay: 500 },
      { id: 8, chapter: "Maafkan Aku, Lina", text: "Lina... jika kata-kata ini bisa sampai padamu, aku ingin kamu tahu — kamu bukan yang salah. Egoku yang menghancurkan sesuatu yang paling indah dalam hidupku. Kamu layak mendapatkan seseorang yang lebih baik dariku.", subtext: "Dan semoga dia menjagamu lebih baik dari yang pernah kulakukan.", audio: "", image: "", delay: 1000 }
    ]
  };
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(AdminState.data));
}

function generateId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

// ============ RENDER DASHBOARD ============
function renderDashboard() {
  updateStats();
  renderStoryList();
}

function updateStats() {
  const stories = AdminState.data.stories || [];
  const withAudio = stories.filter(s => s.audio).length;
  const withImage = stories.filter(s => s.image).length;
  el('stat-total').textContent = stories.length;
  el('stat-audio').textContent = withAudio;
  el('stat-images').textContent = withImage;
}

function renderStoryList() {
  const container = el('story-list');
  if (!container) return;
  const stories = AdminState.data.stories || [];

  if (stories.length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:2rem;color:var(--text-dim);font-style:italic;">Belum ada kenangan. Tambahkan yang pertama.</div>';
    return;
  }

  container.innerHTML = stories.map((story, idx) => `
    <div class="story-list-item" data-id="${story.id}" draggable="true">
      <div class="drag-handle">⣿</div>
      <div style="flex:1;min-width:0">
        <div class="story-list-chapter">${esc(story.chapter)}</div>
        <div class="story-list-text">${esc(story.text)}</div>
        <div class="story-list-badges">
          ${story.audio ? '<span class="badge badge-audio">♪ Audio</span>' : ''}
          ${story.image ? '<span class="badge badge-image">⊕ Foto</span>' : ''}
        </div>
      </div>
      <div class="story-list-actions">
        <button class="btn-icon" onclick="editStory(${story.id})" title="Edit">✎</button>
        <button class="btn-icon danger" onclick="deleteStory(${story.id})" title="Hapus">✕</button>
      </div>
    </div>
  `).join('');

  initDragDrop();
}

// ============ BIND NAV ============
function bindNav() {
  document.querySelectorAll('.sidebar-nav-item[data-view]').forEach(item => {
    item.addEventListener('click', () => {
      const view = item.dataset.view;
      switchView(view);
    });
  });
}

function switchView(view) {
  AdminState.currentView = view;
  document.querySelectorAll('.sidebar-nav-item[data-view]').forEach(item => {
    item.classList.toggle('active', item.dataset.view === view);
  });
  document.querySelectorAll('.view-panel').forEach(p => {
    p.style.display = p.dataset.view === view ? 'block' : 'none';
  });
  // Update header
  const titles = { dashboard: 'Dashboard', stories: 'Kelola Kenangan', settings: 'Pengaturan' };
  el('main-title').textContent = titles[view] || view;
}

// ============ STORY CRUD ============
function openAddModal() {
  AdminState.editingId = null;
  el('modal-title-text').textContent = 'Tambah Kenangan Baru';
  clearForm();
  openModal();
}

function editStory(id) {
  const story = AdminState.data.stories.find(s => s.id === id);
  if (!story) return;
  AdminState.editingId = id;
  el('modal-title-text').textContent = 'Edit Kenangan';

  // Fill form
  el('f-chapter').value = story.chapter || '';
  el('f-text').value = story.text || '';
  el('f-subtext').value = story.subtext || '';
  el('f-delay').value = story.delay || 0;

  // Show existing image/audio
  if (story.image) {
    el('f-image-name').textContent = 'Foto tersimpan (URL/Base64)';
    el('f-image-area').classList.add('has-file');
    if (story.image.startsWith('data:image') || story.image.startsWith('http') || story.image.startsWith('./')) {
      el('f-image-preview').src = story.image;
      el('f-image-preview').style.display = 'block';
    }
    el('f-image-url').value = story.image;
  }
  if (story.audio) {
    el('f-audio-name').textContent = 'Audio tersimpan';
    el('f-audio-area').classList.add('has-file');
    el('f-audio-url').value = story.audio;
  }

  openModal();
}

function saveStory() {
  const chapter = el('f-chapter').value.trim();
  const text = el('f-text').value.trim();
  const subtext = el('f-subtext').value.trim();
  const delay = parseInt(el('f-delay').value) || 0;
  const imageUrl = el('f-image-url').value.trim();
  const audioUrl = el('f-audio-url').value.trim();

  if (!text) { showToast('Teks kenangan tidak boleh kosong.', 'error'); return; }

  if (AdminState.editingId) {
    const idx = AdminState.data.stories.findIndex(s => s.id === AdminState.editingId);
    if (idx > -1) {
      AdminState.data.stories[idx] = { ...AdminState.data.stories[idx], chapter, text, subtext, delay, image: imageUrl, audio: audioUrl };
    }
    showToast('Kenangan berhasil diperbarui.', 'success');
  } else {
    AdminState.data.stories.push({
      id: generateId(), chapter, text, subtext, delay, image: imageUrl, audio: audioUrl
    });
    showToast('Kenangan baru berhasil ditambahkan.', 'success');
  }

  saveData();
  closeModal();
  renderDashboard();
}

function deleteStory(id) {
  if (!confirm('Hapus kenangan ini? Tindakan ini tidak bisa dibatalkan.')) return;
  AdminState.data.stories = AdminState.data.stories.filter(s => s.id !== id);
  saveData();
  renderDashboard();
  showToast('Kenangan dihapus.', 'success');
}

// ============ FILE HANDLING ============
function initFileUploads() {
  // Image
  el('f-image-trigger')?.addEventListener('click', () => el('f-image-file').click());
  el('f-image-file')?.addEventListener('change', (e) => handleImageFile(e.target.files[0]));

  // Audio
  el('f-audio-trigger')?.addEventListener('click', () => el('f-audio-file').click());
  el('f-audio-file')?.addEventListener('change', (e) => handleAudioFile(e.target.files[0]));
}

function handleImageFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const data = e.target.result;
    el('f-image-url').value = data;
    el('f-image-name').textContent = file.name;
    el('f-image-area').classList.add('has-file');
    const preview = el('f-image-preview');
    preview.src = data;
    preview.style.display = 'block';
  };
  reader.readAsDataURL(file);
}

function handleAudioFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    el('f-audio-url').value = e.target.result;
    el('f-audio-name').textContent = file.name;
    el('f-audio-area').classList.add('has-file');
  };
  reader.readAsDataURL(file);
}

// ============ SETTINGS ============
function saveSettings() {
  const title = el('s-title')?.value?.trim();
  const subtitle = el('s-subtitle')?.value?.trim();
  const bgMusic = el('s-bgmusic')?.value?.trim();

  if (title) AdminState.data.title = title;
  if (subtitle) AdminState.data.subtitle = subtitle;
  if (bgMusic !== undefined) AdminState.data.backgroundMusic = bgMusic;

  saveData();
  showToast('Pengaturan disimpan.', 'success');
}

function loadSettingsForm() {
  if (el('s-title')) el('s-title').value = AdminState.data.title || '';
  if (el('s-subtitle')) el('s-subtitle').value = AdminState.data.subtitle || '';
  if (el('s-bgmusic')) el('s-bgmusic').value = AdminState.data.backgroundMusic || '';
}

// ============ EXPORT/IMPORT ============
function exportData() {
  const json = JSON.stringify(AdminState.data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'lina_stories.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Data berhasil diekspor.', 'success');
}

function importData() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json';
  input.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (!data.stories) throw new Error('Format tidak valid');
        AdminState.data = data;
        saveData();
        renderDashboard();
        loadSettingsForm();
        showToast('Data berhasil diimport.', 'success');
      } catch(err) {
        showToast('Gagal import: format file tidak valid.', 'error');
      }
    };
    reader.readAsText(file);
  };
  input.click();
}

function resetToDefault() {
  if (!confirm('Reset semua data ke default? Semua perubahan akan hilang.')) return;
  localStorage.removeItem(STORAGE_KEY);
  AdminState.data = loadData();
  saveData();
  renderDashboard();
  loadSettingsForm();
  showToast('Data direset ke default.', 'success');
}

// ============ DRAG & DROP (reorder) ============
function initDragDrop() {
  const items = document.querySelectorAll('.story-list-item[draggable]');
  let draggedId = null;

  items.forEach(item => {
    item.addEventListener('dragstart', () => {
      draggedId = parseInt(item.dataset.id);
      setTimeout(() => item.classList.add('dragging'), 0);
    });
    item.addEventListener('dragend', () => item.classList.remove('dragging'));
    item.addEventListener('dragover', (e) => {
      e.preventDefault();
      item.classList.add('drag-over');
    });
    item.addEventListener('dragleave', () => item.classList.remove('drag-over'));
    item.addEventListener('drop', (e) => {
      e.preventDefault();
      item.classList.remove('drag-over');
      const targetId = parseInt(item.dataset.id);
      if (draggedId !== targetId) reorderStories(draggedId, targetId);
    });
  });
}

function reorderStories(fromId, toId) {
  const stories = AdminState.data.stories;
  const fromIdx = stories.findIndex(s => s.id === fromId);
  const toIdx = stories.findIndex(s => s.id === toId);
  if (fromIdx < 0 || toIdx < 0) return;
  const [item] = stories.splice(fromIdx, 1);
  stories.splice(toIdx, 0, item);
  saveData();
  renderStoryList();
  showToast('Urutan kenangan diperbarui.', 'success');
}

// ============ MODAL ============
function openModal() {
  el('story-modal').classList.add('active');
  initFileUploads();
}

function closeModal() {
  el('story-modal').classList.remove('active');
  AdminState.editingId = null;
}

function clearForm() {
  ['f-chapter','f-text','f-subtext','f-delay','f-image-url','f-audio-url'].forEach(id => {
    const e = el(id);
    if (e) e.value = '';
  });
  el('f-delay').value = 0;
  el('f-image-name').textContent = '';
  el('f-audio-name').textContent = '';
  el('f-image-area')?.classList.remove('has-file');
  el('f-audio-area')?.classList.remove('has-file');
  const preview = el('f-image-preview');
  if (preview) { preview.src = ''; preview.style.display = 'none'; }
}

// ============ TOAST ============
function showToast(msg, type = 'success') {
  const container = el('toast-container') || createToastContainer();
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = (type === 'success' ? '✓ ' : '✕ ') + msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function createToastContainer() {
  const div = document.createElement('div');
  div.id = 'toast-container';
  div.className = 'toast-container';
  document.body.appendChild(div);
  return div;
}

// ============ UTILS ============
function el(id) { return document.getElementById(id); }
function esc(str) {
  if (!str) return '';
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

// ============ EXPOSE GLOBALS ============
window.logout = logout;
window.openAddModal = openAddModal;
window.editStory = editStory;
window.saveStory = saveStory;
window.deleteStory = deleteStory;
window.closeModal = closeModal;
window.exportData = exportData;
window.importData = importData;
window.resetToDefault = resetToDefault;
window.saveSettings = saveSettings;
window.switchView = switchView;

// ============ LISTEN MODAL CLICK OUTSIDE ============
document.addEventListener('click', (e) => {
  if (e.target.id === 'story-modal') closeModal();
});

// ============ SETTINGS PANEL INIT ============
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(loadSettingsForm, 100);
});
