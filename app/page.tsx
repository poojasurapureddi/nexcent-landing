import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Clients from "@/components/sections/Clients";
import Community from "@/components/sections/Community";
import FeatureSplit from "@/components/sections/FeatureSplit";
import Stats from "@/components/sections/Stats";
import Testimonial from "@/components/sections/Testimonial";
import Blog from "@/components/sections/Blog";

import pixelgradeFeature from "@/data/feature-pixelgrade.json";
import footerFeature from "@/data/feature-footer.json";
import type { SplitFeatureContent } from "@/lib/types";

// Server component: the page is purely a composition of section
// components, each of which is fed structured content from /data.
// No copy is hardcoded here.
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Clients />
        <Community />
        <FeatureSplit content={pixelgradeFeature as SplitFeatureContent} />
        <Stats />
        <FeatureSplit content={footerFeature as SplitFeatureContent} />
        <Testimonial />
        <Blog />
      </main>
      <Footer />
    </>
  );
}
