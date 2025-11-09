import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "../App";
import { test, expect } from "vitest";

globalThis.fetch = vi.fn(() =>
  Promise.resolve({
    json: () =>
      Promise.resolve({
        id: 4,
        name: "Patricia Lebsack",
        email: "patricia@example.com",
      }),
  })
) as unknown as jest.Mock;

describe("App Integration Test", () => {
  test("adds a user, increments counter, and displays user data", async () => {
    render(<App />);

    // Initially Counter = 0
    expect(screen.getByTestId("count")).toHaveTextContent("0");

    // Click Increment button
    fireEvent.click(screen.getByText("Increment"));
    expect(screen.getByTestId("count")).toHaveTextContent("1");

    // Add a new user
    fireEvent.change(screen.getByPlaceholderText("Enter name"), {
      target: { value: "John Doe" },
    });
    fireEvent.click(screen.getByText("Add"));

    // Expect user to appear in the list
    expect(screen.getByText("John Doe")).toBeInTheDocument();

    // Wait for user data from UserList (mocked API)
    await waitFor(() => {
      expect(screen.getByText("Patricia Lebsack")).toBeInTheDocument();
      expect(screen.getByText("patricia@example.com")).toBeInTheDocument();
    });
  });
});
