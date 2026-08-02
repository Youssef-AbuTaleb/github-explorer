import { describe, it, expect, beforeEach } from "vitest";
import { useFavouriteStore } from "./favouritesStore";
import type { GitHubUser } from "../types/github";

const mockUser: GitHubUser = {
  id: 1,
  login: "octocat",
  avatar_url: "https://example.com/avatar.png",
  html_url: "https://github.com/octocat",
  type: "User",
};

const mockUser2: GitHubUser = {
  id: 2,
  login: "torvalds",
  avatar_url: "https://example.com/avatar2.png",
  html_url: "https://github.com/torvalds",
  type: "User",
};

describe("useFavouriteStore", () => {
  beforeEach(() => {
    // Reset the store to a clean state before every test —
    // Zustand stores persist across tests otherwise since they're module-level singletons.
    useFavouriteStore.setState({ favUsers: [] });
  });
  
  it("starts with an empty favourites list", () => {
    expect(useFavouriteStore.getState().favUsers).toEqual([]);
  });

  it("adds a user to favourites", () => {
    useFavouriteStore.getState().addFavourite(mockUser);
    expect(useFavouriteStore.getState().favUsers).toEqual([mockUser]);
  });

  it("does not affect other users when adding multiple favourites", () => {
    useFavouriteStore.getState().addFavourite(mockUser);
    useFavouriteStore.getState().addFavourite(mockUser2);
    expect(useFavouriteStore.getState().favUsers).toHaveLength(2);
    expect(useFavouriteStore.getState().favUsers).toEqual([
      mockUser,
      mockUser2,
    ]);
  });

  it("removes a user from favourites by id", () => {
    useFavouriteStore.getState().addFavourite(mockUser);
    useFavouriteStore.getState().addFavourite(mockUser2);

    useFavouriteStore.getState().removeFavourite(mockUser.id);

    expect(useFavouriteStore.getState().favUsers).toEqual([mockUser2]);
  });

  it("does nothing when removing a user id that isn't in favourites", () => {
    useFavouriteStore.getState().addFavourite(mockUser);

    useFavouriteStore.getState().removeFavourite(999);

    expect(useFavouriteStore.getState().favUsers).toEqual([mockUser]);
  });
});
