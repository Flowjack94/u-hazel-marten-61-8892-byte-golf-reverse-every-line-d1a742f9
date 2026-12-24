import fs from "node:fs";
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
if (lines.at(-1) === "") lines.pop();
fs.writeFileSync("/output/" + name.replace(/in$/, "out"), lines.map((line) => [...line].reverse().join("") + "\n").join(""));
