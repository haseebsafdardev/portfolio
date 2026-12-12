import { defaultContent } from "@/data/portfolio";
import portrait from "@/assets/haseeb-portrait.webp";

export function usePortfolio() {
  return {
    ...defaultContent,
    profile: {
      ...defaultContent.profile,
      photoUrl: defaultContent.profile.photoUrl || portrait,
      resumeUrl: defaultContent.profile.resumeUrl || RESUME_URL,
    },
  };
}

/** Bundled CV served from the site itself, so the download works anywhere the site runs. */
export const RESUME_URL = "/downloads/Muhammad_Haseeb_Safdar_Resume.pdf";
export const RESUME_FILENAME = "Muhammad_Haseeb_Safdar_Resume.pdf";
