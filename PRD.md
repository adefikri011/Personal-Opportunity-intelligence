# DESIGN & TECHNICAL ARCHITECTURE
## ORVANTA — Personal Opportunity Intelligence Platform

**Document:** DESIGN.md  
**Version:** 2.0.0  
**Status:** Initial Architecture Proposal  
**Frontend:** Next.js + TypeScript  
**Database:** Neon PostgreSQL  
**ORM:** Drizzle ORM  
**UI System:** Tailwind CSS + shadcn/ui  
**Deployment:** Vercel  
**Architecture Approach:** Feature-Based Architecture + Shared Core

---

# 1. ARCHITECTURE VISION

## 1.1 Overview

ORVANTA dikembangkan sebagai aplikasi personal workspace untuk menemukan, mengelola, memantau, dan mendokumentasikan berbagai peluang akademik maupun profesional.

Arsitektur aplikasi harus mendukung pengembangan fitur secara bertahap tanpa membuat keseluruhan sistem menjadi sulit dipahami atau dipelihara.

Fokus utama bukan hanya membuat aplikasi dapat berjalan, tetapi membangun fondasi kode yang:

- Terorganisasi dengan baik.
- Memiliki tanggung jawab yang jelas.
- Menghindari duplikasi kode.
- Memiliki reusable components.
- Memiliki centralized utilities.
- Memiliki sistem konfigurasi terpusat.
- Mudah dikembangkan dan diperbaiki.
- Memungkinkan penambahan modul baru.
- Tidak terlalu bergantung pada satu implementasi tertentu.

## 1.2 Architecture Philosophy

Arsitektur menggunakan kombinasi beberapa pendekatan.

### Feature-Based Architecture

Setiap fitur memiliki tempat tersendiri.

Contoh:
- Discovery mengelola pencarian peluang.
- Opportunities mengelola data peluang.
- Calendar mengelola jadwal.
- Notes mengelola catatan pribadi.
- Sources mengelola sumber informasi.

Logika khusus fitur tidak dicampur ke dalam satu folder global.

### Shared Core Architecture

Fungsi dan komponen yang digunakan lintas fitur disiapkan secara terpusat.

Contoh:
- Notification system.
- Dialog system.
- Formatters.
- Date utilities.
- Validation utilities.
- Error handling.
- Reusable data table.
- Application providers.
- Environment configuration.

Tujuannya adalah agar fitur baru dapat menggunakan kemampuan yang sudah tersedia tanpa membuat implementasi serupa dari awal.

### Server-First Architecture

Next.js App Router digunakan dengan pendekatan server-first.

Server Components digunakan sebagai pendekatan awal untuk halaman dan tampilan yang tidak membutuhkan interaksi client.

Client Components digunakan ketika memang diperlukan, misalnya:
- Form interaktif.
- Dialog.
- Dropdown.
- Table dengan interaksi.
- Search dengan state lokal.
- Drag-and-drop.

Akses database, secret, dan proses sensitif hanya dilakukan di lingkungan server.

---

# 2. TECHNOLOGY STACK

Teknologi berikut merupakan fondasi awal. Pemilihannya dapat dievaluasi kembali apabila kebutuhan aplikasi berubah.

## 2.1 Core Framework

| Technology | Responsibility |
|---|---|
| Next.js | Application framework |
| React | UI rendering |
| TypeScript | Type safety |
| Node.js | JavaScript runtime |
| Tailwind CSS | Styling |
| ESLint | Code quality |
| Prettier | Code formatting |

## 2.2 UI & Interaction

| Library | Responsibility |
|---|---|
| shadcn/ui | Reusable UI components |
| Radix UI | Accessible UI primitives melalui komponen shadcn |
| Lucide React | Icon system |
| Sonner | Global toast notifications |
| next-themes | Theme management |
| cmdk | Command menu |
| TanStack Table | Data table |
| date-fns | Date manipulation |
| nuqs | URL query state |

## 2.3 Data & Validation

| Library | Responsibility |
|---|---|
| Zod | Schema validation |
| React Hook Form | Form management |
| @hookform/resolvers | Zod integration |
| TanStack Query | Client-side server-state management |
| Drizzle ORM | Database queries and schema |
| @neondatabase/serverless | Neon PostgreSQL connection |

TanStack Query digunakan ketika memang diperlukan untuk pengelolaan server state di client. Tidak semua pengambilan data harus melewati TanStack Query.

## 2.4 Development Tools

| Tool | Responsibility |
|---|---|
| Prettier | Formatting |
| prettier-plugin-tailwindcss | Tailwind class sorting |
| Drizzle Kit | Database migrations |
| TypeScript | Static type checking |
| Vitest | Unit testing |
| Testing Library | Component testing |
| Playwright | End-to-end testing |

## 2.5 Future Integrations

Beberapa teknologi dapat dipertimbangkan ketika fitur terkait mulai dikembangkan:

- Tiptap untuk rich text editor.
- Recharts untuk visualisasi data.
- dnd-kit untuk drag-and-drop.
- Redis atau layanan queue untuk background jobs.
- Python workers untuk data collection.
- AI provider integrations untuk intelligence assistant.

Tidak semua teknologi masa depan harus diinstal sejak awal.

---

# 3. HIGH-LEVEL SYSTEM ARCHITECTURE

## 3.1 Application Architecture

Arsitektur awal:

```text
USER
  |
  v
NEXT.JS APPLICATION
  |
  +----------------------------+
  |                            |
  v                            v
PRESENTATION LAYER        SHARED CORE
  |                            |
  |                            +-- UI Components
  |                            +-- Notifications
  |                            +-- Dialog System
  |                            +-- Utilities
  |                            +-- Formatters
  |                            +-- Validation
  |                            +-- Hooks
  |
  v
FEATURE MODULES
  |
  +-- Dashboard
  +-- Discovery
  +-- Opportunities
  +-- Calendar
  +-- Notes
  +-- Learning
  +-- Projects
  +-- Achievements
  +-- Sources
  |
  v
APPLICATION / DATA ACCESS LAYER
  |
  +-- Services
  +-- Queries
  +-- Mutations
  +-- Business Rules
  |
  v
DRIZZLE ORM
  |
  v
NEON POSTGRESQL
```

## 3.2 External Data Collection Architecture

Data collection sebaiknya memiliki batas sistem tersendiri karena prosesnya berpotensi membutuhkan waktu lama.

```text
EXTERNAL SOURCES
      |
      v
COLLECTION ENGINE
      |
      +-- API Collectors
      +-- RSS Collectors
      +-- Web Collectors
      +-- URL Import
      |
      v
DATA EXTRACTION
      |
      v
DATA NORMALIZATION
      |
      v
DUPLICATE DETECTION
      |
      v
VALIDATION
      |
      v
REVIEW WORKFLOW
      |
      v
NEON POSTGRESQL
      |
      v
NEXT.JS APPLICATION
```

Next.js bertanggung jawab terhadap aplikasi dan interaksi pengguna.

Python worker dapat digunakan untuk proses collection yang lebih berat dan terjadwal. Proses tersebut tidak perlu dipaksakan berjalan di dalam request halaman Next.js atau Vercel Functions.

Komunikasi antara aplikasi dan worker dapat dikembangkan melalui API internal atau mekanisme queue sesuai kebutuhan.

---

# 4. PROJECT FOLDER STRUCTURE

## 4.1 Main Project Structure

Struktur berikut menjadi rancangan utama repository.

```text
orvanta/
│
├── public/
│   ├── images/
│   ├── icons/
│   ├── fonts/
│   └── assets/
│
├── docs/
│   ├── PRD.md
│   ├── DESIGN.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── DEVELOPMENT.md
│   └── CHANGELOG.md
│
├── drizzle/
│   └── migrations/
│
├── src/
│   │
│   ├── app/
│   │   ├── (workspace)/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   │
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   │
│   │   │   ├── discover/
│   │   │   │   ├── page.tsx
│   │   │   │   └── loading.tsx
│   │   │   │
│   │   │   ├── opportunities/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx
│   │   │   │
│   │   │   ├── calendar/
│   │   │   │   └── page.tsx
│   │   │   │
│   │   │   ├── learning/
│   │   │   │   └── page.tsx
│   │   │   │
│   │   │   ├── projects/
│   │   │   │   └── page.tsx
│   │   │   │
│   │   │   ├── achievements/
│   │   │   │   └── page.tsx
│   │   │   │
│   │   │   ├── notes/
│   │   │   │   └── page.tsx
│   │   │   │
│   │   │   ├── sources/
│   │   │   │   └── page.tsx
│   │   │   │
│   │   │   └── settings/
│   │   │       └── page.tsx
│   │   │
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   └── register/
│   │   │       └── page.tsx
│   │   │
│   │   ├── api/
│   │   │   └── v1/
│   │   │       ├── opportunities/
│   │   │       ├── sources/
│   │   │       └── health/
│   │   │
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── error.tsx
│   │   ├── not-found.tsx
│   │   └── loading.tsx
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── shared/
│   │   ├── layout/
│   │   └── providers/
│   │
│   ├── features/
│   │   ├── dashboard/
│   │   ├── discovery/
│   │   ├── opportunities/
│   │   ├── calendar/
│   │   ├── learning/
│   │   ├── projects/
│   │   ├── achievements/
│   │   ├── notes/
│   │   └── sources/
│   │
│   ├── lib/
│   │   ├── utils/
│   │   ├── formatters/
│   │   ├── notifications/
│   │   ├── dialogs/
│   │   ├── errors/
│   │   ├── validations/
│   │   ├── constants/
│   │   ├── permissions/
│   │   └── env/
│   │
│   ├── db/
│   │   ├── index.ts
│   │   ├── schema/
│   │   ├── queries/
│   │   ├── transactions/
│   │   └── seed/
│   │
│   ├── hooks/
│   ├── types/
│   ├── config/
│   └── middleware.ts
│
├── .env.example
├── .env.local
├── .gitignore
├── components.json
├── drizzle.config.ts
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

Struktur ini adalah target organisasi project, bukan kewajiban untuk membuat seluruh folder kosong sekaligus.

Folder atau modul yang belum memiliki kebutuhan implementasi dapat ditambahkan ketika mulai digunakan.

## 4.2 Responsibility of Each Main Directory

| Directory | Responsibility |
|---|---|
| `app/` | Routing, layouts, pages, API routes |
| `components/` | UI components yang dapat digunakan lintas fitur |
| `features/` | Implementasi fitur berdasarkan domain |
| `lib/` | Shared logic dan utilities |
| `db/` | Database connection dan data access |
| `hooks/` | Global reusable React hooks |
| `types/` | Shared TypeScript types |
| `config/` | Konfigurasi aplikasi |
| `public/` | Static assets |
| `docs/` | Dokumentasi project |
| `drizzle/` | Migration files |

---

# 5. SHARED CORE & CENTRALIZED UTILITIES

Bagian ini merupakan salah satu fondasi paling penting dalam ORVANTA.

Tujuannya adalah menyediakan kebutuhan umum melalui satu implementasi yang dapat digunakan oleh berbagai fitur.

## 5.1 Core Utilities

Lokasi:

```text
src/lib/utils/
│
├── cn.ts
├── string.ts
├── number.ts
├── object.ts
├── array.ts
├── url.ts
├── file.ts
├── async.ts
└── index.ts
```

Tanggung jawab:

| File | Responsibility |
|---|---|
| `cn.ts` | Menggabungkan dan mengelola Tailwind classes |
| `string.ts` | String manipulation |
| `number.ts` | Number utilities |
| `object.ts` | Object utilities |
| `array.ts` | Array utilities |
| `url.ts` | URL parsing dan normalization |
| `file.ts` | File metadata utilities |
| `async.ts` | Async helper utilities |
| `index.ts` | Public exports yang memang diperlukan |

Contoh `cn.ts`:

```typescript
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

Penggunaan:

```tsx
import { cn } from "@/lib/utils/cn";

<div className={cn("p-4", isActive && "bg-muted")} />
```

Utilitas tambahan hanya dibuat jika memiliki kebutuhan yang jelas. Jangan membuat file helper hanya untuk membungkus satu operasi sederhana yang sudah disediakan JavaScript.

## 5.2 Formatters

Lokasi:

```text
src/lib/formatters/
│
├── date.ts
├── number.ts
├── currency.ts
├── text.ts
├── relative-time.ts
└── index.ts
```

Fungsi yang dapat disediakan:

**Date**
- formatDate
- formatDateTime
- formatShortDate
- formatLongDate
- formatDateRange

**Number**
- formatNumber
- formatCompactNumber

**Currency**
- formatCurrency
- formatPriceRange

**Text**
- truncateText
- capitalize
- toTitleCase

**Relative Time**
- formatRelativeTime

Contoh:

```typescript
import { format } from "date-fns";
import { id } from "date-fns/locale";

export function formatDate(
  date: Date | string,
  pattern = "dd MMM yyyy"
) {
  return format(new Date(date), pattern, {
    locale: id,
  });
}
```

Penggunaan di fitur:

```typescript
import { formatDate } from "@/lib/formatters/date";

const deadline = formatDate(opportunity.deadline);
```

Jika aplikasi nantinya mendukung berbagai timezone, format tanggal perlu mempertimbangkan timezone pengguna dan timezone sumber informasi.

## 5.3 Global Notification System

Lokasi:

```text
src/lib/notifications/
│
├── toast.ts
├── notification.types.ts
└── index.ts
```

Tujuan:

- Menghindari pemanggilan Sonner secara langsung di banyak fitur.
- Menyatukan format pesan.
- Mempermudah perubahan notification provider.
- Menjaga konsistensi feedback.

Contoh `toast.ts`:

```typescript
import { toast } from "sonner";

export const notify = {
  success: (message: string) => toast.success(message),

  error: (message: string) => toast.error(message),

  warning: (message: string) => toast.warning(message),

  info: (message: string) => toast.info(message),

  loading: (message: string) => toast.loading(message),

  dismiss: (id?: string | number) => toast.dismiss(id),

  promise: toast.promise,
};
```

Penggunaan:

```typescript
import { notify } from "@/lib/notifications";

notify.success("Opportunity berhasil disimpan.");
```

Tidak perlu membuat notification component baru pada setiap fitur.

### Global Toaster

Toaster cukup dipasang satu kali di root application layout.

```tsx
import { Toaster } from "@/components/ui/sonner";

export function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <Toaster position="bottom-right" />
    </>
  );
}
```

Toaster dapat dikonfigurasi dari satu tempat.

## 5.4 Global Dialog System

Lokasi:

```text
src/lib/dialogs/
│
├── dialog.types.ts
├── dialog-context.tsx
├── dialog-provider.tsx
├── use-dialog.ts
└── index.ts
```

Tujuan:

Menyediakan sistem dialog yang dapat dipanggil dari berbagai fitur.

Contoh kebutuhan:
- Confirmation dialog.
- Delete confirmation.
- Unsaved changes.
- General information.
- Action confirmation.

Contoh API yang diinginkan:

```typescript
const { confirm } = useDialog();

const accepted = await confirm({
  title: "Delete opportunity?",
  description: "This action cannot be undone.",
  confirmText: "Delete",
  cancelText: "Cancel",
  variant: "destructive",
});

if (accepted) {
  // Continue action
}
```

Dialog global dipasang melalui provider satu kali.

Namun, dialog yang mempunyai form kompleks dan state khusus tetap boleh menjadi komponen milik fitur terkait.

Dengan demikian, kita tidak memaksakan semua jenis dialog menjadi satu komponen yang terlalu besar.

## 5.5 Global Error Handling

Lokasi:

```text
src/lib/errors/
│
├── app-error.ts
├── error-codes.ts
├── error-messages.ts
├── normalize-error.ts
└── index.ts
```

Tujuan:

- Menyatukan representasi error.
- Menyediakan pesan error yang konsisten.
- Memisahkan error teknis dan pesan untuk pengguna.
- Mempermudah logging.
- Menghindari format error berbeda di setiap fitur.

Kategori error dapat mencakup:
- Validation error.
- Authentication error.
- Authorization error.
- Not found.
- Conflict.
- Database error.
- External service error.
- Unexpected error.

Error internal tidak boleh menampilkan informasi sensitif seperti connection string, query database, atau stack trace kepada pengguna.

## 5.6 Centralized Validation

Lokasi:

```text
src/lib/validations/
│
├── common.schema.ts
├── id.schema.ts
├── pagination.schema.ts
├── search.schema.ts
└── index.ts
```

Schema umum:

- Pagination.
- Search parameters.
- Identifier.
- URL.
- Date range.
- Common form fields.

Schema khusus fitur tetap ditempatkan di dalam folder fitur.

Contohnya:

```text
src/features/opportunities/schemas/
├── opportunity.schema.ts
├── create-opportunity.schema.ts
└── update-opportunity.schema.ts
```

Tujuannya agar validasi umum dapat digunakan bersama, sementara validasi domain tetap berada dekat dengan pemilik fiturnya.

## 5.7 Centralized Constants

Lokasi:

```text
src/lib/constants/
│
├── app.ts
├── routes.ts
├── pagination.ts
├── date.ts
└── index.ts
```

Contoh:

```typescript
export const APP_CONFIG = {
  name: "ORVANTA",
  defaultLocale: "id-ID",
  defaultTimezone: "Asia/Jakarta",
} as const;
```

Konfigurasi yang dapat berubah berdasarkan environment tidak boleh ditulis sebagai konstanta statis jika seharusnya berasal dari environment variables atau database.

## 5.8 Shared Hooks

Lokasi:

```text
src/hooks/
│
├── use-debounce.ts
├── use-media-query.ts
├── use-mounted.ts
├── use-local-storage.ts
└── index.ts
```

Hooks global digunakan ketika fungsinya memang dapat dipakai oleh banyak fitur.

Hooks yang hanya berhubungan dengan Opportunity sebaiknya tetap berada di:

```text
src/features/opportunities/hooks/
```

---

# 6. GLOBAL COMPONENT ARCHITECTURE

## 6.1 Component Structure

```text
src/components/
│
├── ui/
│   ├── button.tsx
│   ├── input.tsx
│   ├── dialog.tsx
│   ├── dropdown-menu.tsx
│   ├── table.tsx
│   └── ...
│
├── shared/
│   ├── data-table/
│   ├── search/
│   ├── filters/
│   ├── empty-state/
│   ├── error-state/
│   ├── loading-state/
│   ├── confirmation-dialog/
│   ├── page-header/
│   └── form/
│
├── layout/
│   ├── app-sidebar/
│   ├── app-header/
│   ├── app-shell/
│   ├── navigation/
│   └── breadcrumbs/
│
└── providers/
    ├── app-providers.tsx
    ├── theme-provider.tsx
    ├── query-provider.tsx
    └── dialog-provider.tsx
```

## 6.2 UI Components

Folder `ui/` berisi komponen dasar dari shadcn/ui.

Contoh:
- Button.
- Input.
- Select.
- Dialog.
- Dropdown.
- Tooltip.
- Table.
- Popover.
- Tabs.
- Sheet.

Komponen di folder ini berfungsi sebagai building blocks.

Modifikasi visual boleh dilakukan agar sesuai dengan identitas ORVANTA.

## 6.3 Shared Components

Folder `shared/` berisi komponen yang memiliki fungsi lebih spesifik dan dapat digunakan oleh banyak fitur.

Contoh:

**Data Table**

Satu implementasi tabel yang mendukung:
- Sorting.
- Pagination.
- Filtering.
- Column visibility.
- Row selection.
- Loading state.
- Empty state.

**Page Header**

Digunakan untuk menyatukan pola judul dan deskripsi halaman.

**Empty State**

Digunakan ketika suatu halaman belum memiliki data.

**Confirmation Dialog**

Digunakan untuk tindakan yang memerlukan konfirmasi.

Komponen shared tidak boleh berisi business logic khusus suatu fitur.

---

# 7. PROVIDER ARCHITECTURE

Provider disiapkan di satu tempat agar konfigurasi aplikasi tidak tersebar.

Lokasi:

```text
src/components/providers/
```

## 7.1 App Providers

Provider utama dapat menggabungkan:

- Theme Provider.
- Query Provider.
- Dialog Provider.
- Global Toaster.

Contoh:

```tsx
"use client";

import { ThemeProvider } from "./theme-provider";
import { QueryProvider } from "./query-provider";
import { DialogProvider } from "@/lib/dialogs/dialog-provider";
import { Toaster } from "@/components/ui/sonner";

export function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      <QueryProvider>
        <DialogProvider>
          {children}
          <Toaster position="bottom-right" />
        </DialogProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
```

Provider yang tidak diperlukan tidak harus dipasang hanya karena tersedia.

## 7.2 Root Layout

Root layout menjadi tempat pemasangan global application provider.

```tsx
import { AppProviders } from "@/components/providers/app-providers";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body>
        <AppProviders>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
```

---

# 8. FEATURE MODULE ARCHITECTURE

Setiap fitur memiliki struktur internal yang konsisten, tetapi tidak wajib memiliki seluruh folder jika belum diperlukan.

## 8.1 Standard Feature Structure

Contoh:

```text
src/features/opportunities/
│
├── components/
│   ├── opportunity-list.tsx
│   ├── opportunity-card.tsx
│   ├── opportunity-detail.tsx
│   └── opportunity-form.tsx
│
├── hooks/
│   ├── use-opportunities.ts
│   └── use-opportunity-filters.ts
│
├── schemas/
│   ├── opportunity.schema.ts
│   └── opportunity-form.schema.ts
│
├── services/
│   └── opportunity.service.ts
│
├── types/
│   └── opportunity.types.ts
│
├── utils/
│   └── opportunity.utils.ts
│
└── index.ts
```

Tidak semua fitur membutuhkan services, hooks, atau utils sendiri.

Folder hanya ditambahkan sesuai kebutuhan nyata.

## 8.2 Feature Responsibilities

| Feature | Responsibility |
|---|---|
| Dashboard | Overview dan ringkasan aktivitas |
| Discovery | Eksplorasi peluang |
| Opportunities | Pengelolaan opportunity |
| Calendar | Jadwal dan deadline |
| Learning | Learning roadmap |
| Projects | Project portfolio |
| Achievements | Achievement journal |
| Notes | Catatan pribadi |
| Sources | Pengelolaan sumber informasi |

## 8.3 Feature Independence

Setiap fitur sebaiknya memiliki tanggung jawab yang jelas.

Sebagai contoh, Discovery dapat mengambil data opportunity dari data access layer tanpa harus mengimplementasikan ulang query database.

Pemisahan ini memudahkan pengembangan, pengujian, dan perubahan fitur.

---

# 9. DATA TABLE ARCHITECTURE

TanStack Table akan digunakan untuk kebutuhan tabel yang memerlukan interaksi.

Lokasi:

```text
src/components/shared/data-table/
│
├── data-table.tsx
├── data-table-toolbar.tsx
├── data-table-pagination.tsx
├── data-table-column-header.tsx
├── data-table-view-options.tsx
├── data-table-faceted-filter.tsx
└── index.ts
```

## 9.1 Core Capabilities

Komponen tabel dapat mendukung:
- Sorting.
- Pagination.
- Filtering.
- Column visibility.
- Row selection.
- Column ordering jika dibutuhkan.
- Empty state.
- Loading state.

## 9.2 Feature-Specific Columns

Kolom tabel tidak diletakkan di dalam shared component.

Contohnya:

```text
src/features/opportunities/components/
├── opportunity-columns.tsx
└── opportunity-table.tsx
```

Shared data table mengelola mekanisme tabel.

Feature columns menentukan informasi apa yang ditampilkan.

Dengan demikian, satu komponen tabel dapat digunakan oleh:
- Opportunities.
- Sources.
- Collection History.
- Projects.
- Achievements.

---

# 10. DATABASE ARCHITECTURE

## 10.1 Database Platform

Database utama menggunakan Neon PostgreSQL.

Neon berfungsi sebagai penyedia PostgreSQL, sedangkan Drizzle ORM digunakan untuk schema, query, dan migration.

## 10.2 Database Folder

```text
src/db/
│
├── index.ts
│
├── schema/
│   ├── index.ts
│   ├── users.ts
│   ├── profiles.ts
│   ├── categories.ts
│   ├── opportunities.ts
│   ├── opportunity-sources.ts
│   ├── source-registry.ts
│   ├── collection-runs.ts
│   ├── source-snapshots.ts
│   ├── user-opportunities.ts
│   ├── notes.ts
│   ├── tasks.ts
│   ├── reminders.ts
│   ├── notifications.ts
│   ├── skills.ts
│   ├── projects.ts
│   └── achievements.ts
│
├── queries/
│   ├── opportunities/
│   ├── sources/
│   └── users/
│
├── transactions/
│
└── seed/
```

Entitas di atas mengikuti conceptual data model pada PRD dan akan disesuaikan ketika database design dibuat.

## 10.3 Database Connection

`src/db/index.ts`

```typescript
import "server-only";

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not configured.");
}

const sql = neon(connectionString);

export const db = drizzle(sql, {
  schema,
});
```

Database connection hanya boleh digunakan dari server-side code.

## 10.4 Database Schema

Setiap domain tabel dipisahkan berdasarkan tanggung jawab.

Contoh:

```text
schema/
├── opportunities.ts
├── categories.ts
├── sources.ts
└── users.ts
```

Schema dapat saling menggunakan relasi dan tipe yang diperlukan tanpa menggabungkan seluruh definisi ke dalam satu file besar.

## 10.5 Migration

Migration dikelola melalui Drizzle Kit.

Perintah yang disediakan:

```bash
npm run db:generate
npm run db:migrate
npm run db:studio
```

`db:push` dapat digunakan untuk eksperimen atau pengembangan lokal, dengan pertimbangan terhadap perubahan schema dan data.

Untuk perubahan database yang perlu dilacak dan diterapkan secara konsisten, migration files menjadi sumber riwayat perubahan.

---

# 11. DATA ACCESS & BUSINESS LOGIC

Bagian ini memisahkan query database dari UI.

## 11.1 Responsibility

```text
FEATURE
   |
   v
APPLICATION LOGIC
   |
   v
DATA ACCESS
   |
   v
DATABASE
```

Contoh:

```text
src/features/opportunities/
└── services/
    └── opportunity.service.ts

src/db/
└── queries/
    └── opportunities/
        ├── get-opportunities.ts
        ├── get-opportunity-by-id.ts
        └── create-opportunity.ts
```

Pembagian tanggung jawab:

- Components: tampilan dan interaksi.
- Hooks: client-side interaction logic.
- Services: use case dan business logic.
- Database queries: komunikasi dengan database.
- Schemas: validasi input.
- Types: struktur data.

## 11.2 Data Flow Example

Ketika pengguna menambahkan opportunity:

```text
USER SUBMITS FORM
       |
       v
FORM VALIDATION
       |
       v
SERVER ACTION / API
       |
       v
BUSINESS LOGIC
       |
       v
DATABASE QUERY
       |
       v
NEON DATABASE
       |
       v
RESPONSE
       |
       v
GLOBAL NOTIFICATION
```

Tidak semua fitur harus menggunakan Server Actions. API Route Handlers dapat digunakan ketika dibutuhkan integrasi eksternal atau API yang dapat diakses secara terpisah.

Pemilihan mekanisme komunikasi dilakukan berdasarkan kebutuhan fitur.

---

# 12. ENVIRONMENT CONFIGURATION

Environment variables harus dikelola secara terpusat.

## 12.1 Files

```text
.env.local
.env.example

src/lib/env/
├── client.ts
├── server.ts
└── index.ts
```

## 12.2 Example Environment Variables

```env
# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Neon Database
DATABASE_URL=
DATABASE_URL_UNPOOLED=

# Authentication
AUTH_SECRET=
```

Variabel tambahan dapat dimasukkan ketika integrasi terkait mulai digunakan.

## 12.3 Validation

Zod dapat digunakan untuk memvalidasi environment variables.

Contoh:

```typescript
import "server-only";

import { z } from "zod";

const serverEnvSchema = z.object({
  DATABASE_URL: z.string().min(1),
  AUTH_SECRET: z.string().min(1),
});

export const serverEnv = serverEnvSchema.parse({
  DATABASE_URL: process.env.DATABASE_URL,
  AUTH_SECRET: process.env.AUTH_SECRET,
});
```

Environment variables sensitif tidak boleh menggunakan prefix `NEXT_PUBLIC_`.

File `.env.local` tidak boleh di-commit ke repository.

---

# 13. TYPESCRIPT & TYPE ORGANIZATION

## 13.1 Shared Types

Lokasi:

```text
src/types/
├── common.ts
├── api.ts
├── pagination.ts
└── index.ts
```

Types global hanya berisi tipe yang memang digunakan lintas domain.

## 13.2 Feature Types

Tipe yang hanya digunakan oleh fitur tertentu tetap berada di fitur tersebut.

Contoh:

```text
src/features/opportunities/types/
├── opportunity.types.ts
└── opportunity-filters.types.ts
```

## 13.3 Type Safety

Prinsip yang digunakan:

- Hindari penggunaan `any`.
- Gunakan Zod untuk validasi runtime.
- Gunakan inferred types dari schema jika sesuai.
- Hindari mendefinisikan tipe yang sama berulang kali.
- Pisahkan input types, database types, dan response types jika bentuknya memang berbeda.

Tidak semua tipe harus digabungkan menjadi satu tipe universal.

---

# 14. SEARCH, FILTER & URL STATE

Search dan filter merupakan bagian penting dari Discovery.

Library yang dapat digunakan:
- nuqs.
- TanStack Table.
- Zod.

Contoh query parameters:

```text
/discover?q=hackathon&category=competition&sort=deadline
```

Tujuannya:
- Filter dapat dibagikan melalui URL.
- Halaman dapat dibuka kembali dengan kondisi yang sama.
- Navigasi browser tetap bekerja secara natural.
- State pencarian tidak hanya tersimpan di memori komponen.

Parsing query parameters perlu divalidasi agar input tidak menghasilkan kondisi yang tidak valid.

---

# 15. AUTHENTICATION & MULTI-USER READINESS

Aplikasi awal berfokus pada penggunaan pribadi.

Namun, struktur data dan akses database perlu mempertimbangkan kemungkinan penggunaan multi-user.

Prinsip yang dipertimbangkan:

- Setiap data personal memiliki kepemilikan yang jelas.
- Query data personal harus mempertimbangkan user context.
- Otorisasi dilakukan di server.
- Data pengguna tidak boleh hanya dilindungi oleh UI.
- Authentication provider dapat dievaluasi secara terpisah.

Neon adalah layanan database, bukan sistem autentikasi lengkap.

Karena itu, pilihan authentication akan ditentukan secara terpisah berdasarkan kebutuhan aplikasi. Tidak perlu mengasumsikan Supabase Auth tetap digunakan setelah keputusan database berpindah ke Neon.

---

# 16. DESIGN SYSTEM & UI FOUNDATION

Arah desain mengikuti prinsip yang sudah ditentukan dalam dokumen desain produk:

- Minimal.
- Clean.
- Content-focused.
- Neutral.
- Modern.
- Consistent.

Referensi pendekatan visual:
- Obsidian.
- Notion.

## 16.1 UI Principles

- Tidak menggunakan terlalu banyak card.
- Mengutamakan list dan table ketika lebih efisien.
- Tidak menggunakan gradient sebagai dekorasi utama.
- Menghindari shadow berlebihan.
- Mengutamakan tipografi dan spacing.
- Memiliki hierarchy informasi yang jelas.
- Menjaga konsistensi antarhalaman.

## 16.2 Theme System

Tema aplikasi dapat menggunakan:
- Light.
- Dark.

Pengaturan tema dikelola secara terpusat melalui theme provider.

## 16.3 Design Tokens

Token visual dikelola melalui CSS variables dan konfigurasi styling.

Contoh kategori token:
- Background.
- Foreground.
- Surface.
- Border.
- Muted.
- Accent.
- Destructive.
- Radius.
- Typography.
- Spacing.

Nilai final dapat dievaluasi ketika implementasi UI dimulai.

---

# 17. ERROR, LOADING & EMPTY STATE

Semua fitur perlu memiliki penanganan kondisi yang konsisten.

## 17.1 Loading

Contoh:
- Page loading.
- Table skeleton.
- Form submission loading.
- Background collection progress.

## 17.2 Empty State

Contoh:
- Belum ada opportunity.
- Belum ada catatan.
- Belum ada sumber.
- Tidak ada hasil pencarian.

## 17.3 Error State

Contoh:
- Data gagal dimuat.
- Validasi gagal.
- Koneksi database bermasalah.
- Sumber eksternal tidak dapat diakses.

## 17.4 Success Feedback

Gunakan global notification system untuk memberikan feedback setelah operasi yang berhasil.

Komponen empty, loading, dan error yang bersifat umum ditempatkan di `components/shared/`.

---

# 18. SECURITY & DATA PROTECTION

Beberapa perhatian arsitektur:

- Database access hanya dari server.
- Environment variables sensitif tidak diekspos ke browser.
- Input harus divalidasi.
- URL Import harus dilindungi dari SSRF.
- Akses data personal harus memiliki otorisasi.
- External data harus diperlakukan sebagai untrusted input.
- Error internal tidak boleh ditampilkan secara mentah kepada pengguna.
- Rate limiting dipertimbangkan untuk endpoint yang relevan.
- Proses scraping harus menghormati robots.txt, ketentuan penggunaan, dan batas akses sumber.

Keamanan harus menjadi bagian dari implementasi setiap fitur, bukan hanya pekerjaan tambahan di akhir.

---

# 19. TESTING ARCHITECTURE

Testing disiapkan untuk menjaga kualitas saat jumlah fitur meningkat.

## 19.1 Unit Testing

Menggunakan Vitest untuk:
- Utility functions.
- Formatters.
- Validation schemas.
- Business logic.
- Data transformation.

## 19.2 Component Testing

Menggunakan Testing Library untuk:
- Form components.
- Dialog.
- Filters.
- Shared components.
- Interactive UI.

## 19.3 Integration Testing

Untuk:
- Database queries.
- Services.
- API handlers.
- Validation flow.
- Authentication and authorization.

## 19.4 End-to-End Testing

Menggunakan Playwright untuk alur penting:

- Membuka aplikasi.
- Mencari opportunity.
- Melihat detail.
- Menyimpan opportunity.
- Mengubah status.
- Menambahkan catatan.

Testing dapat ditambahkan secara bertahap sesuai perkembangan fitur.

---

# 20. CODE QUALITY & DEVELOPMENT STANDARDS

## 20.1 Naming Convention

Contoh:

| Element | Convention |
|---|---|
| Components | PascalCase |
| Hooks | use-kebab-case |
| Utilities | kebab-case |
| Types | PascalCase |
| Constants | UPPER_SNAKE_CASE |
| Folders | kebab-case |
| Database tables | Konsisten dengan konvensi schema |

## 20.2 Import Organization

Gunakan alias:

```typescript
import { Button } from "@/components/ui/button";
import { notify } from "@/lib/notifications";
import { db } from "@/db";
```

Hindari relative imports yang terlalu panjang.

## 20.3 Component Responsibility

Komponen sebaiknya memiliki satu tanggung jawab yang jelas.

Hindari:
- Satu komponen yang mengelola seluruh halaman dan database.
- Business logic panjang di dalam JSX.
- Duplikasi komponen yang sebenarnya sama.
- Membuat global component untuk kasus yang hanya digunakan sekali tanpa kebutuhan reuse.

## 20.4 Code Reuse

Sebelum membuat utility atau komponen baru:

1. Periksa apakah implementasi serupa sudah tersedia.
2. Periksa apakah fungsi yang ada dapat dikembangkan.
3. Tentukan apakah kebutuhan tersebut bersifat global atau spesifik fitur.
4. Buat implementasi baru hanya jika memang ada alasan yang jelas.

---

# 21. PACKAGE MANAGEMENT

Library dikelompokkan berdasarkan fungsinya.

Contoh instalasi inti:

```bash
npm install zod @hookform/resolvers react-hook-form
npm install @tanstack/react-table @tanstack/react-query
npm install lucide-react sonner next-themes
npm install date-fns nuqs cmdk
npm install drizzle-orm @neondatabase/serverless
npm install server-only
npm install clsx tailwind-merge
```

Development dependencies:

```bash
npm install -D drizzle-kit dotenv
npm install -D prettier prettier-plugin-tailwindcss
npm install -D vitest @testing-library/react
npm install -D @testing-library/jest-dom
```

Playwright dapat ditambahkan ketika end-to-end testing mulai disiapkan.

shadcn/ui diinisialisasi melalui CLI:

```bash
npx shadcn@latest init
```

Komponen ditambahkan sesuai kebutuhan:

```bash
npx shadcn@latest add button input dialog
```

Library tidak perlu dipasang hanya karena tercantum dalam dokumen. Instalasi mengikuti kebutuhan implementasi.

---

# 22. IMPLEMENTATION PHASES

## Phase 1 — Project Foundation

- Setup Next.js.
- Setup TypeScript.
- Setup Tailwind CSS.
- Setup shadcn/ui.
- Setup ESLint dan Prettier.
- Setup Neon.
- Setup Drizzle ORM.
- Setup environment validation.
- Setup initial folder structure.

## Phase 2 — Shared Core

- Global application providers.
- Global notification system.
- Global dialog system.
- Error handling.
- Core utilities.
- Formatters.
- Validation utilities.
- Shared hooks.
- Shared components.

## Phase 3 — Application Shell

- Root layout.
- Workspace layout.
- Sidebar.
- Header.
- Navigation.
- Theme system.
- Responsive layout.

## Phase 4 — Database Foundation

- Initial schema.
- Database connection.
- Migration.
- Query organization.
- Seed data.
- Basic testing.

## Phase 5 — Core Features

- Dashboard.
- Discovery.
- Opportunities.
- Opportunity detail.
- Search and filters.
- Wishlist.

## Phase 6 — Data Collection

- Source registry.
- URL import.
- Python worker.
- Data extraction.
- Normalization.
- Duplicate detection.
- Review workflow.

## Phase 7 — Productivity & Intelligence

- Calendar.
- Reminders.
- Notes.
- Learning.
- Projects.
- Achievements.
- AI assistant.

Urutan ini dapat berubah jika implementasi menunjukkan prioritas yang berbeda.

---

# 23. ARCHITECTURE FLEXIBILITY

Dokumen ini bukan aturan permanen yang membatasi pengembangan.

Arsitektur dapat berkembang seiring kebutuhan aplikasi.

Hal-hal yang dapat dievaluasi kembali:

- Struktur folder.
- Pembagian fitur.
- Library.
- Database schema.
- Data access patterns.
- UI components.
- Authentication.
- Background processing.
- API architecture.
- Deployment strategy.

Tidak semua fitur harus mengikuti struktur yang sama apabila kebutuhan dan tanggung jawabnya berbeda.

Prinsip utama adalah menjaga sistem tetap terorganisasi, mudah dipahami, dan tidak memiliki kompleksitas yang tidak diperlukan.

## 23.1 Avoid Overengineering

Hindari:
- Membuat banyak abstraksi sebelum diperlukan.
- Membuat utility untuk fungsi yang sangat sederhana tanpa manfaat reuse.
- Membuat provider untuk setiap kebutuhan kecil.
- Membuat service layer yang hanya meneruskan satu fungsi tanpa nilai tambah.
- Membuat folder kosong untuk seluruh kemungkinan fitur masa depan.
- Memasang library yang belum digunakan.

## 23.2 Continuous Architecture Improvement

Jika selama pengembangan ditemukan cara yang lebih baik, struktur dapat diperbarui.

Perubahan besar sebaiknya didokumentasikan agar dokumentasi selalu mencerminkan kondisi aplikasi sebenarnya.

---

# 24. FINAL ARCHITECTURE PRINCIPLES

ORVANTA menggunakan pendekatan arsitektur yang mengutamakan modularitas, reuse, dan maintainability.

Fondasi utamanya:

1. Feature-based architecture untuk memisahkan domain fitur.
2. Shared core untuk fungsi global dan reusable.
3. Server-first approach untuk keamanan dan pengelolaan data.
4. Neon PostgreSQL sebagai database.
5. Drizzle ORM untuk database access.
6. shadcn/ui sebagai dasar komponen UI.
7. Centralized utilities untuk menghindari duplikasi.
8. Consistent error, notification, dan validation systems.
9. Flexible architecture yang dapat berkembang.
10. Practical implementation tanpa overengineering.

**Core Philosophy:**

Build once, reuse consistently, keep features independent, and let the architecture evolve with the product.

---

**END OF DESIGN DOCUMENT**