import http from "http";

import { getAllPosts } from "./post.controller.js";

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(getAllPosts()));
});

server.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
