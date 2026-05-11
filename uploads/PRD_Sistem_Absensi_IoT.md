# PRD — Sistem Absensi Berbasis IoT (ESP32 + RFID)
**Product Requirements Document · Web Frontend**
Versi: 1.0 | Status: Draft | Target: Google Stitch UI Generation

---

## 1. Ringkasan Produk

Sistem absensi digital berbasis IoT untuk sekolah yang mengintegrasikan hardware ESP32 + RFID dengan platform web. Siswa melakukan tap kartu RFID di perangkat ESP32 yang terpasang di pintu kelas. Data absensi dikirim secara real-time ke server dan ditampilkan di dashboard web.

**Dua portal utama:**
- **Portal Guru / Admin** — manajemen data siswa, konfigurasi jam, monitoring absensi
- **Portal Orang Tua** — akses publik via NISN untuk cek kehadiran anak

---

## 2. Arsitektur Sistem (Konteks Frontend)

```
[ESP32 + RFID Reader]
        |
        | HTTP POST (JSON)
        ↓
[Backend API Server]
        |
        ├──→ [Database]
        |
        └──→ [Web Frontend]
                ├── Portal Guru (Auth required)
                └── Portal Orang Tua (Public, NISN-based)
```

---

## 3. Pengguna & Kebutuhan

| Pengguna | Akses | Kebutuhan Utama |
|---|---|---|
| Guru / Admin | Login dengan akun | Kelola data siswa, setting jam, lihat rekap absensi |
| Orang Tua | Publik (input NISN) | Cek kehadiran anak per hari/minggu/bulan |
| Sistem (ESP32) | API Key | POST data tap RFID ke backend |

---

## 4. Fitur — Portal Guru / Admin

### 4.1 Dashboard Utama

**Tampilkan:**
- Total siswa hadir hari ini (angka besar, real-time)
- Total siswa terlambat hari ini
- Total siswa tidak hadir hari ini
- Grafik batang: kehadiran 7 hari terakhir (per hari)
- Tabel absensi hari ini: Nama, Kelas, Waktu Tap, Status (Hadir/Terlambat/Tidak Hadir)
- Badge status perangkat ESP32 (Online/Offline)

**Interaksi:**
- Filter tabel berdasarkan kelas
- Klik baris siswa → lihat detail profil & histori
- Export rekap ke CSV / PDF (tombol di pojok kanan atas tabel)
- Refresh data real-time (auto setiap 30 detik atau tombol manual)

---

### 4.2 Manajemen Data Siswa

**Tampilkan:**
- Tabel daftar siswa: Foto/Avatar, Nama Lengkap, NISN, Kelas, No. Kartu RFID, Status Aktif
- Pencarian by nama atau NISN
- Filter by kelas
- Tombol "Tambah Siswa" (pojok kanan atas)

**Form Tambah/Edit Siswa (Modal/Drawer):**
- Foto profil (upload)
- Nama lengkap *
- NISN * (12 digit, validasi unik)
- Nomor Induk Sekolah
- Kelas * (dropdown: 7A, 7B, 8A, dst.)
- Nomor Kartu RFID * (hex, bisa scan langsung dari perangkat)
- Nomor HP orang tua (untuk notifikasi)
- Tombol Simpan / Batal / Hapus

**State card RFID:**
- Indikator "Waiting for tap..." saat mode scan kartu baru
- Auto-fill field RFID setelah tap terdeteksi

---

### 4.3 Konfigurasi Jam Absensi

**Setting per hari (Senin–Sabtu):**

| Parameter | Tipe Input | Keterangan |
|---|---|---|
| Jam Masuk | Time picker | Batas hadir tepat waktu |
| Jam Toleransi | Time picker | Batas akhir terlambat (setelah ini = Alpha) |
| Jam Pulang | Time picker | Waktu tap absen pulang dimulai |
| Hari Aktif | Toggle per hari | Aktifkan/nonaktifkan absensi hari tersebut |

**Tampilan:**
- Card per hari (Senin s.d. Sabtu) dengan visual timeline sederhana
- Indikator warna: Hadir (hijau) / Terlambat (kuning) / Alpha (merah)
- Tombol "Simpan Konfigurasi" dengan konfirmasi
- Preset template: "Reguler", "Shift Pagi", "Custom"

---

### 4.4 Rekap & Laporan

**Filter laporan:**
- Rentang tanggal (date range picker)
- Kelas
- Siswa spesifik (opsional)
- Status (Hadir/Terlambat/Alpha)

**Tampilan data:**
- Tabel rekap dengan kolom: Nama, NISN, Kelas, Total Hadir, Total Terlambat, Total Alpha, Persentase Kehadiran
- Grafik pie per kelas (ringkasan)
- Grafik garis trend kehadiran per minggu
- Export: CSV, PDF, Excel

---

### 4.5 Manajemen Perangkat ESP32

**Tampilan:**
- Kartu per perangkat: Nama lokasi, ID perangkat, Status (Online/Offline), Last seen, Sinyal WiFi
- Log aktivitas terakhir (10 tap terakhir dari perangkat ini)
- Tombol Test Ping / Restart Perangkat

---

## 5. Fitur — Portal Orang Tua

### 5.1 Halaman Utama (Publik)

**Tampilkan:**
- Logo & nama sekolah
- Tagline: "Pantau kehadiran putra/putri Anda"
- Form input NISN (1 field, besar, nomor keyboard)
- Tombol "Cek Kehadiran"
- Informasi kontak sekolah (footer)

**Validasi:**
- NISN harus 10 digit angka
- Pesan error yang jelas jika NISN tidak ditemukan
- Loading state saat mencari data

---

### 5.2 Halaman Hasil Kehadiran Siswa

**Header kartu siswa:**
- Foto profil siswa
- Nama lengkap
- Kelas
- Tahun ajaran aktif

**Tab navigasi: Hari Ini | Minggu Ini | Bulan Ini | Pilih Bulan**

**Tampilan per tab:**

*Hari Ini:*
- Status kehadiran hari ini (besar, berwarna): HADIR / TERLAMBAT / BELUM ABSEN / LIBUR
- Waktu tap masuk (jika hadir)
- Waktu tap pulang (jika sudah pulang)
- Keterangan tambahan jika ada

*Minggu Ini (7 hari terakhir):*
- Kalender mini horizontal (7 kotak)
- Tiap kotak: hari, tanggal, ikon status (✓ hadir, ! terlambat, ✗ alpha, – libur)
- Ringkasan: X hadir, X terlambat, X alpha

*Bulan Ini:*
- Kalender grid bulanan penuh
- Tiap tanggal diberi warna status
- Ringkasan statistik: persentase kehadiran, total hadir, terlambat, alpha
- Grafik pie sederhana

*Pilih Bulan:*
- Dropdown bulan & tahun
- Kalender grid + ringkasan sama seperti "Bulan Ini"

**Footer halaman:**
- Tombol "Cek NISN Lain" (kembali ke form)
- Jam terakhir data diperbarui

---

## 6. Alur Navigasi

```
[Landing Guru]
    ↓ Login
[Dashboard Guru]
    ├── Sidebar: Dashboard
    ├── Sidebar: Data Siswa
    ├── Sidebar: Konfigurasi Jam
    ├── Sidebar: Laporan
    └── Sidebar: Perangkat

[Landing Ortu] → Input NISN → [Hasil Kehadiran]
```

---

## 7. Desain Sistem & UI Spec

### Palet Warna

| Token | Hex (Light) | Penggunaan |
|---|---|---|
| Primary | `#1E6FD9` | Tombol utama, link aktif, badge hadir |
| Success | `#16A34A` | Status hadir, indikator online |
| Warning | `#D97706` | Status terlambat, alert ringan |
| Danger | `#DC2626` | Status alpha/tidak hadir, error |
| Neutral | `#64748B` | Teks sekunder, border |
| Background | `#F8FAFC` | Latar halaman |
| Surface | `#FFFFFF` | Card, modal, sidebar |

### Tipografi
- Font utama: **Plus Jakarta Sans** (Google Fonts)
- Font angka/data: **JetBrains Mono** (untuk NISN, ID kartu, jam)
- Scale: 12px (caption) → 14px (body) → 16px (label) → 20px (subheading) → 28px (heading) → 40px (metric besar)

### Komponen Utama
- **Status Badge:** Pil berwarna kecil (Hadir=hijau, Terlambat=kuning, Alpha=merah, Libur=abu)
- **Metric Card:** Angka besar + label + delta perubahan + ikon
- **Data Table:** Header sticky, row hover highlight, pagination 20/50/100 per page
- **Time Picker:** Native HTML time input dengan overlay custom
- **Kalender Status:** Grid 7 kolom, kotak warna-coded per status
- **Sidebar:** Collapsible, ikon + label, active state bold

### Responsivitas
- Desktop: Sidebar tetap terbuka, tabel penuh
- Tablet: Sidebar collapse jadi icon-only
- Mobile: Bottom navigation, tabel scroll horizontal, metric card 2 kolom

---

## 8. Google Stitch UI Prompts

Berikut prompt siap pakai per halaman untuk dimasukkan ke Google Stitch:

---

### PROMPT 1 — Dashboard Guru (Halaman Utama)

```
Design a school IoT attendance system dashboard for teachers using Plus Jakarta Sans font.

Layout: Fixed left sidebar (240px) + main content area.

Sidebar contains:
- School logo and name at top
- Navigation items with icons: Dashboard (active), Students, Schedule Settings, Reports, Devices
- User profile at bottom with logout button
- Sidebar background: #1E3A5F (dark navy)
- Active item: white text with #1E6FD9 left border accent

Main content:
- Top bar with page title "Dashboard Absensi" + today's date + refresh button + notification bell

Metric cards row (4 cards):
- "Hadir Hari Ini" — large green number, student icon
- "Terlambat" — large yellow/amber number, clock icon  
- "Tidak Hadir" — large red number, X icon
- "Total Siswa" — large blue number, group icon

Bar chart below cards: "Kehadiran 7 Hari Terakhir" — grouped bars (hadir=green, terlambat=yellow, alpha=red), clean minimal style, x-axis shows day names.

Attendance table below chart:
- Title "Absensi Hari Ini" + filter dropdown (by class) + export button
- Columns: No, Foto+Nama, NISN, Kelas, Waktu Tap, Status (colored badge), Aksi
- Status badges: "Hadir" (green pill), "Terlambat" (yellow pill), "Alpha" (red pill)
- Alternating row colors, hover highlight
- Pagination at bottom

Top-right corner: ESP32 device status indicator — small green/red dot + "Perangkat Online" label.

Color palette: Primary #1E6FD9, Success #16A34A, Warning #D97706, Danger #DC2626, Background #F8FAFC.
Card style: White background, subtle shadow, 12px border radius.
Overall feel: Clean, professional, data-focused dashboard for Indonesian school administrators.
```

---

### PROMPT 2 — Halaman Data Siswa

```
Design a student data management page for a school attendance system using Plus Jakarta Sans font.

Layout: Same sidebar as dashboard. Main content area.

Page header: "Data Siswa" title + search bar (placeholder: "Cari nama atau NISN...") + filter dropdown "Semua Kelas" + blue "Tambah Siswa" button (+ icon).

Student data table:
- Columns: Checkbox, No, Foto (circle avatar 36px), Nama Lengkap, NISN (monospace font), Kelas, No. Kartu RFID (monospace), Status (Active/Inactive toggle), Aksi (Edit + Delete icons)
- NISN and RFID columns use JetBrains Mono or monospace font
- Status column: green "Aktif" pill or gray "Nonaktif" pill
- Row actions visible on hover
- 20 rows per page with pagination

Show a modal/drawer overlay for "Tambah Siswa" form:
- Modal title "Tambah Data Siswa" with X close button
- Left side: photo upload area (dashed border circle, camera icon, "Upload Foto" text)
- Right side: form fields in 2-column grid:
  - Nama Lengkap (full width)
  - NISN (12 digit) + Nomor Induk Sekolah side by side
  - Kelas (dropdown: 7A, 7B, 7C, 8A, 8B, 8C, 9A, 9B, 9C)
  - No. Kartu RFID + "Scan Kartu" button (with pulsing animation indicator showing "Menunggu tap...")
  - No. HP Orang Tua
- Footer: Cancel button + Save button (blue, primary)

Color palette: Primary #1E6FD9, Background #F8FAFC, card white with subtle shadow.
```

---

### PROMPT 3 — Halaman Konfigurasi Jam Absensi

```
Design a schedule configuration page for school attendance system using Plus Jakarta Sans font.

Layout: Same sidebar. Main content.

Page header: "Konfigurasi Jam Absensi" + "Simpan Semua" button (top right).

Quick preset row: 3 button pills — "Reguler (07:00)", "Shift Pagi (06:30)", "Custom" — selecting one auto-fills the schedule.

Below preset: 6 schedule cards in a 2-column grid (Monday to Saturday):

Each day card contains:
- Day name header (e.g., "Senin") + toggle switch (on/off) on right
- When ON: show 3 time fields in a row:
  - "Jam Masuk" with clock icon + time input (e.g., 07:00)
  - "Batas Terlambat" with warning icon + time input (e.g., 07:30)
  - "Jam Pulang" with door icon + time input (e.g., 13:00)
- Visual timeline bar below the time fields:
  - Green zone: 00:00 to Jam Masuk = "Hadir"
  - Yellow zone: Jam Masuk to Batas Terlambat = "Terlambat"  
  - Red zone: after Batas Terlambat = "Alpha"
  - Blue zone: Jam Pulang onwards = "Pulang"
- When OFF: gray overlay with "Libur / Tidak Ada Kelas" text

Color coding in timeline: Hadir=#16A34A, Terlambat=#D97706, Alpha=#DC2626, Pulang=#1E6FD9.
Card style: white, 12px radius, subtle border. Active day: normal. Inactive day: slightly grayed.

Bottom info box: "Perubahan jadwal akan berlaku mulai hari berikutnya" with info icon.
```

---

### PROMPT 4 — Halaman Laporan Kehadiran

```
Design a reports page for school attendance system using Plus Jakarta Sans font.

Layout: Same sidebar. Main content.

Page header: "Laporan Kehadiran" + export buttons row (CSV, PDF, Excel) top right.

Filter bar (horizontal):
- Date range picker: "Tanggal Mulai" to "Tanggal Akhir"
- Class dropdown: "Semua Kelas"
- Student dropdown: "Semua Siswa"
- Status dropdown: "Semua Status"
- Blue "Terapkan Filter" button

Summary stats row (4 metric cards):
- Total Hadir (green), Total Terlambat (yellow), Total Alpha (red), Persentase Kehadiran % (blue)

Two charts side by side:
- Left: Line chart "Trend Kehadiran Per Minggu" — 3 colored lines (hadir, terlambat, alpha)
- Right: Pie chart "Proporsi Status" — 3 segments with legend

Data table below:
- Columns: No, Nama, NISN, Kelas, Total Hadir, Terlambat, Alpha, % Kehadiran, Aksi (detail)
- Color-coded % Kehadiran: ≥90% green, 75-89% yellow, <75% red
- Sortable columns (click header)
- Pagination

Clean, data-dense but readable design. White cards with subtle shadows. 
```

---

### PROMPT 5 — Portal Orang Tua: Halaman Input NISN

```
Design a public-facing parent portal landing page for a school IoT attendance system.

This is NOT an admin dashboard — it's a simple, friendly public page for parents.

Layout: Centered, single column, maximum width 480px, vertically centered on page.
Background: Soft gradient #EFF6FF to #DBEAFE (light blue tones).

Content from top to bottom:
1. School logo placeholder (circular, 80px) + school name "SMP Negeri 1 Contoh"
2. Tagline: "Pantau Kehadiran Putra/Putri Anda" (22px, medium weight)
3. Subtitle: "Masukkan NISN siswa untuk melihat rekap absensi" (14px, gray)

4. White card (rounded 16px, subtle shadow) containing:
   - Label "Nomor NISN" 
   - Large input field (numeric keyboard hint, placeholder "10 digit NISN siswa")
   - Blue primary button full-width "Cek Kehadiran →"
   - Small helper text: "NISN terdiri dari 10 digit angka"

5. Below card: 3 feature pills showing what parents can see:
   - "📅 Kehadiran Harian"
   - "📊 Rekap Mingguan"
   - "📈 Statistik Bulanan"

6. Footer: Sekolah address, contact, copyright

Error state: Show red border on input + error message "NISN tidak ditemukan" below input.
Loading state: Button shows spinner + "Mencari data..." text.

Font: Plus Jakarta Sans. Friendly, clean, mobile-first design. NOT corporate/serious — should feel approachable for parents.
```

---

### PROMPT 6 — Portal Orang Tua: Halaman Detail Kehadiran

```
Design a student attendance detail page for parents in a school attendance system.

Layout: Mobile-first, max-width 600px, centered. Background #F8FAFC.

Student profile card at top (white, rounded 16px):
- Circle avatar 64px (photo or initials) — left aligned
- Right of avatar: Student name (18px bold), Class (14px gray), School year "2024/2025"
- Status badge top-right corner: today's status (large colored pill)

Tab bar below profile: 4 tabs — "Hari Ini" | "Minggu Ini" | "Bulan Ini" | "Pilih Bulan"
Active tab: blue underline border.

TAB 1 — "Hari Ini" content:
- Large centered status display:
  - If present: Big green checkmark icon, "HADIR" text, time "07:12 WIB"
  - If late: Big yellow clock icon, "TERLAMBAT" text, time "07:45 WIB"
  - If absent: Big red X icon, "TIDAK HADIR" text
- Below status: Two info rows — "Tap Masuk: 07:12" and "Tap Pulang: 13:05" (or "Belum tercatat")

TAB 2 — "Minggu Ini" content:
- 7 day boxes in a horizontal row (Mon-Sun or last 7 days)
- Each box: day abbreviation + date number + color-coded status icon
  - Green circle ✓ = Hadir, Yellow ! = Terlambat, Red ✗ = Alpha, Gray – = Libur
- Summary row below: "5 Hadir · 1 Terlambat · 1 Alpha"

TAB 3 — "Bulan Ini" content:
- Calendar grid (7 columns, all dates of month)
- Each date cell: date number + small colored dot for status
- Below calendar: stats row "Hadir 18 hari | Terlambat 2 | Alpha 1 | Libur 4"
- Percentage display: large "87.5%" with circular progress ring (green)

TAB 4 — "Pilih Bulan" content:
- Month/year selector (dropdown or picker)
- Same calendar grid as Tab 3

Footer of page:
- "Data diperbarui: 08:30 WIB" timestamp
- Blue outline button "← Cek NISN Lain"

Font: Plus Jakarta Sans. Friendly, clear, easy for parents to read on mobile. 
Status colors: Hadir=#16A34A, Terlambat=#D97706, Alpha=#DC2626, Libur=#94A3B8.
```

---

## 9. API Endpoints (Referensi untuk Frontend)

| Method | Endpoint | Deskripsi | Auth |
|---|---|---|---|
| POST | `/api/attendance/tap` | Data tap RFID dari ESP32 | API Key |
| GET | `/api/attendance/today` | Absensi hari ini | JWT |
| GET | `/api/attendance/report` | Rekap dengan filter | JWT |
| GET | `/api/students` | Daftar siswa | JWT |
| POST | `/api/students` | Tambah siswa | JWT |
| PUT | `/api/students/:id` | Edit siswa | JWT |
| DELETE | `/api/students/:id` | Hapus siswa | JWT |
| GET | `/api/schedule` | Baca konfigurasi jam | JWT |
| PUT | `/api/schedule` | Simpan konfigurasi jam | JWT |
| GET | `/api/parent/check/:nisn` | Cek kehadiran by NISN | Public |
| GET | `/api/devices` | Status perangkat ESP32 | JWT |

---

## 10. State & Data Models

### Model Absensi (AttendanceRecord)
```json
{
  "id": "uuid",
  "student_id": "uuid",
  "rfid_uid": "A3F2B1C9",
  "tap_time": "2024-10-15T07:12:34Z",
  "tap_type": "masuk | pulang",
  "status": "hadir | terlambat | alpha",
  "device_id": "uuid",
  "created_at": "timestamp"
}
```

### Model Siswa (Student)
```json
{
  "id": "uuid",
  "nama": "Budi Santoso",
  "nisn": "0012345678",
  "nis": "2024001",
  "kelas": "8A",
  "rfid_uid": "A3F2B1C9",
  "foto_url": "https://...",
  "hp_ortu": "08123456789",
  "is_active": true
}
```

### Model Jadwal (Schedule)
```json
{
  "hari": "senin",
  "is_active": true,
  "jam_masuk": "07:00",
  "batas_terlambat": "07:30",
  "jam_pulang": "13:00"
}
```

---

## 11. Catatan Implementasi

- **Real-time:** Gunakan WebSocket atau SSE (Server-Sent Events) untuk update tap RFID masuk ke dashboard tanpa refresh
- **NISN Portal Ortu:** Tidak perlu login, langsung akses publik — cukup rate limiting di backend (max 10 request/menit per IP)
- **Timezone:** Semua data disimpan UTC, tampilkan dalam WIB (UTC+7)
- **Offline Handling:** ESP32 menyimpan data tap sementara jika koneksi terputus, sync saat online kembali
- **Notifikasi:** Opsional — kirim WA/SMS ke ortu jika anak terlambat/alpha (via Fonnte/WAGateway API)
- **Export:** Gunakan library SheetJS (xlsx) untuk export Excel di frontend, atau generate di backend

---

*Dokumen ini dibuat untuk keperluan pengembangan frontend sistem absensi berbasis IoT menggunakan ESP32 + RFID. Untuk pertanyaan teknis backend dan firmware ESP32, buat dokumen terpisah.*
