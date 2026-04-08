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
import WhyBoomsa from "@/components/Whyboomsa";
import PaidAdsServicesPage from "./PaidAdsServices";
import PaidAdsServices from "@/components/Paidadsservices";
import OrganicAdsServices from "@/components/Organicadsservices";
import TestimonialsSection from "@/components/Testimonialssection";
import CTAsection from "@/components/CTAsection1";
import WhyBoomsaSection from "@/components/Whyboomsasection";
import { Navbar } from "@/components/Navbar";
import HeroBanner from "@/components/Herobanner";



export default function Index() {
  return (
<>
      <SEOHead
        title="Services – Boomsaventures | Paid Ads, SEO & Organic Growth"
        description="Explore Boomsaventures full range of marketing services including paid ads, organic growth, SEO, influencer marketing and creative campaigns."
        canonical="https://boomsaventures.com/services"
        keywords="marketing services, paid ads agency, organic growth, SEO services, influencer marketing"
      />
          <div className="w-full bg-[#131313]">
      <Navbar />
      <HeroBanner/>
      <LogoBar />
      <WhyBoomsaSection/>
      <PaidAdsServices/>
      <OrganicAdsServices/>
      <TestimonialsSection/>
      <ContactSection/>
      <CTAsection/>
      <BoomsaFooter />
    </div>
    </>
  );
}
