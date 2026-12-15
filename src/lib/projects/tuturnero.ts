import bookingPage from "@/assets/images/projects/tuturnero/booking-page.webp";
import hero from "@/assets/images/projects/tuturnero/hero.webp";
import landingBusinessTypes from "@/assets/images/projects/tuturnero/landing-business-types.webp";
import landingHero from "@/assets/images/projects/tuturnero/landing-hero.webp";
import landingPricing from "@/assets/images/projects/tuturnero/landing-pricing.webp";
import landingRequests from "@/assets/images/projects/tuturnero/landing-requests.webp";
import landingSchedule from "@/assets/images/projects/tuturnero/landing-schedule.webp";
import landingSteps from "@/assets/images/projects/tuturnero/landing-steps.webp";
import landingWhatsapp from "@/assets/images/projects/tuturnero/landing-whatsapp.webp";

export const tuturneroImages = {
  hero,
  gallery: [
    landingHero,
    landingSteps,
    landingWhatsapp,
    landingSchedule,
    landingRequests,
    landingBusinessTypes,
    landingPricing,
    bookingPage,
  ],
} as const;
