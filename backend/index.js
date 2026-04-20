const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

let matches = [
  { id: 1, teamA: "Real Madrid", teamB: "Barcelona", scoreA: 0, scoreB: 0 },
  { id: 2, teamA: "Lakers", teamB: "Celtics", scoreA: 0, scoreB: 0 },
  { id: 3, teamA: "Yankees", teamB: "Red Sox", scoreA: 0, scoreB: 0 }
];

// API
app.get("/matches", (req, res) => {
  res.json(matches);
});

// SOCKET CONNECTION
io.on("connection", (socket) => {
  console.log("User connected");
});

// FAKE LIVE UPDATE
setInterval(() => {
  matches = matches.map(match => ({
    ...match,
    scoreA: match.scoreA + Math.floor(Math.random() * 2),
    scoreB: match.scoreB + Math.floor(Math.random() * 2),
  }));

  io.emit("scoreUpdate", matches);

}, 5000);

server.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});