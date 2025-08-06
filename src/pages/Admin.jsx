import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentWeek, weeklyMatchups } from "../matchups";

export default function Admin() {
  const [selectedWeek, setSelectedWeek] = useState(getCurrentWeek());
  const [results, setResults] = useState({});
  const [users, setUsers] = useState([]);
  const [now, setNow] = useState(new Date());
  const navigate = useNavigate();

  // Access control
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("user"));
    if (!stored || stored.username !== "admin") {
      alert("Access denied");
      navigate("/dashboard");
    }
  }, [navigate]);

  // Refresh current time every 1s for countdowns
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // Refresh users + results when week changes
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users") || "{}");

    const userList = Object.keys(storedUsers).map((username) => {
      const user = storedUsers[username];
      const pick = localStorage.getItem(`pick_${username}_week${selectedWeek}`);
      return {
        username,
        fullName: user.fullName || username,
        pick: pick ? JSON.parse(pick) : null,
      };
    });

    // Load results per matchup
    const weekMatchups = weeklyMatchups[selectedWeek] || [];
    const resultObj = {};
    for (const game of weekMatchups) {
      const key = `winner_week${selectedWeek}_${game.teamA}_vs_${game.teamB}`;
      const winner = localStorage.getItem(key);
      if (winner) {
        resultObj[key] = winner;
      }
    }

    setResults(resultObj);
    setUsers(userList);
  }, [selectedWeek]);

 const handleSetResult = (teamA, teamB, winner) => {
  const key = `winner_week${selectedWeek}_${teamA}_vs_${teamB}`;
  localStorage.setItem(key, winner);
  setResults((prev) => ({ ...prev, [key]: winner }));
  alert(`✅ Result set for Week ${selectedWeek}: ${winner}`);

  // Recalculate balances
  const storedUsers = JSON.parse(localStorage.getItem("users") || "{}");
  Object.keys(storedUsers).forEach((username) => {
    const pickKey = `pick_${username}_week${selectedWeek}`;
    const pickData = JSON.parse(localStorage.getItem(pickKey) || "null");

    if (!pickData) return;

    const userBalanceKey = `balance_${username}`;
    const currentBalance = parseInt(localStorage.getItem(userBalanceKey) || "30", 10);

    const gameKey = `winner_week${selectedWeek}_${teamA}_vs_${teamB}`;
    const actualWinner = localStorage.getItem(gameKey);

    if (!actualWinner || !pickData.matchup) return;

    if (
      pickData.matchup.teamA === teamA &&
      pickData.matchup.teamB === teamB
    ) {
      let newBalance = currentBalance;
      if (pickData.pick === actualWinner) {
        newBalance += parseInt(pickData.wager);
      } else {
        newBalance -= parseInt(pickData.wager);
      }
      localStorage.setItem(userBalanceKey, newBalance);
    }
  });
};


  const getCountdown = (kickoff) => {
    const diff = new Date(kickoff) - now;
    if (diff <= 0) return "⏱️ Deadline Passed";
    const h = Math.floor(diff / 1000 / 60 / 60);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);
    return `${h}h ${m}m ${s}s`;
  };

  const matchups = weeklyMatchups[selectedWeek] || [];

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow mt-8">
      <h2 className="text-2xl font-bold mb-4">🛠️ Admin Control Panel</h2>

      {/* Week Selector */}
      <div className="mb-6">
        <label className="mr-2 font-semibold">Select Week:</label>
        <select
          value={selectedWeek}
         onChange={(e) => {
  const newWeek = Number(e.target.value);
  setSelectedWeek(newWeek);
  localStorage.setItem("current_week", newWeek);
}}

          className="border p-2 rounded"
        >
          {[...Array(18)].map((_, i) => (
            <option key={i + 1} value={i + 1}>Week {i + 1}</option>
          ))}
        </select>
      </div>

      {/* Set Result Section */}
      <div className="mb-8 bg-gray-50 p-4 rounded shadow-inner">
        <h3 className="text-lg font-semibold mb-2">Set Matchup Results – Week {selectedWeek}</h3>
        {matchups.length > 0 ? (
          matchups.map((game, idx) => {
            const key = `winner_week${selectedWeek}_${game.teamA}_vs_${game.teamB}`;
            const winner = results[key];
            return (
              <div key={idx} className="mb-4">
                <div className="flex justify-between items-center">
                  <div className="font-medium">
                    {game.teamA} vs {game.teamB}{" "}
                    {winner && <span className="ml-2 text-green-600 font-bold">✅ {winner} Won</span>}
                  </div>
                  <div className="text-sm text-gray-500 italic">
                    {game.kickoff ? getCountdown(game.kickoff) : "Kickoff TBD"}
                  </div>
                </div>
                <div className="mt-2">
                  <button
                    className="px-3 py-1 bg-green-600 text-white rounded mr-2"
                    onClick={() => handleSetResult(game.teamA, game.teamB, game.teamA)}
                  >
                    {game.teamA} Wins
                  </button>
                  <button
                    className="px-3 py-1 bg-blue-600 text-white rounded"
                    onClick={() => handleSetResult(game.teamA, game.teamB, game.teamB)}
                  >
                    {game.teamB} Wins
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <p>No matchups found for this week.</p>
        )}
      </div>

      {/* User Picks */}
      <div>
        <h3 className="text-lg font-semibold mb-2">📋 User Picks – Week {selectedWeek}</h3>
        <ul className="bg-gray-100 p-4 rounded max-h-96 overflow-y-auto">
          {users.map((user) => {
            const foundMatch = matchups.find(
              (game) =>
                user.pick?.matchup?.teamA === game.teamA &&
                user.pick?.matchup?.teamB === game.teamB
            );

            const key = foundMatch
              ? `winner_week${selectedWeek}_${foundMatch.teamA}_vs_${foundMatch.teamB}`
              : null;

            const result = key ? results[key] : null;
            const isCorrect = result && user.pick?.pick === result;

            const icon = result
              ? isCorrect
                ? "✅"
                : "❌"
              : "🕒";

            const points = result && user.pick
              ? isCorrect
                ? `+${user.pick.wager}`
                : `-${user.pick.wager}`
              : "0";

            return (
              <li key={user.username} className="border-b py-2 text-sm flex justify-between">
                <div>
                  <strong>{user.fullName}:</strong>{" "}
                  {user.pick
                    ? `${user.pick.pick} for ${user.pick.wager} points`
                    : "❌ No pick submitted"}
                </div>
                <div className="text-right">
                  <span className="mr-2">{icon}</span>
                  <span className="font-semibold">{points}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
