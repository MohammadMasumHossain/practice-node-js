const fs = require("fs");
console.log("start reading file");
try {
  const data = fs.readFileSync("../diary.txt", "utf-8");
  console.log(data);
} catch (err) {
  console.error(err.message);
}

console.log("finished reading file");
