# Fithri & Nawang - Champagne Luxury

Undangan pernikahan satu halaman berbahasa Indonesia, dibuat dengan HTML, CSS, dan JavaScript tanpa framework. Struktur folder mengikuti rancangan proyek.

## Menjalankan

Buka `index.html` di browser. Untuk pengalaman terbaik, jalankan melalui server lokal atau hosting statis.

## Personalisasi

- Ubah nama, tanggal, keluarga, lokasi, dan rekening di `index.html`.
- Sesuaikan tanggal hitung mundur di `assets/js/countdown.js` (format ISO dengan zona waktu `+07:00`).
- Ganti foto di `assets/images/` dan musik di `assets/music/`.
- Tautan undangan personal mendukung `?to=Nama%20Tamu` atau `?guest=Nama%20Tamu`.

### Penyimpanan ucapan lintas perangkat

Form RSVP menyimpan salinan lokal dan dapat mengirim ucapan ke Google Sheets melalui Google Apps Script. Untuk mengaktifkan penyimpanan bersama:

1. Buat Google Sheet baru, buka **Extensions → Apps Script**, lalu salin isi `backend/google-apps-script.gs` ke editor Apps Script.
2. Pilih **Deploy → New deployment → Web app**. Set **Execute as** ke akun Anda dan akses ke **Anyone**, lalu deploy dan izinkan akses yang diminta Google.
3. Salin URL Web App yang berakhir dengan `/exec` ke `window.WISHES_API_URL` di `assets/js/wishes-config.js`.
4. Publikasikan ulang situs. Ucapan baru akan disimpan di tab `Ucapan` dan dimuat ke daftar ucapan pada perangkat lain.

Nama tamu, status kehadiran, jumlah tamu, dan ucapan yang dikirim akan tersimpan di sheet tersebut. Tanpa URL Web App, formulir masih menyimpan data hanya di browser pengirim.

## Struktur proyek

```text
FITHRI-NAWANG/
|-- index.html
|-- assets/
|   |-- css/       style.css, responsive.css, animation.css
|   |-- js/        main.js, countdown.js, music.js, gallery.js, rsvp.js, wishes.js
|   |-- images/    cover.jpg, couple.jpg, gallery-1.jpg, gallery-2.jpg, gallery-3.jpg, background.jpg
|   |-- music/     wedding-song.mp3
|   `-- icons/     location.svg, calendar.svg, gift.svg
`-- README.md
```

`gallery-3.jpg` saat ini merupakan salinan foto mempelai pria yang tersedia. Ganti dengan foto ketiga pilihan Anda saat aset final siap.
