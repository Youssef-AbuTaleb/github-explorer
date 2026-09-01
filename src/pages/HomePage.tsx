import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDebounce } from "../hooks/useDebounce";
import { isRateLimitError, searchUsers } from "../api/github";
import { Link } from "react-router-dom";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce<string>(search, 500);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: [debouncedSearch],
    queryFn: () => searchUsers(debouncedSearch),
    enabled: debouncedSearch.length > 0,
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">
          Search GitHub Users
        </h1>
        <p className="text-gray-400">Find any GitHub user instantly</p>
      </div>

      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.currentTarget.value)}
        className="w-full bg-gray-800 text-white border border-gray-700 rounded-xl px-5 py-3 text-lg outline-none focus:border-blue-500 transition-colors placeholder-gray-500"
      />

      {isLoading && (
        <div className="text-center text-gray-400 py-10">Searching...</div>
      )}

      {isError && (
        <div className="text-center text-red-400 py-10">
          {isRateLimitError(error)
            ? "GitHub's rate limit reached. Please wait a minute and try again."
            : "Something went wrong. Try again."}
        </div>
      )}

      {data && data.items.length === 0 && (
        <div className="text-center text-gray-400 py-10">
          No users found for "{debouncedSearch}". Try a different search.
        </div>
      )}

      {data && data.items.length > 0 && (
        <div>
          <p className="text-gray-400 text-sm mb-4">
            {data.total_count.toLocaleString()} users found
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.items.map((item) => (
              <li key={item.id}>
                <Link
                  className="bg-gray-800 border border-gray-700 rounded-xl p-4 flex items-center gap-4 hover:border-blue-500 transition-colors cursor-pointer"
                  to={`/user/${item.login}`}
                >
                  <img
                    src={item.avatar_url}
                    alt={item.login}
                    className="w-14 h-14 rounded-full"
                  />
                  <div>
                    <p className="text-white font-semibold">{item.login}</p>
                    <p className="text-gray-400 text-sm">{item.type}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
