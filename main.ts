import fs from "node:fs";

const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
if (lines[lines.length - 1] === "") lines.pop();
const answer = lines.map((line) => [...line].reverse().join("") + "\n").join("");
fs.writeFileSync("/output/" + name.replace(/in$/, "out"), answer);
