const { PeerServer } = require("peer");

const port = procces.env.PORT || 9000;

PeerServer({
  port: port,
  path: "/tictactoe",
})

console.log("Peer JS Server Running At Port " + port);