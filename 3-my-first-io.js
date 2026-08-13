const fs = require("fs");
//file path
const filePath = process.argv[2];
const contents = fs.readFileSync(filePath);
const strContent = contents.toString();
const lines = strContent.split('\n');
//total new line character are one less than total lines
console.log(lines.length - 1);
