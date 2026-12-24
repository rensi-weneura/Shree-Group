import HeroSection from "@/components/Home/HeroSection";
import AboutUs from "@/components/Home/AboutUs";
import DiscoverProperties from "@/components/Home/DiscoverProperties";
import ProjectsSlider from "@/components/Home/ProjectsSlider";
import DesignProcess from "@/components/Home/DesignProcess";
import WhyChooseUs from "@/components/Home/WhyChooseUs";

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <AboutUs />
      <DiscoverProperties />
      <ProjectsSlider />
      <DesignProcess />
      <WhyChooseUs />
    </main>
  );
}
