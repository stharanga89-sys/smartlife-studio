import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import { Button } from "./Button"
import * as React from "react"

describe("Button", () => {
  it("renders a button with default primary variant and md size", () => {
    render(<Button>Click me</Button>)
    const button = screen.getByRole("button", { name: /click me/i })
    expect(button).toBeInTheDocument()
    expect(button).toHaveClass("bg-black", "text-white", "hover:bg-carbon-gray", "h-10", "px-4", "py-2")
  })

  it("applies secondary variant classes", () => {
    render(<Button variant="secondary">Secondary</Button>)
    const button = screen.getByRole("button", { name: /secondary/i })
    expect(button).toHaveClass("bg-carbon-gray", "text-white", "hover:bg-black")
  })

  it("applies outline variant classes", () => {
    render(<Button variant="outline">Outline</Button>)
    const button = screen.getByRole("button", { name: /outline/i })
    expect(button).toHaveClass("border-2", "border-black", "bg-transparent", "hover:bg-black", "hover:text-white")
  })

  it("applies ghost variant classes", () => {
    render(<Button variant="ghost">Ghost</Button>)
    const button = screen.getByRole("button", { name: /ghost/i })
    expect(button).toHaveClass("hover:bg-carbon-gray", "hover:text-white")
  })

  it("applies sm size classes", () => {
    render(<Button size="sm">Small</Button>)
    const button = screen.getByRole("button", { name: /small/i })
    expect(button).toHaveClass("h-8", "px-3", "text-sm")
  })

  it("applies lg size classes", () => {
    render(<Button size="lg">Large</Button>)
    const button = screen.getByRole("button", { name: /large/i })
    expect(button).toHaveClass("h-12", "px-8", "text-lg")
  })

  it("applies custom className", () => {
    render(<Button className="custom-class">Custom</Button>)
    const button = screen.getByRole("button", { name: /custom/i })
    expect(button).toHaveClass("custom-class")
  })

  it("forwards ref", () => {
    const ref = React.createRef<HTMLButtonElement>()
    render(<Button ref={ref}>Ref Button</Button>)
    expect(ref.current).toBeInstanceOf(HTMLButtonElement)
  })

  it("passes standard HTML button attributes", () => {
    render(<Button disabled aria-label="custom-label">Disabled</Button>)
    const button = screen.getByRole("button", { name: /custom-label/i })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute("aria-label", "custom-label")
  })
})
