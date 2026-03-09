import { WebSocket } from "ws";

// Connect to the WebSocket server
const ws = new WebSocket("ws://localhost:8080");

// Listen for messages from the server
ws.on("message", (message) => {
  console.log(`Received message: ${message}`);
});
// Handle connection open
ws.on("open", () => {
  console.log("Connected to WebSocket server");
  // Send a message to the server
  ws.send("Hello, Server!");
});
// Handle connection close
ws.on("close", () => {
  console.log("Disconnected from WebSocket server");
});
// Handle errors
ws.on("error", (error) => {
  console.error(`WebSocket error: ${error}`);
});
