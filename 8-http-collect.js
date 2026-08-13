/* 
Write a program that performs an HTTP GET request to a URL provided to you  
as the first command-line argument. Collect all data from the server (not  
just the first "data" event) and then write two lines to the console  (stdout).  
   
The first line you write should just be an integer representing the number  
of characters received from the server. The second line should contain the  
complete String of characters sent by the server.  
*/
const http = require('http');
const bl = require('bl');
const url = process.argv[2];

//I : using http only
// http.get(url, (response) => {
//   let data = '';
//   response.setEncoding('utf8');
//   response.on('data', (chunk) => {
//     data += chunk;
//   });
//   response.on('end', () => {
//     console.log(data.length);
//     console.log(data);
//   });
//   response.on('error', console.error);
// }).on('error', console.error);

//II: Using Buffer list to collect the stream data
http.get(url, (response) => {
  let str = "";
  // pipe() streams each 'data' chunk from response into bl, which buffers them and calls back once 'end' fires
  response.pipe(bl((err, data) => {
    if (err) {
      console.error(err);
      return;
    }
    //convert from buffer to string
    str = data.toString();
  }));  
  response.on('end', () => {
    console.log(str.length);
    console.log(str);
  });  
}).on('error', console.error);