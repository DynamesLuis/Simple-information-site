const http = require("http");
const fs = require("fs");
const path = require("path");
const port = 8080;

const server = http.createServer((req, res) => {
  let filePath;
  const url = req.url;

  if (url === "/") {
    filePath = "index.html";
  } else if (url === "/about") {
    filePath = "about.html";
  } else if (url === "/contact-me") {
    filePath = "contact-me.html";
  } else {
    filePath = "404.html";
    res.statusCode = 404;
  }
  const fullPath = path.join(__dirname, "public", filePath);
  fs.readFile(fullPath, (err, data) => {
    if (err) {
      res.statusCode = 500;
      res.end("Internal server error");
      return;
    }

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(data);
  });
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});
