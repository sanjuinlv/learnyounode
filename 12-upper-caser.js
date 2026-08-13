/*  
Write an HTTP server that receives only POST requests and converts  
incoming POST body characters to upper-case and returns it to the client.  
  
Your server should listen on the port provided by the first argument to  
your program.  
*/
const http = require("http");
const port = Number(process.argv[2]);
const map = require("through2-map");
const server = http.createServer((req, res) => { 
   // only handle POST requests
  if (req.method !== 'POST') {
    return res.end("send me a POST\n");
  }
  // pipe request body chunks into the map transform
  req.pipe(map((chunk) => { 
    // convert each chunk to a string and upper-case it
    return chunk.toString().toUpperCase(); 
  })).pipe(res); // pipe the transformed chunks to the response
  
});
server.listen(port);