import fs from "fs";
const [name] = fs.readdirSync("/input");
const text = fs.readFileSync("/input/" + name, "utf8");
const swapped = text.replace(/[a-z]/gi, (letter) => String.fromCharCode(letter.charCodeAt(0) ^ 32));
fs.writeFileSync("/output/" + name.replace(/in$/, "out"), swapped);
