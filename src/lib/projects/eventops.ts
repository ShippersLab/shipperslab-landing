import hero from "@/assets/images/projects/eventops/hero.webp";
import landingCalendar from "@/assets/images/projects/eventops/landing-calendar.webp";
import landingDocuments from "@/assets/images/projects/eventops/landing-documents.webp";
import landingFinance from "@/assets/images/projects/eventops/landing-finance.webp";
import landingHero from "@/assets/images/projects/eventops/landing-hero.webp";
import landingSecurity from "@/assets/images/projects/eventops/landing-security.webp";
import landingStaff from "@/assets/images/projects/eventops/landing-staff.webp";

export const eventopsImages = {
  hero,
  gallery: [
    landingHero,
    landingCalendar,
    landingStaff,
    landingFinance,
    landingDocuments,
    landingSecurity,
  ],
} as const;
