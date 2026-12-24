const host = import.meta.env.VITE_PEER_HOST || "localhost";
const port = Number(import.meta.env.VITE_PEER_PORT || 9000);
const secure = import.meta.env.VITE_PEER_SECURE === "true";

export const peerConfig = {
  host: host,
  port: port,
  path: "/tictactoe",
  secure: secure,
}