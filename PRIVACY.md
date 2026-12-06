# Kebijakan Privasi PERSIS Times Board

*Berlaku sejak 6 Desember 2026 · Pengelola: PERSIS Labs ([labs@persis.or.id](mailto:labs@persis.or.id))*

PERSIS Times Board adalah extension browser yang mengganti halaman tab baru dengan dashboard berisi jadwal salat dan kalender Hijriah hisab PERSIS Times (Dewan Hisab & Rukyat PP PERSIS).

## Ringkasan

- **Jadwal salat dan tanggal Hijriah dihitung di perangkat Anda.** Untuk perhitungan itu, koordinat Anda tidak dikirim ke server PERSIS Labs.
- PERSIS Labs **tidak** menjalankan server untuk extension ini dan **tidak** mengumpulkan, menyimpan, menjual, atau membagikan data pribadi Anda.
- Ada beberapa layanan pihak ketiga yang tetap dihubungi; rinciannya di bawah.

## Data yang disimpan di perangkat Anda

Data berikut hanya ada di browser Anda (`localStorage` / IndexedDB) dan terhapus bila extension dicopot:

- Lokasi terakhir (koordinat, atau kab/kota yang Anda pilih) dan cache jadwal salat
- Pilihan bahasa dan pengaturan tampilan
- Catatan/todo list
- Gambar latar yang Anda unggah sendiri
- ID acak browser (UUID) yang dibuat oleh extension

## Data yang dikirim ke pihak ketiga

| Layanan | Data yang dikirim | Untuk apa |
|---|---|---|
| `muslimboard-api.novalagung.com` (layanan Muslim Board, dikelola Noval Agung Prayogo) | Koordinat lokasi atau kata kunci pencarian kota, ID acak browser, versi extension | Mengubah koordinat menjadi nama alamat dan mencari kota. **Bukan** untuk menghitung jadwal salat. |
| `muslimboard.novalagung.com`, `cdn.novalagung.com`, `images.unsplash.com` | Permintaan HTTP biasa (alamat IP, user agent) | Mengambil kutipan Islami dan gambar latar |
| `api.github.com` | Permintaan HTTP biasa | Memeriksa apakah ada versi baru extension |

Setiap layanan di atas tunduk pada kebijakan privasinya masing-masing. Bila lokasi otomatis tidak diizinkan, Anda tetap bisa memilih lokasi secara manual.

## Izin browser yang diminta

- **geolocation**: menentukan lokasi untuk menghitung jadwal salat (opsional; bisa diganti dengan lokasi manual)
- **notifications** & **alarms**: pengingat menjelang waktu salat
- **storage**: menyimpan pengaturan, cache, dan catatan di perangkat
- **Penggantian tab baru (`chrome_url_overrides`)**: menampilkan dashboard setiap membuka tab baru

## Anak-anak

Extension ini tidak ditujukan untuk mengumpulkan data dari siapa pun, termasuk anak-anak.

## Perubahan

Perubahan kebijakan ini akan dicatat di [repositori GitHub](https://github.com/PersisLabs/persis-times-board/blob/main/PRIVACY.md). Pertanyaan dapat dikirim ke [labs@persis.or.id](mailto:labs@persis.or.id) atau melalui [GitHub Issues](https://github.com/PersisLabs/persis-times-board/issues).

---

# Privacy Policy (English summary)

PERSIS Times Board calculates prayer times and the Hijri calendar **locally in your browser**; PERSIS Labs runs no server for this extension and collects no personal data. Settings, notes, caches and uploaded backgrounds stay in your browser storage. Your coordinates or city search query, a random browser ID and the extension version are sent to the third-party Muslim Board API (`muslimboard-api.novalagung.com`) **only** for reverse geocoding and city search. Quotes and background images are fetched from `muslimboard.novalagung.com`, `cdn.novalagung.com` and `images.unsplash.com`, and update checks go to `api.github.com`. No data is sold or used for advertising. Contact: labs@persis.or.id.
