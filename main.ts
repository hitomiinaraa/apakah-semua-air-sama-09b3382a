import { mkdirSync, writeFileSync } from "node:fs";

const answer = "Tidak, air selalu H2O, tapi tidak ada air yang hanya H2O.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", answer, "utf8");
