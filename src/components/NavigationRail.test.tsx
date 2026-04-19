import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import { describe, it, expect } from "vitest"
import { NavigationRail } from "./NavigationRail"

describe("NavigationRail", () => {
  it("renders the brand name", () => {
    render(
      <MemoryRouter>
        <NavigationRail />
      </MemoryRouter>
    )
    expect(screen.getByText("SmartLife")).toBeInTheDocument()
  })

  it("renders all expected navigation items", () => {
    render(
      <MemoryRouter>
        <NavigationRail />
      </MemoryRouter>
    )

    const expectedItems = [
      { name: "Dashboard", href: "/" },
      { name: "Events", href: "/events" },
      { name: "Guests", href: "/guests" },
      { name: "Credentials", href: "/credentials" },
      { name: "Automations", href: "/automations" },
      { name: "Settings", href: "/settings" },
    ]

    for (const item of expectedItems) {
      const link = screen.getByRole("link", { name: item.name })
      expect(link).toBeInTheDocument()
      expect(link).toHaveAttribute("href", item.href)
    }
  })

  it("applies active styles to the current route", () => {
    render(
      <MemoryRouter initialEntries={["/events"]}>
        <NavigationRail />
      </MemoryRouter>
    )

    const eventsLink = screen.getByRole("link", { name: "Events" })
    const dashboardLink = screen.getByRole("link", { name: "Dashboard" })

    // Events should have active classes (bg-black text-white)
    expect(eventsLink).toHaveClass("bg-black")
    expect(eventsLink).toHaveClass("text-white")

    // Dashboard should have inactive class (text-black)
    expect(dashboardLink).toHaveClass("text-black")
    expect(dashboardLink).not.toHaveClass("bg-black")
  })
})
