const Constant = {
    meta: {
        version: (() => `v${chrome.runtime.getManifest().version}`)(),
        appName: chrome.runtime.getManifest().name,
        homepageLink: 'https://github.com/PersisLabs/persis-times-board',
    },
    maintainer: {
        name: 'PERSIS Labs',
        email: 'labs@persis.or.id',
    },
    app: {
        // data kutipan & latar di-host di repo PersisLabs (bisa diperbarui tanpa rilis extension)
        baseUrlData: 'https://raw.githubusercontent.com/PersisLabs/persis-times-board/main/extension/data',
        feedbackOrBugReportUrl: 'https://github.com/PersisLabs/persis-times-board/issues',
        debug: (() => !('update_url' in chrome.runtime.getManifest()))(),
        timeoutDuration: Utility.seconds(5),
        updateBackgroundDelayDuration: Utility.seconds(40),
        backgroundPreloadTimeoutDuration: Utility.seconds(10),
        updateContentDelayDuration: Utility.seconds(60),
        changelogs: [
            'Jadwal salat dihitung dengan hisab PERSIS Times (DHR PP PERSIS)',
            'Tanggal Hijriah memakai kalender PERSIS (kriteria MABIMS)',
            'Perhitungan berjalan lokal di browser, tetap tampil saat offline',
            'Pencarian kota & nama alamat offline, lokasi tidak dikirim ke server',
            'Rilis perdana PERSIS Times Board, berbasis Muslim Board'
        ]
    },
}
