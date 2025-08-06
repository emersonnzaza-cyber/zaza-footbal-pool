import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function PlayerSchedule() {
  const { username } = useParams();
  const [matchups, setMatchups] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem(`assign_${username}`) || "{}");
    const list = Object.entries(data)
      .filter(([week]) => parseInt(week) <= 16)
      .map(([week, game]) => ({
        week,
        ...game,
      }));
    setMatchups(list);
  }, [username]);

  const getColorForDifficulty = (difficulty) => {
    switch (difficulty) {
      case "Easy": return "bg-green-200 text-green-800";
      case "Medium": return "bg-yellow-200 text-yellow-800";
      case "Hard": return "bg-orange-200 text-orange-800";
      case "Difficult": return "bg-red-200 text-red-800";
      default: return "bg-gray-200 text-gray-800";
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 mt-10 bg-white shadow rounded-xl">
      <h2 className="text-xl font-bold mb-4">📅 {username}'s Season Matchups</h2>
      <Link to="/leaderboard" className="text-blue-600 underline text-sm mb-6 inline-block">
        ← Back to Leaderboard
      </Link>
      <ul className="grid grid-cols-2 gap-4">
        {matchups.map((game, i) => (
          <li key={i} className="border rounded-lg bg-white shadow p-4">
            <p className="font-medium">Week {game.week}</p>
            <p className="text-gray-700">
              {game.teamA} vs {game.teamB} {" "}
              <span className={`inline-block mt-1 px-2 py-0.5 text-xs rounded font-semibold ${getColorForDifficulty(game.difficulty)}`}>
                ({game.difficulty})
              </span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
