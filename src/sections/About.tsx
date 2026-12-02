import SectionLabel from "../components/common/SectionLabel";
import { ArrowUpRight } from "lucide-react";

const AboutPreview = () => {
  return (
    <section className="about-preview section-padding">
      <div className="about-preview__image">
        <img
          src="/images/about-studio.jpg"
          alt="Edline Productions creative workspace"
        />
      </div>

      <div className="about-preview__content">
        <SectionLabel>ABOUT EDLINE PRODUCTIONS</SectionLabel>

        <h2>
          A Creative Studio
          <br />
          for <span>Modern Brands.</span>
        </h2>

        <p>
          We create compelling videos, impactful content
          and digital experiences — from concept to completion.
        </p>

        <a href="/about" className="text-link">
          Know More About Us
          <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
};

export default AboutPreview;