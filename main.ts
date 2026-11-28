import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
const line = "You have pressed PRINT 14 times. I have printed it 14 times. The 14 copies are in the tray, judging you, exactly like I am.";
writeFileSync("/output/entry.txt", line, "utf8");
console.log("wrote " + line.length + " chars to /output/entry.txt");
