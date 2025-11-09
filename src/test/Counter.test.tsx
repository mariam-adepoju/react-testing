import { render, screen, fireEvent } from "@testing-library/react";
import { Counter } from "../components/Counter";
import { test, expect } from "vitest";

test("increments counter", () => {
  render(<Counter />);
  const count = screen.getByTestId("count");
  expect(count).toHaveTextContent("0");

  fireEvent.click(screen.getByText("Increment"));
  expect(count).toHaveTextContent("1");
});
