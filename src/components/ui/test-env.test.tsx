import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";

test("Vitest + React Testing Library works", () => {
  render(<h1 className="text-red-500">Gentleman&apos;s Club</h1>);
  const element = screen.getByText(/gentleman's club/i);
  expect(element).toBeInTheDocument();
});
