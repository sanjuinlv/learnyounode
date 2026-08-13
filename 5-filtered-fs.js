const fs = require("fs");
const path = require("path");
//dir path
const dir = process.argv[2];
const fileExtension = "." + process.argv[3];
//read directory
fs.readdir(dir, (err, files) => {
  if (err) console.error(err);
  files.forEach((file) => {
    if (path.extname(file) == fileExtension) console.log(file);
  });
});
