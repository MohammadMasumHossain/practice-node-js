const os = require("os");
console.log("system information \n");
console.log("_".repeat(50));

console.log("\n platform Details");

console.log("platform Details", os.platform());
console.log("Architecture:", os.arch());
console.log("Os type", os.type());
console.log("os release", os.release());
console.log("Hostname", os.hostname());

console.log("\n cpu info: ");
const cpus = os.cpus();
console.log("Cpu Model : ", cpus[0].model);
console.log("Number of cores :", cpus.length);
console.log("Cpus speed : ", cpus[0].speed);

console.log("_".repeat(50));

const totalMem = os.totalmem();
const freeMem = os.freemem();
console.log("Total Memory :", (totalMem / 1024 / 1024 / 1024).toFixed(2), "GB");
console.log("Free Memory :", (freeMem / 1024 / 1024 / 1024).toFixed(2), "GB");

console.log("_".repeat(50));

const uptime = os.uptime();
const days = Math.floor(uptime / 86400);
const hours = Math.floor((uptime % 86400) / 3600);
const minutes = Math.floor((uptime % 3600) / 60);
console.log(`${days} days ${hours} hours ${minutes} minutes`);
