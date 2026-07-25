import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Greeting from "./Greeting";
import userEvent from "@testing-library/user-event";

describe("Greeting component", () => {
  // Tests for the button click and text change
  it("button click should change the text in the paragraph", () => {
    render(<Greeting />);
    expect(
      screen.getByText("it's good to see you", { exact: false }),
    ).toBeInTheDocument();
    expect(screen.queryByText("Changed")).toBeNull();
  });

  it("renders the text changed when button is clicked", async () => {
    // Arrange
    render(<Greeting />);

    // Act
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: /Change Text!/i }));
    // Assert
    expect(screen.getByText("Changed", { exact: true })).toBeInTheDocument();
    expect(
      screen.queryByText("it's good to see you!", { exact: true }),
    ).toBeNull();
  });
});
