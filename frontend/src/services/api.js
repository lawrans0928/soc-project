import { io } from "socket.io-client";

const socket = io("http://127.0.0.1:5000", {
  transports: ["polling"], // safe for your setup
  reconnection: true,
  timeout: 5000
});

export function subscribeToUpdates(callback) {
  socket.on("connect", () => {
    console.log("✅ Connected to backend");
  });

  socket.on("update", (data) => {
    console.log("📡 REAL DATA:", data);
    callback(data);
  });

  socket.on("connect_error", (err) => {
    console.error("❌ Connection error:", err.message);
  });
}