import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ChallengeSection from "@/components/ChallengeSection";
import WhyRealEstateSection from "@/components/WhyRealEstateSection";
import WhatWeHandleSection from "@/components/WhatWeHandleSection";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import WhyKillstoneSection from "@/components/WhyKillstoneSection";
import QualitySection from "@/components/QualitySection";
import VisionSection from "@/components/VisionSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Killstone Agency | Real Estate Video Production & Project Management</title>
        <meta
          name="description"
          content="Killstone Agency manages real estate video projects from start to finish. Professional walkthrough videos, drone videography, and construction progress documentation for developers across India."
        />
        <meta
          name="keywords"
          content="real estate video production, property walkthrough, drone videography, construction progress video, real estate marketing, video project management, India"
        />
        <link rel="canonical" href="https://killstoneagency.com" />
        <meta property="og:title" content="Killstone Agency | Real Estate Video Production" />
        <meta
          property="og:description"
          content="We manage real estate video projects from start to finish. Professional video production for developers across India."
        />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Killstone Agency",
            description:
              "Real Estate Video Production & Project Management Company",
            url: "https://killstoneagency.com",
            telephone: "+917019312213",
            address: {
              "@type": "PostalAddress",
              addressCountry: "IN",
            },
            sameAs: [],
          })}
        </script>
      </Helmet>

      <main>
        <Header />
        <HeroSection />
        <ChallengeSection />
        <WhyRealEstateSection />
        <WhatWeHandleSection />
        <ServicesSection />
        <ProcessSection />
        <WhyKillstoneSection />
        <QualitySection />
        <VisionSection />
        <ContactSection />
        <Footer />
        <FloatingWhatsApp />
      </main>
    </>
  );
};

export default Index;
