export interface GitHubUser {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
  type: string;
}

export interface GitHubUserProfile extends GitHubUser {
  name: string | null;
  bio: string | null;
  company: string | null;
  location: string | null;
  email: string | null;
  blog: string | null;
  twitter_username: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  private: boolean;
  owner: GitHubUser;
  html_url: string;
  description: string | null;
  homepage: string | null;
  fork: boolean;
  created_at: string;
  watchers_count: number;
  language: string | null;
  forks_count: number;
  visibility: string;
}

export interface GithubUsersListing {
  total_count: number;
  incomplete_results: boolean;
  items: GitHubUser[];
}
