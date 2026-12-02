import Button from "../components/common/Button";
import SectionLabel from "../components/common/SectionLabel";

const HomeCTA = () => {
  return (
    <section className="home-cta">
      <div className="home-cta__content">
        <SectionLabel>LET'S WORK TOGETHER</SectionLabel>

        <h2>
          Have a <span>Project</span> in Mind?
        </h2>

        <p>
          Whether it's a video, a campaign or a digital
          idea — we're here to help.
        </p>

        <Button href="/contact">
          Start a Project
        </Button>
      </div>
    </section>
  );
};

export default HomeCTA;