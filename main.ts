import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Hi, it's your emergency fund: $740 for a replica sword at 2:03 a.m., balance $11.40. Congratulations — I am no longer the fund. I am the emergency.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
