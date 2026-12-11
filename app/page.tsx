import FegartPreloader from "./components/fegart-preloader";
import HomeHero from "@/components/home-hero";
import SelectedArtworks from "@/components/selected-artworks";
import ArtistAbout from "@/components/artist-about";
import FeaturedArtworks from "@/components/featured-artworks";
import CategoryBrowser from "@/components/category-browser";
import HowWeWork from "@/components/how-we-work";
import ClosingVideoCta from "@/components/closing-video-cta";
import CommissionSection from "@/components/commission-section";
import ClosingCta from "@/components/closing-cta";

export default function Home() {
  return (
    <>
      <FegartPreloader />
      <main aria-label="FEGART Studio">
        <HomeHero />
        <SelectedArtworks />
        <ArtistAbout />
        <FeaturedArtworks />
        <CategoryBrowser />
        <HowWeWork />
        <ClosingVideoCta />
        <CommissionSection />
        <ClosingCta />
      </main>
    </>
  );
}
