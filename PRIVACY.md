# Kebijakan Privasi PERSIS Times Board

*Berlaku sejak 6 Desember 2026 · Pengelola: PERSIS Labs ([labs@persis.or.id](mailto:labs@persis.or.id))*

PERSIS Times Board adalah extension browser yang mengganti halaman tab baru dengan dashboard berisi jadwal salat dan kalender Hijriah hisab PERSIS Times (Dewan Hisab & Rukyat PP PERSIS).

## Ringkasan

- **Jadwal salat, tanggal Hijriah, pencarian kota, dan nama alamat semuanya diproses di perangkat Anda.** Koordinat lokasi Anda **tidak pernah dikirim** ke server mana pun.
- PERSIS Labs **tidak** menjalankan server untuk extension ini dan **tidak** mengumpulkan, menyimpan, menjual, atau membagikan data pribadi Anda.
- Extension hanya mengunduh konten publik (kutipan, gambar latar, info versi); rinciannya di bawah.

## Data yang disimpan di perangkat Anda

Data berikut hanya ada di browser Anda (`localStorage` / IndexedDB) dan terhapus bila extension dicopot:

- Lokasi terakhir (koordinat, atau kab/kota yang Anda pilih) dan cache jadwal salat
- Pilihan bahasa dan pengaturan tampilan
- Catatan/todo list
- Gambar latar yang Anda unggah sendiri

## Koneksi ke layanan lain

Tidak ada data pribadi atau lokasi yang dikirim. Extension hanya mengunduh konten publik:

| Layanan | Untuk apa |
|---|---|
| `raw.githubusercontent.com` (repositori PersisLabs) | Mengunduh kutipan Islami & daftar gambar latar terbaru, serta mengecek koneksi internet |
| `images.unsplash.com` | Mengunduh gambar latar |
| `api.github.com` | Memeriksa apakah ada versi baru extension |

Permintaan tersebut adalah permintaan HTTP biasa; layanan di atas dapat mencatat alamat IP dan user agent sesuai kebijakan privasinya masing-masing. Data nama tempat untuk pencarian kota dan nama alamat berasal dari [GeoNames](https://www.geonames.org) (CC BY 4.0) dan sudah disertakan di dalam extension.

## Izin browser yang diminta

- **geolocation**: menentukan lokasi untuk menghitung jadwal salat di perangkat (opsional; bisa diganti dengan lokasi manual). Koordinat tidak dikirim ke mana pun.
- **notifications** & **alarms**: pengingat menjelang waktu salat
- **storage**: menyimpan pengaturan, cache, dan catatan di perangkat
- **Penggantian tab baru (`chrome_url_overrides`)**: menampilkan dashboard setiap membuka tab baru

## Anak-anak

Extension ini tidak ditujukan untuk mengumpulkan data dari siapa pun, termasuk anak-anak.

## Perubahan

Perubahan kebijakan ini akan dicatat di [repositori GitHub](https://github.com/PersisLabs/persis-times-board/blob/main/PRIVACY.md). Pertanyaan dapat dikirim ke [labs@persis.or.id](mailto:labs@persis.or.id) atau melalui [GitHub Issues](https://github.com/PersisLabs/persis-times-board/issues).

---

# Privacy Policy (English summary)

PERSIS Times Board calculates prayer times and the Hijri calendar, searches cities and resolves addresses **entirely in your browser**, using bundled GeoNames data (CC BY 4.0). Your location is **never sent** to any server, and PERSIS Labs runs no server for this extension. Settings, notes, caches and uploaded backgrounds stay in your browser storage. The extension only downloads public content: quotes and background lists from PersisLabs' GitHub repository (`raw.githubusercontent.com`, also used as a connectivity check), images from `images.unsplash.com`, and update info from `api.github.com`. No data is collected, sold or used for advertising. Contact: labs@persis.or.id.
