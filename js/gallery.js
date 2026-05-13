/* ============================================
   gallery.js — Galeri filtresi ve lightbox
   ============================================ */

/* ── 1. FİLTRE SİSTEMİ ───────────────────── */
/*
   Filtre butonuna tıklanınca:
   1. Tüm butonlardan "active" kaldır
   2. Tıklanan butona "active" ekle
   3. Tüm kartlara bak — data-category eşleşmeyenlere
      "hidden" ekle, eşleşenleri göster
*/
const filterBtns  = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter; // "all", "portrait" vb.

    // Aktif butonu değiştir
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Kartları filtrele
    galleryItems.forEach(item => {
      const category = item.dataset.category;

      if (filter === 'all' || category === filter) {
        // Göster — animasyonlu
        item.classList.remove('hidden');
        item.style.animation = 'fadeInUp 0.4s ease forwards';
      } else {
        // Gizle
        item.classList.add('hidden');
      }
    });
  });
});

/* ── 2. LİGHTBOX ─────────────────────────── */
/*
   Karta tıklanınca lightbox açılır.
   İçine tıklanan kartın rengini ve
   şarkı sözünü aktarırız.
*/
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxQuote = document.getElementById('lightboxQuote');
const lightboxLabel = document.getElementById('lightboxLabel');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev  = document.getElementById('lightboxPrev');
const lightboxNext  = document.getElementById('lightboxNext');

// Şu an açık olan kartın indeksi
let currentItemIndex = 0;

// Görünür (gizlenmeyen) kartları al
function getVisibleItems() {
  return [...galleryItems].filter(item => !item.classList.contains('hidden'));
}

// Lightbox'ı belirli bir kartla doldur
function openLightbox(item) {
  const img     = item.querySelector('.gallery-img');
  const overlay = item.querySelector('.gallery-overlay');
  const quote   = item.querySelector('.overlay-quote');
  const song    = item.querySelector('.overlay-song');
  const label   = item.querySelector('.img-label');

  // Kartın arka plan stilini lightbox'a kopyala
  lightboxImg.style.background   = img.style.background;
  lightboxImg.style.backgroundColor = img.style.backgroundColor;
  lightboxImg.style.backgroundImage = img.style.backgroundImage;

  // Şarkı sözü ve etiket
  lightboxQuote.textContent = quote ? quote.textContent : '';
  lightboxLabel.textContent = label ? label.textContent : '';

  // Lightbox'ı aç
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden'; // Arka planı kilitle

  // Bu kartın görünürler arasındaki indeksini bul
  const visible = getVisibleItems();
  currentItemIndex = visible.indexOf(item);
}

// Lightbox'ı kapat
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = ''; // Kilidi kaldır
}

// Tüm kartlara tıklama eventi ekle
galleryItems.forEach(item => {
  item.addEventListener('click', () => openLightbox(item));
});

// Kapat butonu
lightboxClose.addEventListener('click', closeLightbox);

// Lightbox dışına (karanlık alana) tıklayınca kapat
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Önceki fotoğraf
lightboxPrev.addEventListener('click', (e) => {
  e.stopPropagation();
  const visible = getVisibleItems();
  currentItemIndex = (currentItemIndex - 1 + visible.length) % visible.length;
  openLightbox(visible[currentItemIndex]);
});

// Sonraki fotoğraf
lightboxNext.addEventListener('click', (e) => {
  e.stopPropagation();
  const visible = getVisibleItems();
  currentItemIndex = (currentItemIndex + 1) % visible.length;
  openLightbox(visible[currentItemIndex]);
});

// Klavye ile gezinme
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;

  if (e.key === 'Escape')      closeLightbox();
  if (e.key === 'ArrowRight')  lightboxNext.click();
  if (e.key === 'ArrowLeft')   lightboxPrev.click();
});

/* ── 3. FADE-IN ANİMASYONU ───────────────── */
const styleTag = document.createElement('style');
styleTag.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(styleTag);