import { Outlet, useNavigate, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { Trophy, LayoutDashboard, ShieldCheck, Goal, ScrollText } from "lucide-react";

export default function App() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
  const stored = localStorage.getItem("user");
  if (stored) {
    setUser(JSON.parse(stored));
  } else {
    navigate("/login");
  }
}, [navigate]);


  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-700 via-green-800 to-blue-900 text-white font-sans">
      <header className="shadow-md p-4 bg-opacity-90 backdrop-blur-sm border-b border-green-600">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-extrabold tracking-wide flex items-center gap-3">
            🏈 Zaza Football Pool
          </h1>
          {user && (
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-sm font-semibold shadow-md"
            >
              Log Out
            </button>
          )}
        </div>
      </header>

      {user && (
        <nav className="bg-black bg-opacity-20 py-3 shadow-inner border-b border-green-600">
          <div className="max-w-6xl mx-auto flex justify-center gap-10 text-white text-lg">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `flex items-center gap-2 hover:text-yellow-400 transition ${
                  isActive ? "text-yellow-300 font-bold" : ""
                }`
              }
            >
              <LayoutDashboard className="w-5 h-5" /> Dashboard
            </NavLink>

            <NavLink
  to={`/schedule/${user?.username}`}
  className={({ isActive }) =>
    `flex items-center gap-2 hover:text-yellow-400 transition ${
      isActive ? "text-yellow-300 font-bold" : ""
    }`
  }
>
  <Goal className="w-5 h-5" /> My Matchups
</NavLink>


            <NavLink
              to="/leaderboard"
              className={({ isActive }) =>
                `flex items-center gap-2 hover:text-yellow-400 transition ${
                  isActive ? "text-yellow-300 font-bold" : ""
                }`
              }
            >
              <Trophy className="w-5 h-5" /> Leaderboard
            </NavLink>

            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `flex items-center gap-2 hover:text-yellow-400 transition ${
                  isActive ? "text-yellow-300 font-bold" : ""
                }`
              }
            >
              <ShieldCheck className="w-5 h-5" /> Admin
            </NavLink>

            <NavLink
              to="/rules"
              className={({ isActive }) =>
                `flex items-center gap-2 hover:text-yellow-400 transition ${
                  isActive ? "text-yellow-300 font-bold" : ""
                }`
              }
            >
              <ScrollText className="w-5 h-5" /> Rules
            </NavLink>
          </div>
        </nav>
      )}

      <main className="max-w-6xl mx-auto p-6 bg-white bg-opacity-5 backdrop-blur-md rounded-xl mt-6 shadow-lg">
        <Outlet />
      </main>
    </div>
  );
}
