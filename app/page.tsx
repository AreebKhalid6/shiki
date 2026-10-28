import Hero from "@/components/Hero";
import ExperienceSection from "@/components/ExperienceSection";
import SpacesSection from "@/components/SpacesSection";
import GallerySection from "@/components/GallerySection";
import ChefSection from "@/components/ChefSection";
import ReservationSection from "@/components/ReservationSection";
import GiftCardSection from "@/components/GiftCardSection";
import Footer from "@/components/Footer";
import { getSiteContent } from "@/lib/cms/content";

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await getSiteContent();

  return (
    <main className="flex-1 bg-bg-main">
      <Hero
        content={content.hero}
        branding={content.branding}
        navLinks={content.navLinks}
      />
      <ExperienceSection content={content.experience} />
      <SpacesSection content={content.spaces} />
      <GallerySection content={content.gallery} />
      <ChefSection content={content.chef} />
      <ReservationSection />
      <GiftCardSection
        giftCards={content.giftCards}
        restaurant={content.restaurant}
      />
      <Footer
        restaurant={content.restaurant}
        logoDark={content.branding.logoDark}
      />
    </main>
  );
}
