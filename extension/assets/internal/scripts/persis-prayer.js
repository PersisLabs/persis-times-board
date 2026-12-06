// Jadwal salat hisab PERSIS Times (Dewan Hisab & Rukyat PP PERSIS), dihitung lokal
// memakai @persislabs/persis-times (global `PersisTimes`, lihat tools/persis-times).
// Output dibuat sama persis dengan bentuk respons API upstream Muslim Board, sehingga
// alur cache & render di app.js tidak perlu berubah:
//   { status_code: 200, error_message: '', data: { address, countryCode, schedules: [
//       { date: { gregorian: { date: 'DD-MM-YYYY' } }, timings: { Fajr: '04:00 (WIB)', ... } } ] } }
const PersisPrayer = {
    methodName: 'PERSIS Times (DHR PP PERSIS)',

    // zona waktu dalam jam + singkatannya. Pakai timezone IANA lokasi jika diketahui,
    // selain itu zona waktu perangkat.
    resolveTimezone(timezone, year, month, day) {
        const tzName = timezone && moment.tz.zone(timezone) ? timezone : moment.tz.guess()
        const m = moment.tz({ year, month: month - 1, day, hour: 12 }, tzName)
        return {
            offsetHours: m.utcOffset() / 60,
            abbr: Utility.getFormattedTzAbbr(m.zoneAbbr()),
        }
    },

    formatTime(mathFunction, value, abbr) {
        if (value?.time === null || value?.time === undefined || !Number.isFinite(value.time)) {
            return null
        }
        return `${mathFunction.dhhm(value.time)} (${abbr})`
    },

    // hitung jadwal satu bulan penuh untuk koordinat tertentu
    buildMonthlySchedules({ latitude, longitude, elevation = 0, month, year, timezone }) {
        if (typeof PersisTimes === 'undefined') {
            throw new Error('library PERSIS Times belum termuat')
        }

        const { SalatService, PrayerMethod, MathFunction } = PersisTimes
        const salatService = new SalatService()
        const mathFunction = new MathFunction()
        const daysInMonth = moment({ year, month: month - 1, day: 1 }).daysInMonth()
        const schedules = []

        for (let day = 1; day <= daysInMonth; day++) {
            const tz = this.resolveTimezone(timezone, year, month, day)
            const r = salatService.waktuSalatHarian({
                tglM: day,
                blnM: month,
                thnM: year,
                gLon: Number(longitude),
                gLat: Number(latitude),
                elev: Math.max(0, Number(elevation) || 0),
                tmZn: tz.offsetHours,
                prayerMethod: PrayerMethod.persatuanIslam,
            })

            const timings = {
                Fajr: this.formatTime(mathFunction, r.subuh, tz.abbr),
                Sunrise: this.formatTime(mathFunction, r.syuruk, tz.abbr),
                Duha: this.formatTime(mathFunction, r.duha, tz.abbr),
                Dhuhr: this.formatTime(mathFunction, r.zuhur, tz.abbr),
                Asr: this.formatTime(mathFunction, r.asar, tz.abbr),
                Maghrib: this.formatTime(mathFunction, r.magrib, tz.abbr),
                Isha: this.formatTime(mathFunction, r.isya, tz.abbr),
            }

            // lintang ekstrem: waktu yang tidak terdefinisi tidak boleh membuat UI rusak
            const required = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha']
            if (required.some((key) => !timings[key])) {
                continue
            }

            schedules.push({
                date: {
                    gregorian: {
                        date: moment({ year, month: month - 1, day }).format('DD-MM-YYYY'),
                    },
                },
                timings,
                meta: { method: this.methodName },
            })
        }

        return schedules
    },

    buildResponse({ latitude, longitude, elevation, month, year, timezone, address, countryCode }) {
        return {
            status_code: 200,
            error_message: '',
            data: {
                address: address || `${Number(latitude).toFixed(4)}, ${Number(longitude).toFixed(4)}`,
                countryCode: countryCode || '',
                method: this.methodName,
                coordinate: { latitude: Number(latitude), longitude: Number(longitude) },
                schedules: this.buildMonthlySchedules({ latitude, longitude, elevation, month, year, timezone }),
            },
        }
    },
}

// Kalender Hijriah PERSIS: kriteria MABIMS (tinggi hilal ≥ 3°, elongasi ≥ 6,4°), sama dengan
// times.persis.or.id. Satu hitungan ~80 ms, jadi hasil di-cache per tanggal Masehi
// (memori + localStorage) karena jam dashboard di-render tiap detik.
const PersisCalendar = {
    criteria: 'MABIMS',
    storageKeyPrefix: 'data-persis-hijri-mabims-',
    memoryCache: {},
    calendarService: null,

    // { day, month (1-12), year } atau null jika gagal (pemanggil memakai fallback)
    getHijriDate(gregorianMoment) {
        const key = gregorianMoment.format('YYYY-MM-DD')
        if (this.memoryCache[key]) {
            return this.memoryCache[key]
        }

        const storageKey = this.storageKeyPrefix + key
        try {
            const stored = JSON.parse(localStorage.getItem(storageKey) || 'null')
            if (stored && stored.day && stored.month && stored.year) {
                this.memoryCache[key] = stored
                return stored
            }
        } catch (err) {
            localStorage.removeItem(storageKey)
        }

        try {
            if (typeof PersisTimes === 'undefined') {
                throw new Error('library PERSIS Times belum termuat')
            }
            if (!this.calendarService) {
                this.calendarService = new PersisTimes.CalendarService()
            }

            // format: "<Hari, tgl Bulan tahun> M | <tgl> <Bulan Hijriah> <tahun> H"
            const text = this.calendarService.serviceKalenderHijriahMABIMS(
                gregorianMoment.date(),
                gregorianMoment.month() + 1,
                gregorianMoment.year()
            )
            const hijriPart = String(text).split('|')[1] || ''
            const match = hijriPart.trim().match(/^(\d+)\s+(.+?)\s+(\d+)\s*H$/)
            if (!match) {
                throw new Error(`format kalender tidak dikenali: ${text}`)
            }

            const month = this.calendarService.namaBulanHijriah.indexOf(match[2]) + 1
            if (month < 1) {
                throw new Error(`nama bulan Hijriah tidak dikenali: ${match[2]}`)
            }

            const result = { day: Number(match[1]), month, year: Number(match[3]) }
            this.memoryCache[key] = result
            localStorage.setItem(storageKey, JSON.stringify(result))
            Utility.removeLocalStorageItemsByPrefix((k) => k.indexOf(this.storageKeyPrefix) === 0 && k !== storageKey)
            return result
        } catch (err) {
            Utility.error('kalender Hijriah PERSIS gagal, pakai fallback', err)
            this.memoryCache[key] = null
            return null
        }
    },
}
