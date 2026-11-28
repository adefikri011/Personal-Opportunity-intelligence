# Design System & UI/UX Direction

## 1. Design Vision

Website ini dirancang sebagai **Personal Opportunity Intelligence Workspace** yang menjadi pusat aktivitas untuk menemukan, mengelola, dan memantau berbagai peluang selama masa perkuliahan.

Arah desain mengutamakan kesederhanaan, keteraturan, keterbacaan, dan kemudahan penggunaan.

Referensi utama desain adalah:

- **Obsidian** — pendekatan workspace yang minimalis, fokus pada konten, navigasi yang efisien, serta pengalaman seperti ruang kerja pribadi.
- **Notion** — struktur halaman yang bersih, hierarki informasi yang jelas, dan fleksibilitas dalam mengelola berbagai jenis konten.

Keduanya menjadi referensi pendekatan, bukan sesuatu yang harus ditiru secara persis.

Tujuan akhirnya adalah menghasilkan website yang terasa seperti aplikasi produktivitas pribadi yang matang, bukan dashboard template yang dipenuhi elemen visual.

## 2. Core Design Principles

### 2.1 Simplicity First

Setiap halaman hanya menampilkan informasi dan kontrol yang benar-benar dibutuhkan.

Hindari elemen yang tidak memberikan manfaat langsung terhadap aktivitas pengguna.

### 2.2 Content-Focused

Informasi merupakan bagian terpenting dari aplikasi.

Judul peluang, deskripsi, penyelenggara, kategori, tanggal, deadline, dan status harus mudah dibaca tanpa terganggu dekorasi visual.

### 2.3 Minimal but Functional

Minimalis bukan berarti menghilangkan seluruh elemen.

Navigasi, filter, pencarian, informasi status, dan tindakan pengguna tetap harus mudah ditemukan.

### 2.4 Consistency

Setiap halaman sebaiknya memiliki bahasa visual yang konsisten, mulai dari tipografi, spacing, tombol, navigasi, hingga interaksi.

### 2.5 Flexible Design

Design system tidak boleh menjadi batasan yang kaku.

Komponen, layout, warna, dan pola interaksi dapat disesuaikan ketika kebutuhan produk berkembang.

## 3. Visual Direction

### 3.1 Overall Appearance

Arah visual yang diinginkan:

- Clean
- Minimal
- Calm
- Modern
- Professional
- Neutral
- Content-oriented

Website sebaiknya terasa nyaman digunakan dalam waktu lama.

Hindari tampilan yang terlalu ramai, terlalu futuristik, atau berusaha terlihat seperti produk AI.

### 3.2 Color Direction

Gunakan palet warna netral sebagai fondasi.

Arah warna yang dapat dieksplorasi:

- Background: putih lembut atau abu-abu sangat terang.
- Surface: putih atau warna netral yang sedikit berbeda dari background.
- Text primary: abu-abu gelap atau hampir hitam.
- Text secondary: abu-abu sedang.
- Border: abu-abu tipis dan tidak dominan.
- Accent: satu warna utama yang digunakan secara konsisten.

Dark mode dapat disediakan sebagai alternatif dengan pendekatan warna yang tetap netral dan nyaman dilihat.

Warna status seperti deadline, completed, atau in progress boleh memiliki warna pembeda, tetapi penggunaannya harus tetap terkontrol.

Tidak perlu menggunakan gradient sebagai elemen dekoratif utama.

### 3.3 Typography

Tipografi harus mengutamakan keterbacaan dan hierarki informasi.

Karakter yang diinginkan:

- Sederhana.
- Modern.
- Tidak terlalu dekoratif.
- Nyaman untuk membaca informasi panjang.
- Memiliki perbedaan yang jelas antara heading, body text, label, dan metadata.

Jenis font dapat dieksplorasi selama proses implementasi. Pilihan akhirnya tidak harus dikunci sejak awal.

## 4. Layout & Application Structure

### 4.1 Main Workspace

Aplikasi menggunakan pendekatan workspace dengan navigasi utama yang konsisten.

Struktur awal dapat menggunakan:

- Sidebar untuk navigasi utama.
- Area konten utama untuk menampilkan halaman.
- Header sederhana untuk judul halaman, pencarian, dan tindakan yang relevan.

Sidebar sebaiknya tidak terlalu lebar dan tidak mendominasi area kerja.

Pengguna harus tetap memiliki ruang yang cukup untuk membaca dan mengelola informasi.

### 4.2 Navigation Direction

Navigasi dapat dikelompokkan berdasarkan aktivitas:

**Workspace**
- Dashboard
- Discover
- My Opportunities
- Calendar

**Personal Development**
- Learning
- Projects
- Achievements
- Notes

**System**
- Sources
- Collection Monitor
- Settings

Struktur tersebut merupakan gambaran awal. Pengelompokan dapat berubah jika alur penggunaan menunjukkan struktur yang lebih baik.

### 4.3 Content Area

Area utama harus menjadi fokus visual.

Gunakan:
- Heading yang jelas.
- Subheading seperlunya.
- Jarak antarbagian yang konsisten.
- Lebar konten yang nyaman dibaca.
- Komponen yang tidak terlalu padat.

Hindari menampilkan terlalu banyak informasi sekaligus.

## 5. Page Design Direction

### 5.1 Dashboard

Dashboard harus terasa seperti halaman ringkasan workspace pribadi.

Informasi yang dapat ditampilkan:
- Peluang yang baru ditemukan.
- Deadline terdekat.
- Peluang yang sedang diikuti.
- Aktivitas terbaru.
- Ringkasan perkembangan pribadi.

Tidak semua informasi harus ditampilkan dalam bentuk card.

Gunakan kombinasi teks, list, tabel sederhana, dan ringkasan kecil sesuai kebutuhan.

Dashboard tidak perlu dipenuhi grafik yang tidak memberikan informasi penting.

### 5.2 Opportunity Discovery

Halaman Discovery menjadi tempat utama untuk menjelajahi berbagai peluang.

Prioritas desain:
- Search yang mudah ditemukan.
- Filter kategori dan jenis peluang.
- Filter lokasi dan deadline.
- Sorting.
- Informasi ringkas setiap peluang.
- Akses menuju halaman detail.

Tampilan list atau table dapat menjadi pilihan utama.

Card tetap dapat digunakan jika memang membantu membandingkan atau menemukan informasi.

### 5.3 Opportunity Detail

Halaman detail harus mengutamakan informasi lengkap dan terstruktur.

Informasi dapat dikelompokkan menjadi:
- Overview.
- Organizer.
- Eligibility.
- Benefits.
- Important Dates.
- Registration.
- Source Information.

Informasi penting seperti deadline dan tautan pendaftaran harus mudah ditemukan.

Sumber asli dan waktu verifikasi juga perlu terlihat agar pengguna dapat memeriksa keakuratan informasi.

### 5.4 My Opportunities

Halaman ini berfungsi sebagai tempat mengelola peluang yang telah disimpan atau diikuti.

Tampilan dapat menggunakan:
- List.
- Table.
- Status indicator.
- Filter.
- Sorting.
- Quick actions.

Pengguna harus dapat memahami perkembangan setiap peluang tanpa membuka semua detail satu per satu.

### 5.5 Calendar

Calendar harus mengutamakan keterbacaan tanggal dan deadline.

Tampilan dapat dikembangkan dalam beberapa pendekatan, seperti:
- Monthly view.
- Weekly view.
- Agenda list.

Jangan membuat kalender terlalu dekoratif atau terlalu padat.

### 5.6 Personal Development

Bagian Learning, Projects, Achievements, dan Notes sebaiknya memiliki pendekatan seperti personal knowledge workspace.

Pengelolaan informasi harus terasa natural dan tidak terlalu kompleks.

### 5.7 Source Management

Halaman pengelolaan sumber dan proses pengumpulan informasi lebih cocok menggunakan tabel, status sederhana, dan informasi teknis yang relevan.

Tampilan ini tidak harus mengikuti gaya halaman utama secara persis, tetapi tetap menggunakan bahasa visual yang konsisten.

## 6. Component Direction

Komponen UI dikembangkan berdasarkan kebutuhan nyata aplikasi.

Komponen yang kemungkinan dibutuhkan:

- Sidebar.
- Header.
- Search input.
- Filter dropdown.
- Tabs.
- Data table.
- List item.
- Status badge.
- Dialog.
- Dropdown menu.
- Tooltip.
- Form input.
- Date picker.
- Empty state.
- Loading state.
- Notification.
- Command menu.

Komponen tidak harus dibuat sekaligus.

Prioritaskan komponen yang benar-benar digunakan dan hindari membuat abstraksi terlalu dini.

## 7. Interaction & Motion

Interaksi harus terasa ringan, cepat, dan mudah dipahami.

Prinsipnya:
- Gunakan animasi seperlunya.
- Hindari transisi yang terlalu panjang.
- Gunakan hover state yang halus.
- Berikan feedback ketika pengguna melakukan tindakan.
- Dialog dan dropdown harus terasa natural.
- Perubahan status harus mudah dipahami.

Tidak perlu menggunakan animasi hanya untuk membuat aplikasi terlihat lebih modern.

## 8. Responsive Design

Website harus dapat digunakan pada berbagai ukuran layar.

Desktop menjadi ruang kerja utama, sedangkan tablet dan mobile harus tetap nyaman digunakan.

Pada layar kecil:
- Sidebar dapat berubah menjadi navigasi yang lebih ringkas.
- Tabel dapat menggunakan layout alternatif.
- Konten harus tetap mudah dibaca.
- Tombol dan kontrol harus mudah dijangkau.
- Informasi penting tidak boleh hilang hanya karena ukuran layar berubah.

Responsive design perlu mempertimbangkan fungsi, bukan sekadar mengecilkan layout desktop.

## 9. Empty, Loading & Error States

Setiap halaman perlu memiliki kondisi tampilan yang jelas ketika belum memiliki data atau sedang memproses informasi.

Contoh:
- Empty state yang menjelaskan fungsi halaman.
- Loading state yang tidak mengganggu.
- Error state dengan informasi yang mudah dipahami.
- Feedback ketika data berhasil disimpan.
- Informasi ketika sumber gagal diperbarui.

Hindari ilustrasi dekoratif yang tidak diperlukan.

## 10. Design Quality & Anti-AI-Slop Direction

Hasil desain harus menghindari pola tampilan generik yang sering ditemukan pada dashboard hasil template.

Hal-hal yang perlu dihindari:

- Gradient berlebihan.
- Terlalu banyak card dengan desain seragam.
- Glassmorphism yang tidak memiliki fungsi.
- Shadow terlalu tebal.
- Border radius berlebihan pada seluruh elemen.
- Penggunaan warna aksen yang terlalu banyak.
- Ikon dekoratif yang tidak diperlukan.
- Grafik hanya untuk memenuhi ruang kosong.
- Heading terlalu besar tanpa alasan.
- Layout yang terlalu simetris dan monoton.
- Ilustrasi AI generik yang tidak memiliki hubungan dengan fungsi produk.

Desain harus terlihat seperti produk yang dirancang dengan pertimbangan UX, bukan sekadar kumpulan komponen UI.

## 11. Design System Evolution

Dokumen ini merupakan panduan arah desain, bukan aturan permanen.

Selama proses pengembangan:
- Desain dapat berubah berdasarkan hasil implementasi.
- Komponen dapat disederhanakan atau dikembangkan kembali.
- Layout dapat disesuaikan berdasarkan kebutuhan.
- Warna dan tipografi dapat dievaluasi.
- Pola interaksi dapat berubah jika ditemukan pengalaman yang lebih baik.

Setiap perubahan sebaiknya tetap mempertahankan prinsip utama: sederhana, konsisten, mudah digunakan, dan berorientasi pada informasi.

## 12. Final Design Direction

Produk ini harus terasa seperti perpaduan antara workspace pribadi dan sistem pengelolaan peluang.

Inspirasi utamanya adalah kesederhanaan Obsidian dan Notion, tetapi dengan identitas visualnya sendiri.

Prioritas tertinggi bukan membuat tampilan yang ramai atau terlihat canggih, melainkan membuat aplikasi yang:
- Nyaman digunakan setiap hari.
- Mudah dipahami.
- Cepat untuk dinavigasi.
- Rapi dalam menyajikan informasi.
- Konsisten pada setiap halaman.
- Fleksibel mengikuti perkembangan produk.

**Design philosophy: Less visual noise, more clarity.**