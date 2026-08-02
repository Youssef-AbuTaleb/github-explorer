import { describe, beforeEach, it, expect } from "vitest";
import { useAuth } from "./useAuth";

describe("useAuth", () => {
  beforeEach(() => {
    useAuth.setState({ isAuthenticated: false });
  });

  it("should start with isAuthenticated as false", () => {
    expect(useAuth.getState().isAuthenticated).toBe(false);
  });

  it("after login the user should be authenticated", () => {
    useAuth.getState().login();
    expect(useAuth.getState().isAuthenticated).toBe(true);
  });

  it("after logout the user should not be authenticated", () => {
    useAuth.getState().login();
    useAuth.getState().logout();
    expect(useAuth.getState().isAuthenticated).toBe(false);
  });
});
