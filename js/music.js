/* ============================================
   music.js — Müzik sayfası JavaScript
   ============================================ */

/* ── 1. ALBÜM TAB SİSTEMİ ────────────────── */
/*
   Tab butonlarına tıklanınca:
   1. Tüm butonlardan "active" kaldır
   2. Tıklanan butona "active" ekle
   3. Tüm tab içeriklerini gizle
   4. İlgili içeriği göster
*/
const tabBtns    = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {

    // Hangi tab'a tıklandı? (data-tab özelliğini oku)
    const target = btn.dataset.tab; // örn: "hellboy"

    // Tüm butonlardan active kaldır
    tabBtns.forEach(b => b.classList.remove('active'));

    // Tüm içerikleri gizle
    tabContents.forEach(c => c.classList.remove('active'));

    // Tıklanan butona active ekle
    btn.classList.add('active');

    // İlgili içeriği göster
    // "hellboy" → id="tab-hellboy" elementini bul
    const content = document.getElementById('tab-' + target);
    if (content) content.classList.add('active');

  });
});

/* ── 2. LYRİCS SPOTLİGHT ─────────────────── */
/*
   Şarkı sözleri dizisi.
   "Next Quote" butonuna her tıklamada
   rastgele bir sonraki sözü göster.
*/
const lyrics = [
  {
    text: "Look at the sky tonight, all of the stars have a reason.",
    song: "Star Shopping"
  },
  {
    text: "I've been losing my mind, I been trying to find the places that I used to go.",
    song: "Awful Things"
  },
  {
    text: "I'd rather cry alone than pretend to be okay.",
    song: "Cry Alone"
  },
  {
    text: "I used to want love now I just want to have fun.",
    song: "Save That Shit"
  },
  {
    text: "Life is beautiful, but you don't have a clue.",
    song: "Life is Beautiful"
  },
  {
    text: "I fell in love with a girl, she broke my heart down.",
    song: "Benz Truck"
  },
  {
    text: "Even when the sky is falling down, I'll be your clown.",
    song: "The Brightside"
  },
  {
    text: "I'm not okay and I don't wanna pretend.",
    song: "Problems"
  },
];

const lyricsText = document.getElementById('lyricsText');
const lyricsSong = document.getElementById('lyricsSong');
const newLyricsBtn = document.getElementById('newLyrics');

// Sayfa açılınca rastgele bir söz göster
let currentIndex = Math.floor(Math.random() * lyrics.length);

function showLyric(index) {
  // Önce soluklaştır
  lyricsText.style.opacity = '0';
  lyricsSong.style.opacity = '0';

  // 300ms sonra yeni sözü yaz ve geri getir
  setTimeout(() => {
    lyricsText.textContent = '"' + lyrics[index].text + '"';
    lyricsSong.textContent = '— ' + lyrics[index].song;
    lyricsText.style.opacity = '1';
    lyricsSong.style.opacity = '1';
  }, 300);
}

// Geçiş animasyonu için CSS transition ekle
if (lyricsText) {
  lyricsText.style.transition = 'opacity 0.3s ease';
  lyricsSong.style.transition = 'opacity 0.3s ease';

  // Sayfa açılınca ilk sözü göster
  showLyric(currentIndex);

  // Butona tıklayınca sonraki söz
  newLyricsBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % lyrics.length;
    showLyric(currentIndex);
  });
}