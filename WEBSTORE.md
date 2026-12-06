# Draf Listing Chrome Web Store: PERSIS Times Board

Bahan untuk mengisi [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole). Salin per kolom. Bahasa utama listing: **Bahasa Indonesia**, dengan terjemahan **English**.

## Paket

| Kolom | Isi |
|---|---|
| File zip | `release/persis-times-board-chrome-v1.0.0.zip` (buat dengan `./release.sh`) |
| Nama | PERSIS Times Board |
| Versi | 1.0.0 |
| Kategori | Productivity (atau Lifestyle) |
| Bahasa | Indonesian (default), English |
| Situs | https://github.com/PersisLabs/persis-times-board |
| Dukungan | https://github.com/PersisLabs/persis-times-board/issues |
| Kebijakan privasi | https://github.com/PersisLabs/persis-times-board/blob/main/PRIVACY.md |
| Email kontak | labs@persis.or.id |

## Aset grafis (`resources/webstore/`)

| Aset | Ukuran | File |
|---|---|---|
| Ikon store | 128×128 | `store-icon-128.png` |
| Promo tile kecil | 440×280 | `promo-small-440x280.png` |
| Screenshot 1: dashboard | 1280×800 | `screenshot-1-dashboard-1280x800.png` |
| Screenshot 2: atur lokasi & metode | 1280×800 | `screenshot-2-lokasi-manual-1280x800.png` |

---

## Ringkasan singkat (maks. 132 karakter)

**ID:** Tab baru berisi jadwal salat & kalender Hijriah hisab PERSIS Times (DHR PP PERSIS), dihitung langsung di browser Anda.

**EN:** New tab dashboard with prayer times & Hijri calendar from PERSIS Times (DHR PP PERSIS), calculated right in your browser.

## Deskripsi (Bahasa Indonesia)

PERSIS Times Board mengubah setiap tab baru menjadi dashboard Muslim dengan jadwal salat dan kalender Hijriah menurut hisab **PERSIS Times** (Dewan Hisab & Rukyat PP Persatuan Islam). Angkanya sama dengan aplikasi PERSIS Times dan times.persis.or.id.

Fitur:
- Jadwal salat hisab PERSIS Times (metode Persatuan Islam: subuh −20°, isya −18°), dihitung langsung di perangkat Anda dengan library resmi PERSIS Labs, sehingga tetap tampil saat offline.
- Tanggal Hijriah menurut kalender PERSIS, kriteria MABIMS (tinggi hilal ≥ 3°, elongasi ≥ 6,4°).
- Lokasi otomatis (GPS, termasuk ketinggian bila tersedia) atau manual: pilih kab/kota di Indonesia atau cari kota di seluruh dunia, lengkap dengan zona waktu WIB/WITA/WIT.
- Hitung mundur dan pengingat menjelang waktu salat.
- Kutipan Al-Qur'an dan hadits yang berganti otomatis.
- Todo list dengan tautan yang bisa diklik, plus impor/ekspor.
- Gambar latar sendiri, tersimpan lokal di browser.
- Tersedia dalam 34 bahasa.

Cara pakai: setelah dipasang, cukup buka tab baru. Izinkan akses lokasi agar jadwal sesuai posisi Anda, atau pilih lokasi secara manual.

PERSIS Times Board dikembangkan oleh PERSIS Labs, berbasis proyek open source Muslim Board karya Noval Agung Prayogo (lisensi MIT). Kode sumber: github.com/PersisLabs/persis-times-board

## Description (English)

PERSIS Times Board turns every new tab into a Muslim dashboard with prayer times and the Hijri calendar from **PERSIS Times**, the astronomical calculation of the Hisab & Rukyat Council of Persatuan Islam (DHR PP PERSIS), the same numbers as the PERSIS Times app and times.persis.or.id.

Features:
- PERSIS Times prayer schedule (Persatuan Islam method: Fajr −20°, Isha −18°), calculated on your device with PERSIS Labs' official library, so it keeps working offline.
- Hijri date from the PERSIS calendar, MABIMS criteria (moon altitude ≥ 3°, elongation ≥ 6.4°).
- Automatic location (GPS, including elevation when available) or manual: pick an Indonesian regency/city or search any city worldwide, with the correct time zone.
- Countdown and reminder before each prayer.
- Rotating Qur'an and hadith quotes.
- Todo list with clickable links and import/export.
- Your own background images, stored locally.
- Available in 34 languages.

Built by PERSIS Labs on top of the open-source Muslim Board by Noval Agung Prayogo (MIT License). Source code: github.com/PersisLabs/persis-times-board

---

## Tab "Privacy practices"

**Single purpose:**
> Menampilkan dashboard tab baru berisi jadwal salat dan kalender Hijriah menurut hisab PERSIS Times (DHR PP PERSIS).
> *Show a new-tab dashboard with prayer times and the Hijri calendar calculated with PERSIS Times (DHR PP PERSIS).*

**Justifikasi izin:**

| Izin | Justifikasi |
|---|---|
| `geolocation` | Menentukan koordinat pengguna untuk menghitung jadwal salat secara lokal. Opsional; pengguna bisa memilih lokasi manual. |
| `notifications` | Menampilkan pengingat menjelang waktu salat. |
| `alarms` | Menjadwalkan pemeriksaan waktu salat untuk pengingat. |
| `storage` | Menyimpan pengaturan, cache jadwal, dan todo list di perangkat. |
| New tab override | Fungsi utama extension: dashboard ditampilkan di tab baru. |
| Remote code | **Tidak.** Semua JavaScript dibundel di dalam paket; yang diambil dari jaringan hanya data JSON (kutipan, alamat) dan gambar. |

**Data usage (centang):**
- [x] **Location**: koordinat dikirim ke layanan pihak ketiga Muslim Board API hanya untuk reverse geocoding & pencarian kota (lihat PRIVACY.md)
- [ ] Personally identifiable info, health, financial, authentication, personal communications, web history, user activity, website content: **tidak dikumpulkan**

**Sertifikasi (centang ketiganya):**
- [x] Data tidak dijual ke pihak ketiga di luar kasus penggunaan yang disetujui
- [x] Data tidak digunakan atau dialihkan untuk tujuan yang tidak terkait dengan fungsi utama extension
- [x] Data tidak digunakan untuk menentukan kelayakan kredit atau pinjaman

---

## Checklist sebelum submit

- [ ] Akun Chrome Web Store developer atas nama PERSIS Labs (biaya registrasi satu kali USD 5), verifikasi email `labs@persis.or.id`
- [ ] Jalankan `./release.sh` lalu unggah `release/persis-times-board-chrome-v1.0.0.zip`
- [ ] Unggah aset grafis dari `resources/webstore/`
- [ ] Isi tab Privacy practices sesuai bagian di atas
- [ ] Pertimbangkan izin dari pengelola Muslim Board untuk memakai `muslimboard-api.novalagung.com` di extension terpisah, atau ganti dengan layanan PERSIS Labs sebelum rilis publik
- [ ] Untuk Edge Add-ons dan Firefox Add-ons, pakai zip `edge`/`firefox` dari `release/` dengan teks yang sama
