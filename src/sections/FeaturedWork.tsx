import { ArrowUpRight } from "lucide-react";
import SectionLabel from "../components/common/SectionLabel";
import { workProjects } from "../data/WorkData";

const FeaturedWork = () => {
  return (
    <section className="featured-work section-padding">
      <div className="featured-work__intro">
        <SectionLabel>SELECTED PROJECTS</SectionLabel>

        <h2>
          A Look at
          <br />
          <span>Our Work.</span>
        </h2>

        <p>
          Videos, campaigns and digital
          projects we've worked on.
        </p>

        <a href="/work" className="text-link">
          View All Projects
          <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="featured-work__grid">
        {workProjects.map((project) => (
          <article
            className="project-card"
            key={project.id}
          >
            <img
              src={project.image}
              alt={project.title}
            />

            <div className="project-card__info">
              <h3>{project.title}</h3>
              <p>{project.category}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default FeaturedWork;