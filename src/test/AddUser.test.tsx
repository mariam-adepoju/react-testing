import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { vi } from "vitest";
import { AddUser } from "../components/AddUser";

test("renders input and button", () => {
  render(<AddUser onAdd={() => {}} />);
  expect(screen.getByPlaceholderText("Enter name")).toBeInTheDocument();
  expect(screen.getByText("Add")).toBeInTheDocument();
});

test("calls onAdd with the entered name", () => {
  const handleAdd = vi.fn();
  render(<AddUser onAdd={handleAdd} />);

  const input = screen.getByPlaceholderText("Enter name");
  const button = screen.getByText("Add");

  // simulate typing
  fireEvent.change(input, { target: { value: "John" } });
  // click the button
  fireEvent.click(button);

  expect(handleAdd).toHaveBeenCalledTimes(1);
  expect(handleAdd).toHaveBeenCalledWith("John");
});

test("clears input after adding user", () => {
  const handleAdd = vi.fn();
  render(<AddUser onAdd={handleAdd} />);

  const input = screen.getByPlaceholderText("Enter name");
  const button = screen.getByText("Add");

  fireEvent.change(input, { target: { value: "Mariam" } });
  fireEvent.click(button);

  expect(input).toHaveValue(""); // input should be cleared
});
