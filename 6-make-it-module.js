const myModule = require('./my-module');
const dir = process.argv[2];
const fileExtension = process.argv[3];

myModule(dir, fileExtension, (err, filteredFiles) => {
  if (err) {
    console.error(err);
    return;
  }
  filteredFiles.forEach((file) => {
    console.log(file);
  });
});