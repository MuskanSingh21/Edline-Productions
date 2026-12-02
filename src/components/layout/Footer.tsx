import { ArrowUpRight } from "lucide-react";

import { FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            EDLINE
            <small>PRODUCTIONS</small>
          </Link>

          <p>Creative Production & Digital Solutions.</p>
          <p>Ideas. Content. Impact.</p>

          <div className="footer__socials">
            <a href="#" aria-label="Instagram">
              <FaInstagram size={19} />
            </a>

            <a href="#" aria-label="LinkedIn">
              <FaLinkedin size={19} />
            </a>

            <a href="#" aria-label="YouTube">
              <FaYoutube size={19} />
            </a>
          </div>
        </div>

        <div className="footer__column">
          <h4>Quick Links</h4>

          <Link to="/">Home</Link>
          <Link to="/work">Work</Link>
          <Link to="/about">About</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer__column">
          <h4>Our Services</h4>

          <a href="/about">Video Editing</a>
          <a href="/about">Production & Shooting</a>
          <a href="/about">Social Media Management</a>
          <a href="/about">Website Development</a>
          <a href="/about">App Development</a>
        </div>

        <div className="footer__column footer__contact">
          <h4>Let's Connect</h4>

          <p>Have a project or an idea? Let's make it happen.</p>

          <Link to="/contact" className="footer__contact-link">
            Start a Conversation
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© 2026 Edline Productions. All Rights Reserved.</p>

        <a href="#top">Let's Create Something Together ↑</a>
      </div>
    </footer>
  );
};

export default Footer;
