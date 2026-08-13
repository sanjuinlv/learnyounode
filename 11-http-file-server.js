/*     
Write an HTTP server that serves the same text file for each request it  
receives.  

Your server should listen on the port provided by the first argument to  
your program.  

You will be provided with the location of the file to serve as the second  
command-line argument. You must use the fs.createReadStream() method to  
stream the file contents to the response.   
*/
const fs = require("fs");
const http = require("http");
const port = Number(process.argv[2]);
const filePath = process.argv[3];

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  // open a readable stream for the target file
  const stream = fs.createReadStream(filePath);
  // pipe file contents straight into the response
  //pipe handles backpressure automatically — it pauses the read stream if res (writable) can't keep up, and resumes it once the buffer drains. It also calls res.end() when the file stream finishes.
  stream.pipe(res);
  // handle errors while reading the file
  stream.on("error", (err) => {
    res.statusCode = 500; // signal server error to the client
    res.end("Error reading file"); // end the response with an error message
  });
});
// start listening for connections on the given port
server.listen(port);
