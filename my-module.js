//should accept 3 args, dir, extension, callback
const fs = require("fs");
const path = require("path");

module.exports = function(dir, fileExtension, callback) {
  fs.readdir(dir, (err, files) => {
    if (err) return callback(err);
    const filteredFiles = files.filter((file) => path.extname(file) === "." + fileExtension);
    callback(null, filteredFiles);
  });
};
