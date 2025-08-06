import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  weeklyMatchups,
  getCurrentWeek,
  getUserMatchup,
  assignGamesToUser,
} from "../matchups";

const getTimeLeft = (deadline) => {
  const now = new Date();
  const diff = deadline - now;
  if (diff <= 0) return null;
  const hours = Math.floor(diff / 1000 / 60 / 60);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return `${hours}h ${minutes}m ${seconds}s`;
};

const calculateBalance = (username) => {
  let balance = 30;
  for (let week = 1; week <= 16; week++) {
    const pickKey = `pick_${username}_week${week}`;
    const storedPick = localStorage.getItem(pickKey);
    if (!storedPick) continue;
    const { pick, wager, matchup } = JSON.parse(storedPick);
    const resultKey = `winner_week${week}_${matchup.teamA}_vs_${matchup.teamB}`;
    const winner = localStorage.getItem(resultKey);
    if (winner) {
      balance += pick === winner ? parseInt(wager) : -parseInt(wager);
    }
  }
  return balance;
};

const getColorForDifficulty = (difficulty) => {
  switch (difficulty) {
    case "Easy": return "bg-green-200 text-green-800";
    case "Medium": return "bg-yellow-200 text-yellow-800";
    case "Hard": return "bg-orange-200 text-orange-800";
    case "Difficult": return "bg-red-200 text-red-800";
    default: return "bg-gray-200 text-gray-800";
  }
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [pick, setPick] = useState("");
  const [wager, setWager] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [balance, setBalance] = useState(0);
  const [timeLeft, setTimeLeft] = useState("");
  const [deadlinePassed, setDeadlinePassed] = useState(false);
  const [matchup, setMatchup] = useState(null);
  const [showSeasonMatchups, setShowSeasonMatchups] = useState(false);
  const [seasonMatchups, setSeasonMatchups] = useState([]);
  const [activeWeek, setActiveWeek] = useState(() => {
    return parseInt(localStorage.getItem("current_week")) || getCurrentWeek();
  });

  useEffect(() => {
    const storedUserRaw = localStorage.getItem("user");
    if (!storedUserRaw) {
      navigate("/login");
      return;
    }
    const storedUser = JSON.parse(storedUserRaw);
    setUser(storedUser);
    assignGamesToUser(storedUser.username);
  }, [navigate]);

  useEffect(() => {
    const syncWeek = () => {
      const updatedWeek = parseInt(localStorage.getItem("current_week")) || getCurrentWeek();
      setActiveWeek(updatedWeek);
    };
    window.addEventListener("storage", syncWeek);
    window.addEventListener("focus", syncWeek);
    return () => {
      window.removeEventListener("storage", syncWeek);
      window.removeEventListener("focus", syncWeek);
    };
  }, []);

  useEffect(() => {
    if (!user) return;
    setBalance(calculateBalance(user.username));
    const pickKey = `pick_${user.username}_week${activeWeek}`;
    const existingPick = localStorage.getItem(pickKey);
    if (existingPick) {
      setSubmitted(true);
      const data = JSON.parse(existingPick);
      setPick(data.pick);
      setWager(data.wager);
    } else {
      setSubmitted(false);
      setPick("");
      setWager("");
    }
    const userMatchup = getUserMatchup(user.username, activeWeek);
    setMatchup(userMatchup);
    const allAssigned = JSON.parse(localStorage.getItem(`assign_${user.username}`) || "{}");
    const fullList = Object.entries(allAssigned)
      .filter(([week]) => parseInt(week) <= 16)
      .map(([week, game]) => ({ week, ...game }));
    setSeasonMatchups(fullList);
  }, [user, activeWeek]);

  useEffect(() => {
    if (!matchup?.kickoff) return;
    const deadline = new Date(matchup.kickoff);
    const interval = setInterval(() => {
      const countdown = getTimeLeft(deadline);
      setTimeLeft(countdown || "⏱️ Deadline Passed");
      if (!countdown) setDeadlinePassed(true);
    }, 1000);
    return () => clearInterval(interval);
  }, [matchup]);

  const handleSubmit = () => {
    const wagerAmount = parseInt(wager);
    if (!pick || !wager) {
      alert("Please select a winner and enter a wager.");
      return;
    }
    if (isNaN(wagerAmount) || wagerAmount <= 0) {
      alert("Wager must be a number greater than 0.");
      return;
    }
    if (wagerAmount > balance) {
      alert("You cannot wager more than your current balance.");
      return;
    }
    const pickData = {
      week: activeWeek,
      pick,
      wager,
      matchup,
    };
    localStorage.setItem(`pick_${user.username}_week${activeWeek}`, JSON.stringify(pickData));
    setSubmitted(true);
    alert(`✅ Pick submitted!\nYou chose ${pick} with ${wager} points.`);
  };

  const inputClasses = "w-full p-2 mb-4 border rounded";
  const disabled = submitted || deadlinePassed;

  if (!user) return <p>Loading user...</p>;
  if (!matchup) return <p>🛑 No matchup found for Week {activeWeek}. User: {user?.username || "Unknown"}</p>;

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow-md mt-10">
      <h2 className="text-xl font-bold mb-4">🏈 Week {activeWeek} Matchup</h2>
      <p className="mb-4 text-sm text-gray-700">
        {matchup.kickoff ? (timeLeft ? `⏳ Pick deadline in: ${timeLeft}` : "⏱️ Deadline passed") : "⏳ Time TBD"}
      </p>
      <p className="mb-2 text-lg">
        <strong>{matchup.teamA}</strong> vs <strong>{matchup.teamB}</strong>
      </p>
      <p className="text-sm italic mb-4 text-gray-600">
        Difficulty: ({matchup.difficulty})
      </p>
      <p className="mb-4 font-semibold">💰 Your Balance: {balance} points</p>
      <select className={`${inputClasses} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`} value={pick} onChange={(e) => setPick(e.target.value)} disabled={disabled}>
        <option value="">Select Winner</option>
        <option value={matchup.teamA}>{matchup.teamA}</option>
        <option value={matchup.teamB}>{matchup.teamB}</option>
      </select>
      <input type="number" className={`${inputClasses} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`} placeholder="Enter points to wager" value={wager} onChange={(e) => setWager(e.target.value)} disabled={disabled} />
      <button className={`w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 ${disabled ? "opacity-50 cursor-not-allowed" : ""}`} onClick={handleSubmit} disabled={disabled}>
        Submit Pick
      </button>
      {submitted && (
        <p className="mt-4 text-green-700 font-semibold text-center">
          ✅ Pick Submitted: {pick} for {wager} points
        </p>
      )}
      <button className="mt-6 text-blue-600 underline text-sm" onClick={() => setShowSeasonMatchups(!showSeasonMatchups)}>
        {showSeasonMatchups ? "Hide Full Season Matchups" : "View Full Season Matchups"}
      </button>
      {showSeasonMatchups && (
        <div className="mt-6 bg-gray-50 p-4 rounded shadow-inner">
          <h2 className="text-xl font-semibold mt-8 mb-4">📅 Full Season Matchups</h2>
          <ul className="grid grid-cols-2 gap-4">
            {seasonMatchups.map((game, i) => (
              <li key={i} className="border rounded-lg bg-white shadow p-4">
                <p className="font-medium">Week {game.week}:</p>
                <p className="text-gray-700">
                  {game.teamA} vs {game.teamB} {" "}
                  <span className="italic text-sm text-gray-500">
                    ({game.difficulty})
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
