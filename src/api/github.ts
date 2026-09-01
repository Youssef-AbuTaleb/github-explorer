import axios, { AxiosError } from "axios";
import type {
  GitHubRepo,
  GitHubUserProfile,
  GithubUsersListing,
} from "../types/github";

const api = axios.create({
  baseURL: "https://api.github.com",
  headers: {
    "Content-Type": "application/json",
  },
});
export async function searchUsers(query: string): Promise<GithubUsersListing> {
  return api
    .get<GithubUsersListing>(`/search/users?q=${query}`)
    .then((res) => res.data);
}
export async function getUserProfile(
  username: string,
): Promise<GitHubUserProfile> {
  return api
    .get<GitHubUserProfile>(`/users/${username}`)
    .then((res) => res.data);
}
export async function getUserRepos(username: string): Promise<GitHubRepo[]> {
  return api
    .get<GitHubRepo[]>(`/users/${username}/repos`)
    .then((res) => res.data);
}
export function isRateLimitError(error: unknown): boolean {
  return error instanceof AxiosError && error.response?.status === 403;
}