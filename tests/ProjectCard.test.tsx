import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProjectCard from "@/components/ui/ProjectCard";
import type { Project } from "@/lib/types";

vi.mock("framer-motion");

const baseProject: Project = {
  id: "test-1",
  slug: "test-project",
  title: "Test Project",
  role: "Lead Engineer",
  shortDescription: "A short description of the test project.",
  fullDescription: "Full description.",
  problem: "The problem statement.",
  solution: "The solution statement.",
  architecture: "A -> B -> C",
  impact: ["Impact one", "Impact two"],
  techStack: ["Python", "SQL", "dbt"],
  tags: ["Data Engineering"],
  status: "live",
  featured: false,
  hasCaseStudy: false,
  year: 2024,
};

beforeEach(() => cleanup());

describe("ProjectCard", () => {
  it("renders core project fields", () => {
    render(<ProjectCard project={baseProject} />);
    expect(screen.getByText("Test Project")).toBeInTheDocument();
    expect(screen.getByText("Lead Engineer")).toBeInTheDocument();
    expect(
      screen.getByText("A short description of the test project.")
    ).toBeInTheDocument();
  });

  it("renders the GitHub link only when githubUrl is set", () => {
    const { rerender } = render(<ProjectCard project={baseProject} />);
    expect(screen.queryByLabelText("View source code")).toBeNull();

    rerender(
      <ProjectCard
        project={{ ...baseProject, githubUrl: "https://github.com/x/y" }}
      />
    );
    const link = screen.getByLabelText("View source code");
    expect(link).toHaveAttribute("href", "https://github.com/x/y");
  });

  it("collapses details by default and expands on click", async () => {
    const user = userEvent.setup();
    render(<ProjectCard project={baseProject} />);

    const toggle = screen.getByRole("button", { name: /view architecture/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText("The problem statement.")).toBeNull();

    await user.click(toggle);

    expect(
      screen.getByRole("button", { name: /hide details/i })
    ).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("The problem statement.")).toBeInTheDocument();
    expect(screen.getByText("The solution statement.")).toBeInTheDocument();
  });

  it("shows the case-study link only when hasCaseStudy is true", async () => {
    const user = userEvent.setup();
    render(
      <ProjectCard project={{ ...baseProject, hasCaseStudy: true }} />
    );
    await user.click(screen.getByRole("button", { name: /view architecture/i }));

    const link = screen.getByRole("link", { name: /read full case study/i });
    expect(link).toHaveAttribute("href", "/projects/test-project");
  });

  it("does not show the case-study link when hasCaseStudy is false", async () => {
    const user = userEvent.setup();
    render(<ProjectCard project={baseProject} />);
    await user.click(screen.getByRole("button", { name: /view architecture/i }));

    expect(screen.queryByRole("link", { name: /read full case study/i })).toBeNull();
  });

  it("caps the visible tech stack at six and shows an overflow count", () => {
    render(
      <ProjectCard
        project={{
          ...baseProject,
          techStack: ["a", "b", "c", "d", "e", "f", "g", "h"],
        }}
      />
    );
    expect(screen.getByText("+2")).toBeInTheDocument();
  });
});
