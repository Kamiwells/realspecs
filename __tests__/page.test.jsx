import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Home from "../app/submit/page";

describe("Compatibility form", () => {
  test("does not submit with empty required fields", () => {
    render(<Home />);
    const submit = screen.getByRole("button", { name: /submit/i });
    fireEvent.click(submit);

    expect(
      screen.getByText(/Please fix the errors above./i),
    ).toBeInTheDocument();
    // required field errors
    expect(screen.getByText(/Laptop model is required./i)).toBeInTheDocument();
    expect(screen.getByText(/CPU is required./i)).toBeInTheDocument();
    expect(screen.getByText(/GPU is required./i)).toBeInTheDocument();
    expect(screen.getByText(/RAM selection is required./i)).toBeInTheDocument();
    expect(screen.getByText(/Game title is required./i)).toBeInTheDocument();
    expect(
      screen.getByText(/Settings selection is required./i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Result selection is required./i),
    ).toBeInTheDocument();
  });

  test("FPS rejects invalid input", () => {
    render(<Home />);
    const fps = screen.getByLabelText(/FPS \(optional\)/i);
    const submit = screen.getByRole("button", { name: /submit/i });

    fireEvent.change(fps, { target: { value: "-10" } });
    fireEvent.click(submit);

    expect(
      screen.getByText(/FPS must be a positive number./i),
    ).toBeInTheDocument();
  });
});
