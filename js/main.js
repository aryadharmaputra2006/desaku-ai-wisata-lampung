/* DESAKU AI — Utilitas bersama & interaksi Beranda */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

let favorites = JSON.parse(localStorage.getItem('desaku-favorites') || '[]')
  .filter((x) => typeof x === 'string');

function saveFavorites() {
  localStorage.setItem('desaku-favorites', JSON.stringify(favorites));
  updateFavoriteCount();
}

function updateFavoriteCount() {
  const el = $('#favoriteCount');
  if (el) el.textContent = favorites.length;
}

function toggleFavorite(id) {
  const numId = String(id);
  const exists = favorites.includes(numId);
  favorites = exists ? favorites.filter((x) => x !== numId) : [...favorites, numId];
  saveFavorites();
  showToast(exists ? 'Dihapus dari wisata favorit.' : 'Ditambahkan ke wisata favorit.');
  return !exists;
}

function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function renderCardHTML(w) {
  const isSaved = favorites.includes(w.id);
  const ratingText = w.rating ? `<b>★ ${w.rating}</b> · Pengunjung` : 'Rating belum tersedia';
  return `
    <article class="destination-card">
      <div class="card-image">
        <a href="detail.html?id=${w.id}">
          <img src="${w.gambar}" alt="${w.nama}" loading="lazy">
        </a>
        <span class="card-category">${w.kategori}</span>
        <button class="heart-btn ${isSaved ? 'saved' : ''}" data-favorite="${w.id}" aria-label="Simpan ${w.nama} ke favorit">
          ${isSaved ? '♥' : '♡'}
        </button>
      </div>
      <div class="card-body">
        <h3><a href="detail.html?id=${w.id}">${w.nama}</a></h3>
        <div class="card-location"><span>⌖</span>${w.lokasi}</div>
        <div class="card-bottom">
          <span class="rating">${ratingText}</span>
          <a class="detail-btn" href="detail.html?id=${w.id}">Lihat Detail ↗</a>
        </div>
      </div>
    </article>
  `;
}

function openFavoritesModal() {
  const modal = $('#favoritesModal');
  const list = $('#favoritesList');
  if (!modal || !list) return;
  const savedItems = wisataData.filter((w) => favorites.includes(w.id));
  if (!savedItems.length) {
    list.innerHTML = '<p style="color:#6c7770;font-size:13px;">Belum ada destinasi favorit yang disimpan.</p>';
  } else {
    list.innerHTML = savedItems.map((w) => `
      <div class="fav-item">
        <img src="${w.gambar}" alt="${w.nama}">
        <div class="fav-item-info">
          <b><a href="detail.html?id=${w.id}">${w.nama}</a></b>
          <small>${w.kategori} • ${w.kabupaten}</small>
        </div>
        <button class="btn-outline" style="padding:6px 10px;font-size:11px;" data-remove-fav="${w.id}">Hapus</button>
      </div>
    `).join('');
  }
  modal.classList.add('open');
}

function bindGlobalEvents() {
  const menuToggle = $('#menuToggle');
  const mobileNav = $('#mobileNav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => mobileNav.classList.toggle('open'));
  }

  const favShortcut = $('#favoriteShortcut');
  if (favShortcut) {
    favShortcut.addEventListener('click', openFavoritesModal);
  }

  const closeFavModal = $('#closeFavModal');
  const favModal = $('#favoritesModal');
  if (closeFavModal && favModal) {
    closeFavModal.addEventListener('click', () => favModal.classList.remove('open'));
    favModal.addEventListener('click', (e) => {
      if (e.target === favModal) favModal.classList.remove('open');
    });
    favModal.addEventListener('click', (e) => {
      const rm = e.target.closest('[data-remove-fav]');
      if (rm) {
        toggleFavorite(rm.dataset.removeFav);
        openFavoritesModal();
        document.dispatchEvent(new CustomEvent('favoritesChanged'));
      }
    });
  }

  document.addEventListener('click', (e) => {
    const favBtn = e.target.closest('[data-favorite]');
    if (favBtn) {
      e.preventDefault();
      const isNowSaved = toggleFavorite(favBtn.dataset.favorite);
      $$(`[data-favorite="${favBtn.dataset.favorite}"]`).forEach((btn) => {
        btn.classList.toggle('saved', isNowSaved);
        btn.textContent = isNowSaved ? '♥' : '♡';
      });
    }
  });
}

/* Logika khusus Homepage */
function initHomePage() {
  if (!$('#bannerImage')) return;

  // Banner Carousel
  let bannerIndex = 0;
  let bannerTimer = null;
  function setBanner(i) {
    bannerIndex = (i + bannerData.length) % bannerData.length;
    const b = bannerData[bannerIndex];
    $('#bannerImage').src = b.gambar;
    $('#bannerImage').alt = b.judul;
    $('#bannerLabel').textContent = b.label;
    $('#bannerTitle').textContent = b.judul;
    $('#bannerDesc').textContent = b.deskripsi;
    $('#bannerLink').href = b.tautan;
    $('#bannerDots').querySelectorAll('button').forEach((btn, idx) => {
      btn.classList.toggle('selected', idx === bannerIndex);
    });
  }
  function startAutoSlide() {
    clearInterval(bannerTimer);
    bannerTimer = setInterval(() => setBanner(bannerIndex + 1), 5000);
  }
  $('#prevBanner').addEventListener('click', () => { setBanner(bannerIndex - 1); startAutoSlide(); });
  $('#nextBanner').addEventListener('click', () => { setBanner(bannerIndex + 1); startAutoSlide(); });
  $('#bannerDots').addEventListener('click', (e) => {
    const idx = [...e.currentTarget.children].indexOf(e.target);
    if (idx >= 0) { setBanner(idx); startAutoSlide(); }
  });
  setBanner(0);
  startAutoSlide();

  // Categories
  $('#categoryList').innerHTML = kategoriData.map((k) => `
    <a class="category-item" href="wisata.html?kategori=${encodeURIComponent(k.nama)}">
      <span class="category-icon">${k.ikon}</span>
      <span>${k.nama}</span>
    </a>
  `).join('');

  // Rekomendasi Untukmu (Horizontal Scroll)
  const rekGrid = $('#recommendedGrid');
  if (rekGrid) {
    rekGrid.innerHTML = wisataData.slice(0, 6).map(renderCardHTML).join('');
  }

  // Destinasi Populer (Grid)
  const popGrid = $('#popularGrid');
  if (popGrid) {
    const popularItems = wisataData.filter((w) => w.populer);
    popGrid.innerHTML = popularItems.slice(0, 8).map(renderCardHTML).join('');
  }

  // Artikel, Budaya, Event & Promo
  const infoGrid = $('#infoGrid');
  if (infoGrid) {
    infoGrid.innerHTML = artikelData.map((a) => `
      <article class="info-card">
        <span class="tag">${a.kategori}</span>
        <h3>${a.judul}</h3>
        <p>${a.ringkasan}</p>
      </article>
    `).join('');
  }
  const promoGrid = $('#promoGrid');
  if (promoGrid) {
    promoGrid.innerHTML = promoData.map((p) => `
      <article class="promo-card">
        <img src="${p.gambar}" alt="${p.judul}" loading="lazy">
        <div class="promo-body">
          <small>${p.lokasi}</small>
          <h3>${p.judul}</h3>
          <p>${p.deskripsi}</p>
        </div>
      </article>
    `).join('');
  }

  // Pencarian dari Homepage mengarah ke katalog wisata.html
  const searchForm = $('#heroSearchForm');
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = $('#heroSearchInput').value.trim();
      window.location.href = q ? `wisata.html?q=${encodeURIComponent(q)}` : 'wisata.html';
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateFavoriteCount();
  bindGlobalEvents();
  initHomePage();
});