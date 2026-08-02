import { Link } from "react-router-dom";
import { useFavouriteStore } from "../store/favouritesStore";

export default function FavouritesPage() {
  const favUsers = useFavouriteStore((state) => state.favUsers);
  const removeFavourite = useFavouriteStore((state) => state.removeFavourite);

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-white">Your Favourites</h1>

      {favUsers.length < 1 && (
        <div className="text-center text-gray-400 py-16">
          No favourites yet — go star some GitHub users!
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {favUsers.map((user) => (
          <div
            key={user.id}
            className="bg-gray-800 border border-gray-700 rounded-xl p-4 flex items-center gap-4"
          >
            <img
              src={user.avatar_url}
              alt={user.login}
              className="w-14 h-14 rounded-full"
            />
            <div className="flex-1">
              <p className="text-white font-semibold">{user.login}</p>
              <Link
                to={`/user/${user.login}`}
                className="text-blue-400 text-sm hover:underline"
              >
                View profile
              </Link>
            </div>
            <button
              onClick={() => removeFavourite(user.id)}
              className="bg-gray-700 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
