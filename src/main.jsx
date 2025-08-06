import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Matchups from "./pages/Matchups";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Leaderboard from "./pages/Leaderboard";
import Register from "./pages/Register";
import Admin from "./pages/Admin";
import PlayerSchedule from "./pages/PlayerSchedule";
import Rules from "./pages/Rules";



import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Private App Routes */}
        <Route path="/" element={<App />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="admin" element={<Admin />} />
          <Route path="matchups" element={<Matchups />} />
          <Route path="schedule/:username" element={<PlayerSchedule />} />
          <Route path="rules" element={<Rules />} />


        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
