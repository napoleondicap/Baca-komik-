  <script>
    // Data Daftar Episode (Ganti URL gambar dengan gambar komik asli Anda)
    const episodes = [
      {
        id: 1,
        title: "Episode 1: Awal Petualangan",
        reward: 50,
        pages: [
          "https://placehold.co",
          "https://placehold.co",
          "https://placehold.co"
        ]
      },
      {
        id: 2,
        title: "Episode 2: Hutan Terlarang",
        reward: 75,
        pages: [
          "https://placehold.co",
          "https://placehold.co",
          "https://placehold.co"
        ]
      },
      {
        id: 3,
        title: "Episode 3: Pertarungan Pertama",
        reward: 100,
        pages: [
          "https://placehold.co",
          "https://placehold.co",
          "https://placehold.co"
        ]
      }
    ];

    // State Aplikasi dari localStorage
    let coins = parseInt(localStorage.getItem('userCoins')) || 0;
    let claimedEpisodes = JSON.parse(localStorage.getItem('claimedEpisodes')) || [];
    let currentEpIndex = 0;

    // Elemen DOM
    const coinDisplay = document.getElementById('coin-count');
    const tabsContainer = document.getElementById('episode-tabs');
    const comicTitle = document.getElementById('comic-title');
    const comicPages = document.getElementById('comic-pages');
    const rewardBox = document.getElementById('reward-box');
    const statusTitle = document.getElementById('reward-status-title');
    const statusDesc = document.getElementById('reward-status-desc');
    const claimBtn = document.getElementById('claim-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    // Render Tab Episode
    function renderTabs() {
      tabsContainer.innerHTML = '';
      episodes.forEach((ep, index) => {
        const isClaimed = claimedEpisodes.includes(ep.id);
        const btn = document.createElement('button');
        btn.className = `ep-tab ${index === currentEpIndex ? 'active' : ''}`;
        btn.innerHTML = `Ep ${ep.id} ${isClaimed ? '✅' : ''}`;
        btn.onclick = () => loadEpisode(index);
        tabsContainer.appendChild(btn);
      });
    }

    // Muat Konten Episode
    function loadEpisode(index) {
      currentEpIndex = index;
      const ep = episodes[index];
      const isClaimed = claimedEpisodes.includes(ep.id);

      // Scroll otomatis kembali ke atas saat ganti episode
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Update Judul & Gambar
      comicTitle.innerText = ep.title;
      comicPages.innerHTML = ep.pages.map(url => `<img src="${url}" alt="Halaman Komik">`).join('');

      // Update Tombol Prev/Next
      prevBtn.disabled = index === 0;
      nextBtn.disabled = index === episodes.length - 1;

      // Reset / Set Status Kotak Reward
      if (isClaimed) {
        setClaimedState();
      } else {
        setLockedState(ep.reward);
      }

      renderTabs();
    }

    // Ganti Episode via Tombol Bawah
    function changeEpisode(step) {
const newIndex = currentEpIndex + step;
if (newIndex >= 0 && newIndex < episodes.length) {
loadEpisode(newIndex);
}
}
// Status Reward Terkunci
function setLockedState(rewardAmount) {
statusTitle.innerText = "🔒 Hadiah Terkunci";
statusDesc.innerText = Selesaikan membaca sampai bawah untuk mendapatkan +${rewardAmount} Koin.;
claimBtn.innerText = Klaim ${rewardAmount} Koin;
claimBtn.disabled = true;
claimBtn.classList.remove('active');
}
// Status Reward Terbuka (Siap Klaim)
function unlockReward() {
const ep = episodes[currentEpIndex];
if (claimedEpisodes.includes(ep.id)) return;
statusTitle.innerText = "🎉 Selamat! Bacaan Selesai";
statusDesc.innerText = "Klik tombol di bawah ini untuk mengambil hadiahmu.";
claimBtn.disabled = false;
claimBtn.classList.add('active');
}
// Status Reward Sudah Diklaim
function setClaimedState() {
statusTitle.innerText = "✅ Hadiah Episode Ini Sudah Diklaim";
statusDesc.innerText = "Lanjut baca episode lain untuk mengumpulkan lebih banyak koin!";
claimBtn.innerText = "Sudah Diklaim";
claimBtn.disabled = true;
claimBtn.classList.remove('active');
}
// Proses Klaim Koin
function claimReward() {
const ep = episodes[currentEpIndex];
if (claimedEpisodes.includes(ep.id)) return;
coins += ep.reward;
claimedEpisodes.push(ep.id);
// Simpan ke localStorage
localStorage.setItem('userCoins', coins);
localStorage.setItem('claimedEpisodes', JSON.stringify(claimedEpisodes));
updateCoinUI();
setClaimedState();
renderTabs();
alert(Berhasil! Kamu mendapatkan +${ep.reward} Koin dari ${ep.title}.);
}
// Observer Deteksi Scroll ke Bawah
const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
unlockReward();
}
});
}, { threshold: 0.5 });
observer.observe(rewardBox);
// Update Tampilan Koin
function updateCoinUI() {
coinDisplay.innerText = coins;
}
// Modal Tukar Hadiah
function toggleModal(show) {
document.getElementById('redeem-modal').style.display = show ? 'flex' : 'none';
}
function redeemItem(itemName, cost) {
if (coins >= cost) {
coins -= cost;
localStorage.setItem('userCoins', coins);
updateCoinUI();
alert(Selamat! Kamu menukar ${cost} Koin dengan ${itemName}.\nKode Voucher: KOMIK-${Math.floor(1000 + Math.random() * 9000)});
} else {
alert(Koin tidak cukup! Kamu butuh ${cost - coins} koin lagi.);
}
}
// Jalankan saat pertama kali dibuka
updateCoinUI();
loadEpisode(0);
</script>
