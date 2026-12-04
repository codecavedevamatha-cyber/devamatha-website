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
  it("toggles Faculty Login and Student Login links from the header Log In button", () => {
    renderHeader();

    const loginButtons = screen.getAllByRole("button", { name: /log in/i });
    expect(loginButtons.length).toBeGreaterThanOrEqual(2);

    fireEvent.click(loginButtons[0]);

    const facultyLink = screen.getByRole("menuitem", {
      name: /faculty login/i,
    });
    const studentLink = screen.getByRole("menuitem", {
      name: /student login/i,
    });

    expect(facultyLink).toHaveAttribute(
      "href",
      "https://devamathacollege.relents.in"
    );
    expect(facultyLink).toHaveAttribute("target", "_blank");
    expect(facultyLink).toHaveAttribute("rel", "noopener noreferrer");

    expect(studentLink).toHaveAttribute(
      "href",
      "https://devamathacollege.relents.in/student"
    );
    expect(studentLink).toHaveAttribute("target", "_blank");
    expect(studentLink).toHaveAttribute("rel", "noopener noreferrer");

    fireEvent.keyDown(document, { key: "Escape" });
    expect(loginButtons[0]).toHaveAttribute("aria-expanded", "false");
  });

  it("shows Faculty Login and Student Login inside the mobile menu drawer", () => {
    renderHeader();

    fireEvent.click(screen.getByRole("button", { name: /open menu/i }));
    fireEvent.click(
      screen.getByRole("button", { name: /toggle log in submenu/i })
    );

    const facultyLink = screen.getByRole("link", { name: /faculty login/i });
    const studentLink = screen.getByRole("link", { name: /student login/i });

    expect(facultyLink).toHaveAttribute(
      "href",
      "https://devamathacollege.relents.in"
    );
    expect(studentLink).toHaveAttribute(
      "href",
      "https://devamathacollege.relents.in/student"
    );
  });
});
