import { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    alert("Login clicked (backend next step)");
  };

  return (
    <div className="min-h-screen bg-gradient-to from-indigo-100 to-purple-200 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-4">Login</h2>

        <input
          className="w-full border p-2 rounded mb-3"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full border p-2 rounded mb-4"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="button"
          onClick={handleLogin}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
        >
          Login
        </button>

        <p className="text-center mt-3 text-sm">
          New here?{" "}
          <Link to="/signup" className="text-indigo-600 underline">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
