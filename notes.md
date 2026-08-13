# Node js
## event loops
### libuv documentation
https://docs.libuv.org/en/v1.x/design.html

#### Jake Archibald on the web browser event loop, setTimeout, micro tasks, requestAnimationFrame: 
https://www.youtube.com/watch?v=cCOL7MC4Pl0

#### Everything You Need to Know About Node.js Event Loop - Bert Belder
https://www.youtube.com/watch?v=PNa9OMajw9w

#### Deepal Jayasekara blog
https://blog.insiderattack.net/event-loop-and-the-big-picture-nodejs-event-loop-part-1-1cb67a182810
# response.pipe()
response.pipe() is a method on Node's http.IncomingMessage (which is a Readable stream) — the response object you get in the callback of http.get().

It pipes the incoming response data directly into a writable stream, handling data flow, backpressure, and end/error events automatically, instead of you manually listening to 'data' and 'end' events.

.pipe() is preferred for large payloads (files, streams) since it's memory-efficient and manages backpressure automatically — the destination controls how fast data flows in.

Example:
const http = require('http');
const fs = require('fs');

http.get('http://example.com/file.zip', (response) => {
  const file = fs.createWriteStream('file.zip');
  response.pipe(file);

  file.on('finish', () => {
    console.log('Download complete');
  });
});

Here, response.pipe(file) streams the downloaded bytes straight into file.zip as they arrive, without buffering the whole response in memory.

Without .pipe(), you'd do it manually:

let data = '';
response.on('data', chunk => data += chunk);
response.on('end', () => console.log(data));


# 4% scan
The original 4% scan by Pradeep Bonde (Stockbee) is:

c/c1 >= 1.04 and v > v1 and v >= 100000

(c = today’s close, c1 = prior close, v = today’s volume, v1 = prior volume)

It flags stocks up 4%+ on higher volume of at least 100k shares. He then filters for close near the high, prior narrow-range/negative day, orderly base of 5-40 days, and young linear trend.