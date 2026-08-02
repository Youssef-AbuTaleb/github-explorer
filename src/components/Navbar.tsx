import { Link } from "react-router-dom";
import { useAuth } from "../store/useAuth";

export default function Navbar() {
  const isAuthenticated = useAuth((state) => state.isAuthenticated);
  const logout = useAuth((state) => state.logout);

  return (
    <nav className="bg-gray-900 border-b border-gray-800 px-6 py-4">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <Link
          to="/"
          className="text-white text-xl font-bold hover:text-blue-400 transition-colors"
        >
          🐙 GitHub Explorer
        </Link>
        <div className="flex items-center gap-3">
          <Link
            to="/favourites"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            ⭐ Favourites
          </Link>
          {isAuthenticated ? (
            <button
              onClick={logout}
              className="bg-gray-700 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}