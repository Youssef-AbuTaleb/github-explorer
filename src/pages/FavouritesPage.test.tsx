import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import FavouritesPage from "./FavouritesPage";
import { useFavouriteStore } from "../store/favouritesStore";
import type { GitHubUser } from "../types/github";

const mockUser: GitHubUser = {
  id: 1,
  login: "octocat",
  avatar_url: "https://example.com/avatar.png",
  html_url: "https://github.com/octocat",
  type: "User",
};

function renderPage() {
  return render(
    <MemoryRouter>
      <FavouritesPage />
    </MemoryRouter>,
  );
}

describe("FavouritesPage", () => {
  beforeEach(() => {
    useFavouriteStore.setState({ favUsers: [] });
  });

  it("shows an empty state message when there are no favourites", () => {
    renderPage();
    expect(
      screen.getByText(/no favourites yet/i),
    ).toBeInTheDocument();
  });

  it("renders a favourited user's login name", () => {
    useFavouriteStore.setState({ favUsers: [mockUser] });
    renderPage();

    expect(screen.getByText("octocat")).toBeInTheDocument();
    expect(
      screen.queryByText(/no favourites yet/i),
    ).not.toBeInTheDocument();
  });

  it("removes a user from the list when Remove is clicked", async () => {
    const user = userEvent.setup();
    useFavouriteStore.setState({ favUsers: [mockUser] });
    renderPage();

    await user.click(screen.getByRole("button", { name: /remove/i }));

    expect(screen.getByText(/no favourites yet/i)).toBeInTheDocument();
    expect(useFavouriteStore.getState().favUsers).toEqual([]);
  });
});
