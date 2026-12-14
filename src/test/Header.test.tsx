import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Header from "@/components/Header";

const renderHeader = () =>
  render(
    <MemoryRouter>
      <Header />
    </MemoryRouter>
  );

describe("Header Login dropdown", () => {
  it("toggles all login links from the header Login button", () => {
    renderHeader();

    const loginButtons = screen.getAllByRole("button", { name: /^login$/i });
    expect(loginButtons.length).toBeGreaterThanOrEqual(2);

    fireEvent.click(loginButtons[0]);

    const expectedLinks = [
      {
        name: /^faculty login$/i,
        href: "https://devamathacollege.relents.in",
      },
      {
        name: /^student login$/i,
        href: "https://devamathacollege.relents.in/student",
      },
      {
        name: /^k-reap college login$/i,
        href: "https://kannurops.kreap.co.in/?#/kannur",
      },
      {
        name: /^k-reap student login$/i,
        href: "https://kannurops.kreap.co.in/studentLogin/?#/kannur/studentLogin",
      },
    ];

    for (const expected of expectedLinks) {
      const link = screen.getByRole("menuitem", { name: expected.name });
      expect(link).toHaveAttribute("href", expected.href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }

    fireEvent.keyDown(document, { key: "Escape" });
    expect(loginButtons[0]).toHaveAttribute("aria-expanded", "false");
  });

  it("shows all login links inside the mobile menu drawer", () => {
    renderHeader();

    fireEvent.click(screen.getByRole("button", { name: /open menu/i }));
    fireEvent.click(
      screen.getByRole("button", { name: /toggle login submenu/i })
    );

    expect(
      screen.getByRole("link", { name: /^faculty login$/i })
    ).toHaveAttribute("href", "https://devamathacollege.relents.in");
    expect(
      screen.getByRole("link", { name: /^student login$/i })
    ).toHaveAttribute("href", "https://devamathacollege.relents.in/student");
    expect(
      screen.getByRole("link", { name: /^k-reap college login$/i })
    ).toHaveAttribute("href", "https://kannurops.kreap.co.in/?#/kannur");
    expect(
      screen.getByRole("link", { name: /^k-reap student login$/i })
    ).toHaveAttribute(
      "href",
      "https://kannurops.kreap.co.in/studentLogin/?#/kannur/studentLogin"
    );
  });
});
