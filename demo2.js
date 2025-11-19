let fs = require("fs");

let data = fs.readFileSync("emp.txt").toString();

let lines = data.split('\n');

let sum=0;
for(line of lines){
    var eachline = line.split(":")
    
    let sal = parseInt(eachline[eachline.length - 1]);

    if(!isNaN(sal)){
     sum += sal;
    }
   
}
console.log(sum);
// 1001 Harry  Sales 23000
//  1002 Sarker  Accounts  20000
//  1003  Monika TechSupport  35000