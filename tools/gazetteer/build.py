#!/usr/bin/env python3
"""Bangun extension/data/data-gazetteer.json dari dump GeoNames (CC BY 4.0).

Pemakaian:
  python3 tools/gazetteer/build.py <folder-dump-geonames>
Folder harus berisi: cities15000.txt, ID.txt, admin1CodesASCII.txt, countryInfo.txt
(unduh dari https://download.geonames.org/export/dump/).

Isi gazetteer (dipakai offline oleh extension, tanpa server):
  k = kab/kota Indonesia dari daftar Kemenag (data-location-id.json) -> koordinat ibu kota kab/kota
  p = tempat di Indonesia (ibu kota kecamatan/desa, PPLA..PPLA4) untuk nama alamat & pencarian
  c = kota dunia berpenduduk >= 15.000 (di luar Indonesia)
"""
import json, re, sys, unicodedata
from pathlib import Path

SRC = Path(sys.argv[1])
ROOT = Path(__file__).resolve().parents[2]
KEMENAG = ROOT / "extension/data/data-location-id.json"
OUT = ROOT / "extension/data/data-gazetteer.json"

PROV_ID = {
    "01": "Aceh", "02": "Bali", "03": "Bengkulu", "04": "DKI Jakarta", "05": "Jambi",
    "07": "Jawa Tengah", "08": "Jawa Timur", "10": "DI Yogyakarta", "11": "Kalimantan Barat",
    "12": "Kalimantan Selatan", "13": "Kalimantan Tengah", "14": "Kalimantan Timur", "15": "Lampung",
    "17": "Nusa Tenggara Barat", "18": "Nusa Tenggara Timur", "21": "Sulawesi Tengah",
    "22": "Sulawesi Tenggara", "24": "Sumatera Barat", "26": "Sumatera Utara", "28": "Maluku",
    "29": "Maluku Utara", "30": "Jawa Barat", "31": "Sulawesi Utara", "32": "Sumatera Selatan",
    "33": "Banten", "34": "Gorontalo", "35": "Kepulauan Bangka Belitung", "36": "Papua", "37": "Riau",
    "38": "Sulawesi Selatan", "39": "Papua Barat", "40": "Kepulauan Riau", "41": "Sulawesi Barat",
    "42": "Kalimantan Utara", "PD": "Papua Barat Daya", "PT": "Papua Tengah", "PE": "Papua Pegunungan",
    "PS": "Papua Selatan",
}
# nama provinsi Kemenag (34 provinsi lama) -> kode admin1 GeoNames
KEMENAG_PROV = {
    "D.I. YOGYAKARTA": ["10"], "DKI JAKARTA": ["04"], "PAPUA": ["36", "PT", "PE", "PS"],
    "PAPUA BARAT": ["39", "PD"],
}

def norm(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    s = re.sub(r"[^a-z0-9 ]+", " ", s)
    return re.sub(r"\s+", " ", s).strip()

def compact(s):
    return norm(s).replace(" ", "")

def rd(x):
    return round(float(x), 4)

def read(name):
    with open(SRC / name, encoding="utf-8") as f:
        for line in f:
            if line and not line.startswith("#"):
                yield line.rstrip("\n").split("\t")

countries = {r[0]: r[4] for r in read("countryInfo.txt") if len(r) > 4}
admin1 = {r[0]: r[1] for r in read("admin1CodesASCII.txt")}
for code, name in PROV_ID.items():
    admin1[f"ID.{code}"] = name

tz_list, tz_idx = [], {}
def tz(t):
    if t not in tz_idx:
        tz_idx[t] = len(tz_list); tz_list.append(t)
    return tz_idx[t]

a1_list, a1_idx = [], {}
def a1(label):
    if label not in a1_idx:
        a1_idx[label] = len(a1_list); a1_list.append(label)
    return a1_idx[label]

# ---- Indonesia: ADM2 & tempat
adm2, seats, places, anyfeat = {}, {}, [], {}
FEAT_PRI = {"PPLC": 0, "ISL": 1, "ADM3": 2, "PPLA3": 3, "PPLA4": 4, "PPL": 5}
for r in read("ID.txt"):
    fcode, a1c, a2c = r[7], r[10], r[11]
    if fcode in FEAT_PRI:
        for nm in {compact(r[1]), compact(r[2])}:
            anyfeat.setdefault(nm, []).append(r)
    if fcode == "ADM2":
        names = {norm(r[1]), norm(r[2])} | {norm(x) for x in r[3].split(",") if x}
        names |= {n.replace(" ", "") for n in names}
        adm2[(a1c, a2c)] = {"names": names, "lat": r[4], "lon": r[5], "tz": r[17]}
    elif fcode in ("PPLC", "PPLA", "PPLA2", "PPLA3", "PPLA4"):
        rank = {"PPLC": 0, "PPLA": 1, "PPLA2": 2, "PPLA3": 3, "PPLA4": 4}[fcode]
        places.append({"name": r[1], "lat": r[4], "lon": r[5], "a1": a1c, "a2": a2c, "tz": r[17], "rank": rank, "pop": int(r[14] or 0)})
        if rank <= 2:
            key = (a1c, a2c)
            if key not in seats or rank > seats[key]["rank"]:  # utamakan PPLA2 (ibu kota kab/kota)
                seats[key] = places[-1]

def kemenag_label(kabko):
    k = kabko.strip()
    if k.upper().startswith("KAB."):
        return "Kabupaten " + k[4:].strip().title()
    return k.title()

def candidates(kabko):
    base = norm(re.sub(r"^(KAB\.?|KOTA)\s+", "", kabko, flags=re.I))
    if re.match(r"^\s*KOTA\b", kabko, re.I):
        return [f"kota {base}", f"{base} city", f"kotamadya {base}"], True, base
    return [f"kabupaten {base}", f"{base} regency", f"kab {base}"], False, base

kemenag = json.load(open(KEMENAG, encoding="utf-8"))
rows, a2_label, missing = [], {}, []
for prov in kemenag:
    codes = KEMENAG_PROV.get(prov["provinsi"]) or [c for c, n in PROV_ID.items() if n.upper() == prov["provinsi"]]
    for child in prov["children"]:
        cands, is_kota, base = candidates(child["kabko"])
        pool = [(k, v) for k, v in adm2.items() if k[0] in codes]
        hit = next(((k, v) for k, v in pool if any(c in v["names"] for c in cands)), None)
        if not hit:  # nama tanpa awalan, hanya jika unik
            loose = [(k, v) for k, v in pool if base in v["names"]]
            hit = loose[0] if len(loose) == 1 else None
        if not hit:  # ejaan tanpa spasi/tanda hubung, lalu provinsi lain (pemekaran)
            cc = [c.replace(" ", "") for c in cands] + [base.replace(" ", "")]
            for scope in (pool, list(adm2.items())):
                found = [(k, v) for k, v in scope if any(c in v["names"] for c in cc[:-1])] \
                    or [(k, v) for k, v in scope if cc[-1] in v["names"]]
                if len(found) == 1 or (found and scope is pool):
                    hit = found[0]
                    break
        if not hit:  # nama panjang, mis. "Kepulauan Siau Tagulandang Biaro": cocokkan kata kuncinya
            words = [w for w in base.split() if w not in ("kepulauan", "pulau")]
            for scope in (pool, list(adm2.items())):  # provinsi sendiri, lalu seluruh Indonesia (pemekaran)
                found = [(k, v) for k, v in scope if words and any(words[0] in n for n in v["names"])]
                if len(found) == 1:
                    hit = found[0]
                    break
        if not hit:  # entri pulau/kecamatan, mis. "PULAU TAMBELAN KAB. BINTAN", atau "KOTA JAKARTA"
            head = re.split(r"\s+KAB\.?\s+", child["kabko"], flags=re.I)[0]
            head = re.sub(r"^KOTA\s+", "", head, flags=re.I)
            names_f = {compact(head), compact(re.sub(r"^PULAU\s+", "", head, flags=re.I))}
            cands_f = [x for nm in names_f for x in anyfeat.get(nm, []) if x[10] in codes]  # hanya di provinsi yang sama
            f = min(cands_f, key=lambda x: FEAT_PRI[x[7]]) if cands_f else None
            if not f and re.search(r"\sKAB\.?\s", child["kabko"], re.I):
                # pulau tidak ada di GeoNames: pakai ibu kota kabupaten induknya, mis. "PEKAJANG KAB. LINGGA"
                parent = norm(re.split(r"\s+KAB\.?\s+", child["kabko"], flags=re.I)[1])
                par = next(((k, v) for k, v in pool if f"kabupaten {parent}" in v["names"] or f"{parent} regency" in v["names"]), None)
                if par:
                    seat = seats.get(par[0])
                    f = [None, None, None, None, (seat or par[1])["lat"], (seat or par[1])["lon"], None, None, None, None,
                         par[0][0], None, None, None, None, None, None, par[1]["tz"]]
            if f:
                rows.append([child["kabko"].title().replace("Kab.", "Kabupaten"), rd(f[4]), rd(f[5]), "ID",
                             a1(PROV_ID.get(f[10], prov["provinsi"].title())), tz(f[17] or "Asia/Jakarta"), 0, "k", child["id"]])
                continue
        if not hit:
            missing.append(f'{prov["provinsi"]} | {child["kabko"]}')
            continue
        (a1c, a2c), v = hit
        seat = seats.get((a1c, a2c))
        lat, lon = (seat["lat"], seat["lon"]) if seat else (v["lat"], v["lon"])
        label = kemenag_label(child["kabko"])
        a2_label[(a1c, a2c)] = label
        rows.append([label, rd(lat), rd(lon), "ID", a1(PROV_ID.get(a1c, a1c)), tz(v["tz"] or "Asia/Jakarta"), 0, "k", child["id"]])

for p in places:
    a2 = a2_label.get((p["a1"], p["a2"]))
    prov = PROV_ID.get(p["a1"], "")
    admin = ", ".join(x for x in [a2, prov] if x)
    rows.append([p["name"], rd(p["lat"]), rd(p["lon"]), "ID", a1(admin), tz(p["tz"] or "Asia/Jakarta"), p["pop"], "p", ""])

for r in read("cities15000.txt"):
    if r[8] == "ID":
        continue
    label = admin1.get(f"{r[8]}.{r[10]}", "")
    rows.append([r[1], rd(r[4]), rd(r[5]), r[8], a1(label), tz(r[17]), int(r[14] or 0), "c", ""])

used_cc = sorted({r[3] for r in rows})
out = {
    "version": 1,
    "attribution": "GeoNames (https://www.geonames.org), CC BY 4.0",
    "fields": ["name", "lat", "lon", "countryCode", "admin", "tz", "population", "kind", "kemenagID"],
    "countries": {cc: countries.get(cc, cc) for cc in used_cc},
    "admins": a1_list,
    "timezones": tz_list,
    "places": rows,
}
OUT.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(f"{OUT}: {len(rows)} tempat ({sum(r[7]=='k' for r in rows)} kab/kota), {OUT.stat().st_size/1e6:.2f} MB")
print(f"kab/kota Kemenag tanpa padanan: {len(missing)}")
for m in missing:
    print("  -", m)
