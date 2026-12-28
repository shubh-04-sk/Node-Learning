const http = require("http");
const fs = require("fs");

http
  .createServer((req, res) => {
    fs.readFile("Node.JS-program/form.html", "utf-8", (error, data) => {
      if (error) {
        res.writeHead(500, { "content-type": "text/plain" });

        res.end("internal server error");

        return;
      }

      res.writeHead(200, { "content-type": "text/html" });

      if (req.url == "/") {
        res.write(data);
      } else if (req.url == "/submit") {
        res.write("<h1> Data Submited</h1>");
      }

      res.end();
    });
  })
  .listen(3001);
