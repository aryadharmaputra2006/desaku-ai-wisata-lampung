/* DESAKU AI — Halaman Katalog Wisata (wisata.html) */
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const searchInput = $('#catalogSearch');
  const clearSearchBtn = $('#clearSearchBtn');
  const regionSelect = $('#regionFilter');
  const categorySelect = $('#categoryFilter');
  const categoryChips = $('#catalogCategoryChips');
  const grid = $('#catalogGrid');
  const countLabel = $('#catalogCount');
  const loadMoreBtn = $('#loadMoreBtn');
  const resetBtn = $('#resetFilterBtn');

  let activeCategory = params.get('kategori') || 'Semua';
  let activeRegion = params.get('wilayah') || 'Semua';
  let searchTerm = (params.get('q') || '').trim();
  let visibleCount = 8;
  const pageSize = 4;

  // Isi dropdown wilayah
  regionSelect.innerHTML = `<option value="Semua">Semua Kabupaten / Kota</option>` +
    wilayahData.map((w) => `<option value="${w}">${w}</option>`).join('');

  // Isi dropdown & chips kategori
  categorySelect.innerHTML = kategoriData.map((k) => `<option value="${k.nama}">${k.nama}</option>`).join('');
  categoryChips.innerHTML = kategoriData.map((k) =>
    `<button class="chip ${activeCategory === k.nama ? 'active' : ''}" data-cat="${k.nama}">${k.ikon} ${k.nama}</button>`
  ).join('');

  searchInput.value = searchTerm;
  regionSelect.value = wilayahData.includes(activeRegion) ? activeRegion : 'Semua';
  categorySelect.value = kategoriData.some((k) => k.nama === activeCategory) ? activeCategory : 'Semua';

  function updateClearBtn() {
    clearSearchBtn.style.display = searchInput.value.trim() ? 'block' : 'none';
  }

  function renderCatalog() {
    const q = searchTerm.toLowerCase();
    const filtered = wisataData.filter((w) => {
      const matchCat = activeCategory === 'Semua' || w.kategori === activeCategory;
      const matchReg = activeRegion === 'Semua' || w.kabupaten === activeRegion;
      const matchQuery = !q ||
        w.nama.toLowerCase().includes(q) ||
        w.kabupaten.toLowerCase().includes(q) ||
        w.lokasi.toLowerCase().includes(q) ||
        w.kategori.toLowerCase().includes(q);
      return matchCat && matchReg && matchQuery;
    });

    countLabel.textContent = `Menampilkan ${Math.min(visibleCount, filtered.length)} dari ${filtered.length} destinasi`;

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>Wisata tidak ditemukan</h3>
          <p>Coba gunakan kata kunci lain, pilih wilayah lain, atau reset filter.</p>
        </div>
      `;
      loadMoreBtn.style.display = 'none';
      return;
    }

    grid.innerHTML = filtered.slice(0, visibleCount).map(renderCardHTML).join('');
    loadMoreBtn.style.display = filtered.length > visibleCount ? 'inline-flex' : 'none';
  }

  function syncChips() {
    categoryChips.querySelectorAll('.chip').forEach((c) => {
      c.classList.toggle('active', c.dataset.cat === activeCategory);
    });
  }

  searchInput.addEventListener('input', () => {
    searchTerm = searchInput.value.trim();
    visibleCount = 8;
    updateClearBtn();
    renderCatalog();
  });

  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchTerm = '';
    visibleCount = 8;
    updateClearBtn();
    renderCatalog();
    searchInput.focus();
  });

  regionSelect.addEventListener('change', () => {
    activeRegion = regionSelect.value;
    visibleCount = 8;
    renderCatalog();
  });

  categorySelect.addEventListener('change', () => {
    activeCategory = categorySelect.value;
    visibleCount = 8;
    syncChips();
    renderCatalog();
  });

  categoryChips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat]');
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    categorySelect.value = activeCategory;
    visibleCount = 8;
    syncChips();
    renderCatalog();
  });

  loadMoreBtn.addEventListener('click', () => {
    visibleCount += pageSize;
    renderCatalog();
  });

  resetBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchTerm = '';
    activeCategory = 'Semua';
    activeRegion = 'Semua';
    regionSelect.value = 'Semua';
    categorySelect.value = 'Semua';
    visibleCount = 8;
    updateClearBtn();
    syncChips();
    renderCatalog();
  });

  updateClearBtn();
  renderCatalog();
});
