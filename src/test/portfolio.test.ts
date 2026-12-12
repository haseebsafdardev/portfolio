import { describe, expect, it } from "vitest";
import { defaultContent, filterProjects } from "@/data/portfolio";
import { usePortfolio, RESUME_URL } from "@/hooks/use-portfolio";
import { readStoredTheme, storeTheme, THEME_STORAGE_KEY } from "@/lib/theme";
import { angleDiff, nextPrayerIndex, qiblaBearing } from "@/lib/qibla";

const projects = defaultContent.projects;

describe("project filtering", () => {
  it("filters by category", () => {
    const web = filterProjects(projects, { category: "Web", tag: null, query: "" });
    expect(web.map((p) => p.slug)).toEqual(["online-quran-tutor", "ecommerce-platform"]);
  });

  it("filters by technology tag", () => {
    const kotlin = filterProjects(projects, { category: "All", tag: "Room", query: "" });
    expect(kotlin.map((p) => p.slug)).toEqual(["al-quran"]);
  });

  it("combines category, tag and search", () => {
    expect(filterProjects(projects, { category: "Mobile", tag: "React.js", query: "" })).toHaveLength(0);
    expect(filterProjects(projects, { category: "All", tag: null, query: "webrtc" }).map((p) => p.slug)).toEqual(["online-quran-tutor"]);
  });
});

describe("theme preference", () => {
  it("restores the saved theme from storage", () => {
    const store = new Map<string, string>();
    const storage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) };
    storeTheme(storage, "vibrant");
    expect(store.get(THEME_STORAGE_KEY)).toBe("vibrant");
    expect(readStoredTheme(storage)).toBe("vibrant");
  });

  it("falls back to modern dark for unknown values", () => {
    expect(readStoredTheme({ getItem: () => "neon-pink" })).toBe("midnight");
  });
});

describe("code-managed content", () => {
  it("includes the DigiSkills Cloud Computing credential from 2026", () => {
    expect(defaultContent.certifications.find((c) => c.name === "Cloud Computing")).toMatchObject({ issuer: "DigiSkills", year: "2026" });
  });
  it("reads portfolio content from the code defaults", () => {
    const content = usePortfolio();
    expect(content.profile.email).toBe("haseebsafdardev@gmail.com");
    expect(content.profile.title).toBe(defaultContent.profile.title);
    expect(content.projects).toBe(defaultContent.projects);
    expect(content.services).toBe(defaultContent.services);
    expect(content.profile.resumeUrl).toBe(RESUME_URL);
  });
});

describe("Al Quran demo", () => {
  it("points the Qibla from Khushab toward Makkah (west-south-west)", () => {
    const b = qiblaBearing(32.2955, 72.3489);
    expect(b).toBeGreaterThan(255);
    expect(b).toBeLessThan(262);
  });

  it("treats headings across north as close", () => {
    expect(angleDiff(358, 3)).toBe(5);
  });

  it("picks the next prayer and wraps to Fajr after Isha", () => {
    const times = [312, 718, 892, 1037, 1120];
    expect(nextPrayerIndex(times, 800)).toBe(2);
    expect(nextPrayerIndex(times, 1200)).toBe(0);
  });
});

import { contactSchema } from "@/lib/contact-schema";
describe("contact form rules", () => {
  const ok = { name: "Jane", email: "jane@example.com", message: "Hello there, nice work!" };
  it("accepts a valid message", () => expect(contactSchema.safeParse(ok).success).toBe(true));
  it("rejects messages under 10 characters", () => expect(contactSchema.safeParse({ ...ok, message: "hi" }).success).toBe(false));
  it("rejects a filled hidden spam field", () => expect(contactSchema.safeParse({ ...ok, website: "spam.com" }).success).toBe(false));
});
