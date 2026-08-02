import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProjectsSection from "@/components/sections/ProjectsSection";
import { projects } from "@/lib/data";

vi.mock("framer-motion");
vi.mock("react-intersection-observer");

beforeEach(() => cleanup());

describe("ProjectsSection", () => {
  it("renders every project by default", () => {
    render(<ProjectsSection />);
    expect(screen.getAllByRole("article")).toHaveLength(projects.length);
  });

  it("renders a filter tab for each known category", () => {
    render(<ProjectsSection />);
    for (const tag of ["All", "Data Engineering", "Analytics", "Cloud", "DevOps"]) {
      expect(screen.getByRole("button", { name: tag })).toBeInTheDocument();
    }
  });

  it("exposes a filter tab for every tag used by a project", () => {
    render(<ProjectsSection />);
    const usedTags = new Set(projects.flatMap((p) => p.tags));
    for (const tag of usedTags) {
      expect(screen.getByRole("button", { name: tag })).toBeInTheDocument();
    }
  });

  it("filters to DevOps projects when the DevOps tab is selected", async () => {
    const user = userEvent.setup();
    render(<ProjectsSection />);

    const expected = projects.filter((p) => p.tags.includes("DevOps"));
    expect(expected.length).toBeGreaterThan(0);

    await user.click(screen.getByRole("button", { name: "DevOps" }));
    expect(screen.getAllByRole("article")).toHaveLength(expected.length);
  });

  it("filters projects to the selected tag", async () => {
    const user = userEvent.setup();
    render(<ProjectsSection />);

    const expected = projects.filter((p) => p.tags.includes("Analytics"));
    await user.click(screen.getByRole("button", { name: "Analytics" }));

    expect(screen.getAllByRole("article")).toHaveLength(expected.length);
    // A project without the Analytics tag should no longer be rendered.
    const nonAnalytics = projects.find((p) => !p.tags.includes("Analytics"))!;
    expect(screen.queryByText(nonAnalytics.title)).toBeNull();
  });

  it("restores the full list when 'All' is reselected", async () => {
    const user = userEvent.setup();
    render(<ProjectsSection />);

    await user.click(screen.getByRole("button", { name: "Full Stack" }));
    expect(screen.getAllByRole("article").length).toBeLessThan(projects.length);

    await user.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getAllByRole("article")).toHaveLength(projects.length);
  });
});
