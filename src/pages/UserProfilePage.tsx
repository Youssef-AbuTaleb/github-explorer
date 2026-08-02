import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getUserProfile, getUserRepos } from "../api/github";
import { useFavouriteStore } from "../store/favouritesStore";

export default function UserProfilePage() {
  const addFavourite = useFavouriteStore((state) => state.addFavourite);
  const removeFavourite = useFavouriteStore((state) => state.removeFavourite);
  const favUsers = useFavouriteStore((state) => state.favUsers);
  const { username } = useParams();

  const {
    data: userProfile,
    isLoading: userProfileLoading,
    isError: userProfileError,
  } = useQuery({
    queryKey: ["userProfile", username],
    queryFn: () => getUserProfile(username!),
    enabled: !!username,
  });

  const {
    data: userRepos,
    isLoading: userReposLoading,
    isError: userReposError,
  } = useQuery({
    queryKey: ["userRepos", username],
    queryFn: () => getUserRepos(username!),
    enabled: !!username,
  });

  const isFavourite = userProfile
    ? favUsers.some((u) => u.id === userProfile.id)
    : false;

  return (
    <div className="flex flex-col gap-8">
      <div>
        {userProfileLoading && (
          <div className="text-center text-gray-400 py-10">
            Loading profile...
          </div>
        )}

        {userProfileError && (
          <div className="text-center text-red-400 py-10">
            Couldn't load this profile. Try again.
          </div>
        )}

        {userProfile && (
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-start">
            <img
              src={userProfile.avatar_url}
              alt={userProfile.login}
              className="w-28 h-28 rounded-full border border-gray-700"
            />
            <div className="flex-1 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <h1 className="text-2xl font-bold text-white">
                  {userProfile.name || userProfile.login}
                </h1>
                {!isFavourite ? (
                  <button
                    onClick={() => addFavourite(userProfile)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    ★ Add to Favourites
                  </button>
                ) : (
                  <button
                    onClick={() => removeFavourite(userProfile.id)}
                    className="bg-gray-700 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    ★ Remove from Favourites
                  </button>
                )}
              </div>
              <p className="text-gray-400 text-sm">@{userProfile.login}</p>
              <p className="text-gray-300">
                {userProfile.bio || "No bio available"}
              </p>
              <div className="flex gap-2 text-sm text-gray-400 flex-wrap">
                {userProfile.location && <span>📍 {userProfile.location}</span>}
                {userProfile.company && <span>🏢 {userProfile.company}</span>}
              </div>
              <div className="flex gap-6 mt-2 text-sm">
                <span className="text-gray-300">
                  <strong className="text-white">
                    {userProfile.followers}
                  </strong>{" "}
                  followers
                </span>
                <span className="text-gray-300">
                  <strong className="text-white">
                    {userProfile.following}
                  </strong>{" "}
                  following
                </span>
                <span className="text-gray-300">
                  <strong className="text-white">
                    {userProfile.public_repos}
                  </strong>{" "}
                  repos
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div>
        {userReposLoading && (
          <div className="text-center text-gray-400 py-10">
            Loading repos...
          </div>
        )}

        {userReposError && (
          <div className="text-center text-red-400 py-10">
            Couldn't load repositories. Try again.
          </div>
        )}

        {userRepos && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {userRepos.map((repo) => (
              <div
                key={repo.id}
                className="bg-gray-800 border border-gray-700 rounded-xl p-4 flex flex-col gap-2 hover:border-blue-500 transition-colors"
              >
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 font-semibold hover:underline"
                >
                  {repo.name}
                </a>
                <p className="text-gray-400 text-sm">
                  {repo.description || "No description"}
                </p>
                <div className="flex gap-4 text-xs text-gray-500 mt-1">
                  {repo.language && <span>🔵 {repo.language}</span>}
                  <span>⭐ {repo.watchers_count}</span>
                  <span>🍴 {repo.forks_count}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
