const fs = require("fs");
const content1 = "this is a content \n node js is awesome";
try {
  fs.writeFileSync("../output/test-sync.txt", content1);
  console.log("file written");
} catch (err) {
  console.error(err.message);
}

const content2 =
  "this is another content of asyncfile \n i am willing to learn node js";
fs.writeFile("../output/test-async.txt", content2, (err) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log("file written asynchronously");
  }
});
