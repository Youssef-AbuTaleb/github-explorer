import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 border-b border-gray-800 px-6 py-4">
      <div className="max-w-4xl mx-auto flex justify-between items-center">
        <Link
          to="/"
          className="text-white text-xl font-bold hover:text-blue-400 transition-colors"
        >
          🐙 GitHub Explorer
        </Link>
        <Link
          to="/favourites"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          ⭐ Favourites
        </Link>
      </div>
    </nav>
  );
}
