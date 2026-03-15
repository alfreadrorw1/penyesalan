/* ============================================
   ADMIN v2 — Full CRUD + Settings + Telegram
   ============================================ */
'use strict';

const STORAGE_KEY = 'lina_stories';
const ADMIN_USER = 'admin';

const AS = { data: null, editingId: null };

document.addEventListener('DOMContentLoaded', () => {
  initLogin();
  checkSession();
});

// ============ LOGIN ============
function initLogin() {
  const form = document.getElementById('login-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const u = g('login-username').value.trim();
    const p = g('login-password').value.trim();
    if (u === ADMIN_USER && p.length >= 1) {
      sessionStorage.setItem('lina_admin', '1');
      showDashboard();
    } else {
      const err = g('login-error');
      if (err) { err.style.display = 'block'; err.textContent = 'Username atau password salah.'; }
    }
  });
}

function checkSession() {
  if (sessionStorage.getItem('lina_admin') === '1') showDashboard();
}

function showDashboard() {
  g('login-page').style.display = 'none';
  g('dashboard-page').style.display = 'block';
  AS.data = loadData();
  renderAll();
  bindNav();
  loadSettingsForm();
}

function logout() { sessionStorage.removeItem('lina_admin'); location.reload(); }

// ============ DATA ============
function loadData() {
  const s = localStorage.getItem(STORAGE_KEY);
  if (s) { try { return JSON.parse(s); } catch(e) {} }
  return {
    title: "Untuk Lina", subtitle: "Sebuah penyesalan yang terlambat",
    backgroundMusic: "", ownerPhoto: "",
    telegramBotToken: "8118603438:AAE4CCUE_VMVSSIWxWu5heAW5JwkS72wSRM",
    telegramChatId: "8118603438",
    stories: [
      {id:1,chapter:"Awal Segalanya",text:"Aku masih ingat malam itu... ketika kamu pertama kali menyapaku di Telegram.",subtext:"28 Juli 2024 — hari di mana hidupku berubah selamanya.",audio:"",image:"",delay:0},
      {id:2,chapter:"Dari Telegram ke WhatsApp",text:"Percakapan kita terlalu berharga untuk sekadar pesan biasa. Dari Telegram kita pindah ke WhatsApp...",subtext:"Notifikasi darimu adalah bagian terbaik dari hariku.",audio:"",image:"",delay:400},
      {id:3,chapter:"Suki da yo",text:"Aku memberanikan diri... dengan sebuah lagu Jepang. 好きだよ — 'Aku suka kamu.' Dan ketika kamu menjawab 'iya'...",subtext:"好きだよ、Lina。Suki da yo — tiga kata yang memulai segalanya.",audio:"",image:"",delay:600},
      {id:4,chapter:"28 Juli 2024",text:"Tanggal itu terukir di hatiku seperti ukiran di batu. Kita resmi menjadi sepasang hati.",subtext:"Hari paling indah yang kemudian menjadi paling menyakitkan.",audio:"",image:"",delay:500},
      {id:5,chapter:"Rahasia Uang 20 Ribu",text:"Apakah kamu ingat uang 20 ribu yang aku pinjam darimu?\n\nAku... sengaja tidak melunasinya.\n\nKetika kamu menagih dan aku berpura-pura tidak peduli — sebenarnya itu adalah cara pengecutku agar kamu tidak benar-benar bisa melupakanku.",subtext:"Hutang 20 ribu yang sebenarnya adalah cara pengecut untuk diingat.",audio:"",image:"",delay:800},
      {id:6,chapter:"Enam Bulan yang Kuhancurkan",text:"Enam bulan yang mestinya kurawat seperti bunga anggrek — dengan sabar, dengan cinta, dengan kehadiran.",subtext:"Bagaimana bisa aku begitu bodoh?",audio:"",image:"",delay:600},
      {id:7,chapter:"Egoku Lebih Besar dari Cintaku",text:"Aku pergi bukan karena kamu kurang baik. Aku pergi karena egoku berbisik bahwa aku tidak membutuhkan siapapun.",subtext:"Ironisnya, cara untuk tidak kehilangan justru membuatku kehilangan segalanya.",audio:"",image:"",delay:700},
      {id:8,chapter:"28 Januari 2025",text:"Tepat enam bulan setelah kita memulai... aku mengakhirinya di tanggal yang sama. 28.",subtext:"28 Juli → 28 Januari. Lingkaran penuh yang menyayat.",audio:"",image:"",delay:900},
      {id:9,chapter:"Yang Tersisa",text:"Kini yang tersisa hanyalah layar kosong dan chat yang tidak pernah kubuka lagi. Namamu masih ada di kontakku.",subtext:"Setiap lagu Jepang yang terdengar membawaku kembali ke malam itu.",audio:"",image:"",delay:500},
      {id:10,chapter:"Maafkan Aku, Lina",text:"Lina... aku ingin kamu tahu — kamu tidak bersalah atas apa pun.\n\nAku menyesal. Sepenuh hati, tanpa syarat, aku menyesal.",subtext:"Dan semoga dia menjagamu jauh lebih baik dari yang pernah kulakukan.",audio:"",image:"",delay:1000}
    ]
  };
}

function saveData() { localStorage.setItem(STORAGE_KEY, JSON.stringify(AS.data)); }
function genId() { return Date.now() + Math.floor(Math.random() * 999); }

// ============ RENDER ============
function renderAll() { updateStats(); renderStoryList(); }

function updateStats() {
  const s = AS.data.stories || [];
  g('stat-total').textContent = s.length;
  g('stat-audio').textContent = s.filter(x => x.audio).length;
  g('stat-images').textContent = s.filter(x => x.image).length;
}

function renderStoryList() {
  const c = g('story-list');
  if (!c) return;
  const s = AS.data.stories || [];
  if (!s.length) {
    c.innerHTML = '<div style="text-align:center;padding:2rem;color:var(--text-dim);font-style:italic;">Belum ada kenangan.</div>';
    return;
  }
  c.innerHTML = s.map(story => `
    <div class="story-list-item" data-id="${story.id}" draggable="true">
      <div class="drag-handle" title="Drag untuk urut ulang">⣿</div>
      <div style="flex:1;min-width:0">
        <div class="story-list-chapter">${esc(story.chapter)}</div>
        <div class="story-list-text">${esc(story.text.replace(/\n/g,' '))}</div>
        <div class="story-list-badges">
          ${story.audio ? '<span class="badge badge-audio">♪ Audio</span>' : ''}
          ${story.image ? '<span class="badge badge-image">⊕ Foto</span>' : ''}
        </div>
      </div>
      <div class="story-list-actions">
        <button class="btn-icon" onclick="editStory(${story.id})" title="Edit">✎</button>
        <button class="btn-icon danger" onclick="deleteStory(${story.id})" title="Hapus">✕</button>
      </div>
    </div>`).join('');
  initDragDrop();
}

// ============ NAV ============
function bindNav() {
  document.querySelectorAll('.sidebar-nav-item[data-view]').forEach(item => {
    item.addEventListener('click', () => switchView(item.dataset.view));
  });
}

function switchView(view) {
  document.querySelectorAll('.sidebar-nav-item[data-view]').forEach(i => i.classList.toggle('active', i.dataset.view === view));
  document.querySelectorAll('.view-panel').forEach(p => { p.style.display = p.dataset.view === view ? 'block' : 'none'; });
  const titles = { dashboard:'Dashboard', stories:'Kelola Kenangan', settings:'Pengaturan' };
  g('main-title').textContent = titles[view] || view;
}

// ============ CRUD ============
function openAddModal() {
  AS.editingId = null;
  g('modal-title-text').textContent = 'Tambah Kenangan Baru';
  clearForm();
  openModal();
}

function editStory(id) {
  const story = AS.data.stories.find(s => s.id === id);
  if (!story) return;
  AS.editingId = id;
  g('modal-title-text').textContent = 'Edit Kenangan';
  g('f-chapter').value = story.chapter || '';
  g('f-text').value = story.text || '';
  g('f-subtext').value = story.subtext || '';
  g('f-delay').value = story.delay || 0;
  g('f-image-url').value = story.image || '';
  g('f-audio-url').value = story.audio || '';
  if (story.image) {
    g('f-image-name').textContent = 'Foto tersimpan';
    g('f-image-area').classList.add('has-file');
    const prev = g('f-image-preview');
    prev.src = story.image; prev.style.display = 'block';
  }
  if (story.audio) {
    g('f-audio-name').textContent = 'Audio tersimpan';
    g('f-audio-area').classList.add('has-file');
  }
  openModal();
}

function saveStory() {
  const chapter = g('f-chapter').value.trim();
  const text = g('f-text').value.trim();
  const subtext = g('f-subtext').value.trim();
  const delay = parseInt(g('f-delay').value) || 0;
  const image = g('f-image-url').value.trim();
  const audio = g('f-audio-url').value.trim();

  if (!text) { showToast('Teks kenangan tidak boleh kosong.', 'error'); return; }

  if (AS.editingId) {
    const idx = AS.data.stories.findIndex(s => s.id === AS.editingId);
    if (idx > -1) AS.data.stories[idx] = { ...AS.data.stories[idx], chapter, text, subtext, delay, image, audio };
    showToast('Kenangan diperbarui! ✓', 'success');
  } else {
    AS.data.stories.push({ id: genId(), chapter, text, subtext, delay, image, audio });
    showToast('Kenangan baru ditambahkan! ✓', 'success');
  }
  saveData(); closeModal(); renderAll();
}

function deleteStory(id) {
  if (!confirm('Hapus kenangan ini?')) return;
  AS.data.stories = AS.data.stories.filter(s => s.id !== id);
  saveData(); renderAll();
  showToast('Kenangan dihapus.', 'success');
}

// ============ FILE UPLOAD ============
function initFileUploads() {
  // Image upload
  const imgTrigger = g('f-image-area');
  const imgFile = g('f-image-file');
  if (imgTrigger && imgFile) {
    imgTrigger.onclick = () => imgFile.click();
    imgFile.onchange = e => handleImageFile(e.target.files[0]);
  }
  // Audio upload
  const audTrigger = g('f-audio-area');
  const audFile = g('f-audio-file');
  if (audTrigger && audFile) {
    audTrigger.onclick = () => audFile.click();
    audFile.onchange = e => handleAudioFile(e.target.files[0]);
  }
  // Owner photo upload
  const ownerTrigger = g('s-owner-area');
  const ownerFile = g('s-owner-file');
  if (ownerTrigger && ownerFile) {
    ownerTrigger.onclick = () => ownerFile.click();
    ownerFile.onchange = e => handleOwnerPhotoFile(e.target.files[0]);
  }
  // Bg music upload
  const bgTrigger = g('s-bgmusic-area');
  const bgFile = g('s-bgmusic-file');
  if (bgTrigger && bgFile) {
    bgTrigger.onclick = () => bgFile.click();
    bgFile.onchange = e => handleBgMusicFile(e.target.files[0]);
  }
}

function handleImageFile(file) {
  if (!file) return;
  const r = new FileReader();
  r.onload = e => {
    g('f-image-url').value = e.target.result;
    g('f-image-name').textContent = file.name;
    g('f-image-area').classList.add('has-file');
    const prev = g('f-image-preview');
    prev.src = e.target.result; prev.style.display = 'block';
  };
  r.readAsDataURL(file);
}

function handleAudioFile(file) {
  if (!file) return;
  const r = new FileReader();
  r.onload = e => {
    g('f-audio-url').value = e.target.result;
    g('f-audio-name').textContent = file.name;
    g('f-audio-area').classList.add('has-file');
  };
  r.readAsDataURL(file);
}

function handleOwnerPhotoFile(file) {
  if (!file) return;
  const r = new FileReader();
  r.onload = e => {
    AS.data.ownerPhoto = e.target.result;
    g('s-owner-name').textContent = file.name;
    g('s-owner-area').classList.add('has-file');
    const prev = g('s-owner-preview');
    prev.src = e.target.result; prev.style.display = 'block';
  };
  r.readAsDataURL(file);
}

function handleBgMusicFile(file) {
  if (!file) return;
  const r = new FileReader();
  r.onload = e => {
    g('s-bgmusic').value = e.target.result;
    g('s-bgmusic-name').textContent = file.name;
    g('s-bgmusic-area').classList.add('has-file');
  };
  r.readAsDataURL(file);
}

// ============ SETTINGS ============
function loadSettingsForm() {
  const d = AS.data;
  if (g('s-title')) g('s-title').value = d.title || '';
  if (g('s-subtitle')) g('s-subtitle').value = d.subtitle || '';
  if (g('s-bgmusic')) g('s-bgmusic').value = d.backgroundMusic || '';
  if (g('s-telegram-token')) g('s-telegram-token').value = d.telegramBotToken || '';
  if (g('s-telegram-chat')) g('s-telegram-chat').value = d.telegramChatId || '';
  if (d.ownerPhoto && g('s-owner-preview')) {
    g('s-owner-preview').src = d.ownerPhoto;
    g('s-owner-preview').style.display = 'block';
    g('s-owner-name').textContent = 'Foto tersimpan';
    g('s-owner-area').classList.add('has-file');
  }
  initFileUploads();
}

function saveSettings() {
  AS.data.title = g('s-title')?.value?.trim() || AS.data.title;
  AS.data.subtitle = g('s-subtitle')?.value?.trim() || AS.data.subtitle;
  AS.data.backgroundMusic = g('s-bgmusic')?.value?.trim() || '';
  AS.data.telegramBotToken = g('s-telegram-token')?.value?.trim() || '';
  AS.data.telegramChatId = g('s-telegram-chat')?.value?.trim() || '';
  // ownerPhoto already saved on upload
  saveData();
  showToast('Pengaturan disimpan! ✓', 'success');
}

function testTelegram() {
  const token = g('s-telegram-token')?.value?.trim();
  const chatId = g('s-telegram-chat')?.value?.trim();
  if (!token || !chatId) { showToast('Isi token dan chat ID dulu.', 'error'); return; }
  fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ chat_id: chatId, text: '✅ Test berhasil dari Website "Untuk Lina"!\n\nNotifikasi sudah terhubung dengan benar. 🌹', parse_mode:'Markdown' })
  }).then(r => r.json()).then(d => {
    if (d.ok) showToast('Pesan test berhasil dikirim ke Telegram! ✓', 'success');
    else showToast('Gagal: ' + (d.description || 'Unknown error'), 'error');
  }).catch(() => showToast('Gagal menghubungi Telegram.', 'error'));
}

// ============ EXPORT / IMPORT ============
function exportData() {
  const blob = new Blob([JSON.stringify(AS.data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'lina_stories.json'; a.click();
  URL.revokeObjectURL(url);
  showToast('Data berhasil diekspor.', 'success');
}

function importData() {
  const input = document.createElement('input');
  input.type = 'file'; input.accept = '.json';
  input.onchange = e => {
    const file = e.target.files[0];
    if (!file) return;
    const r = new FileReader();
    r.onload = ev => {
      try {
        const d = JSON.parse(ev.target.result);
        if (!d.stories) throw new Error('invalid');
        AS.data = d; saveData(); renderAll(); loadSettingsForm();
        showToast('Data berhasil diimport! ✓', 'success');
      } catch { showToast('Format file tidak valid.', 'error'); }
    };
    r.readAsText(file);
  };
  input.click();
}

function resetToDefault() {
  if (!confirm('Reset semua data ke default?')) return;
  localStorage.removeItem(STORAGE_KEY);
  AS.data = loadData(); saveData(); renderAll(); loadSettingsForm();
  showToast('Data direset ke default.', 'success');
}

// ============ DRAG & DROP ============
function initDragDrop() {
  const items = document.querySelectorAll('.story-list-item[draggable]');
  let draggedId = null;
  items.forEach(item => {
    item.addEventListener('dragstart', () => { draggedId = parseInt(item.dataset.id); setTimeout(() => item.classList.add('dragging'), 0); });
    item.addEventListener('dragend', () => item.classList.remove('dragging'));
    item.addEventListener('dragover', e => { e.preventDefault(); item.classList.add('drag-over'); });
    item.addEventListener('dragleave', () => item.classList.remove('drag-over'));
    item.addEventListener('drop', e => {
      e.preventDefault(); item.classList.remove('drag-over');
      const toId = parseInt(item.dataset.id);
      if (draggedId !== toId) {
        const stories = AS.data.stories;
        const fi = stories.findIndex(s => s.id === draggedId);
        const ti = stories.findIndex(s => s.id === toId);
        if (fi > -1 && ti > -1) { const [item2] = stories.splice(fi, 1); stories.splice(ti, 0, item2); saveData(); renderStoryList(); showToast('Urutan diperbarui.', 'success'); }
      }
    });
  });
}

// ============ MODAL ============
function openModal() { g('story-modal').classList.add('active'); initFileUploads(); }
function closeModal() { g('story-modal').classList.remove('active'); AS.editingId = null; }
function clearForm() {
  ['f-chapter','f-text','f-subtext','f-delay','f-image-url','f-audio-url'].forEach(id => { const e = g(id); if (e) e.value = id === 'f-delay' ? '0' : ''; });
  g('f-image-name').textContent = ''; g('f-audio-name').textContent = '';
  g('f-image-area')?.classList.remove('has-file'); g('f-audio-area')?.classList.remove('has-file');
  const prev = g('f-image-preview'); if (prev) { prev.src = ''; prev.style.display = 'none'; }
}

// ============ TOAST ============
function showToast(msg, type = 'success') {
  let c = g('toast-container');
  if (!c) { c = document.createElement('div'); c.id = 'toast-container'; c.className = 'toast-container'; document.body.appendChild(c); }
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.textContent = (type === 'success' ? '✓ ' : '✕ ') + msg;
  c.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity 0.3s'; setTimeout(() => t.remove(), 300); }, 3000);
}

// ============ UTILS ============
function g(id) { return document.getElementById(id); }
function esc(s) { if (!s) return ''; const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

// ============ EXPOSE ============
window.logout = logout; window.openAddModal = openAddModal;
window.editStory = editStory; window.saveStory = saveStory; window.deleteStory = deleteStory;
window.closeModal = closeModal; window.exportData = exportData; window.importData = importData;
window.resetToDefault = resetToDefault; window.saveSettings = saveSettings;
window.testTelegram = testTelegram; window.switchView = switchView;
document.addEventListener('click', e => { if (e.target.id === 'story-modal') closeModal(); });
