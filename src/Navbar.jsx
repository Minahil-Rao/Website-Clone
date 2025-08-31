import { useState } from "react";
import { NavLink } from "react-router";
import { FiMenu, FiX } from "react-icons/fi";
import "./App.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  const handleContactClick = () => {
    window.dispatchEvent(new Event("scrollToContact"));
    closeMenu();
  };
  return (
    <nav>
      <div className="navbar">
        <div className="nav-menu">
          <h2>DevSpots</h2>
          <div className="menu-icon" onClick={toggleMenu}>
            {menuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
          </div>

          <ul className={`paths ${menuOpen ? "active-menu" : ""}`}>
            <li className="links" onClick={closeMenu}>
              <NavLink to="/">
                <h5>Home</h5>
              </NavLink>
            </li>
            <li className="links" onClick={closeMenu}>
              <NavLink to="/about">
                <h5>About</h5>
              </NavLink>
            </li>
            <li className="links" onClick={closeMenu}>
              <NavLink to="/projects">
                <h5>Projects</h5>
              </NavLink>
            </li>
            <li className="links" onClick={closeMenu}>
              <NavLink to="/blog">
                <h5>Blog</h5>
              </NavLink>
            </li>
            <li className="links contacth" onClick={handleContactClick}>
              <h5>Contact</h5>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
