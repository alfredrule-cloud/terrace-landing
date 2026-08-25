import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import CourseShowcase from "@/components/home/CourseShowcase";
import StatsStrip from "@/components/home/StatsStrip";
import MembershipTeaser from "@/components/home/MembershipTeaser";
import Gallery from "@/components/home/Gallery";
import Testimonials from "@/components/home/Testimonials";
import CtaBanner from "@/components/home/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <CourseShowcase />
      <StatsStrip />
      <MembershipTeaser />
      <Gallery />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
