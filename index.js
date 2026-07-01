const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  let file;
  let status = 200;

  switch (req.url) {
    case "/":
      file = "index.html";
      break;
    case "/about":
      file = "about.html";
      break;
    case "/contact-me":
      file = "contact-me.html";
      break;
    default:
      file = "404.html";
      status = 404;
  }

  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Server error");
      return;
    }
    res.writeHead(status, { "Content-Type": "text/html" });
    res.end(data);
  });
});

server.listen(8080, () => {
  console.log("Server running at http://localhost:8080");
});
