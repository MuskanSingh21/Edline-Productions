
import Button from "../components/common/Button";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__image" />

      <div className="hero__content">
        <p className="hero__eyebrow">
          WE CREATE <span>•</span> WE EDIT <span>•</span>
          WE TELL STORIES
        </p>

        <h1>
          We Make Videos
          <br />
          People <span>Remember.</span>
        </h1>

        <p className="hero__description">
          From cinematic shoots to scroll-stopping edits,
          we turn ideas into powerful visual stories —
          across video, social and digital.
        </p>

        <div className="hero__actions">
          <Button href="/work">
            Explore Our Work
          </Button>

          <a href="/contact" className="hero__secondary">
            <span className="hero__play">↗</span>
            Let's Work Together
          </a>
        </div>
      </div>

      <div className="hero__scroll">
        <span className="hero__scroll-icon">↓</span>
        <span>Scroll Down</span>
      </div>
    </section>
  );
};

export default Hero;
