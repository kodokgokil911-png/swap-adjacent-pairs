import { readdirSync, readFileSync, writeFileSync } from "fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const file = readdirSync(input)[0];
const body = "" + readFileSync(input + "/" + file);
writeFileSync(output + "/" + file.replace(/in$/, "out"), body.replace(/([^\n])([^\n])/gu, "$2$1"));
