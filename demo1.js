var fs = require("fs");
let arr = ["aaa","bbb","ccc","ddd"]

let finalString = arr.join("|")

fs.writeFileSync("New.txt",finalString);

console.log("file written successfully")