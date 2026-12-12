import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I dropped Zoom: next door's microwave stole my 2.4 GHz voice for a 90-second popcorn solo.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
