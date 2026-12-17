/* ============================================================
   PUSAT CARIAN BORANG PERKESO — JAVASCRIPT
   Carian pintar, penapis kategori, scroll-spy, hash sync & salin URL
   Pembangun: WajuTech
   ============================================================ */

const CATEGORIES = [
    {
        "id": 1,
        "title": "Pendaftaran Majikan & Pekerja",
        "shortTitle": "Pendaftaran",
        "icon": "📝",
        "desc": "Pendaftaran majikan, pekerja, pekerja domestik, pekerja asing & SIP.",
        "forms": [
            { "name": "Borang Pendaftaran ID Portal PERKESO", "subcategory": "Pendaftaran Portal", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/290725-ASSIST-BORANG_PENDAFTARAN_ID_PORTAL_ONLINE_PORTAL_1.pdf" },
            { "name": "Borang 1 - Pendaftaran Majikan", "subcategory": "Akta 4", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/Pendaftaran_Majikan_Pekerja/Borang_1_Pendaftaran_Majikan.pdf" },
            { "name": "Borang 2 - Pendaftaran Pekerja", "subcategory": "Akta 4", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/Pendaftaran_Majikan_Pekerja/Borang_2_Pendaftaran_Pekerja.pdf" },
            { "name": "Borang 1A - Pemberhentian Sebagai Majikan", "subcategory": "Akta 4", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_pemberhentian/Pemberhentian_Sebagai_Majikan_-_Borang_1A.pdf" },
            { "name": "Borang SIP 1 - Pendaftaran Majikan", "subcategory": "SIP", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_SIP/Borang_SIP_1-Borang_Pendaftaran_Majikan.pdf" },
            { "name": "Borang SIP 2 - Pendaftaran Pekerja", "subcategory": "SIP", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_SIP/Borang_SIP_2-Borang_Pendaftaran_Pekerja.pdf" },
            { "name": "Borang SIP 1A - Pemberitahuan Majikan", "subcategory": "SIP", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_SIP/Borang_SIP_1A_-_Borang_Pemberitahuan_Majikan.pdf" },
            { "name": "Borang SIP 2A - Pemberitahuan Pekerja", "subcategory": "SIP", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_SIP/Borang_SIP_2A_-_Borang_Pemberitahuan_Pekerja.pdf" },
            { "name": "Borang SIP 3 - Pemberhentian Sebagai Majikan", "subcategory": "SIP", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/Pemberhentian%20Sebagai%20Majikan/Borang_SIP_3_-_Pemberhentian_Sebagai_Majikan.pdf" },
            { "name": "Borang Pendaftaran Pekerja Domestik", "subcategory": "Pekerja Domestik", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/pekerja_domestik/Borang_Pendaftaran_Pekerja_DomestikLampiran_C.pdf" },
            { "name": "Borang Pendaftaran Pekerja Asing", "subcategory": "Pekerja Asing", "type": "pdf", "url": "https://www.perkeso.gov.my/images/pekerja_asing/bm/borang/1.Borang_Pendaftaran_Pekerja_Asing_pindaan-mac2020.pdf" },
            { "name": "Senarai Semak Dokumen Majikan", "subcategory": "Senarai Semak", "type": "checklist", "url": "https://www.perkeso.gov.my/images/borang/Pendaftaran%20Majikan%20Dan%20Pekerja/040621_-_Senarai_Semak_Dokumen_Majikan.pdf" }
        ]
    },
    {
        "id": 2,
        "title": "Tuntutan Faedah Akta 4",
        "shortTitle": "Tuntutan Faedah",
        "icon": "💰",
        "desc": "Borang tuntutan faedah utama, FHUK, pembayaran bank & bayaran pukal.",
        "forms": [
            { "name": "Borang 34 - Butiran Notis dan Tuntutan Faedah", "subcategory": "Borang Utama", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/Borang34/260626-BORANG_34_BM.pdf" },
            { "name": "Panduan Mengisi Borang 34", "subcategory": "Panduan", "type": "guide", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/borang34/Panduan_Mengisi_Borang_34Ver_Feb_2019.pdf" },
            { "name": "Senarai Semak Borang 34", "subcategory": "Senarai Semak", "type": "checklist", "url": "https://www.perkeso.gov.my/images/borang/2024/091224-SS-DokumenBorang34.pdf" },
            { "name": "Borang PKS(F)1 - Kenyataan Butir-Butir Gaji/Caruman", "subcategory": "Dokumen Sokongan", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/TuntutanFaedah2022/HUS/4_-_PKSF1.pdf" },
            { "name": "Borang Permohonan Faedah Hilang Upaya Kekal", "subcategory": "FHUK", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2024/281025-BORANG_PERMOHONAN_FHUK.pdf" },
            { "name": "Senarai Semak Tuntutan Faedah Hilang Upaya Kekal (HUK)", "subcategory": "Senarai Semak", "type": "checklist", "url": "https://www.perkeso.gov.my/images/borang/TuntutanFaedah2022/HUK/Checklist_HUK_1.pdf" },
            { "name": "Borang BKA-1 - Pembayaran Faedah PERKESO Melalui Akaun Bank Penerima", "subcategory": "Bayaran Faedah", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/Borang%20BKA-1-Pembayaran%20Faedah%20PERKESO%20Melalui%20Akaun%20Bank%20Penerima%28ver_sep2025%29.pdf" },
            { "name": "Borang Pilihan Bayaran Pukal PKS(F)15", "subcategory": "Bayaran Pukal", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/bayaran_pukal/BORANG_PKSF15_-_PILIHAN_BAYARAN_PUKAL.pdf" },
            { "name": "Borang Pengesahan Penjaga Penerima PKS(F)17", "subcategory": "Penjaga Penerima", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/penjaga_penerima/BORANG%20PKSF%2017%20PENGESAHAN%20PENJAGA%20PENERIMA.pdf" }
        ]
    },
    {
        "id": 3,
        "title": "Perakuan Status Penerima Faedah / Peraturan 117",
        "shortTitle": "Perakuan 117",
        "icon": "✍️",
        "desc": "Akuan berkala penerimaan faedah oleh tanggungan (Peraturan 117).",
        "forms": [
            { "name": "Akuan Oleh Balu/Duda - Faedah Pencen Penakat", "subcategory": "Peraturan 117", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2025_akuan/Act4_akuan117/AKUAN%20OLEH%20BALU%20DUDA%20FAEDAH%20PENCEN%20PENAKAT%20%28Peraturan%20117%29.pdf" },
            { "name": "Akuan Oleh Balu/Duda - Faedah Orang Tanggungan", "subcategory": "Peraturan 117", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2025_akuan/Act4_akuan117/AKUAN%20OLEH%20BALU%20DUDA%20FOT%28Peraturan%20117%29.pdf" },
            { "name": "Akuan Oleh Anak - Pencen Penakat Bukan Pelajar IPT", "subcategory": "Peraturan 117", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2025_akuan/Act4_akuan117/AKUAN%20OLEH%20ANAK%20BAGI%20FAEDAH%20PENCEN%20PENAKAT%20%E2%80%93%20BUKAN%20BERSTATUS%20PELAJAR%20IPT%20%28Peraturan%20117%29.pdf" },
            { "name": "Akuan Oleh Anak - FOT Bukan Pelajar IPT", "subcategory": "Peraturan 117", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2025_akuan/Act4_akuan117/AKUAN%20OLEH%20ANAK%20BAGI%20FOT%20%E2%80%93%20BUKAN%20BERSTATUS%20PELAJAR%20IPT%20%28Peraturan%20117%29.pdf" },
            { "name": "Akuan Oleh Anak - Faedah Pencen Penakat", "subcategory": "Peraturan 117", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2025_akuan/Act4_akuan117/290925-Akuan%20Oleh%20Anak%20Bagi%20Faedah%20Pencen%20Penakat%20%28Peraturan%20117%29-verSep2025.pdf" },
            { "name": "Akuan Oleh Anak - Faedah Orang Tanggungan", "subcategory": "Peraturan 117", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2025_akuan/Act4_akuan117/290925-Akuan%20oleh%20anak%20bagi%20FOT%20%28Peraturan%20117%29-verSep2025.pdf" },
            { "name": "Akuan Oleh Ibu/Bapa/Datuk/Nenek/Orang Tanggungan Lain - Pencen Penakat", "subcategory": "Peraturan 117", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2025_akuan/Act4_akuan117/AKUAN%20OLEH%20IBU%20BAPA%20DATUK%20NENEK%20ORANG%20TANGGUNGAN%20LAIN%20-%20PENAKAT%28Peraturan%20117%29.pdf" },
            { "name": "Akuan Oleh Ibu/Bapa/Datuk/Nenek/Orang Tanggungan Lain - FOT", "subcategory": "Peraturan 117", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2025_akuan/Act4_akuan117/AKUAN%20OLEH%20IBU%20BAPA%20DATUK%20NENEK%20ORANG%20TANGGUNGAN%20LAIN%28Peraturan%20117%29.pdf" },
            { "name": "Akuan Oleh Adik-Beradik - Pencen Penakat", "subcategory": "Peraturan 117", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2025_akuan/Act4_akuan117/AKUAN%20OLEH%20ADIK-BERADIK%20BAGI%20FAEDAH%20PENCEN%20PENAKAT%20%28Peraturan%20117%29.pdf" },
            { "name": "Akuan Oleh Adik-Beradik - Faedah Orang Tanggungan", "subcategory": "Peraturan 117", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2025_akuan/Act4_akuan117/AKUAN%20OLEH%20ADIK-BERADIK%20BAGI%20FAEDAH%20ORANG%20TANGGUNGAN%20%28Peraturan%20117%29.pdf" },
            { "name": "Akuan Bagi Pencen Ilat", "subcategory": "Peraturan 117", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/perakuan117_2018/Akuan_Bagi_Pencen_Ilat.pdf" },
            { "name": "Akuan Bagi Faedah Hilang Upaya Kekal", "subcategory": "Peraturan 117", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/perakuan117_2018/Akuan_Bagi_Faedah_Hilang_Upaya_Kekal.pdf" },
            { "name": "Akuan Balu Beragama Islam - FOT / Pencen Penakat (Lampiran A)", "subcategory": "Akuan Balu Islam", "type": "pdf", "url": "borang/Akuan_Balu_Beragama_Islam_FOT_Penakat_LampiranA.pdf" }
        ]
    },
    {
        "id": 4,
        "title": "Perakuan Anak Belajar",
        "shortTitle": "Perakuan Anak",
        "icon": "🎓",
        "desc": "Akuan pengesahan anak belajar di IPT/IPTA/IPTS untuk kelayakan faedah.",
        "forms": [
            { "name": "Perakuan Anak Belajar di Institusi Pengajian Tinggi - Bahasa Malaysia", "subcategory": "IPT/IPTA/IPTS", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2025_akuan/Act4_akuan117/290925-Perakuan%20Anak%20Belajar%20di%20Institusi%20Pengajian%20Tinggi%28Lampiran%20A%29-ver_sep_2025-1.pdf" },
            { "name": "Declaration of Study at Institutions of Higher Education - English", "subcategory": "IPT/IPTA/IPTS", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2025_akuan/Act4_akuan117/PERAKUAN%20ANAK%20BELAJAR_EN_VER%20-LAMPIRAN%20A.pdf" },
            { "name": "Sampel Lampiran A", "subcategory": "IPT/IPTA/IPTS", "type": "guide", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/akuan_anak_belajar/Sampel_A-BM_-_perakuan_anak_belajar.pdf" }
        ]
    },
    {
        "id": 5,
        "title": "Laporan Perubatan",
        "shortTitle": "Perubatan",
        "icon": "🩺",
        "desc": "Laporan perubatan pakar untuk kecederaan, penyakit khidmat & keilatan.",
        "forms": [
            { "name": "Laporan Perubatan - Kecederaan", "subcategory": "Sokongan Borang 34", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2024/281025-LP-BK-kecederaan-B2SPRM281025.pdf" },
            { "name": "Laporan Perubatan - Penyakit Khidmat", "subcategory": "Sokongan Borang 34", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2024/281025-LP-P.Khidmat-B2SPRM281025.pdf" },
            { "name": "Laporan Perubatan - Keilatan", "subcategory": "Sokongan Borang 34", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2024/281025-LP-ILT-B2ILAT281025.pdf" },
            { "name": "Laporan Pakar Perubatan Mengenai Anak Terencat Akal", "subcategory": "Sokongan Tuntutan", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/laporan_perubatan/Laporan_Pakar_Perubatan_Anak_Terencat_Mental.pdf" },
            { "name": "Laporan Kefungsian Psikiatri dan Kesihatan Mental", "subcategory": "Sokongan Tuntutan", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/120126-Laporan_Kefungsian_Psikiatri_dan_Kesihatan_Mental_V2.pdf" }
        ]
    },
    {
        "id": 6,
        "title": "Bayaran Ganti Belanja",
        "shortTitle": "Ganti Belanja",
        "icon": "🧾",
        "desc": "Tuntutan bayaran ganti belanja rawatan, perubatan & am.",
        "forms": [
            { "name": "Senarai Semak Bayaran Ganti Belanja", "subcategory": "Senarai Semak", "type": "checklist", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/bayaran_ganti_belanja/SenaraiSemak_bgb.pdf" },
            { "name": "Tuntutan Bayaran Ganti Belanja Laporan Perubatan PKS(P)24A", "subcategory": "Laporan Perubatan", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/bayaran_ganti_belanja/TuntutanBayaranGantiBelanjaLaporan_PerubatanPKSP24A.pdf" },
            { "name": "Tuntutan Bayaran Ganti Belanja Rawatan Perubatan PKS(P)24", "subcategory": "Rawatan Perubatan", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/bayaran_ganti_belanja/TuntutanBayaranGantiBelanjaRawatan_PerubatanPKSP24.pdf" },
            { "name": "Tuntutan Bayaran Ganti Belanja Am PKS(P)26", "subcategory": "Am", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/bayaran_ganti_belanja/TuntutanBayaranGantiBelanjaAmPKSP26.pdf" }
        ]
    },
    {
        "id": 7,
        "title": "Faedah Rawatan",
        "shortTitle": "Rawatan",
        "icon": "💧",
        "desc": "Permohonan & pertukaran kemudahan rawatan dialisis.",
        "forms": [
            { "name": "Borang Permohonan Kemudahan Dialisis PERKESO Lampiran II", "subcategory": "Dialisis", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/dialisis/BORANG_PERMOHONAN_KEMUDAHAN_DIALISIS_PERKESO_LAMPIRAN_II.pdf" },
            { "name": "Borang Permohonan Pertukaran Kemudahan Dialisis PERKESO", "subcategory": "Dialisis", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/dialisis/BORANG_PERMOHONAN_PERTUKARAN_KEMUDAHAN_DIALISIS_PERKESO.pdf" }
        ]
    },
    {
        "id": 8,
        "title": "Pinjaman Pendidikan",
        "shortTitle": "Pendidikan",
        "icon": "📚",
        "desc": "Permohonan, pengemaskinian & penolakan pinjaman pendidikan PERKESO.",
        "forms": [
            { "name": "Borang PKS(F)100 - Permohonan Pinjaman Pendidikan", "subcategory": "Faedah Pendidikan", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/faedah_pendidikan/Borang_permohonan_pinjaman_PKSF100_JUN_2014.pdf" },
            { "name": "Borang PKS(F)101 - Pengemaskinian Maklumat Terkini Peminjam/Penjamin", "subcategory": "Faedah Pendidikan", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/faedah_pendidikan/Borang_Pengemaskinian_Maklumat_Terkini_Peminjam_PenjaminPKSF101.pdf" },
            { "name": "Borang PKS(F)102 - Penolakan Tawaran Pinjaman Pendidikan", "subcategory": "Faedah Pendidikan", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/faedah_pendidikan/Borang_Penolakan_Tawaran_PinjamanPKSF102.pdf" },
            { "name": "Borang Permohonan Bayaran Balik Melalui Maybank ATM", "subcategory": "Bayaran Balik", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/faedah_pendidikan/Borang_Permohonan_Bayaran_Balik_Melalui_Maybank_ATM.pdf" }
        ]
    },
    {
        "id": 9,
        "title": "Sistem Insurans Pekerjaan (SIP)",
        "shortTitle": "SIP",
        "icon": "🛡️",
        "desc": "Borang tuntutan faedah kehilangan pekerjaan, bayaran balik, rayuan & rujukan Seksyen 45F SIP.",
        "forms": [
            { "name": "Borang SIPF 1 - Senarai Semak dan Permohonan Faedah SIP", "subcategory": "Faedah SIP", "type": "checklist", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_SIP/090824%20-%20Borang_SIPF1-Borang%20Permohonan%20Faedah%20SIP.pdf" },
            { "name": "Senarai Semak Permohonan Bayaran Balik SIP", "subcategory": "Bayaran Balik SIP", "type": "checklist", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_SIP/210620_-_Senarai_Semak_Permohonan_Bayaran_Balik_Sistem_Insurans_Pekerjaan_SIP.pdf" },
            { "name": "Borang PKS(K)50 SIP - Permohonan Bayaran Balik", "subcategory": "Bayaran Balik SIP", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_SIP/221021_-_PKSK50_AKTA_800.pdf" },
            { "name": "Borang PKS(K)50A SIP - Jadual Butir-Butir Caruman Yang Tersalah Bayar", "subcategory": "Bayaran Balik SIP", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_SIP/BORANG_50A.pdf" },
            { "name": "Borang Pengesahan Business Registration Number BRN", "subcategory": "Bayaran Balik SIP", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_SIP/210620_-_BORANG_PENGESAHAN_BRN.pdf" },
            { "name": "Borang Permohonan JRKS SIP - Pemohon Melawan PERKESO", "subcategory": "Rayuan SIP", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_SIP/080922_-_Borang_Permohonan_Sistem_Insurans_Pekerjaan_Jemaah_Rayuan_Keselamatan_Sosial_melawan_PERKESO_dan_Tatacara_Mengisi_Boran.pdf" },
            { "name": "Borang Permohonan JRKS SIP - Pemohon Melawan Mana-Mana Pihak", "subcategory": "Rayuan SIP", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_SIP/080922_-_Borang_Permohonan_Sistem_Insurans_Pekerjaan_Jemaah_Rayuan_Keselamatan_Sosial_melawan_Mana-Mana_Pihak_dan_Tatacara_Mengi.pdf" },
            { "name": "Soalan Lazim (FAQ) Seksyen 45F Akta 800 - Kewajipan Pelaporan Kekosongan Jawatan", "subcategory": "Pelaporan Kekosongan", "type": "ref", "url": "borang/FAQ_Seksyen_45F_Akta_800.pdf" }
        ]
    },
    {
        "id": 10,
        "title": "Pekerja Asing",
        "shortTitle": "Pekerja Asing",
        "icon": "🌐",
        "desc": "Pendaftaran, pengisytiharan orang tanggungan & tuntutan faedah pekerja asing.",
        "forms": [
            { "name": "Borang Pendaftaran Pekerja Asing", "subcategory": "Pendaftaran", "type": "pdf", "url": "https://www.perkeso.gov.my/images/pekerja_asing/bm/borang/1.Borang_Pendaftaran_Pekerja_Asing_pindaan-mac2020.pdf" },
            { "name": "Borang Pengisytiharan Orang Tanggungan Pekerja Asing PA-F101R4", "subcategory": "Tanggungan", "type": "pdf", "url": "https://www.perkeso.gov.my/images/pekerja_asing/bm/borang/2.bmBORANG_PENGISYTIHARAN_ORANG_TANGGUNGAN_PEKERJA_ASING_PA-F101R4.pdf" },
            { "name": "Borang 34-PA - Butiran Notis dan Tuntutan Faedah Pekerja Asing", "subcategory": "Tuntutan Faedah", "type": "pdf", "url": "https://www.perkeso.gov.my/images/pekerja_asing/260226-BORANG_34_PA.pdf" },
            { "name": "Borang Tuntutan Kos Penghantaran Pulang Jenazah PPJ", "subcategory": "Penghantaran Pulang Jenazah", "type": "pdf", "url": "https://www.perkeso.gov.my/images/pekerja_asing/bm/borang/030122_-_Borang_Tuntutan_Kos_Penghantaran_Pulang_Jenazah_Pindaan_1-2022.pdf" },
            { "name": "Senarai Semak Borang 34-PA", "subcategory": "Senarai Semak", "type": "checklist", "url": "https://www.perkeso.gov.my/images/pekerja_asing/bm/borang/100725-SENARAI_SEMAK_CHECKLIST_BORANG_34-PA_BILINGUAL_1.pdf" },
            { "name": "Senarai Semak Tuntutan Kos Penghantaran Pulang Jenazah PPJ", "subcategory": "Senarai Semak", "type": "checklist", "url": "https://www.perkeso.gov.my/images/pekerja_asing/bm/senarai_semak/3.20022020_Senarai_semak_dokumen_permohonan_borang_tuntutan_kos_penghantaran_pulang_jenazah_PPJ.pdf" }
        ]
    },
    {
        "id": 11,
        "title": "Skim Keselamatan Sosial Suri Rumah (SKSSR)",
        "shortTitle": "SKSSR",
        "icon": "🏠",
        "desc": "Pendaftaran, caruman, tuntutan faedah & rayuan bagi suri rumah.",
        "forms": [
            { "name": "Borang SR 1 - Pendaftaran Suri Rumah", "subcategory": "Pendaftaran", "type": "pdf", "url": "https://www.perkeso.gov.my/images/skssr/dokumen/BORANG_SR_1_-_PENDAFTARAN_SURI_RUMAH.pdf" },
            { "name": "Borang SR 3 - Permohonan Pemotongan Caruman", "subcategory": "Caruman", "type": "pdf", "url": "https://www.perkeso.gov.my/images/skssr/dokumen/BORANG_SR_3_-_BORANG_PERMOHONAN_PEMOTONGAN_CARUMAN.pdf" },
            { "name": "Borang SR 6 - Tuntutan Faedah SKSSR", "subcategory": "Tuntutan Faedah", "type": "pdf", "url": "https://www.perkeso.gov.my/images/skssr/dokumen/BORANG_SR_6_-_BORANG_TUNTUTAN_SKSSR.pdf" },
            { "name": "Senarai Semak Borang SR 6", "subcategory": "Tuntutan Faedah", "type": "checklist", "url": "https://www.perkeso.gov.my/images/borang/2024/091224_-SS_BORANG_SR6-NotisDanTuntutanFaedahSuriRumah.pdf" },
            { "name": "Notis SR 5 - Ketidakupayaan Suami Membayar Caruman", "subcategory": "Caruman", "type": "pdf", "url": "https://www.perkeso.gov.my/images/skssr/dokumen/NOTIS_SR_5_-_KETIDAKUPAYAAN_SUAMI_MEMBAYAR_CARUMAN.pdf" },
            { "name": "Borang Rayuan Tribunal Keselamatan Sosial Suri Rumah", "subcategory": "Rayuan", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Rayuan/011223%20-%20Borang%20Rayuan%20Tribunal%20Keselamatan%20Sosial%20Suri%20Rumah.pdf" }
        ]
    },
    {
        "id": 12,
        "title": "Skim Keselamatan Sosial Pekerjaan Sendiri (SPS)",
        "shortTitle": "SPS",
        "icon": "🛠️",
        "desc": "Tuntutan faedah, perakuan orang tanggungan & rayuan skim pekerjaan sendiri.",
        "forms": [
            { "name": "Borang Tuntutan Faedah SPS / Borang PS 2", "subcategory": "Tuntutan Faedah", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_SPS/Borang_Tuntutan_Faedah_SPS.pdf" },
            { "name": "Senarai Semak Dokumen Tuntutan Faedah Skim Pekerjaan Sendiri", "subcategory": "Senarai Semak", "type": "checklist", "url": "https://www.perkeso.gov.my/images/borang/2024/091224_-SS-BORANG_PS2-NotisDanTuntutanFaedahPekerjaanSendiri.pdf" },
            { "name": "Borang Permohonan Tribunal Keselamatan Sosial SPS", "subcategory": "Rayuan", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/JRKS%20dan%20JDR/011221-Borang_Permohonan_TKS_JRKS.pdf" },
            { "name": "Akuan Oleh Adik-Beradik Bagi Faedah Orang Tanggungan", "subcategory": "Peraturan 25", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2025_akuan/Act789_peraturan25/SPS-AKUAN%20OLEH%20ADIK-BERADIK%20BAGI%20FAEDAH%20ORANG%20TANGGUNGAN%20%28%20Peraturan%2025%20%29.pdf" },
            { "name": "Akuan Oleh Anak Bagi Faedah Orang Tanggungan", "subcategory": "Peraturan 25", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2025_akuan/Act789_peraturan25/SPS-AKUAN%20OLEH%20ANAK%20BAGI%20FAEDAH%20ORANG%20TANGGUNGAN%28%20Peraturan%2025%29.pdf" },
            { "name": "Akuan Oleh Anak Bagi FOT - Bukan Berstatus Pelajar IPT", "subcategory": "Peraturan 25", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2025_akuan/Act789_peraturan25/SPS-AKUAN%20OLEH%20ANAK%20BAGI%20FOT%20%E2%80%93%20BUKAN%20BERSTATUS%20PELAJAR%20IPT%28%20Peraturan%2025%20%29.pdf" },
            { "name": "Akuan Oleh Balu/Duda Faedah Orang Tanggungan", "subcategory": "Peraturan 25", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2025_akuan/Act789_peraturan25/SPS-AKUAN%20OLEH%20BALU%20DUDA%20FAEDAH%20ORANG%20TANGGUNGAN%20%28%20Peraturan%2025%20%29.pdf" },
            { "name": "Akuan Oleh Ibu/Bapa/Datuk/Nenek/Orang Tanggungan Lain FOT", "subcategory": "Peraturan 25", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/2025_akuan/Act789_peraturan25/SPS-AKUAN%20OLEH%20IBU%20BAPA%20DATUK%20NENEK%20ORANG%20TANGGUNGAN%20LAIN%20FOT%28Peraturan25%29.pdf" }
        ]
    },
    {
        "id": 13,
        "title": "Rayuan / JRKS / TKS",
        "shortTitle": "JRKS / TKS",
        "icon": "⚖️",
        "desc": "Rayuan kepada Jemaah Rayuan Keselamatan Sosial & Tribunal Keselamatan Sosial.",
        "forms": [
            { "name": "Borang Permohonan Rayuan Jemaah Rayuan Keselamatan Sosial Akta 4", "subcategory": "Akta 4", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Rayuan/011223%20-%20BORANG%20JRKS%20AKTA%204%282023%29.pdf" },
            { "name": "Arrangement of Regulations", "subcategory": "JRKS", "type": "ref", "url": "https://www.perkeso.gov.my/images/borang/JRKS%20dan%20JDR/Arrangement_Of_Regulations.pdf" },
            { "name": "Borang Permohonan Kepada Jemaah Doktor Rayuan PKS(P)12", "subcategory": "Jemaah Doktor Rayuan", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/JRKS%20dan%20JDR/BorangPermohonanKepadaJemaahDoktorRayuanPKSP12.pdf" },
            { "name": "Peraturan Keselamatan Sosial Pekerja Acara JRKS 1976", "subcategory": "Mahkamah Tinggi", "type": "ref", "url": "https://www.perkeso.gov.my/images/borang/JRKS%20dan%20JDR/Peraturan-peraturan_Keselamatan_Sosial_Pekerja_Acara_Jemaah_Rayuan_Keselamatan_Sosial_1976.pdf" },
            { "name": "Borang Permohonan Tribunal Keselamatan Sosial Akta 738", "subcategory": "Akta 738 / TKS", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Rayuan/011223%20-%20BORANG%20JRKS%20AKTA%20738_TKS%20%282023%29.pdf" },
            { "name": "Borang Permohonan Rayuan Tribunal Keselamatan Sosial Suri Rumah", "subcategory": "SKSSR", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Rayuan/011223%20-%20Borang%20Rayuan%20Tribunal%20Keselamatan%20Sosial%20Suri%20Rumah.pdf" }
        ]
    },
    {
        "id": 14,
        "title": "Bayaran Balik Caruman / FCLB / Kompaun",
        "shortTitle": "Bayaran Balik",
        "icon": "💳",
        "desc": "Permohonan bayaran balik caruman, FCLB & siasatan kompaun.",
        "forms": [
            { "name": "Borang PKS(K)50 - Permohonan Bayaran Balik Caruman / FCLB / Kompaun", "subcategory": "Akta 4", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/permohonan_bbc/221021_-_PKSK50_AKTA_4.pdf" },
            { "name": "Borang PKS(K)50A - Jadual Butir-Butir Caruman Yang Tersalah Bayar", "subcategory": "Akta 4", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/permohonan_bbc/PKSK50A.pdf" },
            { "name": "Borang PKS(K)51 - Laporan Siasatan Bayaran Balik Caruman/FCLB/Kompaun", "subcategory": "Akta 4", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/permohonan_bbc/PKSK51.pdf" },
            { "name": "Senarai Semak Bayaran Balik Caruman/FCLB/Kompaun", "subcategory": "Akta 4", "type": "checklist", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/permohonan_bbc/210620_-_Senarai_Semak_Dokumen_Permohonan_Bayaran_Balik_Caruman_FCLB_Kompaun.pdf" },
            { "name": "Borang Pengesahan Business Registration Number BRN", "subcategory": "Akta 4", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/permohonan_bbc/210620_-_BORANG_PENGESAHAN_BRN.pdf" }
        ]
    },
    {
        "id": 15,
        "title": "Bayaran Balik Direct Debit / e-Mandate",
        "shortTitle": "e-Mandate",
        "icon": "💸",
        "desc": "Borang permohonan bayaran balik Electronic Direct Debit (e-Mandate).",
        "forms": [
            { "name": "Borang Permohonan Bayaran Balik Electronic Direct Debit E-Mandate", "subcategory": "e-Mandate", "type": "pdf", "url": "https://www.perkeso.gov.my/images/borang/direct_debit/051023-_BORANG_PERMOHONAN_BAYARAN_BALIK_ELECTRONIK_DIRECT_DEBIT_-_E-MANDATE.pdf" }
        ]
    }
];

/* ============================================================
   SENARAI SEMAK PERMOHONAN
   Disusun mengikut pakej borang rasmi di halaman Permohonan
   Faedah PERKESO dan senarai semak dokumen rasmi.
   ============================================================ */
const CHECKLISTS = [
    {
        id: "kemalangan",
        title: "Kemalangan / Bencana Kerja",
        subtitle: "Faedah Hilang Upaya Sementara (HUS)",
        icon: "🦺",
        scheme: "Akta 4",
        tag: "Bencana Kerja",
        desc: "Untuk pekerja yang cedera akibat kemalangan di tempat kerja, semasa menjalankan urusan kerja, dalam perjalanan, atau semasa kecemasan.",
        eligibility: [
            "Kemalangan berlaku di tempat kerja, semasa urusan kerja, dalam perjalanan yang dibenarkan, atau semasa kecemasan.",
            "Cuti sakit disahkan doktor sekurang-kurangnya 4 hari termasuk hari kemalangan.",
            "Majikan melaporkan kemalangan kepada PERKESO dalam 30 hari."
        ],
        forms: [
            "Borang 34 - Butiran Notis dan Tuntutan Faedah",
            "Senarai Semak Borang 34",
            "Borang PKS(F)1 - Kenyataan Butir-Butir Gaji/Caruman",
            "Borang BKA-1 - Pembayaran Faedah PERKESO Melalui Akaun Bank Penerima",
            { name: "Laporan Perubatan - Kecederaan", optional: true }
        ],
        documents: [
            { label: "Salinan Kad Pengenalan (depan & belakang)" },
            { label: "Perakuan perubatan atau perakuan cuti sakit", note: "Bawa dokumen asal semasa di kaunter." },
            { label: "Laporan polis asal atau salinan disahkan", note: "Wajib untuk kemalangan dalam perjalanan." },
            { label: "Butiran kemalangan oleh majikan", note: "Diisi dalam Borang 34 Bahagian I." },
            { label: "Slip gaji atau maklumat gaji", note: "Jika diminta untuk pengiraan faedah." },
            { label: "Penyata atau buku akaun bank pemohon", note: "Untuk pembayaran faedah." }
        ],
        steps: [
            "Dapatkan rawatan dan perakuan cuti sakit daripada doktor.",
            "Maklumkan kemalangan kepada majikan supaya laporan dibuat dalam 30 hari.",
            "Isi Borang 34 (Bahagian J) dan PKS(F)1.",
            "Sediakan dokumen sokongan mengikut senarai.",
            "Hantar ke pejabat PERKESO atau melalui Portal LINDUNG FAEDAH.",
            "Simpan salinan dan pantau status permohonan."
        ],
        notes: [
            "HUS dibayar 80% gaji harian purata, minimum RM30 dan maksimum RM158.67 sehari.",
            "Tiada bayaran HUS untuk hari pekerja hadir bekerja dan menerima gaji.",
            "Perkhidmatan PERKESO percuma — jangan gunakan agen atau orang tengah berbayar."
        ],
        source: {
            label: "Senarai Semak Borang 34",
            url: "https://www.perkeso.gov.my/images/borang/2024/091224-SS-DokumenBorang34.pdf"
        }
    },
    {
        id: "huk",
        title: "Hilang Upaya Kekal (HUK)",
        subtitle: "Faedah Hilang Upaya Kekal akibat bencana kerja",
        icon: "♿",
        scheme: "Akta 4",
        tag: "Bencana Kerja",
        desc: "Untuk pekerja yang mengalami hilang upaya kekal akibat bencana pekerjaan atau penyakit khidmat.",
        eligibility: [
            "Hilang upaya kekal disahkan akibat bencana pekerjaan atau penyakit khidmat.",
            "Permohonan dibuat dalam 12 bulan dari tarikh terakhir hilang upaya sementara.",
            "Taksiran hilang upaya dibuat oleh Jemaah Doktor."
        ],
        forms: [
            "Borang Permohonan Faedah Hilang Upaya Kekal",
            "Senarai Semak Tuntutan Faedah Hilang Upaya Kekal (HUK)",
            { name: "Laporan Perubatan - Kecederaan", optional: true },
            "Borang PKS(F)1 - Kenyataan Butir-Butir Gaji/Caruman",
            "Borang BKA-1 - Pembayaran Faedah PERKESO Melalui Akaun Bank Penerima"
        ],
        documents: [
            { label: "Salinan Kad Pengenalan (depan & belakang)" },
            { label: "Laporan perubatan asal atau salinan disahkan", note: "Dikeluarkan oleh klinik atau hospital." },
            { label: "Borang PKS(F)1 - Kenyataan Butir-Butir Gaji/Caruman" },
            { label: "Slip gaji 6 bulan sebelum bulan kemalangan" },
            { label: "Surat permohonan", note: "Jika ada; borang FHUK tetap perlu diisi." },
            { label: "Penyata atau buku akaun bank" }
        ],
        steps: [
            "Pastikan rawatan HUS telah selesai atau sedang berjalan.",
            "Dalam 12 bulan dari tarikh terakhir HUS, isi Borang Permohonan FHUK.",
            "Dapatkan laporan perubatan dan lengkapkan PKS(F)1.",
            "Lampirkan slip gaji 6 bulan dan dokumen sokongan.",
            "Hantar ke pejabat PERKESO untuk rujukan Jemaah Doktor.",
            "Tunggu taksiran; bayaran dibuat mengikut peratus hilang upaya."
        ],
        notes: [
            "Taksiran 20% ke bawah boleh dibayar secara pukal.",
            "Taksiran melebihi 20%: 1/5 pukal dan bakinya dibayar bulanan seumur hidup.",
            "Kadar 90% gaji harian purata, minimum RM30 dan maksimum RM178.50 sehari."
        ],
        source: {
            label: "Senarai Semak Tuntutan HUK",
            url: "https://www.perkeso.gov.my/images/borang/TuntutanFaedah2022/HUK/Checklist_HUK_1.pdf"
        }
    },
    {
        id: "penyakit-khidmat",
        title: "Penyakit Khidmat",
        subtitle: "Penyakit yang berpunca daripada pekerjaan",
        icon: "🫁",
        scheme: "Akta 4",
        tag: "Penyakit Khidmat",
        desc: "Untuk penyakit yang berpunca daripada pekerjaan dan tersenarai dalam Jadual Kelima Akta Keselamatan Sosial Pekerja 1969.",
        eligibility: [
            "Penyakit berpunca atau terbit daripada pendedahan di tempat kerja.",
            "Disahkan melalui laporan perubatan dan laporan khas jika perlu.",
            "Pekerja terdedah kepada risiko tersebut semasa bekerja."
        ],
        forms: [
            "Borang 34 - Butiran Notis dan Tuntutan Faedah",
            "Senarai Semak Borang 34",
            "Laporan Perubatan - Penyakit Khidmat",
            "Borang PKS(F)1 - Kenyataan Butir-Butir Gaji/Caruman",
            "Borang BKA-1 - Pembayaran Faedah PERKESO Melalui Akaun Bank Penerima"
        ],
        documents: [
            { label: "Salinan Kad Pengenalan (depan & belakang)" },
            { label: "Laporan perubatan penyakit khidmat" },
            { label: "Laporan khas (MRI / X-ray / CT scan / audiogram / NCS / pathology)", note: "Jika berkaitan dengan penyakit." },
            { label: "Butiran pekerjaan dan pendedahan", note: "Tempat kerja, bahan atau kimia, dan tempoh pendedahan." },
            { label: "Penyata atau buku akaun bank" },
            { label: "Slip gaji atau maklumat caruman", note: "Jika diminta." }
        ],
        steps: [
            "Dapatkan pengesahan doktor dan laporan perubatan.",
            "Isi Borang 34 (Butiran Penyakit Khidmat) dan PKS(F)1.",
            "Sediakan laporan khas dan bukti pendedahan kerja.",
            "Hantar ke pejabat PERKESO atau Portal LINDUNG FAEDAH.",
            "PERKESO akan merujuk kes untuk pengesahan penyakit khidmat."
        ],
        notes: [
            "Penyakit mesti memenuhi definisi Jadual Kelima AKSP 1969.",
            "Pendedahan kerja perlu disahkan oleh majikan atau pemeriksaan PERKESO.",
            "Pemprosesan bergantung kepada laporan perubatan yang lengkap."
        ],
        source: {
            label: "Senarai Semak Borang 34",
            url: "https://www.perkeso.gov.my/images/borang/2024/091224-SS-DokumenBorang34.pdf"
        }
    },
    {
        id: "pencen-ilat",
        title: "Pencen Ilat",
        subtitle: "Pencen bulanan akibat keilatan",
        icon: "🩺",
        scheme: "Akta 4",
        tag: "Skim Keilatan",
        desc: "Pencen bulanan untuk pekerja yang disahkan keilatan dan tidak lagi berupaya mencari nafkah.",
        eligibility: [
            "Belum mencapai umur 60 tahun semasa notis keilatan diterima (ada syarat khas untuk umur 60+).",
            "Disahkan menghidap keilatan oleh Jemaah Doktor atau Jemaah Doktor Rayuan.",
            "Memenuhi syarat caruman: 24 bulan dalam 40 bulan berturut-turut, atau 2/3 bulan caruman dengan minimum 24 bulan."
        ],
        forms: [
            "Borang 34 - Butiran Notis dan Tuntutan Faedah",
            "Senarai Semak Borang 34",
            "Laporan Perubatan - Keilatan",
            "Borang BKA-1 - Pembayaran Faedah PERKESO Melalui Akaun Bank Penerima"
        ],
        documents: [
            { label: "Salinan Kad Pengenalan (depan & belakang)" },
            { label: "Laporan perubatan - Ilat (Peraturan 46(ii))" },
            { label: "Penyata atau buku akaun bank pemohon" },
            { label: "Butiran pekerjaan dan caruman", note: "Untuk semakan syarat kelayakan." },
            { label: "Borang A / BKA-1 - Penyertaan Pembayaran" }
        ],
        steps: [
            "Dapatkan Laporan Perubatan Ilat daripada doktor.",
            "Isi Borang 34 (Butiran Ilat) dan BKA-1.",
            "Sediakan Kad Pengenalan dan penyata bank.",
            "Hantar ke pejabat PERKESO atau melalui Portal LINDUNG FAEDAH.",
            "Hadir sesi pengesahan Jemaah Doktor jika dipanggil.",
            "Selepas diluluskan, serahkan Akuan 117 setiap tahun."
        ],
        notes: [
            "Kadar 50% hingga 65% gaji bulanan purata, minimum RM550 sebulan.",
            "Jika syarat caruman tidak cukup, permohonan mungkin dipertimbangkan untuk Bantuan Ilat (bayaran pukal).",
            "Penerima perlu mengemukakan Akuan Peraturan 117 setiap tahun untuk meneruskan bayaran."
        ],
        source: {
            label: "Senarai Semak Borang 34",
            url: "https://www.perkeso.gov.my/images/borang/2024/091224-SS-DokumenBorang34.pdf"
        }
    },
    {
        id: "pencen-penakat",
        title: "Pencen Penakat",
        subtitle: "Pencen bulanan kepada tanggungan",
        icon: "👪",
        scheme: "Akta 4",
        tag: "Skim Keilatan",
        desc: "Pencen bulanan kepada tanggungan apabila orang berinsurans meninggal dunia akibat sebab yang tidak berkaitan dengan pekerjaan.",
        eligibility: [
            "OB meninggal dunia sebelum umur 60 tahun, atau semasa menerima Pencen Ilat tanpa mengira umur.",
            "Memenuhi syarat caruman: 24 bulan dalam 40 bulan berturut-turut, atau 2/3 bulan caruman dengan minimum 24 bulan.",
            "Kematian tidak berkaitan dengan pekerjaan. Jika berkaitan kerja, gunakan senario Kematian akibat Bencana Kerja."
        ],
        forms: [
            "Borang 34 - Butiran Notis dan Tuntutan Faedah",
            "Senarai Semak Borang 34",
            "Borang BKA-1 - Pembayaran Faedah PERKESO Melalui Akaun Bank Penerima",
            { name: "Akuan Balu Beragama Islam - FOT / Pencen Penakat (Lampiran A)", optional: true, note: "Bagi waris Islam" }
        ],
        documents: [
            { label: "Salinan Kad Pengenalan OB" },
            { label: "Salinan sijil kematian atau permit kubur" },
            { label: "Salinan sijil nikah atau daftar perkahwinan" },
            { label: "Salinan Kad Pengenalan balu/duda" },
            { label: "Salinan sijil lahir atau Kad Pengenalan anak" },
            { label: "Sijil lahir OB, IC ibu bapa dan sijil lahir adik", note: "Jika OB tiada balu/duda atau anak." },
            { label: "Sijil kematian ibu/bapa, IC dan sijil lahir datuk/nenek", note: "Jika tiada waris yang lain." },
            { label: "Penyata atau buku akaun bank pemohon" }
        ],
        steps: [
            "Dapatkan sijil kematian atau permit kubur.",
            "Isi Borang 34 (Butiran Kematian) dan BKA-1.",
            "Kumpulkan bukti pertalian mengikut keutamaan waris.",
            "Hantar ke pejabat PERKESO atau Portal LINDUNG FAEDAH.",
            "Tunggu kelulusan dan bayaran kepada tanggungan yang layak.",
            "Serahkan Akuan 117 setiap tahun selepas diluluskan."
        ],
        notes: [
            "Kadar 50% hingga 65% gaji bulanan purata, minimum RM550 sebulan.",
            "Keutamaan tanggungan: balu/duda, anak, ibu bapa, adik-beradik, datuk/nenek.",
            "Jika kematian akibat bencana kerja, faedahnya di bawah FOT dan Faedah Pengurusan Mayat."
        ],
        source: {
            label: "Senarai Semak Borang 34",
            url: "https://www.perkeso.gov.my/images/borang/2024/091224-SS-DokumenBorang34.pdf"
        }
    },
    {
        id: "kematian-bencana",
        title: "Kematian akibat Bencana Kerja",
        subtitle: "Faedah Orang Tanggungan (FOT) + Pengurusan Mayat",
        icon: "⚰️",
        scheme: "Akta 4",
        tag: "Bencana Kerja",
        desc: "Faedah Orang Tanggungan dan Faedah Pengurusan Mayat untuk kematian akibat kemalangan atau penyakit khidmat.",
        eligibility: [
            "Kematian akibat bencana pekerjaan atau penyakit khidmat.",
            "Tanggungan memenuhi syarat di bawah Akta 4.",
            "Majikan melaporkan kematian kepada PERKESO dalam 30 hari."
        ],
        forms: [
            "Borang 34 - Butiran Notis dan Tuntutan Faedah",
            "Senarai Semak Borang 34",
            "Borang BKA-1 - Pembayaran Faedah PERKESO Melalui Akaun Bank Penerima",
            { name: "Akuan Balu Beragama Islam - FOT / Pencen Penakat (Lampiran A)", optional: true, note: "Bagi waris Islam" }
        ],
        documents: [
            { label: "Salinan Kad Pengenalan OB" },
            { label: "Salinan sijil kematian atau permit kubur" },
            { label: "Resit asal perbelanjaan pengurusan mayat", note: "Untuk tuntutan FPM; maksimum RM3,000." },
            { label: "Salinan sijil nikah atau daftar perkahwinan" },
            { label: "Salinan Kad Pengenalan balu/duda" },
            { label: "Salinan sijil lahir atau Kad Pengenalan anak" },
            { label: "Bukti pertalian ibu bapa, adik-beradik atau datuk/nenek", note: "Jika tiada balu/duda atau anak." },
            { label: "Laporan polis atau laporan kemalangan", note: "Jika berkaitan." },
            { label: "Penyata atau buku akaun bank pemohon" }
        ],
        steps: [
            "Laporkan kematian kepada majikan dan PERKESO.",
            "Isi Borang 34 (Butiran Kematian).",
            "Sediakan sijil kematian, resit pengebumian dan bukti pertalian.",
            "Hantar ke pejabat PERKESO.",
            "Tuntutan FOT dan Faedah Pengurusan Mayat diproses bersama."
        ],
        notes: [
            "FPM: bayaran maksimum RM3,000 atau jumlah resit sebenar, mana yang lebih rendah.",
            "FOT: 90% gaji harian purata, minimum RM30 dan maksimum RM178.50 sehari.",
            "Bahagian balu/duda 3/5 dan anak 2/5; jika tiada, ibu bapa 4/10, adik-beradik 3/10, datuk/nenek 4/10."
        ],
        source: {
            label: "Senarai Semak Borang 34",
            url: "https://www.perkeso.gov.my/images/borang/2024/091224-SS-DokumenBorang34.pdf"
        }
    },
    {
        id: "bgb",
        title: "Bayaran Ganti Belanja",
        subtitle: "Tuntutan balik kos rawatan perubatan",
        icon: "🧾",
        scheme: "Akta 4",
        tag: "Bayaran Ganti Belanja",
        desc: "Tuntutan balik kos rawatan perubatan yang diperoleh di klinik atau hospital bukan panel PERKESO.",
        eligibility: [
            "Rawatan diperoleh di klinik atau hospital bukan panel PERKESO.",
            "Resit dan bil asal dikemukakan.",
            "Kadar bayaran tertakluk kepada peraturan PERKESO atau Akta Fees 1951."
        ],
        forms: [
            "Senarai Semak Bayaran Ganti Belanja",
            "Tuntutan Bayaran Ganti Belanja Rawatan Perubatan PKS(P)24",
            "Tuntutan Bayaran Ganti Belanja Laporan Perubatan PKS(P)24A",
            "Tuntutan Bayaran Ganti Belanja Am PKS(P)26"
        ],
        documents: [
            { label: "Salinan Kad Pengenalan (depan & belakang)" },
            { label: "Bil asal rawatan perubatan" },
            { label: "Resit asal bayaran" },
            { label: "Salinan kad rawatan atau surat rujukan", note: "Untuk rawatan susulan pesakit luar." },
            { label: "Laporan perubatan asal atau salinan disahkan", note: "Untuk tuntutan PKS(P)24A." },
            { label: "Resit asal pembelian alat perubatan + surat pengesyoran doktor", note: "Untuk tuntutan am alatan pemulihan." },
            { label: "Resit asal tiket perjalanan atau penginapan", note: "Untuk tuntutan am perjalanan." }
        ],
        steps: [
            "Dapatkan rawatan di klinik atau hospital bukan panel.",
            "Simpan semua bil dan resit asal.",
            "Pilih borang PKS(P)24, 24A atau 26 mengikut jenis tuntutan.",
            "Lampirkan dokumen sokongan.",
            "Hantar ke pejabat PERKESO."
        ],
        notes: [
            "Resit asal wajib; salinan mungkin tidak diterima.",
            "Tuntutan berasingan mengikut jenis: rawatan, laporan perubatan, atau am (alatan/perjalanan).",
            "Bawa dokumen asal semasa di kaunter untuk pengesahan."
        ],
        source: {
            label: "Senarai Semak Bayaran Ganti Belanja",
            url: "https://www.perkeso.gov.my/images/borang2017/Borang_Faedah/bayaran_ganti_belanja/SenaraiSemak_bgb.pdf"
        }
    },
    {
        id: "sip",
        title: "Kehilangan Pekerjaan (SIP)",
        subtitle: "Elaun Mencari Pekerjaan (EMP)",
        icon: "💼",
        scheme: "Akta 800 (SIP)",
        tag: "Kehilangan Pekerjaan",
        desc: "Elaun mencari pekerjaan, latihan dan bantuan pekerjaan semula untuk pekerja yang kehilangan pekerjaan di bawah Akta Sistem Insurans Pekerjaan dan Perkhidmatan Pekerjaan 2017 [Akta 800].",
        eligibility: [
            "Mohon dalam 60 hari dari tarikh kehilangan pekerjaan.",
            "Mempunyai caruman SIP yang mencukupi.",
            "Kehilangan pekerjaan termasuk pemberhentian, VSS/MSS, penutupan tempat kerja, bankrap, pembuangan konstruktif, atau peletakan jawatan atas sebab tertentu."
        ],
        forms: [
            "Borang SIPF 1 - Senarai Semak dan Permohonan Faedah SIP"
        ],
        documents: [
            { label: "Salinan Kad Pengenalan (depan & belakang)" },
            { label: "Surat pemberhentian daripada majikan", note: "Jika tiada, buat pengisytiharan Lampiran 1/2/3." },
            { label: "Slip gaji 6 bulan sebelum kehilangan pekerjaan" },
            { label: "Salinan akaun bank" },
            { label: "Dokumen sokongan mengikut jenis kehilangan", note: "Surat JTK/JPP, kontrak perkhidmatan, rekod penggajian, laporan polis, dokumen VSS/MSS, surat peletakan jawatan." },
            { label: "Surat tawaran kerja baharu + pengesahan majikan", note: "Untuk Elaun Bantuan Mobiliti (EBM) RM1,000 sekaligus jika lokasi pekerjaan baharu melebihi 100 km dari tempat tinggal." }
        ],
        steps: [
            "Daftar akaun MYFutureJobs.",
            "Isi Borang SIPF 1 dalam 60 hari.",
            "Sediakan dokumen dan pengisytiharan jika dokumen tiada.",
            "Hantar secara online atau ke pejabat PERKESO.",
            "Hadir sesi bersama Pegawai Perkhidmatan Pekerjaan (ESO).",
            "Terima bayaran 3 hingga 6 bulan jika layak."
        ],
        notes: [
            "EMP dibayar 3 hingga 6 bulan mengikut syarat caruman.",
            "Penambahbaikan faedah pindaan Akta 800: EBSA ditingkatkan kepada 50% daripada baki EMP yang belum dibayar; Elaun Latihan (EL) ditingkatkan kepada RM30 sehari; had maksimum Fi Latihan (FL) ditingkatkan daripada RM4,000 kepada RM7,000; dan faedah baharu Elaun Bantuan Mobiliti (EBM) RM1,000 dibayar sekaligus bagi pekerjaan melebihi 100 km dari tempat tinggal.",
            "Satu permohonan bagi satu kehilangan pekerjaan dengan majikan yang sama."
        ],
        source: {
            label: "Senarai Semak Borang SIPF 1",
            url: "https://www.perkeso.gov.my/images/borang2017/Borang_SIP/090824%20-%20Borang_SIPF1-Borang%20Permohonan%20Faedah%20SIP.pdf"
        }
    },
    {
        id: "skssr",
        title: "Suri Rumah (SKSSR)",
        subtitle: "Tuntutan faedah suri rumah",
        icon: "🏠",
        scheme: "SKSSR",
        tag: "Suri Rumah",
        desc: "Tuntutan faedah Skim Keselamatan Sosial Suri Rumah untuk bencana domestik, keuzuran atau kematian.",
        eligibility: [
            "Suri rumah berdaftar di bawah SKSSR dan caruman aktif.",
            "Bencana domestik, keuzuran kritikal, atau kematian.",
            "Memenuhi syarat umur dan caruman di bawah skim SKSSR."
        ],
        forms: [
            "Borang SR 6 - Tuntutan Faedah SKSSR",
            "Senarai Semak Borang SR 6"
        ],
        documents: [
            { label: "Salinan Kad Pengenalan Suri Rumah Berinsurans (SRB)" },
            { label: "Perakuan perubatan / bil rawatan / cuti sakit", note: "Untuk bencana domestik." },
            { label: "Laporan polis asal atau salinan disahkan", note: "Kemalangan dalam perjalanan." },
            { label: "Laporan perubatan keuzuran kritikal + pengesahan majikan", note: "Jika SRB masih bekerja." },
            { label: "Sijil kematian atau permit kubur" },
            { label: "Resit perbelanjaan pengurusan mayat" },
            { label: "Bukti pertalian (sijil nikah, IC, sijil lahir)" },
            { label: "Penyata atau buku akaun bank" }
        ],
        steps: [
            "Dapatkan rawatan dan dokumen sokongan.",
            "Isi Borang SR 6.",
            "Sediakan dokumen mengikut jenis tuntutan.",
            "Hantar ke pejabat PERKESO atau Portal Suri.",
            "Pantau status dan tambah dokumen jika dikueri."
        ],
        notes: [
            "Borang SR 6 digunakan untuk bencana domestik, keuzuran dan kematian.",
            "Pastikan caruman SKSSR aktif sebelum membuat tuntutan.",
            "Bawa dokumen asal semasa di kaunter."
        ],
        source: {
            label: "Senarai Semak Borang SR 6",
            url: "https://www.perkeso.gov.my/images/borang/2024/091224_-SS_BORANG_SR6-NotisDanTuntutanFaedahSuriRumah.pdf"
        }
    },
    {
        id: "sps",
        title: "Pekerjaan Sendiri (SPS)",
        subtitle: "Tuntutan faedah pekerjaan sendiri",
        icon: "🧑‍🔧",
        scheme: "SPS",
        tag: "Pekerjaan Sendiri",
        desc: "Tuntutan faedah untuk orang berinsurans bekerja sendiri yang mengalami bencana pekerjaan, penyakit pekerjaan atau kematian.",
        eligibility: [
            "Berdaftar di bawah Skim Keselamatan Sosial Pekerjaan Sendiri (SPS).",
            "Caruman aktif dan mencukupi.",
            "Bencana pekerjaan, penyakit pekerjaan, atau kematian."
        ],
        forms: [
            "Borang Tuntutan Faedah SPS / Borang PS 2",
            "Senarai Semak Dokumen Tuntutan Faedah Skim Pekerjaan Sendiri"
        ],
        documents: [
            { label: "Salinan Kad Pengenalan OBBS" },
            { label: "Perakuan perubatan atau perakuan cuti sakit" },
            { label: "Laporan polis asal atau salinan disahkan", note: "Kemalangan dalam perjalanan." },
            { label: "Laporan perubatan atau laporan khas", note: "Untuk penyakit pekerjaan." },
            { label: "Sijil kematian atau permit kubur" },
            { label: "Resit perbelanjaan pengurusan mayat" },
            { label: "Bukti pertalian" },
            { label: "Penyata atau buku akaun bank" }
        ],
        steps: [
            "Dapatkan rawatan dan dokumen sokongan.",
            "Isi Borang PS 2.",
            "Sediakan dokumen mengikut jenis tuntutan.",
            "Hantar ke pejabat PERKESO terdekat.",
            "Pantau status permohonan."
        ],
        notes: [
            "Tuntutan SPS dihantar ke pejabat PERKESO terdekat.",
            "Pastikan caruman SPS aktif sebelum membuat tuntutan.",
            "Bawa dokumen asal semasa di kaunter."
        ],
        source: {
            label: "Senarai Semak Borang PS 2",
            url: "https://www.perkeso.gov.my/images/borang/2024/091224_-SS-BORANG_PS2-NotisDanTuntutanFaedahPekerjaanSendiri.pdf"
        }
    },
    {
        id: "pekerja-asing",
        title: "Pekerja Asing",
        subtitle: "Tuntutan faedah 34-PA",
        icon: "🌏",
        scheme: "Akta 4",
        tag: "Pekerja Asing",
        desc: "Tuntutan faedah untuk pekerja asing yang dilindungi di bawah Akta 4.",
        eligibility: [
            "Pekerja asing dengan pasport dan pas kerja yang sah.",
            "Kemalangan, penyakit khidmat, keilatan atau kematian.",
            "Majikan berdaftar dan caruman dibuat."
        ],
        forms: [
            "Borang 34-PA - Butiran Notis dan Tuntutan Faedah Pekerja Asing",
            "Senarai Semak Borang 34-PA"
        ],
        documents: [
            { label: "Salinan pasport OBPA" },
            { label: "Salinan pas kerja (PLKS / pas penggajian / pas khas)" },
            { label: "Perakuan perubatan atau perakuan cuti sakit" },
            { label: "Laporan polis asal atau salinan disahkan", note: "Kemalangan dalam perjalanan." },
            { label: "Laporan perubatan atau laporan khas" },
            { label: "Sijil kematian atau permit kubur" },
            { label: "Resit perbelanjaan pengurusan mayat" },
            { label: "Bukti pertalian (sijil nikah, IC negara asal, sijil lahir)" },
            { label: "Bukti akaun bank", note: "Buku akaun/penyata; surat pengesahan bank luar Malaysia; profil eWallet." }
        ],
        steps: [
            "Dapatkan rawatan dan dokumen sokongan.",
            "Isi Borang 34-PA.",
            "Sediakan pasport, pas kerja dan dokumen pertalian.",
            "Hantar ke pejabat PERKESO.",
            "Pantau status dan tambah dokumen jika dikueri."
        ],
        notes: [
            "Borang 34-PA berasingan daripada Borang 34.",
            "Dokumen dari negara asal perlu disahkan atau diterjemah jika perlu.",
            "Bawa dokumen asal semasa di kaunter."
        ],
        source: {
            label: "Senarai Semak Borang 34-PA",
            url: "https://www.perkeso.gov.my/images/borang/pekerja_asing/bm/borang/100725-SENARAI_SEMAK_CHECKLIST_BORANG_34-PA_BILINGUAL_1.pdf"
        }
    },
    {
        id: "bayaran-balik",
        title: "Bayaran Balik Caruman",
        subtitle: "Permohonan bayaran balik caruman & FCLB (Akta 4 & Akta 800)",
        icon: "💳",
        scheme: "Akta 4 & Akta 800",
        tag: "Caruman & FCLB",
        desc: "Untuk majikan memohon bayaran balik caruman atau FCLB yang tersalah bayar di bawah Akta 4 (PERKESO) dan Akta 800 (SIP) dalam tempoh 2 tahun dari tarikh bayaran.",
        eligibility: [
            "Permohonan dibuat dalam tempoh 2 tahun dari tarikh caruman dibayar (Peraturan 44, Peraturan-Peraturan (Am) Keselamatan Sosial Pekerja 1971 bagi Akta 4; Peraturan 19, Peraturan-Peraturan SIP (Pendaftaran dan Caruman) 2017 bagi Akta 800).",
            "Bayaran berganda (double payment): majikan membayar caruman lebih daripada sekali bagi bulan caruman yang sama.",
            "Terlebih bayar (overpayment): kesilapan pengiraan gaji atau kategori caruman (contohnya membayar Jenis Pertama bagi pekerja berumur 60 tahun ke atas yang sepatutnya Jenis Kedua di bawah Akta 4).",
            "Caruman bagi pekerja yang telah berhenti kerja: bayaran diteruskan selepas pekerja meletak jawatan atau ditamatkan perkhidmatan.",
            "Individu tidak layak atau dikecualikan: pemilik tunggal, rakan kongsi, pasangan pemilik tunggal; khusus Akta 800 (SIP) — pekerja berumur 60 tahun ke atas, pekerja 57 tahun ke atas tanpa caruman terdahulu sebelum umur 57 tahun, serta pekerja asing.",
            "Kesilapan Kod Majikan atau tersalah bayar FCLB (Faedah Caruman Lewat Bayar) yang tidak terpakai atau tidak sah."
        ],
        forms: [
            { name: "Borang PKS(K)50 - Permohonan Bayaran Balik Caruman / FCLB / Kompaun", note: "Untuk Akta 4 (PERKESO)" },
            { name: "Borang PKS(K)50A - Jadual Butir-Butir Caruman Yang Tersalah Bayar", note: "Untuk Akta 4 (PERKESO)" },
            { name: "Senarai Semak Bayaran Balik Caruman/FCLB/Kompaun", note: "Rujukan Akta 4" },
            { name: "Borang PKS(K)50 SIP - Permohonan Bayaran Balik", note: "Untuk Akta 800 (SIP)" },
            { name: "Borang PKS(K)50A SIP - Jadual Butir-Butir Caruman Yang Tersalah Bayar", note: "Untuk Akta 800 (SIP)" },
            { name: "Senarai Semak Permohonan Bayaran Balik SIP", note: "Rujukan Akta 800 (SIP)" },
            { name: "Borang Pengesahan Business Registration Number BRN", optional: true, note: "Pengesahan BRN untuk pengkreditan EFT" }
        ],
        documents: [
            { label: "Borang PKS(K)50 & PKS(K)50A (Akta 4) dan/atau Borang PKS(K)50 SIP & PKS(K)50A SIP (Akta 800)", note: "Wajib — lengkap diisi & ditandatangani majikan, atau cetakan permohonan Portal ASSIST." },
            { label: "Surat rasmi permohonan daripada majikan", note: "Wajib — menyatakan alasan permohonan bayaran balik dengan jelas." },
            { label: "Salinan resit bayaran / bukti pembayaran", note: "Wajib — resit bank, slip FPX atau resit rasmi PERKESO bagi bulan dipohon." },
            { label: "Salinan Jadual Caruman / Borang 8A", note: "Wajib — atau Contribution Schedule daripada Portal ASSIST bagi bulan terlibat." },
            { label: "Salinan penyata bank majikan (muka hadapan)", note: "Wajib — memaparkan nama syarikat, nama bank dan nombor akaun aktif bagi pengkreditan EFT." },
            { label: "Surat peletakan jawatan / penamatan perkhidmatan & rekod kemaskini tarikh berhenti ASSIST", note: "Khusus kes pekerja yang telah berhenti kerja." },
            { label: "Salinan slip gaji (payslip) & daftar gaji (payroll)", note: "Khusus kes terlebih bayar / kesilapan gaji bagi bulan berkaitan." },
            { label: "Kedua-dua salinan resit pembayaran", note: "Khusus kes bayaran berganda bagi membuktikan bayaran dibuat dua kali pada bulan sama." },
            { label: "Salinan Kad Pengenalan atau pasport / permit kerja pekerja", note: "Khusus kes pekerja tidak layak / had umur / pekerja asing." },
            { label: "Salinan pendaftaran perniagaan/syarikat (SSM)", note: "Khusus kes pemilik tunggal / rakan kongsi — Borang A/B/D atau Seksyen 17/58." }
        ],
        steps: [
            "Sahkan caruman yang tersalah bayar masih dalam tempoh 2 tahun dari tarikh bayaran.",
            "Kemaskini rekod berkaitan di Portal ASSIST terlebih dahulu (contohnya tarikh berhenti kerja pekerja jika berkaitan).",
            "Lengkapkan Borang PKS(K)50 & PKS(K)50A (Akta 4) dan/atau Borang PKS(K)50 SIP & PKS(K)50A SIP (Akta 800) bersama surat rasmi permohonan majikan.",
            "Sediakan semua dokumen wajib dan dokumen sokongan khusus mengikut jenis kesilapan serta salinan penyata bank majikan untuk EFT.",
            "Hantar permohonan melalui Portal ASSIST atau serah di kaunter Pejabat PERKESO berdekatan.",
            "PERKESO akan membuat semakan dalaman (status majikan, tunggakan caruman/FCLB untuk pelarasan offset, dan rekod tuntutan faedah pekerja) sebelum kelulusan."
        ],
        notes: [
            "Syarat pelarasan (offset): sekiranya majikan mempunyai tunggakan caruman atau tunggakan FCLB, amaun bayaran balik akan dilaraskan terlebih dahulu untuk melangsaikan tunggakan tersebut.",
            "Bayaran balik tidak dibenarkan (atau akan ditolak jumlahnya) jika pekerja terlibat telah menerima sebarang bayaran faedah daripada caruman tersebut.",
            "Semakan dalaman PERKESO merangkumi pengesahan status majikan (Aktif / Dorman), kemaskini caruman semasa, semakan tunggakan caruman/FCLB dan rekod tuntutan faedah pekerja.",
            "Nota borang Akta 800 (SIP): borang rasmi bayaran balik caruman ialah Borang PKS(K)50 SIP & PKS(K)50A SIP (Borang SIP 3 adalah untuk Pemberhentian Sebagai Majikan)."
        ],
        source: {
            label: "Senarai Semak Bayaran Balik Caruman/FCLB/Kompaun (Akta 4)",
            url: "https://www.perkeso.gov.my/images/borang2017/Borang_Pendaftaran_Caruman/permohonan_bbc/210620_-_Senarai_Semak_Dokumen_Permohonan_Bayaran_Balik_Caruman_FCLB_Kompaun.pdf"
        }
    },
    {
        id: "pelaporan-kekosongan",
        title: "Pelaporan Kekosongan Jawatan",
        subtitle: "Kewajipan majikan di MYFutureJobs (Seksyen 45F Akta 800)",
        icon: "📢",
        scheme: "Akta 800",
        tag: "Majikan & MYFutureJobs",
        desc: "Panduan pematuhan kewajipan majikan melaporkan kekosongan jawatan atau jawatan baharu di portal MYFutureJobs di bawah Seksyen 45F Akta Sistem Insurans Pekerjaan dan Perkhidmatan Pekerjaan 2017 [Akta 800], berkuat kuasa mulai 2 Januari 2027.",
        eligibility: [
            "Kriteria 1 (Saiz majikan): Sektor pembuatan 75 pekerja atau lebih; sektor bukan pembuatan 30 pekerja atau lebih (merangkumi semua pekerja berkontrak perkhidmatan termasuk pekerja tempatan, pekerja asing & pekerja kontrak; rujuk MSIC di msic.stats.gov.my).",
            "Kriteria 2 (Kumpulan MASCO & jenis pekerjaan): Kumpulan MASCO 1 hingga 4 (Pengurus, Profesional, Juruteknik & Profesional Bersekutu, Pekerja Sokongan Perkeranian), atau Kumpulan 5 hingga 9 yang mensyaratkan kelayakan Diploma/Ijazah Sarjana Muda/Sarjana/PhD/DLKM Tahap 5/DKM Tahap 4/SKM Tahap 3 atau setaraf; bagi jawatan tetap atau kontrak melebihi 90 hari.",
            "Pengambilan pekerja asing & pegawai dagang: Tiada pengecualian — semua kekosongan jawatan bagi pengambilan pekerja asing wajib dilaporkan di MYFutureJobs tanpa mengira saiz majikan atau kategori jawatan (di Sarawak, boleh dilaporkan melalui MYFutureJobs atau JobsSarawak).",
            "Dikecualikan: Majikan sektor awam & badan berkanun (GLIC & GLC tetap tertakluk jika memenuhi kriteria), pekerjaan domestik di isi rumah persendirian, kontrak tidak melebihi 3 bulan, latihan industri, perantisan, program latihan graduan, kenaikan pangkat, pertukaran dalaman, penyerapan pekerja kontrak ke tetap (jurang tidak melebihi 30 hari) serta peminjaman pekerja (secondment) sedia ada."
        ],
        forms: [
            { name: "Soalan Lazim (FAQ) Seksyen 45F Akta 800 - Kewajipan Pelaporan Kekosongan Jawatan", note: "Rujukan rasmi 45 soalan lazim (PERKESO / MYFutureJobs)" }
        ],
        documents: [
            { label: "Nombor pendaftaran syarikat (SSM) atau kod majikan PERKESO", note: "Diperlukan bagi pendaftaran akaun majikan MYFutureJobs; syarikat induk, anak syarikat atau cawangan dengan kod majikan berbeza wajib mendaftar akaun berasingan." },
            { label: "Maklumat sektor perniagaan & jumlah pekerja semasa (MSIC)", note: "Tentukan sektor pembuatan atau bukan pembuatan di msic.stats.gov.my berdasarkan aktiviti ekonomi utama syarikat." },
            { label: "Pengelasan kumpulan pekerjaan (MASCO) & syarat kelayakan jawatan", note: "Semak kumpulan MASCO bagi setiap jawatan di emasco.mohr.gov.my." },
            { label: "Butiran kekosongan jawatan & deskripsi tugas (Job Description) lengkap", note: "Merangkumi nama jawatan, bilangan kekosongan (sehingga 999 bagi lokasi kerja yang sama), tarikh tutup permohonan, lokasi kerja dan kriteria kelayakan." },
            { label: "Maklumat pengisian jawatan selepas pengambilan pekerja dibuat", note: "Status pengisian jawatan (Ya/Tidak), bilangan kekosongan yang telah diisi, dan sumber pengambilan pekerja." },
            { label: "Pemakluman e-mel bagi pengambilan sulit (confidential recruitment)", note: "Jika berkaitan — e-mel ke myfuturejobs@perkeso.gov.my dengan tajuk #confidentialrecruitment sebelum pelantikan dibuat." }
        ],
        steps: [
            "Semak sama ada syarikat dan jawatan memenuhi kriteria wajib lapor (saiz majikan, kumpulan MASCO, tempoh kontrak melebihi 90 hari, atau pengambilan pekerja asing).",
            "Daftar atau log masuk akaun majikan di portal MYFutureJobs (myfuturejobs.gov.my) secara percuma.",
            "Iklankan kekosongan jawatan sekurang-kurangnya 14 hari bekerja sebelum pengambilan dibuat; terbitkan iklan berasingan bagi setiap lokasi kerja berbeza (pekerja jarak jauh nyatakan lokasi pejabat utama/ibu pejabat).",
            "Bagi pengambilan sulit (confidential recruitment), maklumkan PERKESO melalui e-mel ke myfuturejobs@perkeso.gov.my dengan tajuk #confidentialrecruitment sebelum pelantikan dibuat.",
            "Setiap iklan aktif sehingga maksimum 30 hari — jika pengambilan masih berterusan, aktifkan semula iklan atau guna fungsi 'Duplicate/Salin Iklan'; jika dibatalkan, tukar status kepada 'Ditutup' (Closed).",
            "Kemas kini status pengisian jawatan (status, bilangan diisi dan sumber pengambilan) di MYFutureJobs sekurang-kurangnya 7 hari bekerja selepas tarikh jawatan diisi."
        ],
        notes: [
            "Berkuat kuasa mulai 2 Januari 2027; garis panduan pelaksanaan, peraturan dan dokumen rasmi berkaitan diterbitkan di perkeso.gov.my mulai Disember 2026.",
            "Proses pelaporan dan padanan pekerjaan di MYFutureJobs adalah percuma; majikan masih bebas mengiklan di platform lain serta bebas memilih calon daripada mana-mana saluran pengambilan.",
            "Tiada pengecualian bagi pengambilan segera atau keperluan kritikal — majikan tetap perlu melaporkan kekosongan di MYFutureJobs sebelum pengambilan dibuat walaupun kurang daripada 14 hari bekerja.",
            "Pengaturan EOR/PEO: Pihak yang menandatangani kontrak pekerjaan (EOR atau syarikat klien) bertanggungjawab melaporkan kekosongan; EOR/PEO atau agensi pekerjaan boleh mengiklan bagi pihak majikan dengan persetujuan, tetapi tanggungjawab pematuhan kekal pada majikan sah.",
            "Penguatkuasaan: Kegagalan melaporkan kekosongan jawatan merupakan kesalahan di bawah Seksyen 45F(4) Akta 800 (hukuman denda) dan boleh dikompaun di bawah Seksyen 77(1) Akta 800 dengan amaun tidak melebihi 50% daripada denda maksimum.",
            "Bantuan & pertanyaan: Talian Khidmat Pelanggan PERKESO 1-300-22-8000 atau e-mel myfuturejobs@perkeso.gov.my."
        ],
        source: {
            label: "Portal Rasmi MYFutureJobs (Seksyen 45F Akta 800)",
            url: "https://myfuturejobs.gov.my"
        }
    }
];

/* Indeks borang: nama borang → data borang + kategori.
   Digunakan oleh senarai semak supaya URL borang hanya disimpan sekali. */
const FORM_INDEX = new Map();
CATEGORIES.forEach(cat => {
    cat.forms.forEach(form => {
        if (!FORM_INDEX.has(form.name)) {
            FORM_INDEX.set(form.name, { ...form, categoryTitle: cat.title });
        }
    });
});

/* ============================================================
   PEMETAAN LENCANA
   ============================================================ */
const BADGE_MAP = {
    pdf:       { label: "PDF",           cls: "badge-pdf" },
    checklist: { label: "Senarai Semak", cls: "badge-checklist" },
    guide:     { label: "Panduan",       cls: "badge-guide" },
    ref:       { label: "Rujukan",       cls: "badge-ref" }
};

/* ============================================================
   ELEMEN DOM
   ============================================================ */
const formsRoot      = document.getElementById('formsRoot');
const searchInput    = document.getElementById('searchInput');
const clearBtn       = document.getElementById('clearSearch');
const searchHint     = document.getElementById('searchHint');
const statForms      = document.getElementById('statForms');
const statCats       = document.getElementById('statCats');
const chipsBox       = document.getElementById('filterChips');
const chipsViewport  = document.querySelector('.filter-chips-viewport');
const chipScrollPrev = document.getElementById('chipScrollPrev');
const chipScrollNext = document.getElementById('chipScrollNext');
const catNav         = document.getElementById('catNav');
const catNavCount    = document.getElementById('catNavCount');
const backToTop      = document.getElementById('backToTop');
const mobileNavToggle= document.getElementById('mobileNavToggle');
const mobileNav      = document.getElementById('mobileNav');
const toast          = document.getElementById('toast');
const checklistRoot  = document.getElementById('checklistRoot');

let activeFilter = 'all';
let activeQuery  = '';
let activeSection = null;
let chipDragState = null;
let suppressChipClick = false;

/* Kira jumlah */
const totalForms = CATEGORIES.reduce((s, c) => s + c.forms.length, 0);
statForms.textContent = totalForms;
statCats.textContent  = CATEGORIES.length;
catNavCount.textContent = CATEGORIES.length;

/* ============================================================
   UTILITI
   ============================================================ */
function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
}

function highlight(text, query) {
    const safe = escapeHtml(text);
    const q = query.trim();
    if (!q) return safe;
    try {
        const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
        return safe.replace(re, '<mark>$1</mark>');
    } catch {
        return safe;
    }
}

function getShortName(category) {
    if (category.shortTitle) return category.shortTitle;
    let short = category.title
        .replace("Skim Keselamatan Sosial ", "")
        .replace("Sistem Insurans Pekerjaan ", "")
        .replace(/\s*\([^)]*\)/g, '')
        .trim();
    if (short.includes('/')) short = short.split('/')[0].trim();
    return short;
}

/* ============================================================
   TOAST NOTIFIKASI
   ============================================================ */
let toastTimer = null;
function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

/* ============================================================
   JANA NAVIGASI
   ============================================================ */
function buildChips() {
    let html = `<button class="chip active" data-filter="all" role="tab" aria-selected="true">Semua Kategori</button>`;
    CATEGORIES.forEach(c => {
        html += `<button class="chip" data-filter="${c.id}" role="tab" aria-selected="false" title="${escapeHtml(c.title)}">${escapeHtml(c.shortTitle)}</button>`;
    });
    chipsBox.innerHTML = html;
}

function buildCatNav() {
    let html = '';
    CATEGORIES.forEach((c, i) => {
        html += `<a href="#cat-${c.id}" data-cat="${c.id}" data-num="${i + 1}" title="${escapeHtml(c.title)}"><span class="cat-nav-text">${escapeHtml(c.shortTitle)}</span></a>`;
    });
    catNav.innerHTML = html;
}

function centerChip(chip) {
    if (!chip) return;
    const boxRect = chipsBox.getBoundingClientRect();
    const chipRect = chip.getBoundingClientRect();
    const fullyVisible = chipRect.left >= boxRect.left && chipRect.right <= boxRect.right;
    if (!fullyVisible) {
        chip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        return;
    }
    const delta = (chipRect.left + chipRect.width / 2) - (boxRect.left + boxRect.width / 2);
    if (Math.abs(delta) > 1) {
        chipsBox.scrollBy({ left: delta, behavior: 'smooth' });
    }
}

function updateChipScrollControls() {
    if (!chipsViewport || !chipScrollPrev || !chipScrollNext) return;
    const maxScrollLeft = Math.max(0, chipsBox.scrollWidth - chipsBox.clientWidth);
    const canScrollLeft = chipsBox.scrollLeft > 1;
    const canScrollRight = chipsBox.scrollLeft < maxScrollLeft - 1;

    chipsViewport.classList.toggle('can-scroll-left', canScrollLeft);
    chipsViewport.classList.toggle('can-scroll-right', canScrollRight);
    chipScrollPrev.classList.toggle('is-visible', canScrollLeft);
    chipScrollNext.classList.toggle('is-visible', canScrollRight);
    chipScrollPrev.disabled = !canScrollLeft;
    chipScrollNext.disabled = !canScrollRight;
}

function setChipsScrollLeft(left) {
    chipsBox.style.scrollBehavior = 'auto';
    chipsBox.scrollLeft = left;
    chipsBox.style.scrollBehavior = '';
}

function initChipScroller() {
    if (!chipsBox || !chipsViewport || !chipScrollPrev || !chipScrollNext) return;

    updateChipScrollControls();
    chipsBox.addEventListener('scroll', updateChipScrollControls, { passive: true });
    window.addEventListener('resize', updateChipScrollControls, { passive: true });
    window.addEventListener('load', updateChipScrollControls, { passive: true });
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(updateChipScrollControls);
    }

    chipScrollPrev.addEventListener('click', () => {
        chipsBox.scrollBy({ left: -chipsBox.clientWidth * 0.8, behavior: 'smooth' });
    });
    chipScrollNext.addEventListener('click', () => {
        chipsBox.scrollBy({ left: chipsBox.clientWidth * 0.8, behavior: 'smooth' });
    });

    chipsViewport.addEventListener('wheel', e => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        const maxScrollLeft = Math.max(0, chipsBox.scrollWidth - chipsBox.clientWidth);
        if (maxScrollLeft <= 0) return;

        let delta = e.deltaY;
        if (e.deltaMode === 1) delta *= 16;
        else if (e.deltaMode === 2) delta *= chipsBox.clientWidth;

        const current = chipsBox.scrollLeft;
        const next = Math.max(0, Math.min(maxScrollLeft, current + delta));
        if (next === current) return;

        e.preventDefault();
        setChipsScrollLeft(next);
    }, { passive: false });

    chipsBox.addEventListener('pointerdown', e => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        chipDragState = {
            pointerId: e.pointerId,
            startX: e.clientX,
            startScrollLeft: chipsBox.scrollLeft,
            moved: false
        };
    });

    window.addEventListener('pointermove', e => {
        if (!chipDragState || e.pointerId !== chipDragState.pointerId) return;
        const dx = e.clientX - chipDragState.startX;
        if (!chipDragState.moved && Math.abs(dx) > 4) {
            chipDragState.moved = true;
            chipsBox.classList.add('is-dragging');
            try { chipsBox.setPointerCapture(e.pointerId); } catch (_) {}
        }
        if (!chipDragState.moved) return;
        e.preventDefault();
        chipsBox.scrollLeft = chipDragState.startScrollLeft - dx;
    });

    const endChipDrag = e => {
        if (!chipDragState || e.pointerId !== chipDragState.pointerId) return;
        if (chipDragState.moved) {
            suppressChipClick = true;
            setTimeout(() => { suppressChipClick = false; }, 0);
        }
        chipsBox.classList.remove('is-dragging');
        chipDragState = null;
    };
    window.addEventListener('pointerup', endChipDrag);
    window.addEventListener('pointercancel', endChipDrag);

    chipsBox.addEventListener('keydown', e => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        const chips = Array.from(chipsBox.querySelectorAll('.chip'));
        const currentIndex = chips.indexOf(document.activeElement);
        if (currentIndex === -1) return;

        e.preventDefault();
        const direction = e.key === 'ArrowRight' ? 1 : -1;
        const nextIndex = (currentIndex + direction + chips.length) % chips.length;
        chips[nextIndex].focus();
        centerChip(chips[nextIndex]);
    });
}

/* ============================================================
   FUNGSI SALIN PAUTAN (pakai toast & Web Share API fallback)
   ============================================================ */
window.copyToClipboard = function(url, button) {
    const fallbackCopy = (text) => {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (_) {}
        document.body.removeChild(ta);
    };

    const onSuccess = () => {
        if (button) {
            const originalHtml = button.innerHTML;
            button.classList.add('copied');
            button.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span>Disalin!</span>`;
            setTimeout(() => {
                button.innerHTML = originalHtml;
                button.classList.remove('copied');
            }, 2000);
        }
        showToast('Pautan berjaya disalin');
    };

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(onSuccess).catch(() => {
            fallbackCopy(url);
            onSuccess();
        });
    } else {
        fallbackCopy(url);
        onSuccess();
    }
};

/* ============================================================
   RENDER BORANG
   ============================================================ */
function renderForms() {
    let html = '';
    let visibleCount = 0;
    const q = activeQuery.trim().toLowerCase();
    const normQ = q.replace(/[-\s\(\)]/g, '');

    CATEGORIES.forEach(cat => {
        if (activeFilter !== 'all' && activeFilter !== String(cat.id)) return;

        const matched = cat.forms.filter(f => {
            if (!q) return true;
            const normName = f.name.replace(/[-\s\(\)]/g, '').toLowerCase();
            const normSub  = (f.subcategory || '').replace(/[-\s\(\)]/g, '').toLowerCase();
            const normCat  = cat.title.replace(/[-\s\(\)]/g, '').toLowerCase();
            const normShort= cat.shortTitle.replace(/[-\s\(\)]/g, '').toLowerCase();
            return normName.includes(normQ) ||
                   normSub.includes(normQ)  ||
                   normCat.includes(normQ)  ||
                   normShort.includes(normQ);
        });

        if (matched.length === 0) return;
        visibleCount += matched.length;

        const cards = matched.map(f => {
            const b = BADGE_MAP[f.type] || BADGE_MAP.pdf;
            const isView = (f.type === 'guide' || f.type === 'ref');
            const btnLabel = isView ? 'Lihat' : 'Muat Turun';
            const btnIcon = isView
                ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>'
                : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>';

            const subcatHtml = f.subcategory
                ? `<span class="badge badge-subcat">${escapeHtml(f.subcategory)}</span>`
                : '';

            // Safe-escape URL untuk data-attribute (kutipan tunggal)
            const safeUrl = String(f.url).replace(/'/g, '&#39;');

            return `
            <article class="form-card">
                <div class="form-card-top">
                    <div class="badges-row">
                        <span class="badge ${b.cls}">${b.label}</span>
                        ${subcatHtml}
                    </div>
                    <h3 class="form-name">${highlight(f.name, activeQuery)}</h3>
                </div>
                <div class="form-card-actions">
                    <a href="${f.url}" class="form-btn btn-primary" target="_blank" rel="noopener noreferrer">
                        ${btnIcon}
                        <span>${btnLabel}</span>
                    </a>
                    <button type="button" class="form-btn btn-secondary" data-url="${safeUrl}" aria-label="Salin pautan ${escapeHtml(f.name)}">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                        <span>Salin Pautan</span>
                    </button>
                </div>
            </article>`;
        }).join('');

        html += `
        <section class="category" id="cat-${cat.id}" data-cat="${cat.id}">
            <div class="category-header">
                <span class="cat-icon" aria-hidden="true">${cat.icon}</span>
                <div>
                    <h2 class="category-title">${escapeHtml(cat.title)}</h2>
                    <p class="category-desc">${escapeHtml(cat.desc)}</p>
                </div>
                <span class="cat-count">${matched.length} borang</span>
            </div>
            <div class="form-grid">${cards}</div>
        </section>`;
    });

    if (visibleCount === 0) {
        html = `
        <div class="empty-state">
            <div class="empty-icon">🔍</div>
            <h3>Tiada borang dijumpai</h3>
            <p>Cuba kata kunci lain seperti <em>"34"</em>, <em>"SIP"</em>, <em>"dialisis"</em> atau <em>"rayuan"</em>.</p>
            <button type="button" class="btn-reset" id="resetAll">Kosongkan Carian</button>
        </div>`;
    }

    formsRoot.innerHTML = html;
    searchHint.textContent = (q || activeFilter !== 'all') ? `${visibleCount} borang dipaparkan` : '';

    const resetBtn = document.getElementById('resetAll');
    if (resetBtn) resetBtn.addEventListener('click', resetAll);

    // Event delegation untuk butang salin
    formsRoot.querySelectorAll('.btn-secondary[data-url]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const url = btn.getAttribute('data-url');
            window.copyToClipboard(url, btn);
        });
    });

    // Sync sidebar — hanya highlight kategori yang masih dipaparkan
    syncSidebarAfterFilter();
}

function syncSidebarAfterFilter() {
    const visibleCats = new Set();
    formsRoot.querySelectorAll('.category').forEach(c => {
        visibleCats.add(c.dataset.cat);
    });
    catNav.querySelectorAll('a').forEach(a => {
        const catId = a.dataset.cat;
        const isVisible = visibleCats.has(catId);
        a.style.opacity = isVisible ? '1' : '0.4';
        a.style.pointerEvents = isVisible ? 'auto' : 'none';
    });
}

function resetAll() {
    activeQuery = '';
    activeFilter = 'all';
    searchInput.value = '';
    clearBtn.classList.remove('show');
    document.querySelectorAll('.chip').forEach(c => {
        const on = c.dataset.filter === 'all';
        c.classList.toggle('active', on);
        c.setAttribute('aria-selected', on);
    });
    centerChip(document.querySelector('.chip[data-filter="all"]'));
    renderForms();
}

/* ============================================================
   SCROLL-SPY UNTUK SIDEBAR
   ============================================================ */
let scrollSpyTicking = false;
function setupScrollSpy() {
    const sections = () => formsRoot.querySelectorAll('.category');

    const update = () => {
        scrollSpyTicking = false;
        // Jangan aktifkan scrollspy jika tapisan kategori aktif
        if (activeFilter !== 'all') {
            clearActiveSidebar();
            return;
        }
        const viewportLine = window.innerHeight * 0.3;
        let currentSection = null;

        sections().forEach(sec => {
            const rect = sec.getBoundingClientRect();
            if (rect.top <= viewportLine && rect.bottom > viewportLine) {
                currentSection = sec.dataset.cat;
            }
        });

        if (currentSection && currentSection !== activeSection) {
            activeSection = currentSection;
            highlightSidebar(currentSection);
        }
    };

    window.addEventListener('scroll', () => {
        if (!scrollSpyTicking) {
            requestAnimationFrame(update);
            scrollSpyTicking = true;
        }
    }, { passive: true });
}

function highlightSidebar(catId) {
    catNav.querySelectorAll('a').forEach(a => {
        a.classList.toggle('active', a.dataset.cat === catId);
    });
}

function clearActiveSidebar() {
    catNav.querySelectorAll('a').forEach(a => a.classList.remove('active'));
    activeSection = null;
}

/* ============================================================
   SENARAI SEMAK — RENDER, PROGRESS & ROUTING
   ============================================================ */
const CHECKLIST_STORAGE_PREFIX = 'perkeso-semak-';

function getChecklistSaved(id) {
    try {
        const raw = localStorage.getItem(CHECKLIST_STORAGE_PREFIX + id);
        const arr = raw ? JSON.parse(raw) : [];
        return new Set(Array.isArray(arr) ? arr.filter(n => Number.isInteger(n)) : []);
    } catch {
        return new Set();
    }
}

function saveChecklistSaved(id, set) {
    try {
        localStorage.setItem(CHECKLIST_STORAGE_PREFIX + id, JSON.stringify([...set]));
    } catch {
        /* Storan tidak tersedia — kemajuan tidak disimpan. */
    }
}

function resolveChecklistForms(defs) {
    return defs.map(def => {
        const ref = typeof def === 'string' ? { name: def } : def;
        const form = FORM_INDEX.get(ref.name);
        if (!form) {
            console.warn('Borang senarai semak tidak dijumpai:', ref.name);
            return null;
        }
        return { ...form, optional: Boolean(ref.optional), note: ref.note || '' };
    }).filter(Boolean);
}

function getChecklistById(id) {
    return CHECKLISTS.find(item => item.id === id) || null;
}

function getActiveChecklistId() {
    const match = window.location.hash.match(/^#semakan\/([a-z0-9-]+)$/);
    return match ? match[1] : '';
}

function renderChecklistGrid() {
    const cards = CHECKLISTS.map(item => {
        const total = item.documents.length;
        const done = [...getChecklistSaved(item.id)].filter(i => i >= 0 && i < total).length;
        const progress = done > 0
            ? `<span class="checklist-card-progress">${done}/${total} dokumen siap</span>`
            : '';
        return `
        <a class="checklist-card" href="#semakan/${item.id}">
            <span class="checklist-card-icon" aria-hidden="true">${item.icon}</span>
            <span class="checklist-card-main">
                <span class="checklist-card-meta">${escapeHtml(item.scheme)} &middot; ${escapeHtml(item.tag)}</span>
                <span class="checklist-card-title">${escapeHtml(item.title)}</span>
                <span class="checklist-card-sub">${escapeHtml(item.subtitle)}</span>
                <span class="checklist-card-count">${item.forms.length} borang &middot; ${total} dokumen</span>
                ${progress}
            </span>
            <span class="checklist-card-arrow" aria-hidden="true">&rarr;</span>
        </a>`;
    }).join('');

    return `<div class="checklist-grid">${cards}</div>`;
}

function renderChecklistDetail(item) {
    const forms = resolveChecklistForms(item.forms);
    const total = item.documents.length;
    const saved = getChecklistSaved(item.id);
    const done = [...saved].filter(i => i >= 0 && i < total).length;
    const percent = total ? Math.round((done / total) * 100) : 0;

    const formsHtml = forms.map(form => {
        const b = BADGE_MAP[form.type] || BADGE_MAP.pdf;
        const isView = form.type === 'guide' || form.type === 'ref';
        const safeUrl = String(form.url).replace(/'/g, '&#39;');
        const meta = [form.categoryTitle, form.optional ? 'Jika perlu' : '', form.note || '']
            .filter(Boolean).join(' · ');

        return `
        <div class="checklist-form-row">
            <span class="badge ${b.cls}">${b.label}</span>
            <div class="checklist-form-info">
                <span class="checklist-form-name">${escapeHtml(form.name)}</span>
                <span class="checklist-form-cat">${escapeHtml(meta)}</span>
            </div>
            <div class="checklist-form-actions">
                <a class="checklist-mini-btn" href="${form.url}" target="_blank" rel="noopener noreferrer">${isView ? 'Lihat' : 'Muat Turun'}</a>
                <button type="button" class="checklist-mini-btn checklist-mini-btn-ghost" data-copy="${safeUrl}" aria-label="Salin pautan ${escapeHtml(form.name)}">Salin</button>
            </div>
        </div>`;
    }).join('');

    const docsHtml = item.documents.map((doc, i) => {
        const checked = saved.has(i);
        return `
        <label class="checklist-doc${checked ? ' is-done' : ''}">
            <input type="checkbox" class="checklist-doc-input" data-doc-index="${i}" ${checked ? 'checked' : ''}>
            <span class="checklist-doc-box" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </span>
            <span class="checklist-doc-text">
                <span class="checklist-doc-label">${escapeHtml(doc.label)}</span>
                ${doc.note ? `<small>${escapeHtml(doc.note)}</small>` : ''}
            </span>
        </label>`;
    }).join('');

    return `
    <article class="checklist-detail" data-checklist="${item.id}">
        <a class="checklist-back" href="#semakan">&larr; Kembali ke senarai semak</a>

        <header class="checklist-detail-head">
            <div class="checklist-detail-icon" aria-hidden="true">${item.icon}</div>
            <div class="checklist-detail-title">
                <div class="checklist-tags">
                    <span class="checklist-tag">${escapeHtml(item.scheme)}</span>
                    <span class="checklist-tag checklist-tag-soft">${escapeHtml(item.tag)}</span>
                </div>
                <h3>${escapeHtml(item.title)}</h3>
                <p class="checklist-subtitle">${escapeHtml(item.subtitle)}</p>
                <p class="checklist-desc">${escapeHtml(item.desc)}</p>
            </div>
        </header>

        <div class="checklist-progress">
            <div class="checklist-progress-text">
                <span>Persiapan dokumen</span>
                <strong data-progress-label>${done} / ${total} lengkap</strong>
            </div>
            <div class="checklist-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}" aria-label="Kemajuan persiapan dokumen">
                <div class="checklist-progress-bar" data-progress-bar style="width:${percent}%"></div>
            </div>
        </div>

        <div class="checklist-columns">
            <section class="checklist-block">
                <h4>Kelayakan ringkas</h4>
                <ul class="checklist-list">
                    ${item.eligibility.map(text => `<li>${escapeHtml(text)}</li>`).join('')}
                </ul>
            </section>
            <section class="checklist-block">
                <h4>Borang diperlukan <span class="checklist-block-count">${forms.length} borang</span></h4>
                <div class="checklist-forms">${formsHtml}</div>
            </section>
        </div>

        <section class="checklist-block checklist-block-wide">
            <h4>Dokumen sokongan <span class="checklist-block-count">${total} item</span></h4>
            <div class="checklist-docs">${docsHtml}</div>
        </section>

        <div class="checklist-columns">
            <section class="checklist-block">
                <h4>Langkah permohonan</h4>
                <ol class="checklist-steps">
                    ${item.steps.map(text => `<li>${escapeHtml(text)}</li>`).join('')}
                </ol>
            </section>
            <section class="checklist-block">
                <h4>Nota penting</h4>
                <ul class="checklist-notes">
                    ${item.notes.map(text => `<li>${escapeHtml(text)}</li>`).join('')}
                </ul>
            </section>
        </div>

        <footer class="checklist-footer">
            <div class="checklist-actions">
                <button type="button" class="checklist-btn checklist-btn-print" data-print>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
                    Cetak Senarai Semak
                </button>
                <button type="button" class="checklist-btn" data-reset>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>
                    Reset Tanda
                </button>
            </div>
            <a class="checklist-source" href="${item.source.url}" target="_blank" rel="noopener noreferrer">
                Sumber rasmi: ${escapeHtml(item.source.label)} &nearr;
            </a>
        </footer>
    </article>`;
}

function updateChecklistProgress(detail, id) {
    const inputs = [...detail.querySelectorAll('.checklist-doc-input')];
    const total = inputs.length;
    const done = inputs.filter(input => input.checked).length;
    const percent = total ? Math.round((done / total) * 100) : 0;
    const label = detail.querySelector('[data-progress-label]');
    const bar = detail.querySelector('[data-progress-bar]');
    const track = detail.querySelector('.checklist-progress-track');

    if (label) label.textContent = `${done} / ${total} lengkap`;
    if (bar) bar.style.width = `${percent}%`;
    if (track) track.setAttribute('aria-valuenow', String(done));

    const saved = new Set(
        inputs.filter(input => input.checked).map(input => Number(input.dataset.docIndex))
    );
    saveChecklistSaved(id, saved);
}

function renderChecklistRoute() {
    if (!checklistRoot) return;
    const id = getActiveChecklistId();
    const item = id ? getChecklistById(id) : null;
    checklistRoot.innerHTML = item ? renderChecklistDetail(item) : renderChecklistGrid();
}

function scrollToChecklist() {
    const section = document.getElementById('semakan');
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY - 88;
    window.scrollTo({ top, behavior: 'smooth' });
}

function focusChecklistRoute() {
    if (!checklistRoot) return;
    const target = checklistRoot.querySelector('.checklist-detail h3')
        || document.querySelector('#semakan h2');
    if (!target) return;
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
}

if (checklistRoot) {
    checklistRoot.addEventListener('change', e => {
        const input = e.target.closest('.checklist-doc-input');
        if (!input) return;
        const detail = input.closest('.checklist-detail');
        if (!detail) return;
        const row = input.closest('.checklist-doc');
        if (row) row.classList.toggle('is-done', input.checked);
        updateChecklistProgress(detail, detail.dataset.checklist);
    });

    checklistRoot.addEventListener('click', e => {
        const copyBtn = e.target.closest('[data-copy]');
        if (copyBtn) {
            window.copyToClipboard(copyBtn.getAttribute('data-copy'), copyBtn);
            return;
        }

        const printBtn = e.target.closest('[data-print]');
        if (printBtn) {
            document.body.classList.add('printing-checklist');
            window.print();
            return;
        }

        const resetBtn = e.target.closest('[data-reset]');
        if (!resetBtn) return;
        const detail = resetBtn.closest('.checklist-detail');
        if (!detail) return;

        detail.querySelectorAll('.checklist-doc-input').forEach(input => {
            input.checked = false;
            const row = input.closest('.checklist-doc');
            if (row) row.classList.remove('is-done');
        });
        updateChecklistProgress(detail, detail.dataset.checklist);
        showToast('Tanda senarai semak telah direset');
    });
}

window.addEventListener('afterprint', () => {
    document.body.classList.remove('printing-checklist');
});

window.addEventListener('hashchange', () => {
    if (!window.location.hash.startsWith('#semakan')) return;
    renderChecklistRoute();
    setTimeout(() => {
        scrollToChecklist();
        focusChecklistRoute();
    }, 0);
});

/* ============================================================
   EVENT LISTENERS
   ============================================================ */
searchInput.addEventListener('input', e => {
    activeQuery = e.target.value;
    clearBtn.classList.toggle('show', activeQuery.length > 0);
    renderForms();
});

clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    activeQuery = '';
    clearBtn.classList.remove('show');
    searchInput.focus();
    renderForms();
});

chipsBox.addEventListener('click', e => {
    if (suppressChipClick) {
        e.preventDefault();
        e.stopPropagation();
        return;
    }
    const chip = e.target.closest('.chip');
    if (!chip) return;
    document.querySelectorAll('.chip').forEach(c => {
        c.classList.remove('active');
        c.setAttribute('aria-selected', 'false');
    });
    chip.classList.add('active');
    chip.setAttribute('aria-selected', 'true');
    activeFilter = chip.dataset.filter;
    centerChip(chip);
    renderForms();
    // Smooth scroll ke kawasan borang
    const target = document.getElementById('formsRoot');
    if (target) {
        const top = target.getBoundingClientRect().top + window.scrollY - 90;
        window.scrollTo({ top, behavior: 'smooth' });
    }
});

// Sidebar click — smooth scroll ke kategori
catNav.addEventListener('click', e => {
    const link = e.target.closest('a[data-cat]');
    if (!link) return;
    e.preventDefault();
    const catId = link.dataset.cat;
    const target = document.getElementById(`cat-${catId}`);
    if (!target) return;

    // Jika penapis kategori tak aktif, tukar ke penapis kategori berkenaan
    if (activeFilter !== String(catId)) {
        activeFilter = String(catId);
        document.querySelectorAll('.chip').forEach(c => {
            const on = c.dataset.filter === String(catId);
            c.classList.toggle('active', on);
            c.setAttribute('aria-selected', on);
        });
        centerChip(document.querySelector(`.chip[data-filter="${catId}"]`));
        renderForms();
    }

    // Tunggu render, kemudian scroll
    setTimeout(() => {
        const el = document.getElementById(`cat-${catId}`);
        if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY - 96;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    }, 50);
});

// Back to top
window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 500);
}, { passive: true });

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* Mobile nav toggle */
if (mobileNavToggle && mobileNav) {
    mobileNavToggle.addEventListener('click', () => {
        const isOpen = mobileNav.classList.toggle('is-open');
        mobileNavToggle.setAttribute('aria-expanded', String(isOpen));
        mobileNav.hidden = !isOpen;
    });

    // Tutup drawer bila link diklik
    mobileNav.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            mobileNav.classList.remove('is-open');
            mobileNavToggle.setAttribute('aria-expanded', 'false');
            mobileNav.hidden = true;
        });
    });
}

/* Keyboard navigation: Esc untuk tutup mobile nav / clear search */
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        if (mobileNav && mobileNav.classList.contains('is-open')) {
            mobileNav.classList.remove('is-open');
            mobileNavToggle.setAttribute('aria-expanded', 'false');
            mobileNav.hidden = true;
        }
    }
});

/* ============================================================
   INIT
   ============================================================ */
buildChips();
buildCatNav();
initChipScroller();
renderForms();
renderChecklistRoute();
if (window.location.hash.startsWith('#semakan')) {
    setTimeout(scrollToChecklist, 0);
}
setupScrollSpy();

// Placeholder ringkas untuk mobile, panjang untuk desktop
function adjustPlaceholder() {
    if (!searchInput) return;
    if (window.matchMedia('(max-width: 480px)').matches) {
        searchInput.placeholder = 'Cari borang...';
    } else if (window.matchMedia('(max-width: 768px)').matches) {
        searchInput.placeholder = 'Cari borang...';
    } else {
        searchInput.placeholder = 'Cari borang... (cth: Borang 34, SIP, dialisis, Pekerja Asing)';
    }
}
adjustPlaceholder();
window.addEventListener('resize', adjustPlaceholder, { passive: true });