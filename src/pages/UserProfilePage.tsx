import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getUserProfile, getUserRepos } from "../api/github";
import { useFavouriteStore } from "../store/favouritesStore";

export default function UserProfilePage() {
  const addFavourite = useFavouriteStore((state) => state.addFavourite);
  const removeFavourite = useFavouriteStore((state) => state.removeFavourite);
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
  const favUsers = useFavouriteStore((state) => state.favUsers);
  const isFavourite = userProfile
    ? favUsers.some((u) => u.id === userProfile.id)
    : false;
  return (
    <div>
      <div>
        {userProfileLoading && (
          <div className="text-center text-gray-400 py-10">
            Searching user profile...
          </div>
        )}

        {userProfileError && (
          <div className="text-center text-red-400 py-10">
            Something went wrong. Try again with user profile section.
          </div>
        )}

        {userProfile && (
          <div>
            {!isFavourite ? (
              <button onClick={() => addFavourite(userProfile)}>
                Add to favourites
              </button>
            ) : (
              <button onClick={() => removeFavourite(userProfile.id)}>
                Remove from favourites
              </button>
            )}
            <img src={userProfile.avatar_url} alt={userProfile.login} />
            <p>{userProfile.name || userProfile.login}</p>
            <p>{userProfile.bio || "NA"}</p>
            <p>{userProfile.location || "NA"}</p>
            <p>{userProfile.company || "NA"}</p>
            <p>{userProfile.followers}</p>
            <p>{userProfile.following}</p>
            <p>{userProfile.public_repos}</p>
          </div>
        )}
      </div>
      <div>
        {userReposLoading && (
          <div className="text-center text-gray-400 py-10">
            Searching user Repos...
          </div>
        )}

        {userReposError && (
          <div className="text-center text-red-400 py-10">
            Something went wrong. Try again with user Repos section.
          </div>
        )}

        {userRepos && (
          <div>
            {userRepos.map((repo) => (
              <div key={repo.id}>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {repo.name}
                </a>
                <p>{repo.description || "NA"}</p>
                <p>{repo.language || "NA"}</p>
                <p>{repo.forks_count}</p>
                <p>{repo.watchers_count}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
