import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
  const storedUsers = JSON.parse(localStorage.getItem("users") || "{}");
  const found = storedUsers[username];

  if (found && found.password === password) {
    const user = { username, role: found.role };
    localStorage.setItem("user", JSON.stringify(user));

    if (!localStorage.getItem(`balance_${username}`)) {
      localStorage.setItem(`balance_${username}`, "30");
    }

    navigate(user.role === "admin" ? "/admin" : "/dashboard"); // ✅ fixed
  } else {
    alert("Invalid username or password");
  }
};


const handleSubmit = (e) => {
  e.preventDefault();
  const { username, password } = form;

  const users = JSON.parse(localStorage.getItem("users") || "{}");
  const user = users[username];

  if (!user || user.password !== password) {
    alert("Invalid credentials");
    return;
  }

  // Save full user object (includes fullName)
  localStorage.setItem("user", JSON.stringify(user));
  navigate("/dashboard");
};


  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <input
        className="w-full mb-3 p-2 border rounded"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        className="w-full mb-3 p-2 border rounded"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        onClick={handleLogin}
      >
        Login
      </button>

      <p className="text-sm mt-4 text-center">
        Don't have an account?{" "}
        <a href="/register" className="text-blue-600 underline">Register here</a>
      </p>
    </div>
  );
}
