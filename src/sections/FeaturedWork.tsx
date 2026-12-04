
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { workProjects } from "../data/WorkData";
import VideoCard from "../components/common/VideoCard";

const FeaturedWork = () => {
  const featuredProjects = workProjects.slice(0, 4);

  return (
    <section className="featured-work section-padding">

      <div className="featured-work__heading">

        <div>
          <span className="section-eyebrow">
            SELECTED PROJECTS
          </span>

          <h2>
            A Look at
            <br />
            <span>Our Work.</span>
          </h2>

          <p>
            Videos, campaigns and digital projects
            we've brought to life.
          </p>
        </div>

        <Link
          to="/work"
          className="featured-work__view-all"
        >
          View All Projects
          <ArrowRight size={18} />
        </Link>

      </div>

      <div className="featured-work__grid">
        {featuredProjects.map((project) => (
          <VideoCard
            key={project.id}
            project={project}
          />
        ))}
      </div>

    </section>
  );
};

export default FeaturedWork;
