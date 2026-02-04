import { Hero } from "@/components/Hero";
import { Carousel } from "@/components/Carousel";
import { Features } from "@/components/Features";
import { CoursesAboutSection } from "@/components/CoursesAboutSection";
import { CTASection } from "@/components/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Carousel />
      <Features />
      <CoursesAboutSection />
      <CTASection />
    </>
  );
}

