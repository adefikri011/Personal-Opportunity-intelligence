# ORVANTA — Design System & UI/UX Specification

| | |
|---|---|
| **Dokumen** | DESIGN.md |
| **Versi** | 3.0.0 |
| **Status** | Draft untuk review |
| **Produk** | ORVANTA — Personal Opportunity Intelligence Workspace |
| **Dokumen terkait** | `PRD.md` (apa & kenapa), `ARCHITECTURE.md` (bagaimana secara teknis) |
| **Stack UI** | Next.js, Tailwind CSS, shadcn/ui (Radix), Lucide, Sonner, cmdk, TanStack Table |

---

## 0. Cara Memakai Dokumen Ini

Dokumen ini adalah **spesifikasi**, bukan sekadar inspirasi. Setiap angka (px, warna, durasi) adalah nilai default yang dipakai saat implementasi, kecuali ada keputusan tertulis di *Decision Log* (bagian 17).

**Status keputusan**

| Label | Arti |
|---|---|
| 🔒 **Locked** | Sudah final. Mengubahnya butuh entri di Decision Log. |
| 🟡 **Provisional** | Nilai awal yang masuk akal, boleh diubah setelah dicoba di UI nyata. |

**Aturan penyelesaian konflik** (urutan prioritas):

1. Aksesibilitas (bagian 14)
2. Keterbacaan konten
3. Konsistensi dengan dokumen ini
4. Preferensi estetika

**Konvensi penulisan**

- Satuan `px` adalah acuan desain. Di kode gunakan skala Tailwind (`4px = 1 unit`).
- `[sp-N]` berarti token spacing ke-N (lihat 3.2).
- Contoh teks UI ditulis dalam Bahasa Indonesia sesuai keputusan D-04.

---

## 1. Visi & Prinsip

### 1.1 Visi

ORVANTA adalah ruang kerja pribadi untuk menemukan, mengelola, dan mendokumentasikan peluang selama kuliah. Terasa seperti aplikasi produktivitas yang matang, bukan dashboard template.

Referensi pendekatan: **Obsidian** (workspace minimalis, fokus konten) dan **Notion** (hierarki halaman bersih, fleksibel). Keduanya referensi, bukan untuk ditiru persis.

> **Design philosophy: Less visual noise, more clarity.**

### 1.2 Prinsip & cara mengujinya

| # | Prinsip | Uji (pertanyaan saat review) |
|---|---|---|
| P1 | **Simplicity first** | Jika elemen ini dihapus, apakah pengguna kehilangan kemampuan melakukan sesuatu? Jika tidak, hapus. |
| P2 | **Content first** | Apakah judul, deadline, dan status terbaca dalam < 2 detik tanpa terganggu dekorasi? |
| P3 | **Minimal but functional** | Apakah pencarian, filter, status, dan aksi utama bisa ditemukan tanpa membuka menu tersembunyi? |
| P4 | **Consistency** | Apakah pola yang sama (form, tabel, dialog) tampil identik di halaman lain? |
| P5 | **Calm for long use** | Apakah layar nyaman dilihat 2 jam? Tidak ada elemen berkedip, kontras berlebihan, atau warna aksen berserakan. |
| P6 | **Trustworthy data** | Apakah sumber dan waktu verifikasi terlihat pada informasi penting? |
| P7 | **Flexible** | Perubahan token/komponen cukup di satu tempat, bukan di banyak file. |

---

## 2. Status Keputusan Desain

| ID | Keputusan | Nilai | Status |
|---|---|---|---|
| D-01 | Font UI | Inter (variable) | 🟡 |
| D-02 | Font monospace | JetBrains Mono | 🟡 |
| D-03 | Warna aksen | Indigo `#3B5BDB` (light) / `#7C93F5` (dark) | 🟡 |
| D-04 | Bahasa UI | Bahasa Indonesia; kode & nama teknis tetap Inggris | 🟡 |
| D-05 | Base spacing unit | 4px | 🔒 |
| D-06 | Tinggi kontrol default | 36px (desktop), 44px (touch) | 🔒 |
| D-07 | Radius default | 6px | 🔒 |
| D-08 | Elevation | Border dulu; shadow hanya untuk elemen melayang | 🔒 |
| D-09 | Gradient dekoratif | Tidak dipakai | 🔒 |
| D-10 | Mode tema | Light + Dark, default mengikuti sistem | 🔒 |
| D-11 | Tampilan utama koleksi | List/table; card hanya jika membantu membandingkan | 🔒 |
| D-12 | Validasi form | Saat blur pertama, lalu real-time setelah error muncul | 🔒 |
| D-13 | Penandaan field | Field **opsional** yang diberi label, bukan yang wajib | 🔒 |

---

## 3. Foundations

### 3.1 Grid & Satuan

- Semua dimensi (padding, margin, gap, tinggi) kelipatan **4px**. Pengecualian: border 1px, focus ring 2px, garis 1.5px pada ikon.
- Tinggi baris teks selalu kelipatan 4px (16, 20, 24, 28, 32).
- Elemen interaktif tidak boleh lebih kecil dari **32×32px** di desktop dan **44×44px** di layar sentuh (area sentuh boleh diperluas dengan padding tak terlihat).

### 3.2 Skala Spacing 🔒

| Token | px | Tailwind | Pemakaian utama |
|---|---|---|---|
| `sp-0.5` | 2 | `0.5` | Celah ikon–badge, offset kecil |
| `sp-1` | 4 | `1` | Judul–deskripsi kecil, gap ikon-teks pada badge |
| `sp-1.5` | 6 | `1.5` | Label→kontrol, kontrol→helper |
| `sp-2` | 8 | `2` | Gap tombol, ikon–label, item daftar rapat |
| `sp-3` | 12 | `3` | Padding horizontal kontrol, antar opsi checkbox |
| `sp-4` | 16 | `4` | Padding kartu, gap kolom form, label→konten blok |
| `sp-5` | 20 | `5` | **Jarak antar field** dalam satu grup |
| `sp-6` | 24 | `6` | Padding dialog, form→aksi, antar blok halaman |
| `sp-8` | 32 | `8` | **Jarak antar grup/section**, padding halaman desktop |
| `sp-10` | 40 | `10` | Antar section besar di detail page |
| `sp-12` | 48 | `12` | Padding vertikal empty state |
| `sp-16` | 64 | `16` | Padding bawah halaman |

**Aturan memilih spacing: proximity**

> Semakin erat hubungan dua elemen, semakin kecil jaraknya. Jarak di dalam grup harus selalu **lebih kecil** daripada jarak antar grup.

Hierarki jarak vertikal baku:

```text
Dalam satu field (label ↔ kontrol ↔ helper)    6px
Antar field dalam satu grup                    20px
Judul grup ↔ field pertama                     16px
Antar grup / section                           32px
Form ↔ area aksi                               24px–32px
Antar section besar halaman                    40px
```

### 3.3 Tipografi

**Font** 🟡: Inter variable via `next/font` (subset `latin`, `display: swap`). Fallback: `ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`. Monospace: JetBrains Mono, fallback `ui-monospace, SFMono-Regular, Menlo, monospace`.

**Skala** 🔒 (ukuran/line-height dalam px)

| Token | Ukuran / LH | Weight | Letter-spacing | Dipakai untuk |
|---|---|---|---|---|
| `title` (h1) | 24 / 32 | 600 | -0.01em | Judul halaman. **Satu per halaman.** |
| `heading` (h2) | 18 / 28 | 600 | -0.005em | Judul section |
| `subheading` (h3) | 15 / 24 | 600 | 0 | Sub-section, judul grup form |
| `body` | 14 / 20 | 400 | 0 | Teks UI default, isi tabel, input |
| `body-reading` | 15 / 26 | 400 | 0 | Deskripsi peluang, catatan (teks panjang) |
| `label` | 13 / 20 | 500 | 0 | Label form, header kolom filter |
| `caption` | 12 / 16 | 400 | 0 | Metadata, helper, pesan error, timestamp |
| `caption-strong` | 12 / 16 | 500 | 0 | Badge, header kolom tabel |
| `mono` | 13 / 20 | 400 | 0 | Kode, URL, ID teknis, log |

**Aturan**

- Hanya dua weight untuk teks biasa: **400** dan **500**. Weight **600** khusus heading.
- Tanpa weight 700+. Tanpa teks kapital semua (uppercase) kecuali singkatan.
- Angka di tabel, tanggal, dan statistik memakai `font-variant-numeric: tabular-nums`.
- Panjang baris teks bacaan: **maksimum 68 karakter** (± 720px pada 15px).
- Tidak ada ukuran heading di atas 24px di dalam aplikasi (tidak ada "hero").
- Warna teks hanya dari token: `fg`, `fg-secondary`, `fg-tertiary`.
- Perataan: kiri. Tidak ada teks rata tengah kecuali empty state dan error page.
- Judul sentence case: "Peluang saya", bukan "Peluang Saya".

### 3.4 Warna

Prinsip: netral sebagai fondasi, **satu** warna aksen, warna status hanya untuk makna.

#### 3.4.1 Token Light 🟡

| Token | Hex | Fungsi |
|---|---|---|
| `bg` | `#FBFBFA` | Latar halaman |
| `surface` | `#FFFFFF` | Input, kartu, dialog, popover |
| `surface-muted` | `#F4F4F2` | Latar sidebar, header tabel, area sekunder |
| `surface-hover` | `#EFEFED` | Hover baris/item |
| `surface-active` | `#E8E8E5` | Pressed / item aktif di sidebar |
| `border` | `#E6E6E3` | Pembatas halus (tabel, kartu, header) |
| `border-strong` | `#CFCFCA` | Border input & kontrol |
| `fg` | `#1F1F1E` | Teks utama |
| `fg-secondary` | `#5F5F5B` | Teks sekunder, deskripsi |
| `fg-tertiary` | `#747470` | Placeholder, metadata (minimum kontras teks) |
| `fg-disabled` | `#A8A8A3` | Teks disabled (dikecualikan dari syarat kontras) |
| `accent` | `#3B5BDB` | Tombol primer, link, fokus, item terpilih |
| `accent-hover` | `#3451C7` | Hover tombol primer |
| `accent-subtle` | `#EDF0FD` | Latar baris terpilih, badge info |
| `accent-fg` | `#FFFFFF` | Teks di atas `accent` |
| `success` / `success-subtle` | `#1B7F4B` / `#E8F5EE` | Diterima, berhasil |
| `warning` / `warning-subtle` | `#8F5B00` / `#FFF4DB` | Deadline dekat, perlu perhatian |
| `danger` / `danger-subtle` | `#C2332B` / `#FDECEA` | Error, terlambat, hapus |

#### 3.4.2 Token Dark 🟡

| Token | Hex |
|---|---|
| `bg` | `#191919` |
| `surface` | `#202020` |
| `surface-muted` | `#262626` |
| `surface-hover` | `#2B2B2B` |
| `surface-active` | `#333333` |
| `border` | `#2E2E2E` |
| `border-strong` | `#434343` |
| `fg` | `#ECECEB` |
| `fg-secondary` | `#A3A3A0` |
| `fg-tertiary` | `#8C8C88` |
| `fg-disabled` | `#5E5E5B` |
| `accent` / `accent-hover` / `accent-subtle` | `#7C93F5` / `#93A6F8` / `#232A4A` |
| `accent-fg` | `#10131F` |
| `success` / `success-subtle` | `#4CC38A` / `#16281F` |
| `warning` / `warning-subtle` | `#E5B454` / `#2D2410` |
| `danger` / `danger-subtle` | `#F27A72` / `#301A19` |

> **Wajib:** semua pasangan teks/latar diverifikasi dengan alat kontras (WCAG 2.2 AA: 4.5:1 teks normal, 3:1 teks besar & komponen UI) sebelum token dikunci. Nilai di atas adalah titik awal.

#### 3.4.3 Aturan pemakaian warna

- Aksen **tidak dipakai** sebagai warna latar area besar. Hanya: tombol primer, link, fokus, item terpilih, indikator tab aktif.
- Warna status selalu didampingi **teks** (tidak mengandalkan warna saja).
- Maksimum **1 tombol primer** per area (halaman, dialog, atau sheet).
- Dilarang: gradient dekoratif, warna aksen kedua, warna acak per kategori peluang.
- Kategori peluang dibedakan dengan **teks**, bukan warna.

#### 3.4.4 Implementasi token (CSS variables)

Token dipetakan ke nama variabel shadcn agar komponen bawaan ikut berubah.

```css
/* src/app/globals.css */
:root {
  --background: #fbfbfa;
  --foreground: #1f1f1e;
  --card: #ffffff;
  --card-foreground: #1f1f1e;
  --popover: #ffffff;
  --popover-foreground: #1f1f1e;
  --primary: #3b5bdb;
  --primary-foreground: #ffffff;
  --secondary: #f4f4f2;
  --secondary-foreground: #1f1f1e;
  --muted: #f4f4f2;
  --muted-foreground: #5f5f5b;
  --accent: #efefed;            /* hover netral milik shadcn */
  --accent-foreground: #1f1f1e;
  --destructive: #c2332b;
  --border: #e6e6e3;
  --input: #cfcfca;
  --ring: #3b5bdb;
  --radius: 0.375rem;           /* 6px */

  /* token tambahan ORVANTA */
  --fg-tertiary: #747470;
  --surface-hover: #efefed;
  --surface-active: #e8e8e5;
  --accent-subtle: #edf0fd;
  --success: #1b7f4b;  --success-subtle: #e8f5ee;
  --warning: #8f5b00;  --warning-subtle: #fff4db;
  --danger:  #c2332b;  --danger-subtle:  #fdecea;
}

.dark {
  --background: #191919;
  --foreground: #ececeb;
  --card: #202020;
  --popover: #202020;
  --primary: #7c93f5;
  --primary-foreground: #10131f;
  --muted: #262626;
  --muted-foreground: #a3a3a0;
  --accent: #2b2b2b;
  --destructive: #f27a72;
  --border: #2e2e2e;
  --input: #434343;
  --ring: #7c93f5;
  /* …token tambahan dark sesuai 3.4.2 */
}
```

> Catatan: `--accent` pada shadcn berarti *hover netral*, bukan warna aksen merek. Warna merek = `--primary`. Hindari kebingungan ini saat menulis kelas.

### 3.5 Border, Radius, Elevation

**Border** 🔒: 1px, warna `border` (pembatas) atau `border-strong` (kontrol interaktif).

**Radius** 🔒

| Token | px | Dipakai |
|---|---|---|
| `radius-sm` | 4 | Badge, checkbox, tooltip, tag |
| `radius-md` | 6 | **Default**: tombol, input, select, item menu, item sidebar |
| `radius-lg` | 8 | Dialog, sheet, popover, kartu, command menu |
| `radius-full` | 9999 | Avatar, dot status, switch |

Tidak ada radius di atas 8px kecuali `full`. Tidak semua elemen dibulatkan: tabel dan pembagi tetap lurus.

**Elevation** 🔒 (border dulu, shadow terakhir)

| Level | Elemen | Style |
|---|---|---|
| 0 | Halaman, kartu, tabel | Tanpa shadow, hanya border |
| 1 | Dropdown, popover, tooltip | `0 4px 12px rgb(0 0 0 / 0.08)` + border |
| 2 | Dialog, sheet, command menu | `0 8px 24px rgb(0 0 0 / 0.12)` + border |

Mode dark: shadow `rgb(0 0 0 / 0.4)`, pemisah utama tetap border.

**Focus ring** 🔒

- Semua elemen fokus: `outline: 2px solid var(--ring); outline-offset: 2px`, hanya `:focus-visible`.
- Input/textarea/select: border berubah ke `ring` + `box-shadow: 0 0 0 3px` aksen 20% (tanpa offset).
- Ring tidak boleh dihilangkan (`outline: none`) tanpa pengganti.

### 3.6 Ikonografi

- Library: **Lucide**. Stroke **1.5px**. Ukuran: **16px** (default, di dalam teks/tombol/sidebar), **20px** (aksi mandiri, empty state jika perlu), 14px (di dalam badge/pesan error).
- Warna ikon mengikuti teks (`currentColor`). Ikon dekoratif berwarna dilarang.
- Gap ikon–label: 8px (6px pada tombol `sm`).
- Ikon hanya dipakai jika **menambah makna atau mempercepat pemindaian**. Item tabel/list tidak perlu ikon di setiap baris.
- Tombol hanya-ikon wajib punya `aria-label` dan tooltip.

### 3.7 Motion 🟡

| Token | Durasi | Easing | Dipakai |
|---|---|---|---|
| `motion-fast` | 100ms | `ease-out` | Hover, perubahan warna, tekan tombol |
| `motion-base` | 150ms | `cubic-bezier(0.2, 0, 0, 1)` | Buka dropdown/popover/tooltip, tab |
| `motion-slow` | 200ms | `cubic-bezier(0.2, 0, 0, 1)` | Dialog, sheet, sidebar collapse |

- Animasi hanya `opacity`, `transform`, dan `background-color`/`border-color`. Jangan animasikan `width/height/top/left`.
- Dialog: fade + geser/zoom 4px. Sheet: geser dari tepi. Tidak ada bounce, spring berlebihan, atau animasi masuk berulang saat halaman dimuat.
- Skeleton: pulse 1.5s, amplitudo halus (opacity 1 → 0.6).
- Hormati `prefers-reduced-motion: reduce`: matikan semua transisi non-esensial (transisi 0ms, tanpa pulse).
- Tidak ada animasi yang melebihi 300ms.

### 3.8 Z-Index

| Lapisan | z-index |
|---|---|
| Konten | 0 |
| Sticky (header tabel, bar aksi form) | 10 |
| App header | 20 |
| Sidebar mobile (drawer) | 30 |
| Dropdown, popover, select | 40 |
| Overlay + dialog/sheet | 50 |
| Command menu | 55 |
| Toast | 60 |
| Tooltip | 70 |

### 3.9 Breakpoint 🔒

| Nama | Min width | Perilaku utama |
|---|---|---|
| (default) | 0 | Mobile: sidebar jadi drawer, tabel → list |
| `sm` | 640 | Form 2 kolom diperbolehkan di dialog lebar |
| `md` | 768 | Tablet: sidebar rail 56px (ikon saja) |
| `lg` | 1024 | Desktop: sidebar penuh 240px |
| `xl` | 1280 | Lebar konten maksimum tercapai |
| `2xl` | 1536 | Konten tetap di tengah, tidak melebar |

---

## 4. Layout & App Shell

### 4.1 Struktur

```text
┌────────────┬───────────────────────────────────────────┐
│            │ Header 48px  [breadcrumb]      [⌘K] [aksi]│
│  Sidebar   ├───────────────────────────────────────────┤
│   240px    │                                           │
│            │   Content (padding 32px, max-w 1200px)    │
│            │                                           │
└────────────┴───────────────────────────────────────────┘
```

| Elemen | Spesifikasi |
|---|---|
| Sidebar | Lebar **240px** (≥1024), rail **56px** (768–1023), drawer 280px (<768). Latar `surface-muted`, border kanan 1px. |
| Header | Tinggi **48px**, sticky, latar `bg`, border bawah 1px. Padding horizontal sama dengan padding halaman. |
| Konten | Latar `bg`. Dapat di-scroll terpisah dari sidebar. |
| Padding halaman | **32px** (≥1024), **24px** (768–1023), **16px** (<768). Padding atas 32px, bawah 64px. |

### 4.2 Lebar konten maksimum

| Tipe halaman | Max-width | Catatan |
|---|---|---|
| List / tabel (Discover, Peluang Saya, Sumber) | 1200px | Rata kiri, tidak center-justify tabel |
| Detail peluang | 960px | Utama 640 + gap 40 + aside 280 |
| Bacaan / catatan / editor | 720px | ≈ 68 karakter |
| Form halaman penuh | 640px | Settings: 720px |
| Dashboard | 1200px | Grid 12 kolom, gap 24px |

### 4.3 Sidebar

| Properti | Nilai |
|---|---|
| Header sidebar | Tinggi 48px: logo/nama ORVANTA (16px, 600), padding 0 16px |
| Padding area menu | 8px kiri-kanan, 8px atas |
| Item | Tinggi **32px**, padding 0 8px, radius 6px, gap ikon–label 8px, teks `body` 14/20 |
| Item hover | `surface-hover` |
| Item aktif | `surface-active`, teks `fg` weight 500. **Bukan** warna aksen. |
| Jarak antar item | 2px |
| Label grup | Teks `caption-strong` 12/16, `fg-tertiary`, padding 0 8px, margin-bawah 4px |
| Jarak antar grup | **16px** di atas label grup |
| Footer sidebar | Tinggi 48px: Pengaturan + tema/avatar, border atas 1px |
| Collapse | Tombol atau shortcut `⌘B`/`Ctrl+B`. Durasi `motion-slow`. Rail menampilkan tooltip nama item. |
| Badge hitungan | Teks `caption` `fg-tertiary`, rata kanan. Tanpa bulatan merah. |

**Pengelompokan navigasi** 🟡

| Grup | Item |
|---|---|
| Workspace | Dashboard · Discover · Peluang Saya · Kalender |
| Pengembangan Diri | Belajar · Proyek · Pencapaian · Catatan |
| Sistem | Sumber · Monitor Koleksi · Pengaturan |

Item yang fiturnya belum dirilis **tidak ditampilkan** (bukan ditampilkan disabled).

### 4.4 Header

Isi (kiri → kanan): tombol sidebar (mobile/tablet) · breadcrumb atau judul konteks · spacer · pemicu pencarian global (tombol 32px dengan teks "Cari…" dan hint `⌘K`) · aksi kontekstual halaman · avatar/menu.

Judul halaman (h1) berada di **area konten**, bukan di header. Header hanya konteks navigasi.

### 4.5 Page Header (di dalam konten)

```text
Title 24/32                                   [Secondary] [Primary]
Deskripsi 14/20 fg-secondary (opsional)
   ↕ 24px
Toolbar (search + filter)
   ↕ 16px
Konten
```

- Jarak judul → deskripsi: **4px**.
- Aksi halaman rata kanan, sejajar dengan baris judul, gap tombol **8px**.
- Pada mobile: aksi turun di bawah judul, jarak 12px.

---

## 5. Form (Spesifikasi Lengkap) 🔒

Bagian paling rinci karena form dipakai di hampir setiap fitur.

### 5.1 Anatomi field

```text
Label (13/20, 500)                 [Opsional]
   ↕ 6px
┌──────────────────────────────────────┐
│ Input  h36 · px12 · radius 6         │
└──────────────────────────────────────┘
   ↕ 6px
Helper text (12/16 fg-secondary)
— atau —
⚠ Pesan error (12/16 danger)
```

- Helper dan error **menempati slot yang sama**. Error menggantikan helper (tidak ditumpuk), kecuali helper berisi format wajib; di kasus itu helper tetap tampil dan error ditambahkan di bawahnya dengan jarak 4px.
- Tinggi layout tidak boleh melompat berlebihan: error maksimum 2 baris.

### 5.2 Tabel spacing form (acuan baku)

| Hubungan | Jarak | Tailwind |
|---|---|---|
| Label → kontrol | **6px** | `gap-1.5` |
| Kontrol → helper/error | **6px** | `gap-1.5` |
| Field → field (satu grup, vertikal) | **20px** | `space-y-5` |
| Kolom → kolom (baris 2 kolom) | **16px** | `gap-x-4` |
| Judul grup → field pertama | **16px** | `mb-4` |
| Judul grup → deskripsi grup | **4px** | `mt-1` |
| Grup → grup | **32px** | `space-y-8` |
| Checkbox/radio ↔ labelnya | **8px** | `gap-2` |
| Opsi checkbox/radio (vertikal) | **12px** | `space-y-3` |
| Opsi radio/chip (horizontal) | **16px** | `gap-4` |
| Form → area tombol (dialog) | **24px** | `mt-6` |
| Form → area tombol (halaman) | **32px** + garis pemisah + padding atas 24px | `mt-8 border-t pt-6` |
| Tombol ↔ tombol | **8px** | `gap-2` |
| Error ringkasan (atas form) → field pertama | **24px** | `mb-6` |
| Field → catatan kaki form | **16px** | `mt-4` |

### 5.3 Ukuran kontrol

| Ukuran | Tinggi | Padding X | Teks | Dipakai |
|---|---|---|---|---|
| `sm` | 32px | 10px | 13/20 | Toolbar tabel, filter, kontrol padat |
| `md` (default) | **36px** | 12px | 14/20 | Semua form |
| `lg` | 40px | 14px | 14/20 | Pencarian utama Discover |
| Touch | **44px** | 12px | **16px** | Semua kontrol di perangkat sentuh (cegah zoom otomatis iOS) |

| Kontrol | Spesifikasi |
|---|---|
| Textarea | Padding 8×12, min-height **96px** (±3 baris), resize vertikal saja, maks 320px lalu scroll |
| Select/Combobox | Sama dengan input; ikon chevron 16px, padding kanan 36px |
| Checkbox | Kotak 16×16, radius 4, border `border-strong`; area klik label penuh; tinggi baris 20px |
| Radio | Lingkaran 16×16; aturan sama dengan checkbox |
| Switch | 32×18, knob 14px; label di kiri atau kanan dengan jarak 12px |
| Date picker | Trigger setinggi input, ikon kalender 16px di kanan; popover lebar 280px |
| Input dengan ikon | Ikon 16px, jarak 10px dari tepi, padding teks bergeser jadi 36px |
| Tag/chip input | Chip tinggi 24px, radius 4, gap 4px, padding 0 8px |

**Lebar field mengikuti isi, bukan selalu 100%**

| Jenis | Lebar |
|---|---|
| Judul, URL, deskripsi singkat | 100% kontainer |
| Tanggal | 160–200px |
| Waktu | 120px |
| Angka / nominal | 160px |
| Kode pendek | 120px |
| Select kategori | 100% di mobile, 240px+ di desktop atau separuh kolom |

### 5.4 State kontrol

| State | Border | Latar | Teks | Catatan |
|---|---|---|---|---|
| Default | `border-strong` | `surface` | `fg` | Placeholder `fg-tertiary` |
| Hover | `#BDBDB8` (light) | `surface` | `fg` | `motion-fast` |
| Focus | `accent` | `surface` | `fg` | Ring 3px aksen 20% |
| Filled | `border-strong` | `surface` | `fg` | – |
| Disabled | `border` | `surface-muted` | `fg-disabled` | `cursor: not-allowed`; tidak ikut submit |
| Read-only | `border` | `surface-muted` | `fg` | Bisa difokus & disalin |
| Error | `danger` | `surface` | `fg` | Ring merah 20% saat fokus; `aria-invalid="true"` |
| Loading | seperti default | seperti default | – | Spinner 16px di kanan; kontrol tidak dinonaktifkan kecuali saat submit |

### 5.5 Label, wajib, & opsional 🔒

- Label **selalu tampak** di atas kontrol. Placeholder bukan pengganti label.
- Format label: sentence case, tanpa titik dua, maksimum 3 kata ("Tanggal deadline", "Tautan pendaftaran").
- **Field opsional** ditandai teks `Opsional` (`caption`, `fg-tertiary`) rata kanan pada baris label. Field wajib **tidak** diberi tanda bintang.
- Bila seluruh field wajib, tampilkan satu catatan di atas form: "Semua kolom wajib diisi kecuali yang ditandai Opsional."
- Placeholder memberi **contoh**, bukan instruksi: `https://contoh.id/beasiswa`, bukan "Masukkan URL".

### 5.6 Validasi & error 🔒

**Kapan validasi berjalan**

1. **Saat blur pertama** pada field yang sudah disentuh dan berisi nilai (field kosong yang hanya dilewati tidak langsung dianggap salah).
2. Setelah sebuah field menampilkan error, validasi **real-time** (on change) sampai valid.
3. **Saat submit**: validasi seluruh field. Fokus dipindahkan ke field error pertama (scroll dengan offset 80px agar tidak tertutup header).
4. Field yang valid tidak menampilkan tanda centang hijau (mengurangi noise).

**Format pesan error** — rumus: *apa yang salah + cara memperbaikinya*, 1 kalimat, tanpa menyalahkan pengguna.

| Kasus | Pesan |
|---|---|
| Kosong | "Judul wajib diisi." |
| URL tidak valid | "Masukkan tautan lengkap, misalnya https://contoh.id." |
| Tanggal lewat | "Deadline sudah lewat. Pilih tanggal hari ini atau setelahnya." |
| Terlalu panjang | "Maksimal 120 karakter. Saat ini 134." |
| Duplikat | "Peluang ini sudah ada: *Nama peluang*. Buka yang sudah ada?" |
| Tanggal akhir < awal | "Tanggal selesai harus setelah tanggal mulai." |
| Server gagal | "Gagal menyimpan. Periksa koneksi lalu coba lagi." |

**Tampilan error**

- Teks `caption` 12/16, warna `danger`, ikon 14px di kiri (gap 4px).
- Dikaitkan dengan `aria-describedby`; kontrol diberi `aria-invalid`.
- Error per-field **tidak** memakai `role="alert"` (agar pembaca layar tidak ramai); hanya ringkasan error saat submit yang memakai `role="alert"`.
- **Ringkasan error** di atas form hanya bila form memiliki **> 8 field** atau terbagi beberapa grup: kotak `danger-subtle`, border `danger`, padding 12px 16px, radius 6, berisi daftar tautan ke field bermasalah.

### 5.7 Penempatan & perilaku tombol aksi 🔒

| Konteks | Penempatan |
|---|---|
| Dialog / Sheet | Footer, rata **kanan**: `[Batal]` (secondary/ghost) lalu `[Simpan]` (primer) di paling kanan |
| Form halaman penuh | Di bawah form, rata kanan, urutan sama. Saat ada perubahan belum disimpan, bar aksi menjadi **sticky** di bawah (tinggi 56px, border atas, latar `bg`) |
| Mobile (<640px) | Tombol selebar penuh, bertumpuk, primer di atas, jarak 8px |

**Label tombol**: kata kerja + objek ("Simpan peluang", "Tambah catatan"). Hindari "OK", "Submit", "Ya".

**State submit**

1. Klik → tombol primer menampilkan spinner 16px + teks berubah ("Menyimpan…"), **lebar tombol tetap** (tidak bergeser).
2. Seluruh tombol dalam form dinonaktifkan (cegah double-submit). Field menjadi read-only.
3. Sukses → toast sukses; dialog tertutup / navigasi ke halaman tujuan.
4. Gagal → form kembali aktif, **semua input dipertahankan**, error tampil (inline + toast bila kegagalan umum).

**Perubahan belum disimpan**: bila pengguna menutup dialog/meninggalkan halaman dengan form *dirty*, tampilkan konfirmasi "Buang perubahan?" (aksi destruktif: "Buang", default fokus pada "Lanjutkan mengedit").

### 5.8 Lebar & komposisi form

| Konteks | Lebar |
|---|---|
| Dialog default | 480px |
| Dialog dengan 2 kolom | 640px (kolom 1fr 1fr, gap 16px; mobile 1 kolom, gap vertikal 20px) |
| Sheet form | 480px (sempit) / 640px (lebar) |
| Form halaman | maksimum 640px, **rata kiri** |
| Settings | 720px |

- Hindari form > 8 field di satu dialog: gunakan sheet atau halaman.
- Form panjang dipecah menjadi **grup** dengan judul `subheading` 15/24 dan garis pemisah **tidak** dipakai di antara grup (cukup jarak 32px).
- Urutan field mengikuti urutan pikiran pengguna, bukan urutan kolom database.

### 5.9 Spesifikasi form: Tambah / Ubah Peluang

Dialog lebar 640px (sheet di mobile). Judul: "Tambah peluang".

**Mode masuk**: Tabs `Dari tautan` · `Manual` (tinggi tab 36px, jarak tab ke form 24px).

*Dari tautan*: satu field URL + tombol "Ambil data" (sejajar, gap 8px). Hasil ekstraksi mengisi form Manual untuk ditinjau sebelum disimpan, dengan penanda "Terisi otomatis" (`caption`, `fg-tertiary`) di label field.

**Grup 1 — Informasi dasar**

| Field | Kontrol | Lebar | Wajib | Validasi |
|---|---|---|---|---|
| Judul | Input | 100% | Ya | 3–120 karakter |
| Penyelenggara | Input | 100% | Ya | 2–100 karakter |
| Jenis peluang | Select | 1 kolom | Ya | enum |
| Mode | Select (Online/Onsite/Hybrid) | 1 kolom | Ya | enum |
| Lokasi | Input | 100% | Opsional | Wajib bila mode ≠ Online |
| Deskripsi | Textarea (min 96px) | 100% | Opsional | ≤ 5000 karakter, penghitung muncul saat > 80% |

**Grup 2 — Tanggal penting**

| Field | Kontrol | Lebar | Wajib | Validasi |
|---|---|---|---|---|
| Deadline pendaftaran | Date + Time | 200 + 120px | Ya* | ≥ hari ini |
| Tanpa deadline (rolling) | Switch | – | Opsional | *Bila aktif, deadline disembunyikan* |
| Tanggal mulai | Date | 200px | Opsional | – |
| Tanggal selesai | Date | 200px | Opsional | ≥ tanggal mulai |
| Zona waktu | Select | 240px | Ya | Default Asia/Jakarta (WIB) |

**Grup 3 — Pendaftaran & manfaat**

| Field | Kontrol | Lebar | Wajib |
|---|---|---|---|
| Tautan pendaftaran | Input URL | 100% | Opsional |
| Tautan sumber | Input URL | 100% | Ya |
| Pendanaan | Radio (Penuh / Sebagian / Tidak ada) | – | Opsional |
| Nilai manfaat | Dua input angka (min–maks), prefix "Rp" | 160px masing-masing | Opsional |
| Syarat kelayakan | Textarea | 100% | Opsional |

Footer dialog: `[Batal]` `[Simpan peluang]`.
Setelah sukses: toast "Peluang berhasil disimpan." + aksi "Lihat".

### 5.9a Spesifikasi form lain (ringkas)

| Form | Wadah | Field inti | Catatan |
|---|---|---|---|
| Ubah status peluang | Popover/dropdown | Status, catatan singkat (opsional) | Tanpa dialog, perubahan langsung dengan toast "Urungkan" |
| Tambah catatan | Halaman editor 720px | Judul, isi (rich text), relasi peluang | Autosave tiap 2 detik setelah berhenti mengetik, indikator "Tersimpan" di header |
| Tambah sumber | Dialog 480px | Nama, tipe (RSS/API/Web), URL, jadwal | Tombol "Uji sumber" sebelum simpan |
| Pengaturan | Halaman 720px | Profil, zona waktu, tema, notifikasi | Setiap grup dapat disimpan terpisah |
| Login | Halaman, kolom 360px di tengah | Email, kata sandi | Satu-satunya halaman dengan konten di tengah |

### 5.10 Pencarian & filter

| Properti | Nilai |
|---|---|
| Search input (halaman) | Tinggi 40px (`lg`), lebar fleksibel maks 480px, ikon cari 16px di kiri |
| Debounce | 300ms; indikator spinner kecil di kanan saat memuat |
| Hapus | Tombol `×` 16px muncul saat ada isi; `Esc` mengosongkan |
| Filter bar | Tinggi kontrol 32px (`sm`), gap 8px, wrap ke baris berikut dengan gap vertikal 8px |
| Filter aktif | Tombol menampilkan nilai ("Jenis: Beasiswa"), border `accent`, latar `accent-subtle` |
| Hapus semua filter | Tautan teks "Atur ulang" di ujung kanan filter bar, muncul hanya jika ada filter aktif |
| State di URL | `?q=&jenis=&lokasi=&urut=` (via `nuqs`); filter dapat dibagikan |
| Jarak | Search → filter bar 12px; filter bar → tabel 16px |

---

## 6. Komponen

### 6.1 Tombol

| Varian | Latar | Teks | Border | Dipakai |
|---|---|---|---|---|
| Primary | `accent` | `accent-fg` | – | Aksi utama (maks 1 per area) |
| Secondary | `surface` | `fg` | `border-strong` | Aksi sekunder (Batal, Filter) |
| Ghost | transparan | `fg-secondary` | – | Aksi tersier, toolbar, ikon |
| Destructive | `danger` | putih | – | Hapus, buang |
| Link | transparan | `accent` | – | Navigasi inline; garis bawah saat hover |

| Ukuran | Tinggi | Padding X | Teks | Gap ikon |
|---|---|---|---|---|
| sm | 32 | 12 | 13/20 | 6 |
| md | 36 | 14 | 14/20 | 8 |
| lg | 40 | 16 | 14/20 | 8 |
| icon | 32 / 36 | – | – | persegi |

- Radius 6px, weight 500.
- Hover: primary → `accent-hover`; secondary/ghost → `surface-hover`. Pressed: `surface-active`. Disabled: opacity 0.5, tanpa hover.
- Tombol destruktif tidak pernah menjadi satu-satunya tombol yang bisa difokus otomatis pada dialog konfirmasi.

### 6.2 Badge & indikator status

| Varian | Spesifikasi |
|---|---|
| Badge (default) | Tinggi 20px, padding 0 8px, radius 4, teks `caption-strong` 12/16, latar `*-subtle`, teks warna status |
| Status dot (tabel padat) | Dot 6px `radius-full` + teks `body`/`caption`, gap 8px, **tanpa latar** |

**Pemetaan status peluang pengguna** (warna dibatasi, lihat PRD §9.3)

| Status | Label UI | Warna |
|---|---|---|
| saved | Tersimpan | Netral |
| preparing | Menyiapkan | Aksen |
| applied | Sudah daftar | Aksen |
| in_review | Dalam seleksi | Aksen |
| accepted | Diterima | Success |
| rejected | Tidak lolos | Netral (bukan merah, agar tidak menekan) |
| withdrawn | Dibatalkan | Netral |
| missed | Terlewat | Danger |

### 6.3 Data Table

| Properti | Nilai |
|---|---|
| Header baris | Tinggi 36px, `caption-strong` `fg-secondary`, latar `surface-muted`, border bawah 1px, sticky (z-10) |
| Baris | **44px** (satu baris teks) / **56px** (judul + sub-baris organizer); mode padat 36px |
| Padding sel | 12px horizontal; vertikal menyesuaikan tinggi baris |
| Pembatas | Garis bawah 1px `border` per baris; **tanpa zebra**, tanpa border vertikal |
| Hover | `surface-hover` (`motion-fast`) |
| Terpilih | `accent-subtle` |
| Baris klik | Seluruh baris membuka detail; sel aksi menghentikan propagasi |
| Kolom checkbox | Lebar 40px |
| Kolom aksi | Lebar 40px, tombol ikon ghost `⋯`, rata kanan |
| Perataan | Teks kiri · Angka/nominal kanan · Status kiri |
| Sort | Header klik; ikon panah 14px muncul pada kolom aktif; `aria-sort` |
| Pagination | Footer tinggi 48px: "Menampilkan 1–25 dari 312" (kiri) · Baris per halaman [10/**25**/50] · Sebelumnya/Berikutnya (kanan) |
| Judul panjang | Clamp 2 baris (daftar) / 1 baris dengan tooltip (padat). **Deadline & status tidak pernah dipotong.** |
| Lebar kolom Discover | Judul fleksibel (min 280) · Jenis 140 · Lokasi 140 · Deadline 128 · Status 120 · Aksi 40 |

Mobile (<768px): tabel diganti **list** (lihat 12.2).

### 6.4 List item

Dipakai di Dashboard & mobile. Tinggi minimal 48px, padding 12px 0 (tanpa kotak), garis bawah 1px. Struktur: baris 1 judul (`body` 500) · baris 2 metadata (`caption` `fg-secondary`, dipisah titik tengah "·" dengan spasi 4px kiri-kanan) · kanan: deadline/status.

### 6.5 Tabs

Gaya garis bawah. Tinggi 36px, jarak antar tab 24px, teks 14/20 weight 500, aktif `fg` + indikator 2px `accent` (ukuran sama dengan lebar teks), non-aktif `fg-secondary`. Border bawah kontainer 1px `border`. Panel: margin-atas 24px. Navigasi panah kiri/kanan.

### 6.6 Dropdown / Popover / Select

- Latar `surface`, border 1px, radius 8, elevation 1, padding kontainer 4px.
- Item: tinggi 32px, padding 0 8px, radius 4–6, gap ikon 8px; hover `surface-hover`; pemisah 1px dengan margin 4px vertikal.
- Lebar minimum = lebar pemicu, maksimum 320px. Tinggi maksimum 320px lalu scroll.
- Label grup `caption` `fg-tertiary`, padding 6px 8px.
- Item destruktif: teks `danger`, dipisah garis di paling bawah.

### 6.7 Dialog

| Properti | Nilai |
|---|---|
| Lebar | 400px (konfirmasi) · **480px** (default) · 640px (lebar) · mobile: sheet dari bawah, penuh lebar |
| Padding | **24px** |
| Tinggi maks | `calc(100vh - 64px)`; badan dialog scroll, header & footer tetap |
| Radius / Elevation | 8px / level 2 |
| Overlay | `rgb(0 0 0 / 0.4)` (dark: 0.6) |
| Judul | 16/24, 600; deskripsi 14/20 `fg-secondary`; jarak judul→deskripsi **4px** |
| Header → badan | **20px** |
| Badan → footer | **24px** |
| Tombol tutup | 32×32 ghost, posisi 16px dari atas & kanan |
| Footer | Rata kanan, gap 8px |
| Fokus awal | Field pertama (form) atau tombol aman "Batal" (konfirmasi destruktif) |
| Perilaku | `Esc` menutup; klik overlay menutup **kecuali** form *dirty*; fokus terkunci & dikembalikan ke pemicu |

**Konfirmasi hapus** — contoh salinan:
Judul: "Hapus peluang ini?" · Deskripsi: "*Nama peluang* akan dihapus dari daftar Anda. Tindakan ini tidak dapat dibatalkan." · Tombol: `Batal` `Hapus peluang` (destruktif).

### 6.8 Sheet (panel samping)

Lebar 480px / 640px, dari kanan; mobile penuh. Padding 24px; header sticky (tinggi 56px, border bawah). Dipakai untuk form panjang & pratinjau detail cepat.

### 6.9 Toast (Sonner)

| Properti | Nilai |
|---|---|
| Posisi | Kanan-bawah, offset 16px; mobile: bawah-tengah |
| Lebar | 356px |
| Maks tampil | 3 (sisanya antre) |
| Durasi | Sukses 3s · Info 4s · Dengan aksi (Urungkan) 8s · Error 6s |
| Isi | Maks 2 baris; kalimat berakhir titik; aksi opsional 1 tombol link |
| Ikon | 16px status, tanpa animasi dekoratif |
| Panggilan | **Hanya** melalui `notify.*` (lihat Architecture §5.3) |

### 6.10 Tooltip

Muncul setelah 400ms; `caption` 12/16, latar `fg` (terbalik), teks `bg`, padding 4×8, radius 4, jarak 6px dari pemicu. Hanya untuk tombol ikon dan teks terpotong. **Dilarang** memuat informasi esensial atau interaktif.

### 6.11 Command Menu (cmdk)

Pemicu `⌘K` / `Ctrl+K`. Lebar 560px, tinggi maks 400px, radius 8, elevation 2, posisi 15vh dari atas. Input tinggi 48px tanpa border luar (garis bawah 1px). Item tinggi 36px; label grup `caption` `fg-tertiary`. Grup: Terbaru · Navigasi · Aksi ("Tambah peluang") · Hasil peluang. Footer 32px: petunjuk `↑↓` pilih · `↵` buka · `Esc` tutup. Kosong: "Tidak ada hasil untuk “…”".

### 6.12 Kartu

Dipakai terbatas (ringkasan Dashboard, perbandingan). Border 1px `border`, latar `surface`, radius 8, **tanpa shadow**, padding 16px (padat) / 20px (biasa). Jika klik: hover border `border-strong` + `surface-hover`. Hindari grid kartu seragam; jangan menaruh seluruh Dashboard dalam kartu.

### 6.13 Indikator deadline & verifikasi

Lihat aturan di bagian 9.3 dan 9.4. Komponen `DeadlineText` dan `VerificationText` dipakai di semua halaman agar konsisten.

### 6.14 Breadcrumb

Teks 13/20, pemisah `/` `fg-tertiary` dengan jarak 8px. Item terakhir `fg` weight 500 (tanpa tautan). Hanya pada halaman bertingkat (Detail, Pengaturan).

### 6.15 Avatar & menu pengguna

Avatar 24px (sidebar/header), `radius-full`, fallback inisial 11px. Menu: nama + email (caption), Tema, Pengaturan, Keluar.

---

## 7. Spesifikasi Halaman

### 7.1 Dashboard

Tujuan: menjawab "apa yang perlu saya lakukan sekarang?" dalam 5 detik.

```text
Title: Selamat pagi, {nama}                              [Tambah peluang]
Deskripsi: Sabtu, 28 November 2026
   ↕ 32px
┌─ Deadline terdekat ────────────────┐ ┌─ Sedang diproses ─────────┐
│ list item × 5, tautan "Lihat semua"│ │ list item × 5              │
└────────────────────────────────────┘ └────────────────────────────┘
   ↕ 40px
Baru ditemukan  (list item × 5)
   ↕ 40px
Aktivitas terbaru (log teks, 8 baris)
```

- Grid 12 kolom: dua blok atas masing-masing 6 kolom, gap 24px; mobile satu kolom.
- Judul blok: `heading` 18/28; jarak judul → isi 12px; tautan "Lihat semua" rata kanan `link`.
- Isi dominan **list teks**, bukan kartu. Statistik hanya angka kecil bila berguna (maks 3), tanpa grafik dekoratif.
- Tidak ada greeting berukuran besar; judul tetap 24/32.

### 7.2 Discover

```text
Title: Discover                                          [Tambah peluang]
   ↕ 24px
[ 🔍 Cari peluang…                    ]   Urut: Deadline ▾
   ↕ 12px
[Jenis ▾] [Lokasi ▾] [Deadline ▾] [Pendanaan ▾]     Atur ulang
   ↕ 16px
Tabel / daftar (default list-table)
   ↕
Pagination
```

- Default urut: deadline terdekat (yang belum lewat). Peluang yang sudah lewat disembunyikan kecuali filter "Termasuk yang sudah lewat".
- Aksi cepat pada baris (hover): Simpan (ikon bookmark 16px). Sudah tersimpan → ikon terisi + tooltip "Tersimpan".
- Setiap baris menampilkan: Judul + organizer · Jenis · Lokasi/Mode · Deadline (dengan relatif) · Status simpan.
- Hasil kosong dengan filter: tampilkan tombol "Atur ulang filter".

### 7.3 Detail Peluang

```text
Breadcrumb: Discover / Judul peluang
   ↕ 16px
Title 24/32 (maks 2 baris)         [Simpan]  [Daftar ↗]
Penyelenggara · Jenis · Mode  (13/20, fg-secondary)
   ↕ 24px
┌─ Utama (640px) ─────────────────────┐  ┌─ Aside (280px) ───────────┐
│ Ikhtisar                            │  │ Informasi kunci            │
│ Kelayakan                           │  │  Deadline   28 Des 2026 …  │
│ Manfaat                             │  │  Mulai      10 Jan 2027    │
│ Tanggal penting                     │  │  Lokasi     Online         │
│ Pendaftaran                         │  │  Pendanaan  Penuh          │
│ Informasi sumber                    │  │ Status saya  [Tersimpan ▾] │
└─────────────────────────────────────┘  │ Sumber & verifikasi        │
                                         └────────────────────────────┘
```

- Gap utama–aside **40px**; aside sticky `top: 64px`.
- Setiap section: judul `heading` 18/28, jarak antar section **40px**, jarak judul → isi 12px, teks `body-reading`.
- Deadline & tombol "Daftar" selalu terlihat tanpa scroll (header & aside).
- Blok **Sumber & verifikasi** wajib: nama sumber (tautan), "Diverifikasi 3 hari lalu" (tooltip tanggal lengkap), pesan peringatan bila usang (9.4).
- Mobile: aside pindah di atas Ikhtisar sebagai daftar kunci-nilai; tombol Daftar menempel di bawah (sticky bar 56px).

### 7.4 Peluang Saya

- Tabs status di atas: Semua · Aktif · Sudah daftar · Selesai · Terlewat (tinggi 36px, jarak ke toolbar 16px).
- Tabel kolom: Judul · Status (dropdown inline) · Deadline · Langkah berikutnya (teks bebas pendek) · Diperbarui · Aksi.
- Perubahan status dari dropdown inline: langsung tersimpan, toast "Status diperbarui." + "Urungkan".
- Opsi tampilan: Tabel (default) / Papan (kanban) bila tersedia kemudian.

### 7.5 Kalender

- Tampilan: **Agenda** (default mobile), **Bulan**, **Minggu**. Segmented control 32px di kanan judul.
- Sel hari bulan: min-height 96px; nomor hari 12/16; maks 3 event terlihat + "+N lagi". Event: baris 20px, dot 6px + judul 12/16 terpotong 1 baris, tanpa latar berwarna.
- Hari ini: lingkaran 24px berisi angka dengan latar `accent`. Akhir pekan: latar `surface-muted`.
- Deadline ditandai dot + teks; bukan blok berwarna besar.

### 7.6 Pengembangan Diri (Belajar, Proyek, Pencapaian, Catatan)

- Pola dokumen/daftar mirip Notion: daftar item (list 48px) + halaman detail bacaan 720px.
- Editor catatan: lebar 720px, judul 24/32 tanpa kotak input (inline), blok teks `body-reading`, toolbar muncul saat seleksi teks (bukan toolbar tetap).
- Autosave dengan indikator "Menyimpan…/Tersimpan" di header (caption).

### 7.7 Sumber & Monitor Koleksi

- Tabel padat (baris 36px, `mono` untuk URL dan ID): Nama · Tipe · Jadwal · Terakhir dijalankan · Status · Item baru · Aksi.
- Status run: dot + teks (Berhasil / Sebagian / Gagal / Berjalan). Gagal menampilkan ringkasan galat 1 baris + tautan "Lihat log".
- Detail run: panel sheet dengan timeline langkah (Collect → Extract → Normalize → Dedupe → Validate), tiap langkah memuat jumlah dan durasi.
- Antrean review: tabel "Menunggu tinjauan" dengan aksi cepat Setujui / Tolak / Gabungkan.

### 7.8 Pengaturan

Halaman 720px, grup per kartu *tanpa* border (jarak 40px antar grup). Judul grup 18/28 + deskripsi 14/20. Setiap baris pengaturan: label kiri + kontrol kanan atau form vertikal (aturan bagian 5).

---

## 8. Empty, Loading & Error State

### 8.1 Empty state

- Kontainer: terpusat, lebar maks 360px, padding vertikal **48px**. **Tanpa ilustrasi.**
- Struktur: judul 16/24 (600) → 4px → deskripsi 14/20 `fg-secondary` → 16px → satu aksi.
- Teks menjelaskan *fungsi halaman* dan *langkah berikutnya*.

| Konteks | Judul | Deskripsi | Aksi |
|---|---|---|---|
| Discover kosong | Belum ada peluang | Peluang yang ditemukan dari sumber akan muncul di sini. | Tambah peluang |
| Tidak ada hasil | Tidak ada hasil untuk “…” | Coba kata kunci lain atau kurangi filter. | Atur ulang filter |
| Peluang Saya kosong | Belum ada peluang tersimpan | Simpan peluang dari Discover untuk memantau progresnya. | Buka Discover |
| Catatan kosong | Belum ada catatan | Catat ide, persiapan, atau refleksi seputar peluang. | Buat catatan |
| Sumber kosong | Belum ada sumber | Tambahkan sumber agar peluang baru dikumpulkan otomatis. | Tambah sumber |

### 8.2 Loading state

- Muat halaman: **skeleton** yang meniru bentuk konten (baris tabel setinggi baris asli). Tampilkan skeleton hanya jika muat > **200ms** untuk mencegah kedipan.
- Tombol: spinner 16px, lebar tetap.
- Muat ulang parsial (filter): pertahankan data lama dengan opacity 0.6 + bar progres tipis 2px di atas tabel; jangan kosongkan daftar.
- Proses panjang (koleksi): bar progres + status teks, bukan spinner tanpa akhir.

### 8.3 Error state

| Tingkat | Tampilan |
|---|---|
| Field | Pesan inline (5.6) |
| Aksi | Toast error + tombol "Coba lagi" bila relevan |
| Bagian/section | Kotak ringkas di tempat konten: pesan 1 kalimat + tombol "Muat ulang" |
| Halaman (`error.tsx`) | Terpusat: judul "Terjadi kesalahan", deskripsi 1 kalimat, tombol "Coba lagi" + "Kembali ke Dashboard"; kode referensi kecil (`mono`, `caption`) |
| 404 | "Halaman tidak ditemukan" + tombol kembali |
| Sumber gagal | Banner `warning-subtle` di halaman Sumber: "3 sumber gagal diperbarui" + tautan |

Dilarang menampilkan stack trace, query, atau connection string.

### 8.4 Offline / gagal jaringan

Banner 36px di atas konten: "Anda sedang offline. Perubahan tidak akan tersimpan." (`warning-subtle`). Hilang otomatis saat tersambung.

---

## 9. Konvensi Penyajian Data

### 9.1 Tanggal & waktu

| Konteks | Format | Contoh |
|---|---|---|
| Tanggal | `dd MMM yyyy` | 28 Nov 2026 |
| Tanggal panjang | `EEEE, d MMMM yyyy` | Sabtu, 28 November 2026 |
| Dengan waktu | `dd MMM yyyy, HH.mm zzz` | 28 Des 2026, 23.59 WIB |
| Rentang | `10–12 Jan 2027` (bulan sama), `28 Des 2026 – 3 Jan 2027` | – |
| Relatif | Hanya jika ≤ 14 hari | hari ini · besok · 3 hari lagi · kemarin · terlambat 2 hari |

- Tooltip pada teks relatif menampilkan tanggal lengkap.
- Deadline tanpa jam dianggap **23.59** pada zona waktu sumber; tampilkan zona saat berbeda dari zona pengguna.
- Selalu simpan UTC; tampilkan zona pengguna (default Asia/Jakarta).

### 9.2 Angka, mata uang, nilai kosong

| Jenis | Aturan |
|---|---|
| Angka | Pemisah ribuan titik: `1.250` |
| Rupiah | `Rp 5.000.000` (detail) · `Rp 5 jt` (tabel padat) · `Rp 5–10 jt` (rentang) |
| Mata uang asing | `US$ 1,200` / kode ISO bila ambigu |
| Kosong | Tampilkan `—` dengan teks tersembunyi "Tidak tersedia" untuk pembaca layar |
| Belum diumumkan | "Belum diumumkan" (`fg-tertiary`) |
| Rolling | "Tanpa batas waktu" |

### 9.3 Indikator deadline 🔒

| Kondisi | Tampilan |
|---|---|
| Lewat | `danger`, "Terlambat 2 hari" |
| 0–1 hari | `danger`, weight 500, "Hari ini" / "Besok" |
| 2–7 hari | `warning`, "5 hari lagi" |
| > 7 hari | `fg` biasa, tanggal absolut |
| Peluang sudah berstatus Daftar/Selesai | Warna netral (tidak perlu diingatkan) |

Warna tidak berdiri sendiri: selalu ada teks relatif.

### 9.4 Indikator verifikasi 🔒

| Usia verifikasi | Tampilan |
|---|---|
| ≤ 7 hari | "Diverifikasi 3 hari lalu" (netral) |
| 8–30 hari | "Diverifikasi 3 minggu lalu" (`fg-tertiary`) |
| > 30 hari | `warning`: "Terakhir diverifikasi 2 bulan lalu. Periksa sumber asli." |
| Belum pernah | `warning`: "Belum diverifikasi" |

Selalu sertakan tautan ke sumber asli.

### 9.5 Teks & truncation

- Judul di list: clamp 2 baris; di tabel padat 1 baris + tooltip.
- Tautan eksternal: ikon `↗` 12px setelah teks, `target="_blank"` + `rel="noopener noreferrer"`.
- URL tampil sebagai domain saja (`beasiswa.go.id`) dengan `title` URL penuh.
- Metadata dipisah titik tengah `·` dengan spasi.

---

## 10. Interaksi & Shortcut

| Aksi | Shortcut |
|---|---|
| Command menu | `⌘K` / `Ctrl+K` |
| Fokus pencarian halaman | `/` |
| Tutup dialog/menu | `Esc` |
| Kolaps sidebar | `⌘B` / `Ctrl+B` |
| Simpan form/catatan | `⌘S` / `Ctrl+S` |
| Tambah peluang | `C` (saat tidak sedang mengetik) |

- Shortcut tidak aktif saat fokus berada di input/textarea/editor.
- Semua shortcut ditampilkan sebagai hint (`caption`, kotak `kbd` tinggi 20px, radius 4, border 1px) pada tooltip/menu terkait.
- Feedback wajib untuk setiap aksi: perubahan visual < 100ms; operasi > 400ms memperlihatkan state loading.
- Aksi destruktif atau berdampak luas: konfirmasi atau **Urungkan** (pilih Urungkan untuk aksi yang sering terjadi).

---

## 11. Dark Mode

- Token pada 3.4.2. Pemisahan utama dengan **border**, bukan shadow.
- Hindari hitam murni (`#000`) dan putih murni sebagai teks; gunakan token.
- Aksen dark lebih terang (`#7C93F5`) dan teks di atasnya gelap (`accent-fg`) agar kontras terjaga.
- Gambar/logo sumber dengan latar putih diberi padding 4px dan latar `surface`.
- Tema disimpan per pengguna; default mengikuti sistem; tidak ada kedipan (FOUC) berkat `next-themes` + `suppressHydrationWarning`.

---

## 12. Responsif

### 12.1 Prinsip

Responsif **mengubah fungsi & susunan**, bukan sekadar mengecilkan. Informasi penting (deadline, status) tidak boleh hilang.

### 12.2 Perilaku per komponen

| Komponen | < 768 | 768–1023 | ≥ 1024 |
|---|---|---|---|
| Sidebar | Drawer 280px via tombol di header | Rail 56px | Penuh 240px |
| Header | 48px; judul konteks + tombol menu + cari | Sama | Penuh |
| Padding halaman | 16px | 24px | 32px |
| Tabel | Jadi **list** (6.4): judul, metadata, deadline, status | Tabel dengan kolom sekunder disembunyikan (Lokasi, Diperbarui) | Tabel penuh |
| Filter bar | Satu tombol "Filter" membuka sheet bawah | Wrap | Sebaris |
| Dialog | Sheet dari bawah, radius atas 12px, maks tinggi 90vh | Dialog | Dialog |
| Detail | Satu kolom; bar aksi sticky bawah | Satu kolom | Dua kolom |
| Form 2 kolom | 1 kolom, jarak 20px | 2 kolom di dialog lebar | 2 kolom |
| Toast | Bawah-tengah | Kanan-bawah | Kanan-bawah |

### 12.3 Sentuh

- Target ≥ 44×44px, jarak antar target ≥ 8px.
- Input memakai font 16px.
- Aksi hover-only (mis. ikon Simpan) harus selalu terlihat di perangkat sentuh.
- Gunakan `100dvh`, bukan `100vh`, untuk tinggi layar penuh; hormati `env(safe-area-inset-*)`.

---

## 13. Microcopy & Bahasa

| Aturan | Contoh |
|---|---|
| Sentence case untuk judul, label, tombol | "Tambah peluang" |
| Kata kerja aktif pada tombol | "Simpan", "Hapus", "Coba lagi" |
| Nada: tenang, jelas, tidak berlebihan | Hindari tanda seru dan emoji di UI |
| Kalimat sukses ringkas, berakhir titik | "Peluang berhasil disimpan." |
| Hindari istilah teknis di pesan pengguna | "Gagal memuat data." bukan "500 Internal Server Error" |
| Konsisten dengan istilah | Gunakan satu kata untuk satu konsep |

**Glosarium UI** 🟡

| Konsep | Istilah UI | Hindari |
|---|---|---|
| Opportunity | Peluang | Kesempatan, Opportunity |
| Deadline | Deadline | Batas waktu (kecuali "Tanpa batas waktu") |
| Save | Simpan | Bookmark, Wishlist |
| Apply | Daftar | Lamar (kecuali magang/kerja pada konteks khusus) |
| Source | Sumber | Feed |
| Verified | Diverifikasi | Valid |

Terjemahan disimpan terpusat (siap i18n); tidak menulis teks UI langsung berulang di komponen.

---

## 14. Aksesibilitas (WCAG 2.2 AA) 🔒

- **Kontras:** teks normal ≥ 4.5:1; teks besar (≥ 18px atau ≥ 14px tebal) ≥ 3:1; komponen UI & fokus ≥ 3:1.
- **Keyboard:** seluruh fungsi dapat dicapai tanpa mouse; urutan tab logis; tidak ada jebakan fokus (kecuali dialog yang sengaja mengunci dan melepas dengan `Esc`).
- **Fokus terlihat** pada semua elemen interaktif (3.5). Skip link "Lewati ke konten" muncul saat difokus.
- **Landmark:** `header`, `nav`, `main`, `aside`; satu `h1` per halaman; heading berurutan tanpa melompat level.
- **Form:** label terhubung (`for`/`id`), helper & error lewat `aria-describedby`, `aria-invalid`, `autocomplete` yang tepat, jenis input benar (`email`, `url`, `inputmode="numeric"`).
- **Tabel:** `<th scope>`, `aria-sort`, caption tersembunyi bila perlu.
- **Status warna:** tidak boleh satu-satunya pembeda (selalu ada teks/ikon).
- **Dinamis:** toast memakai `role="status"` (error: `role="alert"`); hasil pencarian diumumkan ("12 hasil ditemukan") lewat live region sopan.
- **Gerak:** hormati `prefers-reduced-motion`.
- **Zoom:** layout tetap fungsional pada 200% dan reflow 320px lebar tanpa scroll horizontal (kecuali tabel dalam kontainer scroll).
- **Bahasa:** `<html lang="id">`; bagian berbahasa Inggris diberi `lang="en"` bila signifikan.
- **Target:** ≥ 24×24px (minimum WCAG 2.2), tujuan desain 32px desktop / 44px sentuh.
- Uji: axe/Lighthouse di CI untuk halaman utama + uji manual keyboard & pembaca layar pada alur utama.

---

## 15. Anti-AI-Slop: Aturan yang Bisa Diuji

Mengubah daftar "hindari" menjadi pemeriksaan konkret saat review.

| Aturan | Batas |
|---|---|
| Gradient dekoratif | **0** |
| Warna aksen berbeda | **1** (ditambah warna status semantik) |
| Radius | ≤ 8px (kecuali `full`) |
| Shadow | Hanya elemen melayang (level 1–2) |
| Ukuran heading maksimum | 24px |
| Kartu seragam berderet | Maks 3 sejajar; bila > 3 item, pakai list/tabel |
| Ikon | Tidak ada ikon dekoratif; ikon harus punya fungsi |
| Grafik | Hanya bila menjawab pertanyaan nyata pengguna |
| Glassmorphism / blur | **0** |
| Ilustrasi | **0** (empty/error state berbasis teks) |
| Emoji di UI | **0** |
| Animasi masuk saat load | **0** |
| Teks rata tengah | Hanya empty state, error page, login |
| Layout simetris monoton | Hierarki jelas: satu area dominan per halaman |

Jika sebuah layar melanggar ≥ 1 aturan, perlu alasan tertulis di PR.

---

## 16. Implementasi & Definition of Done UI

### 16.1 Pemetaan ke kode

| Hal | Lokasi |
|---|---|
| Token CSS | `src/app/globals.css` |
| Font | `src/app/layout.tsx` (`next/font`) |
| Komponen dasar shadcn | `src/components/ui/*` (dimodifikasi sesuai bagian 6) |
| Komponen shared | `src/components/shared/*` (DataTable, PageHeader, EmptyState, FormField, DeadlineText, VerificationText, StatusBadge) |
| Shell | `src/components/layout/*` |
| Teks UI | `src/lib/constants/copy.ts` (atau i18n) |

**Komponen `FormField` (wajib dipakai semua form)** — menerapkan 5.1–5.6 sekali: label, tanda *Opsional*, kontrol, helper, error, `aria-*`, jarak 6px. Form tidak boleh menyusun jarak sendiri.

### 16.2 Definition of Done (per halaman/komponen)

- [ ] Memakai token (tidak ada hex/px sembarang)
- [ ] Spacing mengikuti skala & aturan proximity
- [ ] Ada state: default, hover, focus, disabled, loading, error, empty
- [ ] Light & dark sudah dicek
- [ ] Responsif pada 375 / 768 / 1280
- [ ] Keyboard & fokus diuji; label & aria lengkap
- [ ] Teks UI sesuai glosarium & nada
- [ ] Lolos checklist Anti-Slop (bagian 15)
- [ ] Tidak ada elemen yang bisa dihapus tanpa mengurangi fungsi (P1)

---

## 17. Decision Log & Evolusi

| Tanggal | Keputusan | Alasan |
|---|---|---|
| 2026-11-28 | Spesifikasi 3.0.0: token, form, komponen dibakukan | Dokumen awal berupa arah, belum bisa dipakai langsung untuk implementasi |
| 2026-11-28 | Field opsional yang ditandai (D-13) | Mayoritas field wajib → mengurangi noise visual |
| 2026-11-28 | Border sebelum shadow (D-08) | Selaras Obsidian/Notion, tenang untuk pemakaian lama |

**Cara mengubah dokumen ini**: usulkan perubahan di PR, perbarui nilai + Decision Log, naikkan versi (minor untuk penyesuaian, major untuk perubahan fondasi). Perubahan token cukup di `globals.css`; komponen tidak boleh menyalin nilai.

**Pertanyaan terbuka (butuh keputusan)**

1. Font final: tetap Inter atau Geist/IBM Plex Sans? (uji tampilan angka & teks Indonesia)
2. Apakah UI sepenuhnya Bahasa Indonesia, atau dwibahasa (ID/EN) sejak awal?
3. Apakah Papan (kanban) di Peluang Saya masuk rilis awal?
4. Apakah sidebar dapat disesuaikan pengguna (urutan/grup)?

---

**Design philosophy: Less visual noise, more clarity.**
