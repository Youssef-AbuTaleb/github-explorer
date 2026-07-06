import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { GitHubUser } from "../types/github";

interface FavouriteState {
  favUsers: GitHubUser[];
  addFavourite: (newUser: GitHubUser) => void;
  removeFavourite: (userId: number) => void;
  isFavourite: (userId: number) => boolean;
}

export const useFavouriteStore = create<FavouriteState>()(
  persist(
    (set, get) => ({
      favUsers: [],
      isFavourite: (userId: number) => {
        const favUsers = get().favUsers;
        return Boolean(favUsers.find((user) => user.id === userId));
      },
      addFavourite: (newUser: GitHubUser) =>
        set((state) => ({ favUsers: [...state.favUsers, newUser] })),
      removeFavourite: (userId: number) =>
        set((state) => ({
          favUsers: state.favUsers.filter((user) => user.id !== userId),
        })),
    }),
    {
      name: "github-favourites", // localStorage key
    },
  ),
);
