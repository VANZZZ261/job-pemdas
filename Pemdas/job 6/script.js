// Mengambil elemen tombol dan body dari HTML
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Mengecek apakah sebelumnya pengguna sudah memilih dark mode
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggleBtn.textContent = '☀️ Mode Terang';
}

// Menambahkan fungsi klik pada tombol tema
themeToggleBtn.addEventListener('click', function() {
    // Menambah atau menghapus class 'dark-mode' pada tag <body>
    body.classList.toggle('dark-mode');

    // Mengubah teks tombol dan menyimpan pilihan ke localStorage
    if (body.classList.contains('dark-mode')) {
        themeToggleBtn.textContent = '☀️ Mode Terang';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggleBtn.textContent = '🌙 Mode Gelap';
        localStorage.setItem('theme', 'light');
    }
});