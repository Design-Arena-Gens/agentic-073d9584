import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { GreetingForm } from "../GreetingForm";
import * as greetingModule from "../../lib/getGreeting";

describe("GreetingForm", () => {
  it("renders default prompt", () => {
    render(<GreetingForm />);
    expect(
      screen.getByText("Your personalized greeting will appear here.")
    ).toBeInTheDocument();
  });

  it("shows greeting from helper", () => {
    const spy = vi
      .spyOn(greetingModule, "getGreeting")
      .mockReturnValue("Hello, Test!");

    render(<GreetingForm />);

    const input = screen.getByPlaceholderText("Ada Lovelace");
    fireEvent.change(input, { target: { value: "Test" } });
    fireEvent.submit(screen.getByRole("button", { name: /say hello/i }));

    expect(spy).toHaveBeenCalledWith("Test");
    expect(screen.getAllByText("Hello, Test!")[0]).toBeInTheDocument();
  });
});
