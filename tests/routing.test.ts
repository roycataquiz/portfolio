import { describe, it, expect } from "vitest";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import {
  generateStaticParams,
  generateMetadata,
} from "@/app/projects/[slug]/page";
import { projects, siteConfig } from "@/lib/data";

const caseStudySlugs = projects
  .filter((p) => p.hasCaseStudy)
  .map((p) => p.slug);

describe("sitemap()", () => {
  const entries = sitemap();

  it("lists the site root first with top priority", () => {
    expect(entries[0].url).toBe(siteConfig.siteUrl);
    expect(entries[0].priority).toBe(1);
  });

  it("includes one entry per case-study project", () => {
    const urls = entries.map((e) => e.url);
    for (const slug of caseStudySlugs) {
      expect(urls).toContain(`${siteConfig.siteUrl}/projects/${slug}`);
    }
    // root + one per case study
    expect(entries).toHaveLength(1 + caseStudySlugs.length);
  });

  it("does not list non-case-study projects", () => {
    const nonCaseStudy = projects.filter((p) => !p.hasCaseStudy);
    const urls = entries.map((e) => e.url);
    for (const p of nonCaseStudy) {
      expect(urls).not.toContain(`${siteConfig.siteUrl}/projects/${p.slug}`);
    }
  });
});

describe("robots()", () => {
  it("allows all agents and points at the sitemap", () => {
    const result = robots();
    expect(result.rules).toEqual({ userAgent: "*", allow: "/" });
    expect(result.sitemap).toBe(`${siteConfig.siteUrl}/sitemap.xml`);
  });
});

describe("generateStaticParams()", () => {
  it("generates params only for case-study projects", async () => {
    const params = await generateStaticParams();
    expect(params.map((p) => p.slug).sort()).toEqual(
      [...caseStudySlugs].sort()
    );
  });

  it("matches the URLs advertised in the sitemap (no build-time 404s)", async () => {
    const params = await generateStaticParams();
    const generated = new Set(params.map((p) => p.slug));
    const sitemapSlugs = sitemap()
      .map((e) => e.url)
      .filter((u) => u.includes("/projects/"))
      .map((u) => u.split("/projects/")[1]);
    for (const slug of sitemapSlugs) {
      expect(generated.has(slug)).toBe(true);
    }
  });
});

describe("generateMetadata()", () => {
  it("returns title and description for a known project", async () => {
    const project = projects.find((p) => p.hasCaseStudy)!;
    const meta = await generateMetadata({ params: { slug: project.slug } });
    expect(meta.title).toBe(project.title);
    expect(meta.description).toBe(project.shortDescription);
    expect(meta.openGraph?.url).toBe(
      `${siteConfig.siteUrl}/projects/${project.slug}`
    );
  });

  it("returns an empty object for an unknown slug", async () => {
    const meta = await generateMetadata({ params: { slug: "does-not-exist" } });
    expect(meta).toEqual({});
  });
});
