let emparr = [
    {"empid":1001,"empname": "Harry ", "empsal":23000},
        {"empid":1002,"empname": "dhoni ", "empsal":19000},

            {"empid":1003,"empname": "peddi", "empsal":10000}

]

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
