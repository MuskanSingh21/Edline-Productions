import { Link } from "react-router-dom";
import { ArrowUpRight, Menu } from "lucide-react";

const Navbar = () => {
  return (
    <header className="navbar">
      <Link to="/" className="navbar__logo">
        <span>EDLINE</span>
        <small>PRODUCTIONS</small>
      </Link>

      <nav className="navbar__links">
        <Link to="/">Home</Link>
        <Link to="/work">Work</Link>
        <Link to="/about">About</Link>
        <Link to="/careers">Careers</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Link to="/contact" className="navbar__cta">
        Let's Talk
        <ArrowUpRight size={16} />
      </Link>

      <button
        className="navbar__menu"
        aria-label="Open menu"
      >
        <Menu size={24} />
      </button>
    </header>
  );
};

export default Navbar;