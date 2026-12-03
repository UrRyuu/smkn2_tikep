const BERITA_ARTICLES = {
    bimtek: {
        category: "DIGITALISASI PEMBELAJARAN",
        date: "3 bulan yang lalu",
        title: "Bimtek Hari Kelima: Implementasi Digitalisasi Pembelajaran 2",
        image: "assets/images/berita/smkn2-bimtek-harike5.jpeg",
        paragraphs: [
            "SMK Negeri 2 Kota Tidore Kepulauan turut berpartisipasi aktif dalam kegiatan Bimbingan Teknis (Bimtek) hari kelima dengan tema Implementasi Digitalisasi Pembelajaran 2.",
            "Pada sesi ini, para guru mempelajari pembuatan Media Pembelajaran Interaktif (MPI) berbasis Kecerdasan Buatan (AI) melalui berbagai aplikasi digital modern guna menunjang proses belajar mengajar di kelas.",
            "Melalui pemanfaatan teknologi pembelajaran interaktif ini, diharapkan penyampaian materi vokasi maupun teori dapat menjadi lebih menarik, mudah dipahami, serta meningkatkan keterlibatan peserta didik di lingkungan SMKN 2 Tidore Kepulauan."
        ]
    },
    kejurnas: {
        category: "PRESTASI & KEGIATAN",
        date: "3 bulan yang lalu",
        title: "Pelepasan Peserta Kejurnas Dan Jambore Nasional",
        image: "assets/images/berita/smkn2-pelepasan-peserta.jpeg",
        paragraphs: [
            "Setelah menempuh perjalanan dan membawa semangat juang tinggi ke Bumi Perkemahan Cibubur, Jakarta, kini kontingen SMK Negeri 2 Kota Tidore Kepulauan kembali dengan membawa pengalaman, cerita, dan kebanggaan tersendiri.",
            "Keikutsertaan peserta didik dalam ajang Kejuaraan Nasional dan Jambore Nasional ini menjadi momentum berharga untuk mengasah kemandirian, kedisiplinan, sportivitas, serta memperluas persaudaraan dengan pelajar dari seluruh Indonesia.",
            "Keluarga besar SMK Negeri 2 Kota Tidore Kepulauan menyampaikan apresiasi setinggi-tingginya kepada seluruh peserta, pelatih, dan guru pendamping atas dedikasi dan semangat mengharumkan nama sekolah dan daerah."
        ]
    },
    "sumpah-pemuda-karya": {
        category: "SENI & BUDAYA",
        date: "3 bulan yang lalu",
        title: "Semangat Sumpah Pemuda, semangat berkarya!",
        image: "assets/images/berita/smkn2-semanagat-sumpahpemuda.jpeg",
        paragraphs: [
            "SMK Negeri 2 Kota Tidore Kepulauan terus mendukung pengembangan bakat, minat, dan kreativitas peserta didik melalui berbagai kegiatan ekstrakurikuler.",
            "Dalam pentas seni menyemarakkan Hari Sumpah Pemuda 28 Oktober yang diselenggarakan oleh SMA Negeri 2 Tidore Kepulauan, siswa-siswi SMK Negeri 2 turut berpartisipasi aktif dalam lomba tari daerah.",
            "Penampilan ini tidak hanya menjadi ajang unjuk kreativitas pelajar, tetapi juga wujud nyata pelestarian seni dan budaya tradisional Tidore di kalangan generasi muda."
        ]
    },
    "open-water": {
        category: "OLAHRAGA & PRESTASI",
        date: "3 bulan yang lalu",
        title: "Minggu bukan libur, tapi waktunya berjuang!",
        image: "assets/images/berita/smkn2-minggu-bukanlibur.jpeg",
        paragraphs: [
            "SMKN 2 Kota Tidore Kepulauan mengirimkan 6 siswa terbaik, terdiri dari 5 putra dan 1 putri, untuk berlaga dalam Kejuaraan Open Water Swimming Series II di Pantai Falajawa, Kota Ternate.",
            "Dengan semangat pantang menyerah dan perjuangan di lintasan 250 meter, siswa kami berhasil menorehkan prestasi membanggakan dengan menempati urutan ke-7 dan ke-9 dari 76 peserta pada kategori Pelajar Putra.",
            "Hasil ini menjadi bukti bahwa semangat berlatih dan dukungan penuh dari sekolah mampu mendorong peserta didik berprestasi tidak hanya di bidang akademik dan vokasi, tetapi juga di cabang olahraga."
        ]
    },
    "momen-pkl": {
        category: "KEGIATAN SEKOLAH",
        date: "3 bulan yang lalu",
        title: "Momen penuh makna bagi keluarga besar SMK Negeri 2 Kota Tidore Kepulauan.",
        image: "assets/images/berita/smkn2-momen-penuhmakna.jpeg",
        paragraphs: [
            "Keluarga besar SMK Negeri 2 Kota Tidore Kepulauan menggelar momen penyambutan penuh haru dan kebanggaan di lingkungan sekolah.",
            "Pada kesempatan ini, sekolah menyambut kembali murid Kelas XII yang telah menuntaskan Praktik Kerja Lapangan (PKL) di berbagai instansi dan dunia usaha/dunia industri, sekaligus menyambut kepulangan murid dan guru pendamping dari Kejuaraan Nasional serta Jambore Nasional Pencak Silat di Cibubur, Jakarta.",
            "Semoga seluruh pengalaman berharga di dunia industri maupun ajang nasional tersebut menjadi bekal berharga untuk melangkah menuju masa depan yang gemilang."
        ]
    },
    "hari-sumpah-pemuda": {
        category: "PERINGATAN NASIONAL",
        date: "3 bulan yang lalu",
        title: "Selamat Hari Sumpah Pemuda, 28 Oktober 2026!",
        image: "assets/images/berita/smkn2-hari-sumpah-pemuda.jpeg",
        paragraphs: [
            "Patriotik, Gigih, Berempati: Pemuda untuk Indonesia.",
            "SMKN 2 Kota Tidore Kepulauan terus berkomitmen mencetak generasi muda yang kompeten, kreatif, dan inovatif melalui bidang teknologi dan rekayasa, siap berkarya nyata untuk kemajuan bangsa.",
            "Bersama semangat Sumpah Pemuda, mari kita terus berkarya, menjaga persatuan, dan membangun Indonesia yang lebih maju!"
        ]
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const detailContainer = document.getElementById("berita-detail-card");
    if (!detailContainer) return;

    const params = new URLSearchParams(window.location.search);
    const key = (params.get("berita") || "bimtek").toLowerCase();
    const data = BERITA_ARTICLES[key] || BERITA_ARTICLES.bimtek;

    document.title = `${data.title} - SMK Negeri 2 Kota Tidore Kepulauan`;
    document.getElementById("berita-category").textContent = data.category;
    document.getElementById("berita-date").textContent = data.date;
    document.getElementById("berita-title").textContent = data.title;

    const imgEl = document.getElementById("berita-image");
    imgEl.src = data.image;
    imgEl.alt = data.title;

    const bodyEl = document.getElementById("berita-body");
    bodyEl.innerHTML = "";
    data.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        bodyEl.appendChild(p);
    });
});
