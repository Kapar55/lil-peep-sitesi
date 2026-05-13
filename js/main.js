/* ============================================
   main.js — Lil Peep Fan Site
   ============================================ */

console.log("✅ main.js yüklendi");

// Navbar Scroll
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// Mobil Menü
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// Reveal Animasyonu
document.querySelectorAll('.reveal').forEach(el => {
  new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 }).observe(el);
});

/* ====================== GLOBAL MUSIC PLAYER ====================== */

let currentTrackIndex = 0;

const playlist = [
  { id: "m8QQR-wQA0I", title: "Star Shopping", artist: "Lil Peep" },
  { id: "zHLC2PWJtvU", title: "Awful Things", artist: "Lil Peep ft. Lil Tracy" },
  { id: "kXYiU_JCYtU", title: "Benz Truck", artist: "Lil Peep" },
  { id: "Ljr9TmitF-8", title: "Praying to the Sky", artist: "Lil Peep" },
  { id: "osPq9Yb8xm8", title: "nuts", artist: "Lil Peep" }
];

function updatePlayerUI() {
  const track = playlist[currentTrackIndex];
  document.getElementById('playerTitle').textContent = track.title;
  document.getElementById('playerArtist').textContent = track.artist;
}

document.addEventListener('DOMContentLoaded', () => {
  console.log("📄 Sayfa yüklendi - Player aktif");

  const globalPlayer = document.getElementById('globalPlayer');
  if (globalPlayer) globalPlayer.classList.add('active');

  updatePlayerUI();

  // Play Butonu (Yeni Sekmede Açılıyor)
  const playBtn = document.getElementById('playPauseBtn');
  if (playBtn) {
    playBtn.addEventListener('click', () => {
      const track = playlist[currentTrackIndex];
      window.open(`https://www.youtube.com/watch?v=${track.id}`, '_blank');
    });
  }

  // Next / Prev
  document.getElementById('nextBtn')?.addEventListener('click', () => {
    currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
    updatePlayerUI();
  });

  document.getElementById('prevBtn')?.addEventListener('click', () => {
    currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
    updatePlayerUI();
  });

  // Close Player
  document.getElementById('closePlayer')?.addEventListener('click', () => {
    if (globalPlayer) globalPlayer.classList.remove('active');
  });
});