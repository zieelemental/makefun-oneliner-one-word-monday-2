# BUILD REPORT — One Word Monday (entry2, fresh build)

- **Bounty:** One Word Monday — `u-aldy998-one-word-monday-5ee29a92` ($2, Growth, gratis)
- **Entry dir:** `~/workspace/makefun/u-aldy998-one-word-monday-5ee29a92-entry2`
- **Kit:** `~/workspace/makefun/new-2137/kits/u-aldy998-one-word-monday-5ee29a92-kit`
- **Dibangun:** 2026-11-30 ~23:36 WIB, dari nol (sesi baru setelah bounty buka 23:30 WIB). Tidak menyalin file apa pun dari entry lain, termasuk entry v1.

## Kata final

**Mondaze — 7 karakter**

Portmanteau "Monday + daze": kepala Senin yang berkabut setengah sadar, dalam satu kata yang segar dan jenaka. Alasan pilih (skor terhadap judge brief, bobot menurun):
- Perasaan Monday langsung dikenali (9/10) — semua orang tahu rasa "daze" Senin pagi.
- Segar (10/10) — bukan kata pertama yang terlintas siapa pun (bukan "tired", "blue", "ugh").
- Wit (9/10) — permainan kata Monday/daze, hangat bukan label datar.
- Berdiri sendiri (9/10) — tanpa penjelasan pun terbaca.

Skor total (feeling×5 + fresh×4 + wit×3 + standalone×2): Mondaze 130, Reboot 115, Again 103, Unpause 102, Relapse 102, Snooze 98, Defrost 92, Unmute 92, Groan 91, Alarm 80. Seri dimenangkan kandidat paling awal.

## Verifikasi

- `main.ts`: Node stdlib saja, tanpa network, tanpa baca file luar repo entry. Ditulis via `muse.write`, direvisi 2x via `muse.edit` (skor pemenang + read-back self-check).
- Determinisme: dijalankan 2x (`MAKEFUN_OUTPUT_DIR=/tmp/det2337-owm-A` dan `/tmp/det2337-owm-B`), `diff` identik.
- Gate (RULES.txt: 1–16 karakter UTF-8, bukan spasi saja): output `Mondaze` — 7 byte, 7 karakter, tanpa newline akhir, satu kata, lolos.
- Node lokal: v24.22.1 (grader memakai Node 22.23.4, main.ts jalan langsung di keduanya).

## Yang belum dilakukan (urusan parent)

README / owner.json / LICENSE / git init / repo GitHub / bundle / check / submit — TIDAK dilakukan di sesi ini, sesuai brief.
