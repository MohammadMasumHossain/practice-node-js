const path = require("path");
console.log("current file info:");
console.log("current file name ", __filename);
console.log("current directory name ", __dirname);
console.log("base name ", path.basename(__filename));
console.log("dir name ", path.dirname(__filename));
console.log("extension name ", path.extname(__filename));
