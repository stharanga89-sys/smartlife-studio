import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Modal } from "./Modal";

describe("Modal Component", () => {
  it("does not render when isOpen is false", () => {
    const handleClose = vi.fn();
    render(
      <Modal isOpen={false} onClose={handleClose}>
        <div data-testid="modal-content">Modal Content</div>
      </Modal>
    );

    expect(screen.queryByTestId("modal-content")).not.toBeInTheDocument();
  });

  it("renders when isOpen is true", () => {
    const handleClose = vi.fn();
    render(
      <Modal isOpen={true} onClose={handleClose}>
        <div data-testid="modal-content">Modal Content</div>
      </Modal>
    );

    expect(screen.getByTestId("modal-content")).toBeInTheDocument();
  });

  it("calls onClose when the close button is clicked", () => {
    const handleClose = vi.fn();
    render(
      <Modal isOpen={true} onClose={handleClose}>
        <div data-testid="modal-content">Modal Content</div>
      </Modal>
    );

    const closeButton = screen.getByRole("button", { name: /close/i });
    fireEvent.click(closeButton);

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("applies custom className correctly", () => {
    const handleClose = vi.fn();
    render(
      <Modal isOpen={true} onClose={handleClose} className="custom-test-class" data-testid="modal-container">
        <div>Content</div>
      </Modal>
    );

    expect(screen.getByTestId("modal-container")).toHaveClass("custom-test-class");
  });
});
