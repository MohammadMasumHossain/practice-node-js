const fs = require("fs");
console.log("start reading file");
fs.readFile("../diary.txt", "utf-8", (err, data) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log(data);
  }
});
console.log("finished reading file");
