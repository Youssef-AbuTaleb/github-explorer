import { describe, it, expect, vi, beforeEach } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HomePage from "./HomePage";
import { renderWithProviders } from "../test/renderWithProviders";
import { searchUsers } from "../api/github";
import type { GithubUsersListing } from "../types/github";

// Replace the entire api/github module with a fake version.
// Every function it exports becomes a vi.fn() we control per-test.
vi.mock("../api/github", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../api/github")>();
  return {
    ...actual,          // keeps the real isRateLimitError
    searchUsers: vi.fn(), // fakes only the network call
  };
});

const mockResults: GithubUsersListing = {
  total_count: 1,
  incomplete_results: false,
  items: [
    {
      id: 1,
      login: "octocat",
      avatar_url: "https://example.com/avatar.png",
      html_url: "https://github.com/octocat",
      type: "User",
    },
  ],
};

const mockEmptyResults: GithubUsersListing = {
  total_count: 0,
  incomplete_results: false,
  items: [],
};

describe("HomePage", () => {
  beforeEach(() => {
    vi.mocked(searchUsers).mockReset();
  });

  it("renders the search heading and an empty input", () => {
    renderWithProviders(<HomePage />);
    expect(screen.getByText("Search GitHub Users")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Search users...")).toHaveValue("");
  });

  it("does not call the API before the user types anything", () => {
    renderWithProviders(<HomePage />);
    expect(searchUsers).not.toHaveBeenCalled();
  });

  it("shows results after typing, once the debounce delay passes", async () => {
    vi.mocked(searchUsers).mockResolvedValue(mockResults);
    const user = userEvent.setup();
    renderWithProviders(<HomePage />);

    await user.type(
      screen.getByPlaceholderText("Search users..."),
      "octocat",
    );

    // The debounce is 500ms, so the result won't appear instantly —
    // waitFor polls until it does (or times out).
    await waitFor(() => {
      expect(screen.getByText("octocat")).toBeInTheDocument();
    });

    expect(searchUsers).toHaveBeenCalledWith("octocat");
  });

  it("show empty message when there is no results", async () => {
    vi.mocked(searchUsers).mockResolvedValue(mockEmptyResults);
    const user = userEvent.setup();
    renderWithProviders(<HomePage />);
    await user.type(
      screen.getByPlaceholderText("Search users..."),
      "octocat",
    );

    await waitFor(() => {
      expect(screen.getByText(/No users found for/i)).toBeInTheDocument();
    })
  })

  it("shows an error message when the search fails", async () => {
    vi.mocked(searchUsers).mockRejectedValue(new Error("network error"));
    const user = userEvent.setup();
    renderWithProviders(<HomePage />);

    await user.type(
      screen.getByPlaceholderText("Search users..."),
      "octocat",
    );

    await waitFor(() => {
      expect(
        screen.getByText(/something went wrong/i),
      ).toBeInTheDocument();
    });
  });
});
