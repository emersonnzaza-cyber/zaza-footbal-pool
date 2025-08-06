import { useEffect, useState } from "react";
import { weeklyMatchups } from "../matchups";
import { Link } from "react-router-dom";

export default function Leaderboard() {
  const [players, setPlayers] = useState([]);

  const loadLeaderboard = () => {
    const storedUsers = JSON.parse(localStorage.getItem("users") || "{}");
    const users = Object.keys(storedUsers);
    const totalWeeks = Object.keys(weeklyMatchups).length;

    const data = users.map((username) => {
      const fullName = storedUsers[username]?.fullName || username;
      let score = 30;
      let wins = 0;
      let losses = 0;

      for (let week = 1; week <= totalWeeks; week++) {
        const pickData = localStorage.getItem(`pick_${username}_week${week}`);
        const weekMatchups = weeklyMatchups[week];
        if (!weekMatchups || !pickData) continue;

        const parsed = JSON.parse(pickData);
        const { matchup, wager, pick } = parsed;

        const winnerKey = `winner_week${week}_${matchup.teamA}_vs_${matchup.teamB}`;
        const correct = localStorage.getItem(winnerKey);

        if (correct) {
          if (pick === correct) {
            score += parseInt(wager);
            wins++;
          } else {
            score -= parseInt(wager);
            losses++;
          }
        }
      }

      return {
        username,
        fullName,
        score,
        wins,
        losses,
      };
    });

    const sorted = data.sort((a, b) => b.score - a.score);
    setPlayers(sorted);
  };

  useEffect(() => {
    loadLeaderboard();
    const interval = setInterval(loadLeaderboard, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-md mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">🏆 Season Leaderboard</h2>
      <table className="w-full border text-left table-auto text-sm">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="p-2">Rank</th>
            <th className="p-2">Name</th>
            <th className="p-2">Username</th>
            <th className="p-2">Points</th>
            <th className="p-2">Wins</th>
            <th className="p-2">Losses</th>
          </tr>
        </thead>
        <tbody>
          {players.map((player, index) => (
            <tr key={player.username} className="hover:bg-gray-50">
              <td className="px-4 py-2 border">{index + 1}</td>
              <td className="px-4 py-2 border font-medium">
                <Link to={`/schedule/${player.username}`} className="text-blue-600 underline">
                  {player.fullName}
                </Link>
              </td>
              <td className="px-4 py-2 border">{player.username}</td>
              <td className="px-4 py-2 border">{player.score}</td>
              <td className="px-4 py-2 border">{player.wins}</td>
              <td className="px-4 py-2 border">{player.losses}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-sm text-gray-500 text-center mt-4">🔄 Auto-refreshes every 10 seconds</p>
    </div>
  );
}
