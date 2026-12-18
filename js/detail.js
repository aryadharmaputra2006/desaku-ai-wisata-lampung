/* DESAKU AI — Halaman Detail Destinasi (detail.html) */
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id'));
  const item = wisataData.find((w) => w.id === id);
  const container = $('#detailContent');

  if (!item) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Destinasi tidak ditemukan</h3>
        <p>Data wisata yang kamu cari tidak tersedia atau tautan tidak valid.</p>
        <a href="wisata.html" class="btn-primary" style="margin-top:14px;">Kembali ke Katalog</a>
      </div>
    `;
    return;
  }

  document.title = `${item.nama} — DESAKU AI`;
  const isSaved = favorites.includes(item.id);
  const galeri = (item.galeri && item.galeri.length) ? item.galeri : [item.gambar];

  const dayaTarikHTML = (item.dayaTarik && item.dayaTarik.length)
    ? `<div class="tag-list">${item.dayaTarik.map((d) => `<span class="tag-pill">${d}</span>`).join('')}</div>`
    : `<p style="color:#6c7770;font-size:13px;">Informasi belum tersedia</p>`;

  const fasilitasHTML = (item.fasilitas && item.fasilitas.length)
    ? `<div class="tag-list">${item.fasilitas.map((f) => `<span class="tag-pill">${f}</span>`).join('')}</div>`
    : `<p style="color:#6c7770;font-size:13px;">Informasi belum tersedia</p>`;

  container.innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="index.html">Beranda</a> <span>/</span>
      <a href="wisata.html">Jelajahi Wisata</a> <span>/</span>
      <span>${item.nama}</span>
    </nav>

    <div class="detail-layout">
      <div>
        <img id="mainDetailImg" class="detail-hero-img" src="${galeri[0]}" alt="${item.nama}">
        <div class="gallery-row" id="galleryRow">
          ${galeri.map((g, i) => `<img class="gallery-thumb ${i === 0 ? 'active' : ''}" src="${g}" alt="Foto ${i + 1} ${item.nama}" data-src="${g}">`).join('')}
        </div>

        <div class="detail-section-box">
          <h2>Deskripsi Destinasi</h2>
          <p style="font-size:14px;color:#3c4a42;margin:0;line-height:1.75;">${item.deskripsi || 'Informasi belum tersedia'}</p>
        </div>

        <div class="detail-section-box">
          <h2>Daya Tarik Wisata</h2>
          ${dayaTarikHTML}
        </div>

        <div class="detail-section-box">
          <h2>Fasilitas</h2>
          ${fasilitasHTML}
        </div>

        <div class="detail-section-box">
          <h2>Informasi Tambahan</h2>
          <p style="font-size:14px;color:#6c7770;margin:0;line-height:1.7;">${item.informasiTambahan || 'Informasi belum tersedia'}</p>
        </div>
      </div>

      <aside class="detail-panel">
        <span class="eyebrow">${item.kategori}</span>
        <h1>${item.nama}</h1>
        <p style="margin:0;color:#6c7770;font-size:13px;">⌖ ${item.lokasi || 'Informasi belum tersedia'}</p>

        <ul class="detail-info-list">
          <li><strong>Kabupaten / Kota</strong>${item.kabupaten || 'Informasi belum tersedia'}</li>
          <li><strong>Kategori Wisata</strong>${item.kategori || 'Informasi belum tersedia'}</li>
          <li><strong>Rating</strong>${item.rating ? `★ ${item.rating}` : 'Informasi belum tersedia'}</li>
          <li><strong>Jam Operasional</strong>${item.jamOperasional || 'Informasi belum tersedia'}</li>
          <li><strong>Harga Tiket Masuk</strong>${item.hargaTiket || 'Informasi belum tersedia'}</li>
        </ul>

        <div class="detail-actions">
          ${item.maps ? `<a href="${item.maps}" target="_blank" rel="noopener" class="btn-primary">Buka Google Maps ↗</a>` : ''}
          <button id="detailFavBtn" class="btn-outline" data-favorite="${item.id}">${isSaved ? '♥ Tersimpan di Favorit' : '♡ Simpan ke Favorit'}</button>
          <button id="shareBtn" class="btn-outline">Bagikan</button>
          <a href="wisata.html" class="text-link" style="margin-top:6px;">← Kembali ke Katalog</a>
        </div>
      </aside>
    </div>
  `;

  // Galeri
  $('#galleryRow').addEventListener('click', (e) => {
    const thumb = e.target.closest('.gallery-thumb');
    if (!thumb) return;
    $('#mainDetailImg').src = thumb.dataset.src;
    $$('.gallery-thumb').forEach((t) => t.classList.remove('active'));
    thumb.classList.add('active');
  });

  // Update label tombol favorit
  $('#detailFavBtn').addEventListener('click', () => {
    setTimeout(() => {
      const saved = favorites.includes(item.id);
      $('#detailFavBtn').textContent = saved ? '♥ Tersimpan di Favorit' : '♡ Simpan ke Favorit';
    }, 0);
  });

  // Bagikan destinasi
  $('#shareBtn').addEventListener('click', async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: item.nama, text: item.deskripsi, url });
        return;
      } catch (_) {}
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast('Tautan destinasi disalin ke clipboard.');
    } catch (_) {
      showToast('Salin tautan dari address bar browser.');
    }
  });

  // Rekomendasi wisata serupa
  const similar = wisataData
    .filter((w) => w.id !== item.id && (w.kategori === item.kategori || w.kabupaten === item.kabupaten))
    .slice(0, 4);
  const simGrid = $('#similarGrid');
  if (simGrid) {
    simGrid.innerHTML = (similar.length ? similar : wisataData.filter((w) => w.id !== item.id).slice(0, 4))
      .map(renderCardHTML).join('');
  }
});
