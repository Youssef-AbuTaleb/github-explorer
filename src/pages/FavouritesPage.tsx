import { Link } from "react-router-dom";
import { useFavouriteStore } from "../store/favouritesStore";

export default function FavouritesPage() {
  const favUsers = useFavouriteStore((state) => state.favUsers);
  const removeFavourite = useFavouriteStore((state) => state.removeFavourite);

  return (
    <div>
      {favUsers.length < 1 && <p>No favourites yet</p>}
      {favUsers.map((user) => (
        <div key={user.id}>
          <img src={user.avatar_url} alt={user.login} />
          <p>{user.login}</p>
          <Link to={`/user/${user.login}`}>Go to profile</Link>
          <button onClick={() => removeFavourite(user.id)}>
            Remove from favourites
          </button>
        </div>
      ))}
    </div>
  );
}
