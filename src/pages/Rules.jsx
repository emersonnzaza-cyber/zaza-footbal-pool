import { Link } from "react-router-dom";

export default function Rules() {
  return (
    <div className="max-w-4xl mx-auto p-6 mt-10 bg-white shadow rounded-xl">
      <h1 className="text-3xl font-bold mb-6">🏈 Football Pool Rules</h1>

      <ul className="list-disc list-inside space-y-2 mb-8">
        <li>Entry Fee is $10.</li>
        <li>Each entry begins with <strong>30 points</strong>.</li>
        <li>Each entry gets one game per week, for 16 weeks. <em>Week 17 and 18 is excluded.</em></li>
        <li>You must pick the winner of your assigned game. <strong>No spreads.</strong></li>
        <li>You must <em>wager</em> points on your pick.</li>
        <li>If correct, your score increases by the wager. If wrong, you lose the wager.</li>
        <li>Ties are a push (no gain/loss).</li>
        <li>If you hit 0 points, you are eliminated with re-entry available however you will start with 30 points.</li>
        <li>Picks are due each week <strong>1 hour before your game starts</strong>.</li>
        <li>After the deadline, all picks are revealed publicly.</li>
        <li>All picks must be made on the website. <strong>No emails accepted.</strong></li>
        <li><strong>No default picks.</strong> You must manually submit each one.</li>
      </ul>

      <h2 className="text-2xl font-bold mb-3">🚫 Penalties</h2>
      <ul className="list-disc list-inside space-y-2 mb-8">
        <li>Missed pick = <strong>10%</strong> point deduction (first time).</li>
        <li>Each additional miss = additional <strong>+10%</strong> penalty (e.g. 2nd miss = 20%).</li>
      </ul>

      <h2 className="text-2xl font-bold mb-3">❓ FAQ</h2>
      <div className="space-y-4">
        <div>
          <p className="font-semibold mb-2">Does the commissioner take a cut?</p>
          <ul className="list-disc list-inside ml-4">
            <li>The commissioner does not skim any money off the top. That would make it illegal.</li>
            <li>All money in goes back out into the prizes. Even the commissioner pays for his entry.</li>
            <li>If you wish, you can add up all the prizes to ensure it adds up to all the money in.</li>
            <li>In the past, winners have kindly tipped the commissioner for his efforts in managing the pools.</li>
          </ul>
        </div>

        <div>
          <p className="font-semibold">How are games assigned?</p>
          <ul className="list-disc list-inside ml-4">
            <li>4 categories: <strong>Easy</strong>, <strong>Medium</strong>, <strong>Hard</strong>, <strong>Difficult</strong>.</li>
            <li>You get 4 games from each category for a total of 16.</li>
            <li>Difficulty is based on the difference in team rankings:</li>
            <ul className="list-disc list-inside ml-8">
              <li><strong>Difficult:</strong> diff ≤ 8</li>
              <li><strong>Hard:</strong> 9–16</li>
              <li><strong>Medium:</strong> 17–24</li>
              <li><strong>Easy:</strong> 25+</li>
            </ul>
            <li>Matchups are randomly assigned from each category.</li>
          </ul>
        </div>

        <div>
          <p className="font-semibold">What if I miss a pick?</p>
          <p>See penalty rules above.</p>
        </div>
      </div>

      <div className="mt-10">
        <Link to="/" className="text-blue-600 underline">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
