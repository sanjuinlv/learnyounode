/*
 */
const fs = require("fs");
//file path
const filePath = process.argv[2];
// read file
const contents = fs.readFile(filePath, (err, data) => {
  if (err) throw err;
  const strContent = data.toString();
  const lines = strContent.split("\n");
  //total new line character are one less than total lines
  console.log(lines.length - 1);
});
