import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import Reveal, { StaggerReveal } from "@/components/ui/Reveal";

vi.mock("framer-motion");
vi.mock("react-intersection-observer");

beforeEach(() => cleanup());

describe("Reveal", () => {
  it("renders its children", () => {
    render(
      <Reveal>
        <p>revealed content</p>
      </Reveal>
    );
    expect(screen.getByText("revealed content")).toBeInTheDocument();
  });

  it("accepts a direction without error and still renders children", () => {
    render(
      <Reveal direction="left">
        <span>left content</span>
      </Reveal>
    );
    expect(screen.getByText("left content")).toBeInTheDocument();
  });
});

describe("StaggerReveal", () => {
  it("renders each child", () => {
    render(
      <StaggerReveal>
        <li>one</li>
        <li>two</li>
        <li>three</li>
      </StaggerReveal>
    );
    expect(screen.getByText("one")).toBeInTheDocument();
    expect(screen.getByText("two")).toBeInTheDocument();
    expect(screen.getByText("three")).toBeInTheDocument();
  });
});
