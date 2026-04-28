import * as React from "react"
import { describe, it, expect, vi } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import { Button } from "./Button"

describe("Button component", () => {
  it("renders a button correctly", () => {
    render(<Button>Click me</Button>)
    const button = screen.getByRole("button", { name: "Click me" })
    expect(button).toBeInTheDocument()
    expect(button).toHaveClass("inline-flex items-center justify-center font-medium")
  })

  it("applies the primary variant by default", () => {
    render(<Button>Primary</Button>)
    const button = screen.getByRole("button", { name: "Primary" })
    expect(button).toHaveClass("bg-black text-white hover:bg-carbon-gray")
  })

  it("applies the secondary variant correctly", () => {
    render(<Button variant="secondary">Secondary</Button>)
    const button = screen.getByRole("button", { name: "Secondary" })
    expect(button).toHaveClass("bg-carbon-gray text-white hover:bg-black")
  })

  it("applies the outline variant correctly", () => {
    render(<Button variant="outline">Outline</Button>)
    const button = screen.getByRole("button", { name: "Outline" })
    expect(button).toHaveClass("border-2 border-black bg-transparent hover:bg-black hover:text-white")
  })

  it("applies the ghost variant correctly", () => {
    render(<Button variant="ghost">Ghost</Button>)
    const button = screen.getByRole("button", { name: "Ghost" })
    expect(button).toHaveClass("hover:bg-carbon-gray hover:text-white")
  })

  it("applies the md size by default", () => {
    render(<Button>Size md</Button>)
    const button = screen.getByRole("button", { name: "Size md" })
    expect(button).toHaveClass("h-10 px-4 py-2")
  })

  it("applies the sm size correctly", () => {
    render(<Button size="sm">Size sm</Button>)
    const button = screen.getByRole("button", { name: "Size sm" })
    expect(button).toHaveClass("h-8 px-3 text-sm")
  })

  it("applies the lg size correctly", () => {
    render(<Button size="lg">Size lg</Button>)
    const button = screen.getByRole("button", { name: "Size lg" })
    expect(button).toHaveClass("h-12 px-8 text-lg")
  })

  it("handles additional className prop", () => {
    render(<Button className="custom-class">Custom Class</Button>)
    const button = screen.getByRole("button", { name: "Custom Class" })
    expect(button).toHaveClass("custom-class")
  })

  it("calls onClick handler when clicked", () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Click me</Button>)
    const button = screen.getByRole("button", { name: "Click me" })

    fireEvent.click(button)
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it("is disabled when disabled prop is true", () => {
    const handleClick = vi.fn()
    render(<Button disabled onClick={handleClick}>Disabled</Button>)
    const button = screen.getByRole("button", { name: "Disabled" })

    expect(button).toBeDisabled()
    expect(button).toHaveClass("disabled:pointer-events-none disabled:opacity-50")

    fireEvent.click(button)
    expect(handleClick).not.toHaveBeenCalled()
  })

  it("forwards the ref correctly", () => {
    const ref = React.createRef<HTMLButtonElement>()
    render(<Button ref={ref}>With Ref</Button>)

    expect(ref.current).toBeInstanceOf(HTMLButtonElement)
    expect(ref.current?.tagName).toBe("BUTTON")
  })
})
