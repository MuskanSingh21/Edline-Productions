import { ArrowUpRight } from "lucide-react";
import SectionLabel from "../components/common/SectionLabel";

const CareersPreview = () => {
  return (
    <section className="careers-preview">
      <SectionLabel>CAREERS</SectionLabel>

      <h2>
        Work With <span>Us.</span>
      </h2>

      <p>
        Join our team if you're passionate
        about video editing and creative production.
      </p>

      <div className="careers-preview__links">
        <a href="/careers">
          Senior Video Editor
          <ArrowUpRight size={16} />
        </a>

        <a href="/careers">
          Junior Video Editor
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
};

export default CareersPreview;