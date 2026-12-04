
import { useEffect, useRef, useState } from "react";
import { Play, X, Volume2, ArrowUpRight } from "lucide-react";
import type { WorkProject } from "../../types";


interface VideoCardProps {
  project: WorkProject;
}

const VideoCard = ({ project }: VideoCardProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const previewRef = useRef<HTMLVideoElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  // Play muted preview on hover
  const handleMouseEnter = () => {
    const video = previewRef.current;

    if (video) {
      video.play().catch(() => {
        // Browser may block autoplay.
      });
    }
  };

  // Stop preview when mouse leaves
  const handleMouseLeave = () => {
    const video = previewRef.current;

    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  // Close popup with Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeModal = () => {
    setIsOpen(false);
  };

  const handleOverlayClick = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  };

  return (
    <>
      {/* Video Card */}
      <article className="video-card">

        <button
          type="button"
          className="video-card__media"
          onClick={() => setIsOpen(true)}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          aria-label={`Play ${project.title}`}
        >
          <video
            ref={previewRef}
            className="video-card__preview"
            src={project.video}
            poster={project.poster}
            muted
            loop
            playsInline
            preload="none"
          />

          <div className="video-card__overlay">
            <span className="video-card__play">
              <Play size={22} fill="currentColor" />
            </span>

            <span className="video-card__watch">
              WATCH REEL
            </span>
          </div>

          <span className="video-card__category">
            {project.category}
          </span>
        </button>

        <div className="video-card__details">
          <div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>

          <ArrowUpRight
            className="video-card__arrow"
            size={22}
          />
        </div>

      </article>

      {/* Video Popup */}
      {isOpen && (
        <div
          className="video-modal"
          onClick={handleOverlayClick}
          ref={modalRef}
        >
          <div className="video-modal__content">

            <button
              type="button"
              className="video-modal__close"
              onClick={closeModal}
              aria-label="Close video"
            >
              <X size={25} />
            </button>

            <div className="video-modal__player">
              <video
                src={project.video}
                poster={project.poster}
                controls
                autoPlay
                playsInline
                preload="auto"
                className="video-modal__video"
              >
                Your browser does not support video playback.
              </video>
            </div>

            <div className="video-modal__info">
              <div>
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>

              <Volume2 size={21} />
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default VideoCard;
