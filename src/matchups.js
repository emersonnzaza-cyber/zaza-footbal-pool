import schedule from "./fullSchedule.json";

// 👑 Preseason Rankings
const rankings = {
  "Chiefs": 1, "49ers": 2, "Ravens": 3, "Lions": 4, "Bills": 5, "Cowboys": 6, "Eagles": 7,
  "Dolphins": 8, "Browns": 9, "Texans": 10, "Packers": 11, "Rams": 12, "Steelers": 13,
  "Buccaneers": 14, "Jaguars": 15, "Colts": 16, "Saints": 17, "Bears": 18, "Vikings": 19,
  "Raiders": 20, "Seahawks": 21, "Broncos": 22, "Falcons": 23, "Jets": 24, "Bengals": 25,
  "Titans": 26, "Patriots": 27, "Cardinals": 28, "Giants": 29, "Panthers": 30,
  "Commanders": 31, "Chargers": 32
};

// 🧠 Difficulty Rating Logic (new!)
const getGameDifficulty = (teamA, teamB) => {
  const rankA = rankings[teamA];
  const rankB = rankings[teamB];
  const diff = Math.abs(rankA - rankB);

  if (diff <= 4) return "Difficult";
  if (diff <= 9) return "Hard";
  if (diff <= 15) return "Medium";
  return "Easy";
};

// 📆 Build weekly matchups (Weeks 1–16 only)
export const weeklyMatchups = schedule.reduce((acc, game) => {
  if (game.week > 16) return acc; // skip weeks 17–18
  const difficulty = getGameDifficulty(game.home, game.away);
  acc[game.week] = acc[game.week] || [];
  acc[game.week].push({
    teamA: game.home,
    teamB: game.away,
    kickoff: game.datetime === "TBD" ? null : game.datetime,
    difficulty,
  });
  return acc;
}, {});

// 🎲 Assign 16 matchups (4 of each difficulty) randomly across Weeks 1–16
export function assignGamesToUser(username) {
  const existing = localStorage.getItem(`assign_${username}`);
  if (existing) return;

  const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
  const usedWeeks = new Set();
  const assignment = {};

  // Step 1: Flatten and tag all games with week
  const allGames = Object.entries(weeklyMatchups).flatMap(([week, games]) =>
    games.map(g => ({
      ...g,
      week: parseInt(week)
    }))
  );

  // Step 2: Pool games by difficulty
  const difficultyPools = {
    Easy: [],
    Medium: [],
    Hard: [],
    Difficult: []
  };

  for (const game of allGames) {
    difficultyPools[game.difficulty]?.push(game);
  }

  // Step 3: Shuffle each difficulty pool
  Object.keys(difficultyPools).forEach(diff => {
    difficultyPools[diff] = shuffle(difficultyPools[diff]);
  });

  // Step 4: Assign exactly 4 matchups per difficulty from unique weeks
  for (const difficulty of ["Easy", "Medium", "Hard", "Difficult"]) {
    let count = 0;
    for (const game of difficultyPools[difficulty]) {
      if (!usedWeeks.has(game.week)) {
        assignment[game.week] = game;
        usedWeeks.add(game.week);
        count++;
        if (count === 4) break;
      }
    }
  }

  // Step 5: Fallback — fill remaining weeks (shouldn’t usually be needed)
  const remainingWeeks = Array.from({ length: 16 }, (_, i) => i + 1).filter(
    w => !(w in assignment)
  );
  const fallbackGames = shuffle(allGames).filter(g => !usedWeeks.has(g.week));

  for (let i = 0; i < remainingWeeks.length; i++) {
    assignment[remainingWeeks[i]] = fallbackGames[i];
    usedWeeks.add(fallbackGames[i].week);
  }

  localStorage.setItem(`assign_${username}`, JSON.stringify(assignment));
}

// 👤 Get User Matchup
export function getUserMatchup(username, week) {
  const assigned = JSON.parse(localStorage.getItem(`assign_${username}`) || "{}");
  return assigned[week] || null;
}

// 📅 Week Controls
export const getCurrentWeek = () => parseInt(localStorage.getItem("currentWeek") || "1", 10);
export const setCurrentWeek = (week) => localStorage.setItem("currentWeek", week.toString());

// ✅ For manual testing
window.assignGamesToUser = assignGamesToUser;
