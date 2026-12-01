import { readFileSync } from "node:fs";

const text = readFileSync(new URL("./entry.txt", import.meta.url), "utf8");
const len = [...text].length;
if (len < 1 || len > 1000) {
  console.error(`FAIL: entry.txt is ${len} characters (gate is 1-1000)`);
  process.exit(1);
}
if (!text.trim()) {
  console.error("FAIL: entry.txt is only whitespace");
  process.exit(1);
}
console.log(`OK: entry.txt is ${len} characters`);
