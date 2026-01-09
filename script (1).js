// Fungsi untuk menampilkan waktu real-time
function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    document.getElementById('time').textContent = 'Waktu: ' + timeString;
}

// Update waktu setiap detik
setInterval(updateTime, 1000);
updateTime(); // Jalankan sekali saat load