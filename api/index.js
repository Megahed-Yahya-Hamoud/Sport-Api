const jsonServer = require("json-server");
const fs = require("fs");
const path = require("path");

const server = jsonServer.create();
const data = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "db.json"), "utf-8")
);
const router = jsonServer.router(data);

server.use(jsonServer.defaults());
server.use(router);

module.exports = server;