document.addEventListener('DOMContentLoaded', () => {
    const statusEl = document.getElementById('statustoko');

    const jamsekarang = new Date().getHours();

    if (jamsekarang >= 9 && jamsekarang <= 21) {
        statusEl.textContent = '🟢 Toko Buka';
    } else {
        statusEl.textContent = '🔴 Toko Tutup';
    }
});