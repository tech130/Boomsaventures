import { SEOHead } from "@/components/SEOHead";
import BoomsaFooter from "@/components/Boomsafooter";
import BrandsOrbitSection from "@/components/Brandorbitsection";
import Footer from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import LandingPage from "@/components/Landingpage";
import { LogoBar } from "@/components/LogoBar";
import ParallaxCampaigns from "@/components/Parallaxcampaigns";
import { ServicesSection } from "@/components/Servicessection";
import StickyScrollCards from "@/components/Stickyscrollcards";
import { TextSection } from "@/components/Textsection";
import { TwoForcesSection } from "@/components/Twoforcesection";
import PlaceholderPage from "./Placeholder";
import HeroSection1 from "@/components/Herosection1";
import GalaxyHeroSection from "@/components/Galaxyherosection";
import ContactSection from "@/components/Contactsection";
import CampaignSection from "@/components/CampaignSection";
import CampaignCarousel from "@/components/CampaignCarousel";

export default function Index() {
  return (
<>
      <SEOHead
        title="Boomsaventures – Performance Marketing & Growth Agency"
        description="Boomsaventures is a performance marketing agency specialising in paid ads, organic growth, SEO, influencer marketing and brand strategy."
        canonical="https://boomsaventures.com/"
        keywords="performance marketing, paid ads, organic growth, SEO agency, influencer marketing"
      />
          <div className="w-full bg-[#131313]">
      <HeroSection />
      <LogoBar />
      <TextSection/>
      <ServicesSection/>
      <TwoForcesSection/>
      <StickyScrollCards/>
      {/* <ParallaxCampaigns/> */}
      <CampaignCarousel/>
      <HeroSection1/>
      <ContactSection/>
      <LandingPage/>
      {/* <BrandsOrbitSection/> */}
      {/* <PlaceholderPage/> */}
      {/* <GalaxyHeroSection/> */}
      <BoomsaFooter/>
      
    </div>
    </>
  );
}
