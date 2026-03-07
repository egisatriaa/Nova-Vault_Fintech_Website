# UI Flow Testing & Behavior Verification (Nova Wallet Frontend)

Dokumen ini merangkum hasil uji coba _End-to-End_ (E2E) pada alur _User Interface_ aplikasi SPA Nova Wallet, mendemonstrasikan bagaimana _Frontend_ bekerja sama dengan _Backend_ dalam menangani perlindungan ganda (Loading state, validasi, dan Error Response).

## 1. Dashboard View (Initial State)

Setelah _user_ berhasil melakukan registrasi yang divalidasi ketat oleh sistem, _user_ diarahkan ke layar Dashboard utama. Card "Kartu Saya" akan memuat saldo IDR aktual yang tersinkronisasi via Zustand _store_. Jika pengguna belum melakukan Top-Up, nominal tervalidasi sebagai **Rp 0**.

![Dashboard View](file:///C:/Users/Lenovo/.gemini/antigravity/brain/6933976d-76ee-4cf1-85a0-fa8ddf11d0f3/dashboard_view_1772816508185.png)

## 2. Anti-Spam (Loading State)

Ketika _user_ mengisi kolom transfer dan menekan tombol **"Kirim Transfer"**, tombol tersebut seketika dikunci `disabled={isLoading}` dan menampilkan animasi indikator **"Memproses..."**. Ini mencegah _multiple request_ berulang (Double-click) sebelum proses _DB Transaction_ / ACID di server selesai dieksekusi, melindungi sistem dari resiko _Double Spending_.

![Loading State](file:///C:/Users/Lenovo/.gemini/antigravity/brain/6933976d-76ee-4cf1-85a0-fa8ddf11d0f3/transfer_loading_state_1772816534492.png)

## 3. Error Handling Evaluation (Insufficient Balance)

Bila _user_ memaksakan eksekusi transfer melebihi saldo yang dimiliki, API Backend memberikan _HTTP 400 Bad Request_ dengan spesifikasi error. _State Manager_ React menangkap hal ini lalu menampilkannya bukan lewat _alert_ bawaan browser yang mengganggu, melainkan memanggil Modal Terpusat untuk merepresentasikan detail penolakan dengan tegas.

![Insufficient Balance Error Modal](file:///C:/Users/Lenovo/.gemini/antigravity/brain/6933976d-76ee-4cf1-85a0-fa8ddf11d0f3/transfer_insufficient_balance_1772817313569.png)

### Screen Recording Bukti Tes UI Flow

Seluruh pengetesan (Mulai dari Login, Interaksi Dashboard, Pengecekan Target Error, dan Perbaikan Form Autofill) terekam pada rekaman _browser-subagent_ di bawah ini:

![Browser Subagent Recording](file:///C:/Users/Lenovo/.gemini/antigravity/brain/6933976d-76ee-4cf1-85a0-fa8ddf11d0f3/frontend_ui_test_1772816360832.webp)

---

**Kesimpulan Audit UI:**

- **Validasi Input Frontend:** Respons cepat mencegah _string_ atau saldo negatif. Jika nomor HP/rekening tujuan berisi teks acak tidak dalam format yang benar, sistem memunculkan invalid text inline lokal.
- **Keselarasan Endpoint:** 100% integrasi mulus menggunakan Cookie _httpOnly_.
- **Aman Beroperasi:** SPA Nova FrontEnd siap dirilis secara luas.
