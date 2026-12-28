const http = require("http");

http
  .createServer((req, res) => {
    res.writeHead();

    res.write(`
    <h1>hello</h1>
    `);

    res.end();
  })
  .listen(3000);
