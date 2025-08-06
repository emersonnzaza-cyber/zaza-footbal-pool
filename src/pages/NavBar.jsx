import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-4 shadow-md flex justify-between items-center">
      <h1 className="text-xl font-bold tracking-wide">🏈 NFL Pool</h1>
      <ul className="flex space-x-6">
        <li><Link to="/" className="hover:text-yellow-400">Dashboard</Link></li>
        <li><Link to="/matchups" className="hover:text-yellow-400">My Matchups</Link></li>
        <li><Link to="/leaderboard" className="hover:text-yellow-400">Leaderboard</Link></li>
        <li><Link to="/admin" className="hover:text-yellow-400">Admin</Link></li>
      </ul>
    </nav>
  );
}
