import CarouselHeader from "@/components/Home/hero";
import MakeBestUseOfNdloo from "@/components/Home/useNdloo";
import TestimonialCarousel from "@/components/Home/testimonialCarousel";
import FeaturesNdloo from "@/components/Home/featuresNdloo";
import Footer from "@/components/Home/footer";
import HomeNavbar from "@/components/Home/homeNavbar";
export default function Home() {
  return (
    <div>
      <HomeNavbar />
      <CarouselHeader />
      <MakeBestUseOfNdloo />
      <TestimonialCarousel />
      <FeaturesNdloo />
      <Footer />
    </div>
  );
}
