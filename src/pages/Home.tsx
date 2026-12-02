import FeaturedWork from "../sections/FeaturedWork";
import Hero from "../sections/Hero";
import HomeCTA from "../sections/HomeCTA";
import ServicesSection from "../sections/Services";
import AboutPreview from "./About";
import CareersPreview from "./Careers";


const Home = () => {
  return (
    <>
      <Hero />

      <ServicesSection />

      <FeaturedWork />

      <div className="home-info">
        <AboutPreview />
        <CareersPreview />
      </div>

      <HomeCTA />
    </>
  );
};

export default Home;