# PERSIS Times Board

Dashboard *new tab* browser untuk Muslim dengan **jadwal salat hisab PERSIS Times (Dewan Hisab & Rukyat PP PERSIS)**, sama dengan yang dipakai [times.persis.or.id](https://times.persis.or.id).

Proyek ini adalah fork dari [Muslim Board](https://github.com/novalagung/muslimboard) karya Noval Agung Prayogo (lisensi MIT). Fitur dashboard-nya tetap: jam, kutipan Islami, latar belakang, todo list, dan multi-bahasa. Yang berubah adalah **sumber jadwal salat**.

## Perbedaan dengan Muslim Board

| | Muslim Board | PERSIS Times Board |
|---|---|---|
| Sumber jadwal salat | API server (Aladhan / Kemenag) | Dihitung **lokal di browser** dengan [`@persislabs/persis-times`](https://github.com/PersisLabs/falak-libs/tree/main/packages/persis-times) |
| Metode | Bisa dipilih (MWL, ISNA, Kemenag, ...) | Tetap **Persatuan Islam**: subuh −20°, isya −18°, hisab VSOP87D + ELPMPP02 |
| Offline | Butuh cache dari server | Jadwal tetap bisa dihitung tanpa internet |
| Pencarian kota & nama alamat | API server Muslim Board | Offline, gazetteer GeoNames dibundel (518 kab/kota Kemenag, ~9 rb kecamatan/desa, ~34 rb kota dunia) |
| Ketinggian lokasi | Tidak dipakai | Dipakai bila GPS memberikan ketinggian |
| Tanggal Hijriah | `moment-hijri` (Umm al-Qura) | Kalender PERSIS, kriteria **MABIMS** (tinggi hilal ≥ 3°, elongasi ≥ 6,4°), dihitung lokal |

Mode lokasi yang didukung:

- **Otomatis (GPS)**: koordinat & ketinggian dari browser, zona waktu perangkat.
- **Manual (kab/kota Indonesia)**: koordinat kab/kota dicari sekali lalu disimpan di `localStorage`.
- **Manual (cari kota di seluruh dunia)**: koordinat dan zona waktu kota yang dipilih.

> Tidak ada server: pencarian kota, nama alamat, dan koordinat kab/kota memakai gazetteer **GeoNames** (CC BY 4.0) yang dibundel (`extension/data/data-gazetteer.json`, dibangun dengan `tools/gazetteer/build.py`). Data kutipan & latar diambil dari repo ini lewat `raw.githubusercontent.com`.

## Instalasi lokal (unpacked)

Gunakan folder `extension` sebagai sumber.

- **Chrome / Brave / Edge / Opera**: buka `chrome://extensions` (atau `brave://`, `edge://`), aktifkan *Developer mode*, klik *Load unpacked*, pilih folder `extension`.
- **Firefox**: buka `about:debugging#/runtime/this-firefox`, klik *Load Temporary Add-on...*, pilih `extension/manifest.json`.

## Memperbarui library PERSIS Times

Bundle `extension/assets/3rd-parties/persis-times/persis-times.min.js` dibuat dari npm `@persislabs/persis-times` dengan esbuild:

```bash
cd tools/persis-times
npm install
npm run build
```

Kode integrasinya ada di `extension/assets/internal/scripts/persis-prayer.js`. Output-nya dibuat sama bentuknya dengan respons API upstream, jadi alur cache & render di `app.js` tidak berubah.

## Memperbarui gazetteer lokasi

```bash
cd /tmp && for f in cities15000.zip ID.zip admin1CodesASCII.txt countryInfo.txt; do curl -sLO https://download.geonames.org/export/dump/$f; done && unzip -o cities15000.zip && unzip -o ID.zip
python3 <repo>/tools/gazetteer/build.py /tmp
```

## Rilis

```bash
./release.sh   # menghasilkan release/persis-times-board-{chrome,edge,firefox}-v<versi>.zip
```

## Struktur proyek

- `extension/`: source extension (Chrome, Edge, Firefox; `manifests/` per browser)
- `tools/persis-times/`: skrip bundle library PERSIS Times
- `macos/`: wrapper Safari (macOS) dari upstream
- `tools/gazetteer/`: pembangun gazetteer lokasi dari GeoNames
- `webservice/`: backend upstream Muslim Board (Go), **tidak dipakai** oleh extension ini

## Kredit & lisensi

- [Muslim Board](https://github.com/novalagung/muslimboard), © Noval Agung Prayogo, MIT
- [falak-libs / persis-times](https://github.com/PersisLabs/falak-libs), PERSIS Labs
- Hisab PERSIS Times: Dewan Hisab & Rukyat PP PERSIS
- Data lokasi: [GeoNames](https://www.geonames.org), CC BY 4.0

Dirilis dengan lisensi [MIT](LICENSE).
