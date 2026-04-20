import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

function MatchCard({ match }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/match/${match.id}`)}
      style={{
        background: "#1e293b",
        color: "white",
        padding: "15px",
        borderRadius: "10px",
        width: "250px",
        cursor: "pointer"
      }}
    >
      <h3>{match.teamA} vs {match.teamB}</h3>
      <p style={{ color: "lime" }}>LIVE</p>
      <p>(Click to view)</p>
    </div>
  );
  <p>Score: {match.scoreA} - {match.scoreB}</p>
}

function Home() {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
  fetch("http://localhost:5000/matches")
    .then(res => res.json())
    .then(data => setMatches(data));

  const socket = io("http://localhost:5000");

  socket.on("scoreUpdate", (updatedMatches) => {
    setMatches(updatedMatches);
  });

  return () => socket.disconnect();
}, []);

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h1>Sports Hub</h1>
      <h2>Featured Matches</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        {matches.map(match => (
          <MatchCard key={match.id} match={match} />
        ))}
      </div>
    </div>
  );
}

function MatchDetails() {
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setScoreA(prev => prev + Math.floor(Math.random() * 2));
      setScoreB(prev => prev + Math.floor(Math.random() * 2));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h1>Match Details</h1>
      <h2>Live Score</h2>
      <h3>{scoreA} - {scoreB}</h3>
      <p style={{ color: "lime" }}>LIVE</p>
    </div>
  );
}

function App() {
  return (
    <div style={{ background: "#0f172a", minHeight: "100vh" }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/match/:id" element={<MatchDetails />} />
      </Routes>
    </div>
  );
}

export default App;