import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { GitHubUser } from "../types/github";

interface FavouriteState {
  favUsers: GitHubUser[];
  addFavourite: (newUser: GitHubUser) => void;
  removeFavourite: (userId: number) => void;
}

export const useFavouriteStore = create<FavouriteState>()(
  persist(
    (set) => ({
      favUsers: [],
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
