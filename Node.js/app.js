// const http = require("node:http");

// const PORT = Number(process.env.PORT) || 5000;

// const domain = http.createServer((req, res) => {
//   const pathname = new URL(req.url, "http://localhost").pathname;
//   console.log(`Request received: ${req.method} ${pathname}`);

//   if (req.method === "GET" && pathname === "/home") {
//     res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
//     res.end("<h1>Welcome to Home Page</h1>");
//     //added home page route
    
//     return;
//   }

//   if (req.method === "GET" && pathname === "/products") {
//     const products = [
//       { id: 1, name: "Product 1", price: 10 },
//       { id: 2, name: "Product 2", price: 20 },
//       { id: 3, name: "Product 3", price: 30 },
//     ];

//     res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
//     res.end(JSON.stringify(products));
//     return;
//   }

//   res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
//   res.end("<h1>404 - Page Not Found</h1>");
// });

// domain.listen(PORT, () => {
//   console.log(`Server is running at http://localhost:${PORT}`);
// });

// domain.on("error", (error) => {
//   console.error("HTTP server failed:", error);
//   process.exitCode = 1;
// });

const express = require("express");
const PORT = Number(process.env.PORT) || 5000;

const app = express();  

app.get("/", (req, res) => {
    res.status(200).send("<h1>Welcome to Home Page</h1>");
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
