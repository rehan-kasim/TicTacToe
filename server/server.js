const { PeerServer } = require("peer");

const port = process.env.PORT || 9000;

PeerServer({
  port: port,
  path: "/tictactoe",
});

console.log("Peer server running on port " + port);