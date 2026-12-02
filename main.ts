// Apakah semua air sama? — entry satu baris untuk bounty make.fun.
// Menjawab dalam SATU baris: apakah semua air sama, dan kenapa?
// Program ini menulis jawaban ke /output/entry.txt (1–140 karakter).

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Tidak — H2O-nya sama, yang beda cuma nasibnya: ada yang diminum sultan, ada yang buat nyiram tanaman.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`entry (${ENTRY.length} chars): ${ENTRY}`);
