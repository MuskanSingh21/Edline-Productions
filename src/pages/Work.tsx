//@ts-nocheck
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { workProjects } from "../data/WorkData";
import SectionLabel from "../components/common/SectionLabel";

const categories = [
  "All",
  "Advertising",
  "Podcast",
  "Social Media",
  "Production",
];

const Work = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? workProjects
      : workProjects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section className="work-page section-padding">

      {/* Page Heading */}
      <div className="work-page__header">
        <SectionLabel>OUR CREATIVE PORTFOLIO</SectionLabel>

        <h1>
          Work That Speaks.
          <br />
          <span>Stories That Stay.</span>
        </h1>

        <p>
          A collection of videos, campaigns and creative
          projects made to connect brands with people.
        </p>
      </div>

      {/* Category Filters */}
      <div className="work-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category ? "active" : ""
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div className="work-grid">
        {filteredProjects.map((project) => (
          <article className="work-card" key={project.id}>
            <div className="work-card__image">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
              />

              <a
                href={project.image}
                target="_blank"
                rel="noreferrer"
                className="work-card__view"
                aria-label={`View ${project.title}`}
              >
                <ArrowUpRight size={22} />
              </a>
            </div>

            <div className="work-card__info">
              <div>
                <h3>{project.title}</h3>
                <p>{project.category}</p>
              </div>

              <ArrowUpRight size={20} />
            </div>
          </article>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <p className="work-empty">
          No projects found in this category.
        </p>
      )}

    </section>
  );
};

export default Work;
