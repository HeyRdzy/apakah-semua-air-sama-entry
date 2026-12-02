import { mkdirSync, writeFileSync } from "node:fs";

// Satu baris jawaban: apakah semua air sama, dan kenapa? (Bahasa Indonesia)
const ENTRY =
  "Tidak: air keran Rp0, air galon Rp20 ribu, air restoran Rp50 ribu — airnya sama, yang kamu bayar sebenarnya ketakutanmu.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
