import { AxiosError, type AxiosResponse } from "axios";
import { describe, it, expect } from "vitest";
import { isRateLimitError } from "./github";

describe("isRateLimitError", () => {
  it("returns true for a 403 axios error", () => {
    const err = new AxiosError("rate limited");
    err.response = { status: 403 } as AxiosResponse<unknown> | undefined;
    expect(isRateLimitError(err)).toBe(true);
  });

  it("returns false for a non-403 axios error", () => {
    const err = new AxiosError("not found");
    err.response = { status: 404 } as AxiosResponse<unknown> | undefined;
    expect(isRateLimitError(err)).toBe(false);
  });

  it("returns false for a plain error", () => {
    expect(isRateLimitError(new Error("boom"))).toBe(false);
  });
});
