import http from "http";

import { getAllPosts } from "./post.controller.js";

const server = http.createServer((req, res) => {
  res.writeHead(200, undefined, {"Content-Type": "application/json"})
  res.end(JSON.stringify(getAllPosts()));
});

server.listen(process.env.PORT, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT}`)
})
