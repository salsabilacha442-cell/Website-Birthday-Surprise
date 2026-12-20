BIRTHDAY SURPRISE WEBSITE

CARA MENJALANKAN:
1. Ekstrak folder Birthday-Surprise.
2. Buka VS Code.
3. Pilih File > Open Folder, lalu pilih folder Birthday-Surprise.
4. Buka index.html.
5. Klik kanan > Open with Live Server (jika ekstensi Live Server sudah dipasang),
   atau buka index.html langsung dari File Explorer.

MENGUBAH ISI UCAPAN:
- Buka index.html.
- Cari tulisan "Selamat ulang tahun!" atau paragraf surat, lalu ubah sesuai kebutuhan.
- Nama penerima bisa ditambahkan pada judul atau surat.

MENAMBAHKAN FOTO:
- Simpan foto ke folder images.
- Pada bagian galeri di index.html, ganti elemen <div class="photo ..."> dengan:
  <img class="photo" src="images/foto1.jpg" alt="Kenangan pertama">
- Ulangi untuk foto berikutnya.
- Jika memakai img, tambahkan CSS:
  .photo { width:100%; object-fit:cover; }

MENAMBAHKAN MUSIK:
- Letakkan file MP3 bernama birthday.mp3 di folder music.
- Tombol musik akan memutar file tersebut setelah pengunjung menekannya.
- Pastikan kamu memiliki hak untuk menggunakan file musiknya.

UPLOAD KE GITHUB PAGES:
1. Buat repository baru di GitHub.
2. Upload isi folder ini (index.html, style.css, script.js, images, music).
3. Buka Settings > Pages.
4. Pada Build and deployment, pilih Deploy from a branch.
5. Pilih branch main dan folder /(root), lalu Save.
6. Tunggu proses selesai dan buka alamat Pages yang ditampilkan GitHub.

Website ini hanya memakai HTML, CSS, dan JavaScript. Tidak perlu PHP, XAMPP,
phpMyAdmin, atau database. Google Fonts membutuhkan koneksi internet untuk font;
website tetap dapat berjalan dengan font cadangan jika offline.
