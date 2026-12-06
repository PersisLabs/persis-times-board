// Layanan lokasi PERSIS Labs, sepenuhnya offline: pencarian kota, nama alamat dari koordinat,
// dan koordinat kab/kota Kemenag. Sumber: extension/data/data-gazetteer.json, dibangun dari
// GeoNames (CC BY 4.0) oleh tools/gazetteer/build.py. Menggantikan muslimboard-api.novalagung.com.
const PersisGeo = {
    dataUrl: 'data/data-gazetteer.json',
    loadingPromise: null,
    data: null,

    async load() {
        if (this.data) {
            return this.data
        }
        if (!this.loadingPromise) {
            this.loadingPromise = fetch(this.dataUrl)
                .then((response) => {
                    if (!response.ok) {
                        throw new Error(`gazetteer gagal dimuat (${response.status})`)
                    }
                    return response.json()
                })
                .then((raw) => {
                    raw.places.forEach((row) => {
                        // indeks pencarian: nama + wilayah, huruf kecil tanpa diakritik
                        row.push(this.normalize(`${row[0]} ${raw.admins[row[4]] || ''} ${raw.countries[row[3]] || ''}`))
                        row.push(this.normalize(row[0]))
                    })
                    this.data = raw
                    return raw
                })
                .catch((err) => {
                    this.loadingPromise = null
                    throw err
                })
        }
        return this.loadingPromise
    },

    normalize(text) {
        return String(text || '')
            .normalize('NFKD')
            .replace(/[̀-ͯ]/g, '')
            .toLowerCase()
            .replace(/[^a-z0-9 ]+/g, ' ')
            .replace(/\s+/g, ' ')
            .trim()
    },

    // bentuk objek sama dengan respons op=location-search upstream (dipakai UI apa adanya)
    toLocation(row, data) {
        const kindIndex = 7
        return {
            id: row[8] || `${row[kindIndex]}-${row[1]}-${row[2]}`,
            name: row[0],
            admin1Name: data.admins[row[4]] || '',
            admin2Name: '',
            countryCode: row[3],
            countryName: data.countries[row[3]] || row[3],
            latitude: row[1],
            longitude: row[2],
            timezone: data.timezones[row[5]],
            population: row[6],
            postalCode: '',
        }
    },

    async search(query, limit = 10) {
        const data = await this.load()
        const tokens = this.normalize(query).split(' ').filter((each) => each.length > 0)
        if (tokens.length === 0) {
            return []
        }

        const kindPriority = { k: 0, c: 1, p: 2 }
        const matches = []
        for (const row of data.places) {
            const haystack = row[9]
            if (!tokens.every((token) => haystack.indexOf(token) > -1)) {
                continue
            }
            const name = row[10]
            // nama persis > awalan nama > nama (setelah "kota"/"kabupaten") berawalan token > lainnya
            const nameScore = name === tokens.join(' ') ? 0
                : name.indexOf(tokens[0]) === 0 ? 1
                : name.split(' ').some((word) => word.indexOf(tokens[0]) === 0) ? 2
                : 3
            matches.push({ row, score: nameScore * 10 + kindPriority[row[7]] })
        }

        matches.sort((a, b) => a.score - b.score || b.row[6] - a.row[6])
        return matches.slice(0, limit).map((each) => this.toLocation(each.row, data))
    },

    distanceKm(lat1, lon1, lat2, lon2) {
        const toRad = Math.PI / 180
        const dLat = (lat2 - lat1) * toRad
        const dLon = (lon2 - lon1) * toRad
        const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * toRad) * Math.cos(lat2 * toRad) * Math.sin(dLon / 2) ** 2
        return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    },

    // nama alamat untuk koordinat: tempat terdekat (desa/kecamatan di Indonesia, kota di luar negeri)
    async reverse(latitude, longitude) {
        const data = await this.load()
        const lat = Number(latitude)
        const lon = Number(longitude)
        let nearest = null
        let nearestDistance = Infinity
        for (const row of data.places) {
            // saring cepat sebelum menghitung jarak sebenarnya
            if (Math.abs(row[1] - lat) > 3 || Math.abs(row[2] - lon) > 3) {
                continue
            }
            const distance = this.distanceKm(lat, lon, row[1], row[2])
            if (distance < nearestDistance) {
                nearest = row
                nearestDistance = distance
            }
        }

        if (!nearest || nearestDistance > 150) {
            return { address: '', countryCode: '' }
        }

        const location = this.toLocation(nearest, data)
        const parts = [location.name, location.admin1Name, location.countryName].filter((each) => !!each)
        return { address: parts.join(', '), countryCode: location.countryCode.toLowerCase(), distanceKm: nearestDistance }
    },

    // koordinat ibu kota kab/kota dari daftar Kemenag (data-location-id.json)
    async kemenagCoordinate(locationID) {
        const data = await this.load()
        const row = data.places.find((each) => each[7] === 'k' && each[8] === locationID)
        if (!row) {
            return null
        }
        return { latitude: row[1], longitude: row[2], timezone: data.timezones[row[5]] }
    },
}
