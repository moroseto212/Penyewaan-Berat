# DESIGN.md — AlatBerat

## Arah

Layanan penyewaan alat berat untuk kontraktor dan industri. Mobile yang simple dan ringkas: lebih sedikit elemen, ruang sentuh besar, teks jelas, alur pendek. Tidak menambah dekorasi atau warna baru.

- Kind: `service`, site-kind `other`.
- Bahasa: `id`.
- Dials untuk perubahan ini: **ENERGY 1 / RHYTHM 1 / MOTION 1**. Animasi lama tidak ditambah atau diperluas.

## Identitas yang dipertahankan

| Token | Nilai | Alasan |
| --- | --- | --- |
| Accent | `#F4B400` | Warna merek yang sudah dipakai di logo, CTA, dan badge status. |
| Ink | `#1F1F1F` | Teks dan header gelap yang sudah mapan. |
| Surface | `#F5F5F5` | Permukaan netral untuk kartu dan panel. |
| Body | `#333333` | Teks isi pada latar putih. |
| Font | `Inter`, fallback sistem | Font yang sudah terpasang di root layout. Tidak mengganti font dalam perubahan ini. |

## Keputusan mobile

- Header publik mobile ringkas, tinggi sekitar 56–64px. Alasan: area layar untuk konten lebih penting daripada navigasi yang dominan.
- Hamburger diberi label **Menu**. Alasan: ikon saja tidak jelas dan tidak discoverable.
- Bar aksi bawah hanya di beranda, katalog, layanan, dan detail alat. Alasan: aksi utama harus dekat jempol tanpa menambah CTA di halaman yang tidak memerlukannya.
- Filter katalog mobile menjadi toggle **Filter**. Alasan: panel filter penuh menggeser hasil ke bawah layar.
- Detail alat: CTA bawah "Tertarik dengan Alat Ini?" disembunyikan di mobile. Alasan: bar aksi bawah sudah memuat aksi yang sama.
- Admin memakai bottom tab **Dashboard, Alat, Pesan, Menu**. Alasan: empat tujuan paling sering dipakai; Menu membuka drawer untuk halaman lain.
- Tabel admin berubah menjadi kartu di bawah breakpoint `lg`. Alasan: kolom tabel tidak bisa dibaca sebagai satu baris di layar sempit.
- Semua kontrol interaktif minimal 44×44px dan given jarak antar target. Alasan: jempol tidak punya presisi kursor.
- Bar bawah dan bottom tab memberi ruang di konten. Alasan: konten terakhir tidak boleh tertutup elemen melekat.
- `animate-bounce` pada WhatsApp dihapus di mobile. Alasan: gerakan berulang tanpa tujuan dan mengabaikan `prefers-reduced-motion`. Desktop tidak diubah.

## Batasan

- Tidak ada aset, statistik, testimoni, atau identitas baru.
- Teks footer, `href="#"`, dan `<span>` Kebijakan Privasi/Syarat & Ketentuan tidak diubah.
- Tidak ada dependency baru dan tidak ada perubahan data database.
- Warna, tipografi, dan hierarki desktop tetap seperti semula.
