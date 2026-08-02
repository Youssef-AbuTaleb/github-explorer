import { screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import UserProfilePage from "./UserProfilePage";
import { renderWithProviders } from "../test/renderWithProviders";
import { getUserProfile, getUserRepos } from "../api/github";
import type { GitHubRepo, GitHubUserProfile } from "../types/github";
import { useFavouriteStore } from "../store/favouritesStore";
import userEvent from "@testing-library/user-event";

vi.mock("../api/github", () => ({
  getUserProfile: vi.fn(),
  getUserRepos: vi.fn(),
}));

describe("UserProfilePage", () => {
  beforeEach(() => {
    vi.mocked(getUserProfile).mockReset();
    vi.mocked(getUserRepos).mockReset();
    useFavouriteStore.setState({ favUsers: [] });
  });
  const mockUserProfile: GitHubUserProfile = {
    id: 1,
    login: "octocat",
    name: "The Octocat",
    avatar_url: "https://example.com/avatar.png",
    bio: "A test user",
    location: "San Francisco",
    company: "GitHub",
    followers: 100,
    following: 50,
    public_repos: 8,
    html_url: "https://github.com/octocat",
    type: "User",
    email: "test@test.com",
    blog: "test.com",
    twitter_username: "test user name",
    created_at: "12-12-2022",
  };

  it("No data appears when no username is provided", () => {
    // Arrange
    renderWithProviders(<UserProfilePage />);

    // Assert
    expect(screen.queryByText(/Loading profile.../i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Loading repos.../i)).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Couldn't load repositories. Try again./i),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Couldn't load this profile. Try again./i),
    ).not.toBeInTheDocument();

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("Test the loading message for profile", () => {
    vi.mocked(getUserProfile).mockReturnValue(new Promise(() => {}));
    vi.mocked(getUserRepos).mockReturnValue(new Promise(() => {}));
    renderWithProviders(<UserProfilePage />, {
      route: "/users/octat",
      path: "/users/:username",
    });
    expect(screen.getByText(/Loading profile.../i)).toBeInTheDocument();
  });

  it("Test the loading message for repos", () => {
    vi.mocked(getUserProfile).mockReturnValue(new Promise(() => {}));
    vi.mocked(getUserRepos).mockReturnValue(new Promise(() => {}));
    renderWithProviders(<UserProfilePage />, {
      route: "/users/octat",
      path: "/users/:username",
    });
    expect(screen.getByText(/Loading repos.../i)).toBeInTheDocument();
  });

  it("the profile page data is displayed", async () => {
    vi.mocked(getUserProfile).mockResolvedValue(mockUserProfile);
    vi.mocked(getUserRepos).mockReturnValue(new Promise(() => {}));
    renderWithProviders(<UserProfilePage />, {
      route: "/users/octat",
      path: "/users/:username",
    });

    await waitFor(() => {
      expect(
        screen.getByRole("heading", { level: 1, name: /The Octocat/i }),
      ).toBeInTheDocument();
      expect(screen.getByText(/@octocat/i)).toBeInTheDocument();
    });
  });

  it("the repos data is displayed correctly", async () => {
    const mockRepos: GitHubRepo[] = [
      {
        id: 1296269,
        name: "Hello-World",
        html_url: "https://github.com/octocat/Hello-World",
        description: "My first repository on GitHub!",
        language: "JavaScript",
        watchers_count: 3731,
        forks_count: 6320,
      },
      {
        id: 64778136,
        name: "linguist",
        html_url: "https://github.com/octocat/linguist",
        description: "Language Savant.",
        language: "Ruby",
        watchers_count: 750,
        forks_count: 278,
      },
    ] as GitHubRepo[];
    vi.mocked(getUserProfile).mockReturnValue(new Promise(() => {}));
    vi.mocked(getUserRepos).mockResolvedValue(mockRepos);
    renderWithProviders(<UserProfilePage />, {
      route: "/users/octat",
      path: "/users/:username",
    });

    await waitFor(() => {
      expect(
        screen.getByRole("link", { name: /Hello-World/i }),
      ).toHaveAttribute("href", "https://github.com/octocat/Hello-World");

      expect(screen.getByRole("link", { name: /linguist/i })).toHaveAttribute(
        "href",
        "https://github.com/octocat/linguist",
      );
    });
  });

  it("render error message when error with profile request", async () => {
    // Arrange
    // Act
    vi.mocked(getUserProfile).mockRejectedValue(new Error("network error"));
    vi.mocked(getUserRepos).mockReturnValue(new Promise(() => {}));
    renderWithProviders(<UserProfilePage />, {
      route: "/users/octat",
      path: "/users/:username",
    });
    // Assert
    await waitFor(() => {
      expect(
        screen.getByText(/Couldn't load this profile. Try again./i),
      ).toBeInTheDocument();
    });
  });
  it("render error message when error with repos request", async () => {
    // Arrange
    // Act
    vi.mocked(getUserRepos).mockRejectedValue(new Error("network error"));
    vi.mocked(getUserProfile).mockReturnValue(new Promise(() => {}));
    renderWithProviders(<UserProfilePage />, {
      route: "/users/octat",
      path: "/users/:username",
    });
    // Assert
    await waitFor(() => {
      expect(
        screen.getByText(/Couldn't load repositories. Try again./i),
      ).toBeInTheDocument();
    });
  });

  it("when user is not in favorite the add button appear instead of remove button", async () => {
    // Arrange
    useFavouriteStore.setState({ favUsers: [] });
    vi.mocked(getUserProfile).mockResolvedValue(mockUserProfile);
    vi.mocked(getUserRepos).mockReturnValue(new Promise(() => {}));
    renderWithProviders(<UserProfilePage />, {
      route: "/users/octat",
      path: "/users/:username",
    });

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /Add to Favourites/i }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: /Remove from Favourites/i }),
      ).not.toBeInTheDocument();
    });
  });
  it("when user is in favorite the remove button appear instead of add button", async () => {
    // Arrange
    useFavouriteStore.setState({ favUsers: [mockUserProfile] });
    vi.mocked(getUserProfile).mockResolvedValue(mockUserProfile);
    vi.mocked(getUserRepos).mockReturnValue(new Promise(() => {}));
    renderWithProviders(<UserProfilePage />, {
      route: "/users/octat",
      path: "/users/:username",
    });

    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /Remove from Favourites/i }),
      ).toBeInTheDocument();
      expect(
        screen.queryByRole("button", { name: /Add to Favourites/i }),
      ).not.toBeInTheDocument();
    });
  });

  it("adds the profile to favorites when the add button is clicked", async () => {
    // Arrange
    useFavouriteStore.setState({ favUsers: [] });
    const user = userEvent.setup();
    // Act
    vi.mocked(getUserProfile).mockResolvedValue(mockUserProfile);
    vi.mocked(getUserRepos).mockReturnValue(new Promise(() => {}));
    renderWithProviders(<UserProfilePage />, {
      route: "/users/octat",
      path: "/users/:username",
    });
    // Act
    await user.click(
      await screen.findByRole("button", { name: /Add to Favourites/i }),
    );
    // Assert
    expect(
      screen.getByRole("button", { name: /Remove from Favourites/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Add to Favourites/i }),
    ).not.toBeInTheDocument();
    expect(useFavouriteStore.getState().favUsers[0].id).toBe(1);
  });

  it("remove the profile from favorites when the remove button is clicked", async () => {
    // Arrange
    useFavouriteStore.setState({ favUsers: [mockUserProfile] });
    const user = userEvent.setup();
    // Act
    vi.mocked(getUserProfile).mockResolvedValue(mockUserProfile);
    vi.mocked(getUserRepos).mockReturnValue(new Promise(() => {}));
    renderWithProviders(<UserProfilePage />, {
      route: "/users/octat",
      path: "/users/:username",
    });
    await user.click(
      await screen.findByRole("button", { name: /Remove from Favourites/i }),
    );

    // Assert
    expect(
      screen.getByRole("button", { name: /Add to Favourites/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Remove from Favourites/i }),
    ).not.toBeInTheDocument();
    expect(useFavouriteStore.getState().favUsers).toHaveLength(0);
  });
});
