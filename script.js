const $ = (id) => document.getElementById(id);
const song = $('song');
const sky = $('sky');

// Bintang dan partikel
for (let i = 0; i < 70; i++) {
  const el = document.createElement('i');
  const size = 2 + Math.random() * 3 + 'px';
  el.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${size};height:${size};animation-delay:${-Math.random() * 12}s`;
  if (i > 50) el.className = 'dust';
  sky.appendChild(el);
}

// Pindah scene. Lagu selalu dihentikan saat pindah.
function showScene(id) {
  song.pause();
  document.querySelectorAll('section').forEach((s) => s.classList.toggle('active', s.id === id));
  window.scrollTo(0, 0);
}
document.querySelectorAll('[data-go]').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.disabled = true;
    let wait = 0;
    if (btn.closest('#s1')) { sky.classList.add('burst'); wait = 800; }
    if (btn.id === 'btnPage') { $('s2').classList.add('turn'); wait = 1000; }
    setTimeout(() => showScene(btn.dataset.go), wait);
  });
});

// Music player
const time = (s) => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00';
function showAfter() { $('after').classList.remove('hidden'); }
function audioError() {
  $('afterText').textContent = 'Lagunya belum bisa diputar. Cek assets/birthday-song.mp3, atau lanjut dulu 💜';
  showAfter();
}
$('btnPlay').addEventListener('click', () => {
  song.play().catch((e) => { if (e.name !== 'AbortError') audioError(); });
});
$('btnPause').addEventListener('click', () => song.pause());
song.addEventListener('play', () => $('s3').classList.add('playing'));
song.addEventListener('pause', () => $('s3').classList.remove('playing'));
song.addEventListener('error', audioError);
song.addEventListener('ended', showAfter);
const showTotal = () => { $('total').textContent = time(song.duration); };
song.addEventListener('loadedmetadata', showTotal);
if (song.readyState >= 1) showTotal();
song.addEventListener('timeupdate', () => {
  $('now').textContent = time(song.currentTime);
  if (song.duration) $('progress').value = song.currentTime / song.duration * 100;
});
$('progress').addEventListener('input', () => {
  if (song.duration) song.currentTime = $('progress').value / 100 * song.duration;
});

// Surat
$('btnRead').addEventListener('click', () => {
  $('btnRead').disabled = true;
  $('envelope').classList.add('open');
  setTimeout(() => {
    $('mail').classList.add('hidden');
    $('letter').classList.remove('hidden');
  }, 2200);
});

// Tiup lilin
function confetti() {
  const colors = ['#DCCBFA', '#C8A9F0', '#B99AE8', '#FFFFFF', '#FFD66B'];
  for (let i = 0; i < 100; i++) {
    const el = document.createElement('i');
    el.style.background = colors[i % colors.length];
    el.style.setProperty('--x', (Math.random() - .5) * 100 + 'vw');
    el.style.setProperty('--y', (Math.random() - .8) * 70 + 'vh');
    $('confetti').appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }
}
$('btnBlow').addEventListener('click', () => {
  $('btnBlow').classList.add('hidden');
  $('cake').classList.add('out');
  setTimeout(() => {
    $('before').classList.add('hidden');
    $('final').classList.remove('hidden');
    document.body.classList.add('glow');
    confetti();
  }, 1100);
});

// Replay: muat ulang halaman, semua scene kembali ke kondisi awal
$('btnReplay').addEventListener('click', () => {
  window.scrollTo(0, 0);
  location.reload();
});
