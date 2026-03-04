# Laporan Pengerjaan Refactoring Frontend (Phase 2, 3, 4)

Dokumen ini melacak setiap perubahan strategis yang dibuat pada antarmuka pengguna (Frontend) Nova Wallet. Hal ini bertujuan sebagai pedoman bila sewaktu-waktu dibutuhkan rollback atau troubleshooting.

## 1. Route Protection & Middleware

- **File Diubah:** `src/middleware.js` (Baru)
- **Tindakan:** Membuat file konfigurasi Edge Middleware bawaan Next.js.
- **Logika:** Mengecek keberadaan cookies `laravel_session` / `auth_token`. Memblokir akses tamu ke `/dashboard`, `/transactions`, dan `/exchange` dengan mengembalikannya ke halaman `/login`. Begitu pula sebaliknya (user login tidak bisa masuk `/login` lagi).
- **Rollback:** Cukup hapus file `src/middleware.js`.

## 2. Profil Data Sidebar

- **File Diubah:** `src/components/Sidebar.jsx`
- **Tindakan:** Menghapus _default hardcoded_ "Guest". Menghubungkan _state_ user secara dinamis.
- **Logika:** Avatar memanggil `ui-avatars.com` berdasarkan nama, serta memperbaiki penulisan _key_ yang dimuat dari backend (dari `user?.fullName` menjadi `user?.full_name`, dan dari no HP ke `user?.account_number`).
- **Rollback:** Ganti nilai properti `full_name` dan `account_number` kembali ke `fullName` atau _string_ statis "Guest".

## 3. Formating Data Dashboard & Card

- **File Diubah:** `src/app/(dashboard)/dashboard/page.jsx`
- **Tindakan:** Menghapus angka Dolar ($) statis dan data 'Olga Bals'.
- **Logika:** Mengubah komponen menjadi Client Component (`'use client'`) agar bisa memanggil `useStore()` untuk menghitung Total Income & Expense dinamis (dalam IDR) berdasarkan akumulasi daftar histori _transactions_ milik _user_. Data My Card ditarik langsung dari state `user.full_name` dan 4 digit terakhir `account_number`.
- **Rollback:** Hilangkan `'use client'`, comment `useStore`, masukkan kembali dummy string.

## 4. Format Ruplah (IDR) pada Riwayat Transaksi

- **File Diubah:** `src/components/nova/TransactionsPreview.jsx`
- **Tindakan:** Mengganti simbol `$` yang di-_hardcode_ menjadi pemformatan Rupiah (`formatIDR()`).
- **Logika:** Menggunakan `Intl.NumberFormat('id-ID')` agar senada dengan Balance Card dan konsisten di seluruh aplikasi.
- **Rollback:** Kembalikan metode pemformatan _string concatenation_ menggunakan `$`.

## 5. Perbaikan Type Error pada Balance Card

- **File Diubah:** `src/components/nova/BalanceCard.jsx`
- **Tindakan:** Mengganti pembacaan state dari `wallet.idrBalance` menjadi `wallet?.balance`.
- **Logika:** Pada _render_ pertama, _state_ `wallet` di Zustand bernilai `null` sampai Fetching selesai. Mengelilingi pemanggilan property dengan [*Optional Chaining* `?`] menghindari _screen crash_ `Cannot read properties of null`. Selain itu, property asli _(real payload)_ dari Backend yang benar adalah `balance`, bukan `idrBalance`.
- **Rollback:** Hilangkan `?` dan kembalikan ke `idrBalance`.

## 6. Refaktor Modal Top-Up

- **File Diubah:** `src/components/nova/ActionModals.jsx`
- **Tindakan:** Mengganti kolom _input text_ bebas menjadi _input numeric_ murni dan menambahkan tombol _preset_ (10k, 50k, 100k). Selain itu menambahkan tulisan error merah tepat di bawah kolom input bila nilainya kurang memenuhi syarat.
- **Logika:** Kolom input kini memiliki state `topUpError` yang akan menampilkan tulisan _inline error_ ketika di-_submit_ dengan nominal kurang dari 10000. `toast.error` dipanggil bersamaan dengan kemunculan _inline error_ ini.
- **Rollback:** Kembalikan struktur JSX lama yang menggunakan `type=number` dengan mode panah `increment/decrement` standar html.

## 7. Refaktor Modal Transfer & Schema Description

# Laporan Pengerjaan Refactoring Frontend (Phase 2, 3, 4)

Dokumen ini melacak setiap perubahan strategis yang dibuat pada antarmuka pengguna (Frontend) Nova Wallet. Hal ini bertujuan sebagai pedoman bila sewaktu-waktu dibutuhkan rollback atau troubleshooting.

## 1. Route Protection & Middleware

- **File Diubah:** `src/middleware.js` (Baru)
- **Tindakan:** Membuat file konfigurasi Edge Middleware bawaan Next.js.
- **Logika:** Mengecek keberadaan cookies `laravel_session` / `auth_token`. Memblokir akses tamu ke `/dashboard`, `/transactions`, dan `/exchange` dengan mengembalikannya ke halaman `/login`. Begitu pula sebaliknya (user login tidak bisa masuk `/login` lagi).
- **Rollback:** Cukup hapus file `src/middleware.js`.

## 2. Profil Data Sidebar

- **File Diubah:** `src/components/Sidebar.jsx`
- **Tindakan:** Menghapus _default hardcoded_ "Guest". Menghubungkan _state_ user secara dinamis.
- **Logika:** Avatar memanggil `ui-avatars.com` berdasarkan nama, serta memperbaiki penulisan _key_ yang dimuat dari backend (dari `user?.fullName` menjadi `user?.full_name`, dan dari no HP ke `user?.account_number`).
- **Rollback:** Ganti nilai properti `full_name` dan `account_number` kembali ke `fullName` atau _string_ statis "Guest".

## 3. Formating Data Dashboard & Card

- **File Diubah:** `src/app/(dashboard)/dashboard/page.jsx`
- **Tindakan:** Menghapus angka Dolar ($) statis dan data 'Olga Bals'.
- **Logika:** Mengubah komponen menjadi Client Component (`'use client'`) agar bisa memanggil `useStore()` untuk menghitung Total Income & Expense dinamis (dalam IDR) berdasarkan akumulasi daftar histori _transactions_ milik _user_. Data My Card ditarik langsung dari state `user.full_name` dan 4 digit terakhir `account_number`.
- **Rollback:** Hilangkan `'use client'`, comment `useStore`, masukkan kembali dummy string.

## 4. Format Ruplah (IDR) pada Riwayat Transaksi

- **File Diubah:** `src/components/nova/TransactionsPreview.jsx`
- **Tindakan:** Mengganti simbol `$` yang di-_hardcode_ menjadi pemformatan Rupiah (`formatIDR()`).
- **Logika:** Menggunakan `Intl.NumberFormat('id-ID')` agar senada dengan Balance Card dan konsisten di seluruh aplikasi.
- **Rollback:** Kembalikan metode pemformatan _string concatenation_ menggunakan `$`.

## 5. Perbaikan Type Error pada Balance Card

- **File Diubah:** `src/components/nova/BalanceCard.jsx`
- **Tindakan:** Mengganti pembacaan state dari `wallet.idrBalance` menjadi `wallet?.balance`.
- **Logika:** Pada _render_ pertama, _state_ `wallet` di Zustand bernilai `null` sampai Fetching selesai. Mengelilingi pemanggilan property dengan [*Optional Chaining* `?`] menghindari _screen crash_ `Cannot read properties of null`. Selain itu, property asli _(real payload)_ dari Backend yang benar adalah `balance`, bukan `idrBalance`.
- **Rollback:** Hilangkan `?` dan kembalikan ke `idrBalance`.

## 6. Refaktor Modal Top-Up

- **File Diubah:** `src/components/nova/ActionModals.jsx`
- **Tindakan:** Mengganti kolom _input text_ bebas menjadi _input numeric_ murni dan menambahkan tombol _preset_ (10k, 50k, 100k). Selain itu menambahkan tulisan error merah tepat di bawah kolom input bila nilainya kurang memenuhi syarat.
- **Logika:** Kolom input kini memiliki state `topUpError` yang akan menampilkan tulisan _inline error_ ketika di-_submit_ dengan nominal kurang dari 10000. `toast.error` dipanggil bersamaan dengan kemunculan _inline error_ ini.
- **Rollback:** Kembalikan struktur JSX lama yang menggunakan `type=number` dengan mode panah `increment/decrement` standar html.

## 7. Refaktor Modal Transfer & Schema Description

- **File Diubah:** `src/components/nova/ActionModals.jsx` dan `src/lib/store.js`
- **Tindakan:** Mengganti kolom Input Amount standar menjadi mode numerik dengan tombol _preset nominal_ (10k, 50k, 100k) serta error text _inline_. Selain itu menambahkan kolom _opsional_ Input Text untuk `description`.
- **Logika:** Kolom description di-_binding_ ke _state_ `description` di UI. Saat submit, nilai tersebut akan dikirim via `transferFund(value, recipient, description)` di Zustand. Store Zustand dikonfigurasi untuk menerima argumen ke-3 sebagai `description` yang bila kosong akan otomatis mundur (_fallback_) ke isi 'Transfer via Nova App'.
- **Rollback:** Hapus baris _description field_ di ActionModals. Kembalikan struktur JSX lama untuk _amount_.

## 8. Relasi Transaksi & Polish UI Placeholder

- **File Diubah:** `app/Http/Controllers/TransactionController.php` (BE) dan `src/app/globals.css` (FE)
- **Tindakan:** Mengubah Query backend agar akun penerima bisa melihat histori transfer masuk. Mengurangi ketebalan warna dari _placeholder_ input secara global.
- **Logika:** Controller kini mengecek apakah `user_id` tercatat langsung di transaksi ATAU bila `ledgerEntries` milik transaksi tersebut berkaitan dengan `wallet` milik `user` saat ini (penerima). Sedangkan pada _frontend_, penambahan `::placeholder { opacity: 0.5 !important; }` mengatur tingkat transparansi agar teks isian _user_ (terutama nominal) lebih terlihat dominan ketimbang tulisan _placeholder_.
- **Rollback:** Hapus `::placeholder` di `globals.css`. Hapus relasi `orWhereHas('ledgerEntries')` pada backend.

## 9. Hotfix: API 500 Error & Missing Eloquent Relationships

- **File Diubah:** `app/Models/Transaction.php` dan `app/Models/LedgerEntry.php` (BE)
- **Tindakan:** Menambahkan _methods_ / fungsi relasi `ledgerEntries()` dan `wallet()`.
- **Logika:** Laravel melempar _Http 500 Internal Server error_ ketika memuat transaksi di _Dashboard_ (_`Failed to fetch transactions`_) karena _query_ Eloquent `orWhereHas('ledgerEntries')` yang kita buat di _Phase 5_ belum didefinisikan relasinya pada berkas _Model_ dasarnya. Kini API `/transactions` bisa melayani _query_ bertingkat tersebut tanpa _crash_.
- **Rollback:** Hapus _method_ `ledgerEntries()` dari dalam _class_ `Transaction.php` dan hapus rutin `wallet()` di dalam `LedgerEntry.php`.

## 10. Indikator Arah Transaksi (Debit vs Kredit)

- **File Diubah:** `app/Http/Controllers/TransactionController.php` (BE) dan `src/lib/store.js` (FE)
- **Tindakan:** Memodifikasi respon API agar menyediakan flag `is_debit` yang dinamis, serta mengatur _frontend_ (Zustand) agar menuruti _flag_ tersebut.
- **Logika:** Sebelumnya _frontend_ selalu menganggap tipe `transfer` sebagai uang keluar (_isDebit_ / _-Rp_). Kini, _Backend_ mengevaluasi apakah `user_id` yang me-_request_ riwayat transaksi merupakan pembuat transfer tersebut. Jika BUKAN pembuat (_sender_), maka _user_ tersebut adalah penerima (_recipient_), sehingga _backend_ mengirimkan `is_debit: false`. _Store_ Zustand di _frontend_ ikut diperbarui untuk membaca atribut `tx.is_debit` terlebih dahulu.
- **Rollback:** Hilangkan `is_debit` dari proses `map()` di `TransactionController.php` dan kembalikan logika penentuan `isDebit` di dalam `fetchTransactions()` _store.js_ ke pembacaan string sederhana tipe transaksi.

## 11. Perbaikan Deprecation Warning Middleware (Next.js v16.x)

- **File Diubah:** `src/middleware.js` (dihapus) -> `src/proxy.js` (baru)
- **Tindakan:** Mengganti nama _file_ `middleware.js` menjadi `proxy.js` dan merubah nama fungsi yang di-_export_ dari `middleware` menjadi `proxy`.
- **Logika:** Pada versi Next.js terbaru, konvensi penamaan _middleware_ telah digantikan oleh _Proxy_ untuk memperjelas fungsinya sebagai lapisan perutean lintas batas. Perubahan ini menghentikan _warning_ merah/kuning di terminal saat menjalankan _server frontend_.
- **Rollback:** Kembalikan nama _file_ menjadi `middleware.js` beserta nama fungsi di dalamnya menjadi `export function middleware(request)`.

## 12. Landing Page: Transisi Navbar, Smooth Scroll, dan Menyembunyikan Scrollbar

- **File Diubah:** `src/components/nova/Navbar.jsx` dan `src/app/globals.css`
- **Tindakan:** Mengganti styling Navbar _sticky_ agar garis batas bawahnya sangat tipis transparan (opacity 10%) dan tidak putih tajam. Menambahkan properti CSS untuk menyembunyikan _scrollbar_ bawaan _browser_ dan mengaktifkan animasi _smooth scroll_.
- **Logika:** Pada `Navbar.jsx`, _class_ CSS ber-efek kuat diganti murni menggunakan _Tailwind classes_ dasar `bg-background/80 backdrop-blur-md border-b border-border/10` sehingga menyatu mulus. Pada `globals.css` layer _base_ utama ditambahkan sintaks `html { scroll-behavior: smooth; scrollbar-width: none; }` beserta pseudo-elemen `::-webkit-scrollbar` agar terasa _immersive_.
- **Rollback:** Kembalikan nilai `border-border/10` menjadi `/40` atau kembalikan ke class kustom yang lama di `Navbar.jsx`. Hapus CSS _scroll_ tambahan di `globals.css`.

## 13. Navbar: Efek Hover Dinamis Item Menu

- **File Diubah:** `src/components/nova/Navbar.jsx`
- **Tindakan:** Menambahkan efek _hover_ _pill_ (latar belakang membulat biru gelap) pada tautan navigasi utama dan tombol Login. Selain itu, pointer kursor (`cursor-pointer`) ditegaskan pada setiap menu.
- **Logika:** Pada _Desktop_ dan _Mobile_, _class_ `cursor-pointer` ditambahkan pada tautan menu. Modifikasi _class_ _hover_ dilakukan menjadi `px-4 py-2 rounded-xl hover:text-white hover:bg-blue-900/80` dengan jarak celah antar menu diperkecil dari `gap-10 lg:gap-14` menjadi `gap-4 lg:gap-8` guna menyeimbangkan penambahan _padding_. Efek _hover_ biru ini juga direplikasi pada tombol _Login_.
- **Rollback:** Hapus _class_ `hover:bg-blue-900/80 hover:text-white cursor-pointer` di _Desktop_ maupun _Mobile_. Kembalikan jarak antar element di bungkus _Desktop_ menjadi `gap-10 lg:gap-14`.
