import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

describe("Test Environment", () => {
  it("should support toBeInTheDocument", () => {
    render(<div data-testid="test">Test</div>);
    expect(screen.getByTestId("test")).toBeInTheDocument();
  });
});
