import { describe, it, expect } from "vitest";
import {
  projects,
  experiences,
  certifications,
  achievements,
  skillCategories,
  socialLinks,
  siteConfig,
} from "@/lib/data";
import type { ProjectTag } from "@/lib/types";

const VALID_TAGS: ProjectTag[] = [
  "Data Engineering",
  "Analytics",
  "Full Stack",
  "Automation",
  "AI/ML",
  "Cloud",
  "DevOps",
];

const YYYY_MM = /^\d{4}-(0[1-9]|1[0-2])$/;

function isValidUrl(value: string): boolean {
  try {
    // eslint-disable-next-line no-new
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

describe("projects data integrity", () => {
  it("has unique ids", () => {
    const ids = projects.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has unique slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("uses only known tags", () => {
    for (const project of projects) {
      for (const tag of project.tags) {
        expect(VALID_TAGS).toContain(tag);
      }
    }
  });

  it("has at least one tag per project", () => {
    for (const project of projects) {
      expect(project.tags.length).toBeGreaterThan(0);
    }
  });

  it("has a non-empty tech stack per project", () => {
    for (const project of projects) {
      expect(project.techStack.length).toBeGreaterThan(0);
    }
  });

  it("has well-formed githubUrl / liveUrl when present", () => {
    for (const project of projects) {
      if (project.githubUrl) expect(isValidUrl(project.githubUrl)).toBe(true);
      if (project.liveUrl) expect(isValidUrl(project.liveUrl)).toBe(true);
    }
  });

  it("only sets hasCaseStudy on projects that have a slug", () => {
    for (const project of projects.filter((p) => p.hasCaseStudy)) {
      expect(project.slug.length).toBeGreaterThan(0);
    }
  });
});

describe("experiences data integrity", () => {
  it("has unique ids", () => {
    const ids = experiences.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("uses YYYY-MM start dates and null-or-YYYY-MM end dates", () => {
    for (const exp of experiences) {
      expect(exp.startDate).toMatch(YYYY_MM);
      if (exp.endDate !== null) expect(exp.endDate).toMatch(YYYY_MM);
    }
  });

  it("marks exactly the current role with endDate null", () => {
    for (const exp of experiences) {
      expect(exp.current).toBe(exp.endDate === null);
    }
  });
});

describe("certifications data integrity", () => {
  it("has unique ids and YYYY-MM dates", () => {
    const ids = certifications.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const cert of certifications) {
      expect(cert.date).toMatch(YYYY_MM);
      if (cert.credentialUrl) expect(isValidUrl(cert.credentialUrl)).toBe(true);
    }
  });
});

describe("achievements data integrity", () => {
  it("has unique ids and a known type", () => {
    const ids = achievements.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
    const types = ["scholarship", "award", "recognition", "publication"];
    for (const a of achievements) expect(types).toContain(a.type);
  });
});

describe("skill categories data integrity", () => {
  it("has unique ids and non-empty skill lists", () => {
    const ids = skillCategories.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const cat of skillCategories) {
      expect(cat.skills.length).toBeGreaterThan(0);
    }
  });

  it("uses only known skill levels when a level is set", () => {
    const levels = ["expert", "proficient", "familiar"];
    for (const cat of skillCategories) {
      for (const skill of cat.skills) {
        if (skill.level) expect(levels).toContain(skill.level);
      }
    }
  });
});

describe("siteConfig and social links", () => {
  it("has a valid site URL and email", () => {
    expect(isValidUrl(siteConfig.siteUrl)).toBe(true);
    expect(siteConfig.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  });

  it("has well-formed social links", () => {
    for (const link of socialLinks) {
      expect(isValidUrl(link.url)).toBe(true);
      expect(link.platform.length).toBeGreaterThan(0);
    }
  });
});
