import { useState, type FormEvent } from "react";
import { useAuth } from "../store/useAuth";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const loginAuth = useAuth((state) => state.login);
  const navigate = useNavigate();
  const [enteredUsername, setEnteredUsername] = useState("");
  const [enteredPassword, setEnteredPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);

  const submitLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (enteredPassword === "admin" && enteredUsername === "admin") {
      loginAuth();
      navigate("/favourites");
    } else {
      setLoginError("Invalid username or password!");
    }
  };

  return (
    <div className="max-w-sm mx-auto mt-12 bg-gray-800 border border-gray-700 rounded-2xl p-8 flex flex-col gap-5">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-white mb-1">Login</h1>
        <p className="text-gray-400 text-sm">Sign in to view your favourites</p>
      </div>
      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg px-4 py-2 text-center">
        <p className="text-blue-300 text-sm">
          Demo login — use <span className="font-semibold">admin</span> /{" "}
          <span className="font-semibold">admin</span>
        </p>
      </div>
      <form onSubmit={submitLogin} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="username" className="text-sm text-gray-300">
            Username
          </label>
          <input
            onChange={(e) => setEnteredUsername(e.target.value)}
            value={enteredUsername}
            type="text"
            placeholder="admin"
            id="username"
            name="username"
            className="bg-gray-900 text-white border border-gray-700 rounded-lg px-4 py-2 outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="password" className="text-sm text-gray-300">
            Password
          </label>
          <input
            onChange={(e) => setEnteredPassword(e.target.value)}
            value={enteredPassword}
            type="password"
            placeholder="admin"
            id="password"
            name="password"
            className="bg-gray-900 text-white border border-gray-700 rounded-lg px-4 py-2 outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        {loginError && (
          <p className="text-red-400 text-sm text-center">{loginError}</p>
        )}
        <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors">
          Login
        </button>
      </form>
    </div>
  );
}