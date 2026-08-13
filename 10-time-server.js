/* 
Write a TCP time server!  
  
Your server should listen to TCP connections on the port provided by the  
first argument to your program. For each connection you must write the  
current date & 24 hour time in the format:  
  
    "YYYY-MM-DD hh:mm"  
  
followed by a newline character. Month, day, hour and minute must be  
zero-filled to 2 integers. For example:  
  
    "2013-07-06 17:42"  
  
After sending the string, close the connection.
*/

const net = require("net");

function zeroFill(value) {
  return value < 10 ? "0" + value : String(value);
}

function now() {
  const date = new Date();
  const fullYear = date.getFullYear();
  const month = zeroFill(date.getMonth() + 1); //starts at 0
  const day = zeroFill(date.getDate()); // returns the day of month
  const hours = zeroFill(date.getHours());
  const minutes = zeroFill(date.getMinutes());
  return `${fullYear}-${month}-${day} ${hours}:${minutes}`;
}
const port = process.argv[2];
const server = net.createServer((socket) => {
  socket.write(now());
  socket.write(`\n`);
  socket.end();
});

server.listen(port);
