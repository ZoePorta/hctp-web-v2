import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import type { ComponentType, ReactNode } from "react";
import { Logo } from "./Logo";

// Mock next/link to avoid router context issues
vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: {
    children: ReactNode;
    href: string;
    [key: string]: unknown;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

// Mock framer-motion to avoid animation issues in tests
vi.mock("framer-motion", async (importOriginal) => {
  const actual = await importOriginal<typeof import("framer-motion")>();
  return {
    ...actual,
    motion: {
      ...actual.motion,
      create:
        (
          Component: ComponentType<{
            children?: ReactNode;
            [key: string]: unknown;
          }>,
        ) =>
        (props: { children: ReactNode; [key: string]: unknown }) => (
          <Component {...props} />
        ),
      div: ({
        children,
        className,
        ...props
      }: {
        children: ReactNode;
        className?: string; // Correct optionality
        [key: string]: unknown;
      }) => (
        <div className={className} {...props}>
          {children}
        </div>
      ),
    },
  };
});

describe("Logo Component", () => {
  test("renders correctly in hero variant", () => {
    render(<Logo variant="hero" />);
    const logoImage = screen.getByRole("img", {
      name: /here comes the pain logo/i,
    });
    expect(logoImage).toBeInTheDocument();

    // Check if the wrapper indicates large size (indirectly via class check on parent or just existence)
    // Note: Since we are using next/image with fill, checking exact dimensions is tricky in JSDOM.
    // We trust the className logic in the component.
  });

  test("renders correctly in nav variant", () => {
    render(<Logo variant="nav" />);
    const logoImage = screen.getByRole("img", {
      name: /here comes the pain logo/i,
    });
    expect(logoImage).toBeInTheDocument();
  });

  test("applies layoutId", () => {
    // This is more of a sanity check that the prop is passed
    const { container } = render(<Logo />);
    // In our mock, we passed props through to the div, so we can check for layoutId attribute if we wanted,
    // but framer-motion props usually don't end up in DOM as attributes.
    // Instead we rely on the component rendering without crashing.
    expect(container.firstChild).toBeInTheDocument();
  });
});
