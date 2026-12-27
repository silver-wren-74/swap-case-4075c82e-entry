import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input).find((file) => file.endsWith(".in"));
const bytes = readFileSync(input + "/" + name);

bytes.forEach((byte, index) => {
  const folded = byte | 32;
  if (folded >= 97 && folded <= 122) {
    bytes[index] = byte ^ 32;
  }
});

writeFileSync(output + "/" + name.replace(/\.in$/, ".out"), bytes);
