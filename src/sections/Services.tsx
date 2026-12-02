import {
  Camera,
  Clapperboard,
  Code,
  Lightbulb,
  Megaphone,
  Smartphone,
  ArrowUpRight,
} from "lucide-react";

import SectionLabel from "../components/common/SectionLabel";
import { services } from "../data/Services";

const iconMap = {
  clapperboard: Clapperboard,
  camera: Camera,
  megaphone: Megaphone,
  code: Code,
  smartphone: Smartphone,
  lightbulb: Lightbulb,
};

const ServicesSection = () => {
  return (
    <section className="services section-padding">
      <div className="services__intro">
        <SectionLabel>OUR SERVICES</SectionLabel>

        <h2>
          What We
          <br />
          Work <span>On.</span>
        </h2>

        <p>
          A complete creative and digital
          solution under one roof.
        </p>

        <a href="/about" className="text-link">
          Explore All Services
          <ArrowUpRight size={17} />
        </a>
      </div>

      <div className="services__grid">
        {services.map((service) => {
          const Icon = iconMap[service.icon as keyof typeof iconMap];

          return (
            <article
              className="service-card"
              key={service.id}
              style={{
                backgroundImage: `url(${service.image})`,
              }}
            >
              <div className="service-card__overlay" />

              <div className="service-card__content">
                <Icon size={22} strokeWidth={1.7} />

                <h3>{service.title}</h3>

                <p>{service.description}</p>
              </div>

              <ArrowUpRight
                className="service-card__arrow"
                size={20}
              />
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ServicesSection;