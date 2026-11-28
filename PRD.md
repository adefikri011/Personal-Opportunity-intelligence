# ORVANTA — Product Requirements Document (PRD)

| | |
|---|---|
| **Dokumen** | PRD.md |
| **Versi** | 1.0.0 |
| **Status** | Draft untuk review |
| **Produk** | ORVANTA — Personal Opportunity Intelligence Platform |
| **Pemilik produk** | (isi) |
| **Terakhir diperbarui** | 28 November 2026 |
| **Dokumen terkait** | `DESIGN.md` (UI/UX), `ARCHITECTURE.md` (arsitektur teknis), `DATABASE.md` (menyusul) |

> **Catatan penyusunan.** PRD ini disusun ulang dari `DESIGN.md` (arah desain) dan dokumen arsitektur teknis yang sebelumnya bernama `PRD.md`. Hal yang **disimpulkan** (bukan tertulis eksplisit di dokumen sumber) ditandai **[ASUMSI]** dan terkumpul di bagian 15 agar bisa dikonfirmasi.

**Daftar isi**

1. Ringkasan Eksekutif
2. Latar Belakang & Masalah
3. Tujuan, Non-Tujuan & Metrik
4. Pengguna & Skenario
5. Ruang Lingkup & Rilis
6. Prinsip Produk
7. Arsitektur Informasi
8. Kebutuhan Fungsional
9. Model Domain & Siklus Hidup
10. Pipeline Pengumpulan Data
11. Kebutuhan Non-Fungsional
12. Analitik & Observabilitas
13. Dependensi & Rencana Rilis
14. Risiko & Mitigasi
15. Asumsi & Pertanyaan Terbuka
16. Glosarium
17. Lampiran

---

## 1. Ringkasan Eksekutif

**ORVANTA** adalah ruang kerja pribadi untuk **menemukan, mengelola, memantau, dan mendokumentasikan peluang** selama masa perkuliahan: lomba, beasiswa, magang, hackathon, konferensi, program pertukaran, dan sejenisnya.

Produk menggabungkan tiga hal dalam satu tempat:

1. **Discovery** — peluang dikumpulkan dari berbagai sumber, dinormalisasi, dan diverifikasi.
2. **Tracking** — pengguna menyimpan peluang dan memantau progres dari "tertarik" hingga hasil akhir, dengan deadline yang selalu terlihat.
3. **Personal development** — catatan, pembelajaran, proyek, dan pencapaian terdokumentasi sehingga setiap peluang menjadi bagian dari rekam jejak.

**Pendekatan:** awalnya untuk **penggunaan pribadi** (satu pengguna), namun struktur data dan otorisasi dirancang **siap multi-user** sejak awal.

**Visi dalam satu kalimat:** *Tidak ada peluang yang terlewat karena informasinya tersebar, dan tidak ada pencapaian yang hilang karena tidak tercatat.*

---

## 2. Latar Belakang & Masalah

### 2.1 Masalah

| # | Masalah | Dampak |
|---|---|---|
| M1 | Informasi peluang tersebar (media sosial, grup chat, situs kampus, situs penyelenggara) | Peluang bagus terlewat atau ditemukan terlambat |
| M2 | Deadline dan progres dicatat di banyak tempat (kalender, chat, catatan acak) | Deadline terlewat, lupa langkah berikutnya |
| M3 | Informasi tidak terverifikasi, sering usang atau berubah | Salah persiapan, membuang waktu |
| M4 | Tidak ada riwayat peluang yang pernah diikuti dan hasilnya | Sulit menyusun CV/portofolio, tidak bisa belajar dari pengalaman |
| M5 | Perbandingan antar peluang dilakukan manual | Keputusan lambat dan tidak konsisten |

### 2.2 Peluang produk

Satu workspace yang tenang dan cepat, dengan data yang **bersumber jelas dan terverifikasi**, mengubah pencarian peluang dari aktivitas reaktif menjadi proses terencana.

---

## 3. Tujuan, Non-Tujuan & Metrik

### 3.1 Tujuan

| ID | Tujuan |
|---|---|
| G1 | Pengguna selalu tahu **deadline terdekat** dan **langkah berikutnya** dari peluang yang diikuti. |
| G2 | Menemukan dan menyimpan peluang yang relevan **cepat** (sedikit langkah). |
| G3 | Data peluang **dapat dipercaya**: sumber dan waktu verifikasi terlihat. |
| G4 | Memiliki **rekam jejak** terstruktur (status, catatan, hasil, pencapaian). |
| G5 | Pengalaman **nyaman untuk pemakaian harian jangka panjang**. |
| G6 | Fondasi teknis dapat berkembang (multi-user, otomatisasi, AI) tanpa menulis ulang. |

### 3.2 Non-tujuan (di luar cakupan)

- Bukan portal lowongan/lomba publik atau marketplace.
- Bukan jejaring sosial; tidak ada fitur sosial pada rilis awal.
- **Tidak mengirim lamaran atas nama pengguna** (tidak ada auto-apply). Pendaftaran dilakukan di situs penyelenggara.
- Tidak menyimpan dokumen lamaran sensitif (CV, transkrip) pada rilis awal. **[ASUMSI]**
- Tidak melakukan scraping yang melanggar ketentuan penggunaan sumber atau `robots.txt`.
- Bukan aplikasi native (web responsif saja).

### 3.3 Metrik keberhasilan

Karena awalnya untuk penggunaan pribadi, metrik diukur dari data produk sendiri. Target adalah titik awal **[ASUMSI]**.

| ID | Metrik | Definisi | Target |
|---|---|---|---|
| S1 | Deadline terlewat | % peluang berstatus Menyiapkan/Tersimpan yang lewat deadline tanpa tindakan | < 5% |
| S2 | Kecepatan menyimpan | Langkah dari menemukan peluang → tersimpan | ≤ 2 klik |
| S3 | Kelengkapan sumber | % peluang terpublikasi dengan sumber & tanggal verifikasi | ≥ 95% |
| S4 | Kesegaran data | % peluang aktif terverifikasi ≤ 14 hari | ≥ 80% |
| S5 | Keandalan koleksi | Kegagalan sumber terdeteksi dan terlihat | ≤ 24 jam |
| S6 | Performa | LCP halaman utama; waktu respons pencarian (p95, server) | ≤ 2,5 dtk; ≤ 300 ms |
| S7 | Aksesibilitas | Pelanggaran kritis axe pada halaman utama | 0 |
| S8 | Kualitas dedupe | Duplikat lolos ke daftar terpublikasi | < 2% |

---

## 4. Pengguna & Skenario

### 4.1 Persona utama

**Mahasiswa aktif** (S1/D4, sekitar semester 3–7) yang proaktif mengejar peluang di luar perkuliahan.

| Aspek | Deskripsi |
|---|---|
| Kebutuhan | Mengetahui peluang relevan, tidak melewatkan deadline, menyusun portofolio |
| Pola pakai | Cek harian singkat (≤ 5 menit), sesi mingguan perencanaan (15–30 menit) |
| Perangkat | Laptop (utama), ponsel (cek cepat & pengingat) |
| Frustrasi | Info tercecer, tidak tahu informasi masih berlaku atau tidak, lupa status |

**Pengguna awal:** pemilik produk sendiri (single-user). **Pengguna masa depan:** mahasiswa lain **[ASUMSI]**.

### 4.2 Jobs-to-be-done

| Ketika… | Saya ingin… | Sehingga… |
|---|---|---|
| Membuka aplikasi di pagi hari | Melihat apa yang mendesak hari ini | Saya langsung tahu prioritas |
| Menemukan peluang menarik | Menyimpannya dengan cepat | Saya bisa fokus mencari yang lain |
| Mempertimbangkan sebuah peluang | Melihat syarat, manfaat, tanggal, dan sumber asli | Saya yakin informasinya benar |
| Sedang menyiapkan pendaftaran | Mencatat progres & langkah berikutnya | Tidak ada yang terlewat |
| Mendapat hasil (lolos/tidak) | Mencatatnya dan pelajarannya | Saya punya riwayat untuk CV |
| Merencanakan minggu depan | Melihat semua deadline di kalender | Saya bisa atur waktu |

### 4.3 Alur pengguna kunci

**Alur A — Dari menemukan hingga mendaftar**
Discover → cari/filter → buka detail → periksa kelayakan & sumber → Simpan → ubah status ke *Menyiapkan* → buat catatan persiapan → klik *Daftar* (membuka situs penyelenggara) → ubah status ke *Sudah daftar*.

**Alur B — Pemeriksaan harian**
Dashboard → lihat *Deadline terdekat* → buka peluang mendesak → perbarui status/langkah berikutnya.

**Alur C — Menambah peluang yang ditemukan sendiri**
Tambah peluang → tempel URL → *Ambil data* → tinjau hasil terisi otomatis → Simpan.

**Alur D — Meninjau data yang dikumpulkan**
Monitor Koleksi → lihat run gagal/sebagian → buka antrean tinjauan → setujui/tolak/gabungkan duplikat.

---

## 5. Ruang Lingkup & Rilis

Prioritas: **P0** wajib untuk rilis tersebut · **P1** penting · **P2** bagus bila waktu ada.

### 5.1 Rilis 1 — Core (MVP)

*Selaras dengan Architecture Phase 1–5.*

| Area | Isi |
|---|---|
| Fondasi | Autentikasi satu pengguna, app shell, tema light/dark, error/empty/loading, notifikasi |
| Discover | Daftar peluang, pencarian, filter, sort, URL state |
| Detail peluang | Informasi lengkap, sumber & verifikasi |
| Peluang Saya | Simpan, status, langkah berikutnya, catatan singkat |
| Tambah manual | Form manual + impor dari URL (metadata dasar) |
| Dashboard | Deadline terdekat, sedang diproses, baru ditemukan |
| Command menu | Pencarian global & navigasi (`⌘K`) — P1 |

### 5.2 Rilis 2 — Automation & Planning

*Architecture Phase 6 + sebagian Phase 7.*

| Area | Isi |
|---|---|
| Sumber & koleksi | Registry sumber, kolektor API/RSS/Web, normalisasi, deteksi duplikat, antrean tinjauan |
| Monitor Koleksi | Riwayat run, status, log ringkas |
| Kalender | Agenda & bulan, deadline & acara |
| Pengingat | Pengingat in-app (email P1 **[ASUMSI]**) |

### 5.3 Rilis 3 — Personal Development

| Area | Isi |
|---|---|
| Catatan | Editor rich text, relasi ke peluang |
| Belajar | Roadmap/target belajar |
| Proyek | Portofolio proyek |
| Pencapaian | Jurnal pencapaian, terhubung ke hasil peluang |

### 5.4 Rilis 4 — Intelligence

| Area | Isi |
|---|---|
| AI assistant | Ringkas peluang, rekomendasi relevansi, bantuan ekstraksi |
| Rekomendasi | Peluang yang cocok dengan profil (jurusan, minat, semester) |
| Multi-user | Pendaftaran terbuka, isolasi data penuh **[ASUMSI]** |

> Urutan dapat berubah berdasarkan pembelajaran dari pemakaian nyata.

---

## 6. Prinsip Produk

1. **Deadline adalah informasi utama.** Selalu terlihat dan mudah dibaca.
2. **Percayai, tapi buktikan.** Setiap data penting menampilkan sumber dan waktu verifikasi.
3. **Sedikit klik, sedikit kebisingan.** Hanya informasi dan kontrol yang dibutuhkan.
4. **Milik pengguna.** Data personal hanya bisa diakses pemiliknya.
5. **Kontrol manusia atas data otomatis.** Data hasil kolektor bisa ditinjau sebelum terpublikasi.
6. **Bertumbuh bertahap.** Fitur baru tidak boleh membuat fitur lama sulit dipahami.

Prinsip visual & interaksi rinci: lihat `DESIGN.md`.

---

## 7. Arsitektur Informasi

### 7.1 Navigasi

| Grup | Halaman | Rilis |
|---|---|---|
| Workspace | Dashboard | 1 |
| | Discover | 1 |
| | Peluang Saya | 1 |
| | Kalender | 2 |
| Pengembangan Diri | Belajar | 3 |
| | Proyek | 3 |
| | Pencapaian | 3 |
| | Catatan | 3 |
| Sistem | Sumber | 2 |
| | Monitor Koleksi | 2 |
| | Pengaturan | 1 |

Halaman yang belum dirilis **tidak ditampilkan** di navigasi.

### 7.2 Peta rute

| Rute | Halaman |
|---|---|
| `/dashboard` | Dashboard |
| `/discover` | Discover (query: `q`, `jenis`, `lokasi`, `urut`) |
| `/opportunities` · `/opportunities/[id]` | Peluang Saya · Detail |
| `/calendar` | Kalender |
| `/learning` `/projects` `/achievements` `/notes` | Pengembangan diri |
| `/sources` | Sumber & Monitor Koleksi |
| `/settings` | Pengaturan |
| `/login` `/register` | Autentikasi |

---

## 8. Kebutuhan Fungsional

Format: **ID · Kebutuhan · Prioritas**. Kriteria penerimaan (AC) ditulis untuk kebutuhan kunci.

### 8.1 Autentikasi & Akun (AUTH)

| ID | Kebutuhan | P |
|---|---|---|
| AUTH-01 | Pengguna dapat masuk dan keluar. | P0 |
| AUTH-02 | Seluruh halaman workspace hanya dapat diakses setelah masuk. | P0 |
| AUTH-03 | Otorisasi dilakukan di server; setiap query data personal menyertakan identitas pemilik. | P0 |
| AUTH-04 | Pendaftaran akun baru (aktif saat multi-user). | P2 |
| AUTH-05 | Pemulihan kata sandi. | P1 |

**AC AUTH-03:** Mengakses ID milik pengguna lain mengembalikan *not found* (bukan data), diverifikasi tes integrasi.

### 8.2 Dashboard (DASH)

| ID | Kebutuhan | P |
|---|---|---|
| DASH-01 | Menampilkan **Deadline terdekat** (maks 5, diurutkan naik) dengan indikator urgensi. | P0 |
| DASH-02 | Menampilkan **Sedang diproses** (status Menyiapkan/Sudah daftar/Dalam seleksi). | P0 |
| DASH-03 | Menampilkan **Baru ditemukan** (peluang terpublikasi terbaru yang belum disimpan). | P1 |
| DASH-04 | Menampilkan aktivitas terbaru (perubahan status, catatan). | P2 |
| DASH-05 | Ringkasan perkembangan pribadi (jumlah diikuti, hasil, pencapaian). | P2 |

**AC DASH-01:** Peluang yang sudah berstatus Sudah daftar/Selesai tidak muncul; peluang lewat deadline tidak muncul kecuali berstatus *Terlewat* yang baru (≤ 3 hari).

### 8.3 Discover (DISC)

| ID | Kebutuhan | P |
|---|---|---|
| DISC-01 | Pencarian teks pada judul, penyelenggara, deskripsi. | P0 |
| DISC-02 | Filter: jenis, lokasi/mode, rentang deadline, pendanaan. | P0 |
| DISC-03 | Sort: deadline (default), terbaru, relevansi. | P0 |
| DISC-04 | State pencarian/filter/sort tersimpan di URL dan dapat dibagikan. | P0 |
| DISC-05 | Pagination (default 25/halaman). | P0 |
| DISC-06 | Simpan peluang langsung dari daftar. | P0 |
| DISC-07 | Peluang lewat deadline disembunyikan secara default; dapat ditampilkan lewat filter. | P1 |
| DISC-08 | Penanda peluang yang sudah tersimpan. | P0 |
| DISC-09 | Filter lanjutan: pendanaan, semester/jurusan yang memenuhi syarat. | P2 |
| DISC-10 | Tampilan alternatif (kartu) untuk perbandingan. | P2 |

**AC DISC-01/04:** Mengetik “hackathon” memperbarui daftar ≤ 300 ms (server, p95) dan URL berubah menjadi `?q=hackathon`; membuka URL tersebut menghasilkan daftar yang sama.
**AC DISC-07:** Peluang dengan deadline kemarin tidak tampil kecuali filter “Termasuk yang sudah lewat” aktif.

### 8.4 Detail Peluang (OPP)

| ID | Kebutuhan | P |
|---|---|---|
| OPP-01 | Menampilkan bagian: Ikhtisar, Penyelenggara, Kelayakan, Manfaat, Tanggal penting, Pendaftaran, Informasi sumber. | P0 |
| OPP-02 | Deadline dan tautan pendaftaran terlihat tanpa menggulir. | P0 |
| OPP-03 | Menampilkan sumber asli (tautan) dan **waktu verifikasi terakhir**. | P0 |
| OPP-04 | Peringatan bila verifikasi > 30 hari atau belum pernah. | P0 |
| OPP-05 | Simpan/ubah status langsung dari halaman detail. | P0 |
| OPP-06 | Melaporkan informasi tidak akurat/usang. | P2 |
| OPP-07 | Peluang terkait/serupa. | P2 |

**AC OPP-03/04:** Verifikasi 40 hari lalu menampilkan pesan peringatan serta tautan ke sumber; verifikasi kemarin tidak menampilkan peringatan.

### 8.5 Peluang Saya (MYOPP)

| ID | Kebutuhan | P |
|---|---|---|
| MYOPP-01 | Daftar peluang tersimpan dengan status, deadline, langkah berikutnya. | P0 |
| MYOPP-02 | Mengubah status mengikuti aturan transisi (9.3). | P0 |
| MYOPP-03 | Filter berdasarkan status (tab) dan sort. | P0 |
| MYOPP-04 | Catatan singkat & “langkah berikutnya” per peluang. | P0 |
| MYOPP-05 | Perubahan status dapat diurungkan (undo) singkat. | P1 |
| MYOPP-06 | Status **Terlewat** ditetapkan otomatis saat deadline lewat pada status Tersimpan/Menyiapkan. | P0 |
| MYOPP-07 | Menghapus peluang dari daftar dengan konfirmasi. | P0 |
| MYOPP-08 | Papan (kanban) per status. | P2 |
| MYOPP-09 | Aksi massal (ubah status/hapus banyak). | P2 |

### 8.6 Tambah & Ubah Peluang (ADD)

| ID | Kebutuhan | P |
|---|---|---|
| ADD-01 | Menambah peluang secara manual melalui form (spesifikasi di DESIGN §5.9). | P0 |
| ADD-02 | Impor dari URL: ekstraksi metadata dasar (judul, deskripsi, tanggal bila ada) untuk ditinjau pengguna. | P1 |
| ADD-03 | Mendeteksi kemungkinan duplikat sebelum menyimpan. | P1 |
| ADD-04 | Mengubah data peluang buatan pengguna sendiri. | P0 |
| ADD-05 | Impor URL **harus** memenuhi proteksi SSRF (bagian 11.3). | P0 |

**AC ADD-03:** Menambahkan URL yang sama (setelah normalisasi) menampilkan pesan duplikat dengan tautan ke yang sudah ada.

### 8.7 Kalender & Pengingat (CAL)

| ID | Kebutuhan | P |
|---|---|---|
| CAL-01 | Tampilan Agenda, Bulan, dan Minggu. | P0 (rilis 2) |
| CAL-02 | Menampilkan deadline dan tanggal acara dari peluang tersimpan. | P0 |
| CAL-03 | Pengingat default: H-7, H-3, H-1 untuk peluang berstatus Tersimpan/Menyiapkan (dapat diatur). | P1 |
| CAL-04 | Pengingat in-app; email **[ASUMSI]**. | P1 |
| CAL-05 | Ekspor ke ICS / sinkron kalender eksternal. | P2 |

### 8.8 Catatan, Belajar, Proyek, Pencapaian (PD)

| ID | Kebutuhan | P |
|---|---|---|
| PD-01 | Catatan dengan editor rich text, dapat dikaitkan ke peluang. | P1 (rilis 3) |
| PD-02 | Autosave catatan. | P1 |
| PD-03 | Belajar: daftar target/roadmap dengan status & tenggat. | P1 |
| PD-04 | Proyek: portofolio (nama, deskripsi, tautan, teknologi, periode). | P1 |
| PD-05 | Pencapaian: jurnal (judul, tanggal, kategori, bukti/tautan), dapat dibuat dari peluang berstatus *Diterima*. | P1 |
| PD-06 | Pencarian lintas catatan. | P2 |

### 8.9 Sumber & Koleksi (SRC)

| ID | Kebutuhan | P |
|---|---|---|
| SRC-01 | Registry sumber: nama, tipe (API/RSS/Web/URL), URL, jadwal, status aktif. | P0 (rilis 2) |
| SRC-02 | Menguji sumber sebelum menyimpan. | P1 |
| SRC-03 | Menjalankan koleksi terjadwal dan manual. | P0 |
| SRC-04 | Monitor: riwayat run, status, jumlah item baru/diubah, galat ringkas. | P0 |
| SRC-05 | Antrean tinjauan: setujui, tolak, atau gabungkan hasil. | P0 |
| SRC-06 | Peringatan ketika sumber gagal berulang. | P1 |
| SRC-07 | Menyimpan snapshot sumber untuk audit & perbandingan perubahan. | P1 |

Detail proses di bagian 10.

### 8.10 Pencarian Global & Command Menu (GLOB)

| ID | Kebutuhan | P |
|---|---|---|
| GLOB-01 | `⌘K`/`Ctrl+K` membuka command menu: navigasi, aksi cepat, cari peluang. | P1 |
| GLOB-02 | Notifikasi umpan balik konsisten untuk setiap aksi (sukses/gagal). | P0 |
| GLOB-03 | Konfirmasi untuk aksi destruktif. | P0 |
| GLOB-04 | Peringatan perubahan belum disimpan. | P0 |

### 8.11 Pengaturan (SET)

| ID | Kebutuhan | P |
|---|---|---|
| SET-01 | Tema: Terang / Gelap / Ikuti sistem. | P0 |
| SET-02 | Zona waktu & bahasa (default Asia/Jakarta, id-ID). | P1 |
| SET-03 | Preferensi pengingat/notifikasi. | P1 |
| SET-04 | Profil minat (jurusan, semester, minat) untuk relevansi. | P2 |
| SET-05 | Ekspor data pribadi (JSON/CSV). | P2 |

---

## 9. Model Domain & Siklus Hidup

> Model konseptual. Skema database final ditentukan di `DATABASE.md`.

### 9.1 Entitas utama

```text
User ──< UserOpportunity >── Opportunity >── Category
  │            │                  │
  │            └── Note           ├──< OpportunitySource >── Source
  ├──< Note                       └──< SourceSnapshot
  ├──< Task / Reminder
  ├──< Skill (Belajar)
  ├──< Project
  └──< Achievement ── (opsional) Opportunity

Source ──< CollectionRun ──< SourceSnapshot
```

| Entitas | Deskripsi |
|---|---|
| User / Profile | Pemilik data; zona waktu, preferensi, minat |
| Opportunity | Data peluang (milik sistem/bersama), dapat dibuat sistem atau pengguna |
| UserOpportunity | Hubungan pengguna–peluang: status, langkah berikutnya, catatan, tanggal |
| Category | Jenis peluang |
| Source / OpportunitySource | Sumber data & asal tiap peluang (per-field provenance bila memungkinkan) |
| CollectionRun / SourceSnapshot | Eksekusi koleksi & arsip hasil mentah |
| Note, Task, Reminder | Produktivitas pribadi |
| Skill, Project, Achievement | Pengembangan diri |
| Notification | Pemberitahuan in-app |

### 9.2 Atribut kunci Opportunity

| Atribut | Tipe | Catatan |
|---|---|---|
| title | teks (3–120) | Wajib |
| organizer | teks (2–100) | Wajib |
| type | enum | competition, scholarship, internship, hackathon, conference, exchange, volunteering, fellowship, training, research, other **[ASUMSI]** |
| description | teks (≤ 5000) | Opsional |
| mode | enum | online, onsite, hybrid |
| location | teks/negara/kota | Wajib bila bukan online |
| registration_url | URL | Opsional |
| deadline_at | timestamp UTC | Wajib kecuali `is_rolling` |
| is_rolling | boolean | Tanpa deadline tetap |
| event_start / event_end | tanggal | Opsional |
| timezone | IANA | Default Asia/Jakarta |
| funding | enum + nominal min/maks + mata uang | Opsional |
| eligibility | teks + terstruktur (semester min, jurusan, jenjang, kewarganegaraan) | Opsional |
| record_status | enum | lihat 9.4 |
| verified_at | timestamp | Waktu verifikasi terakhir |
| confidence | 0–1 | Skor kepercayaan ekstraksi |
| created_by | system / user | – |

### 9.3 Status peluang pengguna (UserOpportunity.status)

| Status | Label UI | Arti |
|---|---|---|
| `saved` | Tersimpan | Disimpan, belum mulai |
| `preparing` | Menyiapkan | Sedang menyiapkan pendaftaran |
| `applied` | Sudah daftar | Sudah mengirim pendaftaran |
| `in_review` | Dalam seleksi | Menunggu proses seleksi |
| `accepted` | Diterima | Hasil positif |
| `rejected` | Tidak lolos | Hasil negatif |
| `withdrawn` | Dibatalkan | Pengguna mundur |
| `missed` | Terlewat | Deadline lewat tanpa pendaftaran |

**Aturan transisi**

| Dari → Ke | Diizinkan |
|---|---|
| saved → preparing, applied, withdrawn | ✓ |
| preparing → saved, applied, withdrawn | ✓ |
| applied → in_review, accepted, rejected, withdrawn | ✓ |
| in_review → accepted, rejected, withdrawn | ✓ |
| saved/preparing → missed | ✓ otomatis saat deadline lewat |
| missed → saved/preparing | ✓ jika deadline diperpanjang atau dibuka kembali |
| accepted / rejected / withdrawn → status lain | ✗ (dapat “dibuka kembali” lewat aksi eksplisit tercatat) |

Setiap perubahan status dicatat dengan waktu (riwayat) untuk kebutuhan aktivitas & analitik.

### 9.4 Status rekaman peluang (Opportunity.record_status)

| Status | Arti |
|---|---|
| `pending_review` | Hasil kolektor menunggu tinjauan |
| `published` | Tampil di Discover |
| `closed` | Deadline lewat (disembunyikan default) |
| `archived` | Diarsipkan |
| `rejected` | Ditolak saat tinjauan |

Peluang buatan pengguna langsung `published` (hanya terlihat oleh pembuatnya selama mode multi-user **[ASUMSI]**).

### 9.5 Aturan urgensi deadline

| Sisa waktu | Tingkat |
|---|---|
| Lewat | Terlambat (danger) |
| 0–1 hari | Mendesak (danger) |
| 2–7 hari | Segera (warning) |
| > 7 hari | Normal |

Dipakai konsisten oleh Dashboard, tabel, Kalender, dan pengingat. Representasi visual: `DESIGN.md` §9.3.

---

## 10. Pipeline Pengumpulan Data

### 10.1 Alur

```text
Sumber eksternal
   └─ Kolektor (API / RSS / Web / Impor URL)
        └─ Ekstraksi → Normalisasi → Deteksi duplikat → Validasi
             └─ Antrean tinjauan (human-in-the-loop)
                  └─ Database → Aplikasi
```

Proses berat berjalan di **worker terpisah** (mis. Python), bukan di dalam request Next.js/Vercel Functions **[ASUMSI sesuai arsitektur]**.

### 10.2 Kebutuhan

| ID | Kebutuhan | P |
|---|---|---|
| COL-01 | Setiap sumber punya jadwal, batas laju (rate limit) dan timeout sendiri. | P0 |
| COL-02 | Hormati `robots.txt` dan ketentuan penggunaan sumber; sumber terlarang tidak boleh ditambahkan. | P0 |
| COL-03 | Normalisasi ke skema Opportunity (judul, tanggal ISO/UTC, jenis, lokasi, mata uang). | P0 |
| COL-04 | Deteksi duplikat bertahap (10.3). | P0 |
| COL-05 | Validasi: field wajib, tanggal masuk akal, URL valid; hasil gagal validasi ditandai, bukan dibuang diam-diam. | P0 |
| COL-06 | Setiap data baru/berubah masuk **antrean tinjauan** sebelum `published` (dapat dilonggarkan per sumber tepercaya). | P0 |
| COL-07 | Retry dengan backoff (3 kali) lalu status gagal. | P1 |
| COL-08 | Notifikasi bila sumber gagal ≥ 3 run berturut-turut. | P1 |
| COL-09 | Simpan snapshot mentah & provenance (sumber, waktu ambil) per peluang. | P1 |
| COL-10 | Deteksi perubahan (deadline berubah, peluang ditutup) dan tandai untuk ditinjau. | P1 |
| COL-11 | Hitung `confidence` dan tampilkan di antrean tinjauan. | P2 |

### 10.3 Deteksi duplikat

| Tingkat | Aturan | Tindakan |
|---|---|---|
| Pasti | URL ternormalisasi sama (tanpa parameter pelacak, skema, `www`, trailing slash) | Otomatis tautkan sebagai sumber tambahan |
| Kandidat | Judul + penyelenggara sangat mirip (**[ASUMSI]** ≥ 0,9) dan tanggal berdekatan | Tandai “kemungkinan duplikat” di antrean tinjauan |
| Berbeda | Selain itu | Rekaman baru |

Penggabungan selalu dapat dibatalkan dan mempertahankan semua sumber.

### 10.4 Status run koleksi

`queued` → `running` → `succeeded` | `partial` | `failed`. Setiap run mencatat: mulai, selesai, jumlah item ditemukan/baru/diubah/ditolak, ringkasan galat.

---

## 11. Kebutuhan Non-Fungsional

### 11.1 Performa

| Area | Target **[ASUMSI]** |
|---|---|
| LCP halaman utama | ≤ 2,5 dtk (jaringan 4G wajar) |
| INP | ≤ 200 ms |
| Pencarian/filter Discover (server, p95) | ≤ 300 ms |
| Ukuran daftar | Paginasi server-side; tidak memuat seluruh data ke klien |
| Indeks DB | Pada kolom filter/sort utama (deadline, type, status, user_id) |

### 11.2 Keandalan & data

- Cadangan & pemulihan titik waktu (Neon PITR) diaktifkan; prosedur pemulihan terdokumentasi.
- Perubahan skema melalui migration yang terlacak (Drizzle Kit).
- Operasi tulis idempoten untuk kolektor (hindari duplikasi saat retry).
- Degradasi anggun: kegagalan sumber atau worker tidak menurunkan aplikasi utama.

### 11.3 Keamanan

| ID | Kebutuhan |
|---|---|
| SEC-01 | Akses database hanya dari server; secret tidak diekspos ke browser (tanpa prefix `NEXT_PUBLIC_`). |
| SEC-02 | Semua input divalidasi (Zod) di server; validasi klien hanya kenyamanan. |
| SEC-03 | **Impor URL aman dari SSRF:** hanya http/https; blokir alamat privat/loopback/link-local/metadata cloud; batasi redirect (≤ 3), timeout (≈ 10 dtk), dan ukuran respons (≈ 2 MB); resolusi DNS divalidasi sebelum dan sesudah redirect. |
| SEC-04 | Data eksternal diperlakukan sebagai **untrusted**: sanitasi HTML, tidak merender HTML mentah dari sumber. |
| SEC-05 | Otorisasi per baris data personal di server (bukan hanya UI). |
| SEC-06 | Pesan error ke pengguna tidak membocorkan detail internal. |
| SEC-07 | Rate limiting pada endpoint login, impor URL, dan API publik. |
| SEC-08 | Header keamanan (CSP, HSTS, X-Content-Type-Options, Referrer-Policy). |
| SEC-09 | Kata sandi tidak disimpan plaintext; sesi aman (httpOnly, secure, SameSite). |
| SEC-10 | Dependensi dipindai berkala; `.env.local` tidak pernah di-commit. |

### 11.4 Privasi

- Data personal (catatan, status, pencapaian) hanya milik pemiliknya.
- Pengguna dapat mengekspor dan menghapus data akunnya (P2, wajib sebelum multi-user).
- Analitik tanpa PII; tidak ada pelacak pihak ketiga tanpa persetujuan.

### 11.5 Aksesibilitas

WCAG 2.2 AA. Rincian & cara uji: `DESIGN.md` §14.

### 11.6 Internasionalisasi & waktu

- Bahasa default **Indonesia** (`id-ID`); teks UI disimpan terpusat agar siap bahasa lain **[ASUMSI]**.
- Zona waktu default `Asia/Jakarta`; waktu disimpan UTC, ditampilkan per zona pengguna dan zona sumber bila berbeda.
- Format tanggal/angka/mata uang: `DESIGN.md` §9.

### 11.7 Kompatibilitas

Dua versi mayor terbaru Chrome, Edge, Firefox, Safari (desktop & mobile). Layar 320 px hingga 1920 px.

### 11.8 Kualitas & pengujian

- Unit (Vitest) untuk utilitas, validasi, logika bisnis.
- Komponen (Testing Library) untuk form, dialog, filter.
- Integrasi untuk query, service, otorisasi.
- E2E (Playwright) untuk: membuka aplikasi → cari → lihat detail → simpan → ubah status → tambah catatan.
- CI menjalankan lint, type-check, test, dan pemeriksaan aksesibilitas otomatis.

### 11.9 Pemeliharaan

Arsitektur modular berbasis fitur dengan shared core (lihat `ARCHITECTURE.md`). Perubahan besar dicatat di `CHANGELOG.md`.

---

## 12. Analitik & Observabilitas

**Observabilitas (P1):** log terstruktur, pelacakan error (mis. Sentry **[ASUMSI]**), health check `/api/v1/health`, metrik run koleksi.

**Analitik produk (ringan, tanpa PII, P2):**

| Peristiwa | Tujuan |
|---|---|
| `opportunity_saved` | Mengukur S2 |
| `status_changed` | Memahami funnel (saved → applied → accepted) |
| `deadline_missed` | Mengukur S1 |
| `search_performed` (tanpa isi kueri sensitif) | Kualitas pencarian |
| `collection_run_completed` | Mengukur S4–S5 |

---

## 13. Dependensi & Rencana Rilis

### 13.1 Dependensi

| Dependensi | Keterangan |
|---|---|
| Neon PostgreSQL + Drizzle ORM | Basis data |
| Vercel | Hosting aplikasi |
| Penyedia autentikasi | **Belum diputuskan** (lihat 15) |
| Worker koleksi (Python) | Hosting terpisah, belum ditentukan |
| Layanan email/notifikasi | Untuk pengingat (rilis 2) |
| Penyedia AI | Rilis 4 |

### 13.2 Pemetaan ke fase pengembangan

| Fase arsitektur | Rilis produk |
|---|---|
| 1 Foundation · 2 Shared Core · 3 App Shell · 4 Database | Persiapan Rilis 1 |
| 5 Core Features | **Rilis 1** |
| 6 Data Collection | **Rilis 2** |
| 7 Productivity & Intelligence | Rilis 2 (Kalender, Pengingat) · 3 (Catatan, Belajar, Proyek, Pencapaian) · 4 (AI) |

### 13.3 Kriteria selesai rilis (Definition of Done)

- Seluruh kebutuhan **P0** rilis tersebut memenuhi AC.
- Lolos pemeriksaan aksesibilitas & checklist `DESIGN.md` §16.2.
- Tes E2E alur utama hijau.
- Dokumentasi diperbarui (`CHANGELOG.md`, bagian terkait).
- Tidak ada isu keamanan kritis terbuka.

---

## 14. Risiko & Mitigasi

| # | Risiko | Dampak | Kemungkinan | Mitigasi |
|---|---|---|---|---|
| R1 | Sumber melarang/membatasi scraping | Data tidak lengkap, risiko hukum | Sedang | Prioritaskan API/RSS resmi; patuhi robots.txt/ToS; impor manual sebagai cadangan |
| R2 | Struktur situs sumber berubah | Koleksi rusak diam-diam | Tinggi | Monitor run, validasi, alert ≥ 3 gagal, snapshot untuk diagnosis |
| R3 | Data peluang tidak akurat/usang | Kepercayaan hilang | Sedang | Tinjauan manusia, `verified_at`, peringatan >30 hari, tautan sumber asli |
| R4 | Duplikat banyak | Daftar berisik | Sedang | Deteksi bertahap + penggabungan yang dapat dibatalkan |
| R5 | Impor URL disalahgunakan (SSRF) | Kebocoran jaringan internal | Rendah–Sedang | Kontrol SEC-03, uji keamanan, rate limit |
| R6 | Scope melebar (terlalu banyak modul) | Rilis tak selesai | Tinggi | Rilis bertahap, P0 ketat, modul tidak dirilis disembunyikan |
| R7 | Pilihan autentikasi terlambat | Menghambat multi-user | Sedang | Putuskan sebelum Rilis 1 selesai; abstraksi akses user |
| R8 | Pemakaian pribadi → multi-user tanpa isolasi data | Kebocoran data | Rendah | Kepemilikan data & otorisasi server sejak awal (AUTH-03) |
| R9 | Fungsi serverless tidak cocok untuk proses panjang | Timeout | Sedang | Worker terpisah untuk koleksi |
| R10 | Keterbatasan driver HTTP Neon untuk transaksi | Operasi atomik sulit | Sedang | Gunakan driver WebSocket/Pool pada operasi transaksional (lihat catatan arsitektur) |

---

## 15. Asumsi & Pertanyaan Terbuka

### 15.1 Asumsi yang dibuat (mohon dikonfirmasi)

| ID | Asumsi |
|---|---|
| A1 | Pengguna target utama: mahasiswa S1/D4; rilis awal single-user. |
| A2 | Daftar jenis peluang pada 9.2 sesuai kebutuhan (tambah/kurangi). |
| A3 | Target metrik di bagian 3.3 dan performa di 11.1. |
| A4 | Peluang buatan pengguna bersifat privat pada mode multi-user. |
| A5 | Pengingat in-app dahulu; email menyusul. |
| A6 | Tidak ada unggah dokumen lamaran pada rilis awal. |
| A7 | Ambang kemiripan duplikat 0,9 dan aturan 10.3. |
| A8 | UI berbahasa Indonesia penuh. |
| A9 | Worker Python di luar Vercel; mekanisme antrean belum ditentukan. |

### 15.2 Pertanyaan terbuka

| # | Pertanyaan | Dibutuhkan sebelum |
|---|---|---|
| Q1 | Penyedia autentikasi apa (mis. Auth.js, Clerk, Better Auth)? | Rilis 1 |
| Q2 | Sumber data awal apa saja (daftar situs/API/RSS)? | Rilis 2 |
| Q3 | Apakah multi-user menjadi target nyata, dan kapan? | Rilis 3 |
| Q4 | Kanal pengingat: in-app, email, WhatsApp, push? | Rilis 2 |
| Q5 | Seberapa jauh AI dipakai (ringkasan, rekomendasi, ekstraksi)? | Rilis 4 |
| Q6 | Apakah perlu unggah dokumen (CV, sertifikat) untuk pencapaian? | Rilis 3 |
| Q7 | Di mana worker dijalankan dan bagaimana dipantau? | Rilis 2 |
| Q8 | Peran admin/penyunting data bila multi-user? | Rilis 4 |

---

## 16. Glosarium

| Istilah | Arti |
|---|---|
| Peluang (Opportunity) | Kesempatan akademik/profesional: lomba, beasiswa, magang, dll. |
| Discover | Halaman jelajah semua peluang terpublikasi |
| Peluang Saya | Peluang yang disimpan dan dilacak pengguna |
| Verifikasi | Pengecekan kesesuaian data dengan sumber asli, beserta waktunya |
| Sumber (Source) | Asal data: API, RSS, situs web, atau tautan manual |
| Koleksi / Run | Satu eksekusi pengumpulan data dari sebuah sumber |
| Snapshot | Arsip hasil mentah dari sumber pada waktu tertentu |
| Antrean tinjauan | Daftar data otomatis yang menunggu persetujuan manusia |
| Provenance | Jejak asal data (sumber dan waktu ambil) |
| SSRF | Serangan yang memaksa server mengakses alamat internal lewat URL buatan |
| Rolling | Pendaftaran tanpa batas waktu tetap |

---

## 17. Lampiran

### 17.1 Keterlacakan dokumen

| Topik | Dokumen |
|---|---|
| Visual, komponen, spacing, form, aksesibilitas | `DESIGN.md` |
| Stack, struktur folder, shared core, DB, keamanan teknis, testing | `ARCHITECTURE.md` |
| Skema tabel & indeks | `DATABASE.md` (menyusul) |
| Riwayat perubahan | `CHANGELOG.md` |

### 17.2 Riwayat revisi

| Versi | Tanggal | Perubahan |
|---|---|---|
| 1.0.0 | 2026-11-28 | PRD pertama: dikonsolidasikan dari dokumen desain dan arsitektur yang ada |
