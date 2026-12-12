import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark flex-md-column align-items-md-stretch p-3 w-100 h-100">
      {/* Logo + Mobile Toggle Button */}
      <div className="d-flex align-items-center justify-content-between w-100">
        <Link
          to="/"
          onClick={closeMenu}
          className="d-flex align-items-center gap-2 text-white text-decoration-none"
        >
          <img src="/images/titlelogo.avif" alt="Logo" style={{ height: '45px', width: 'auto' }} />
          <span className="fs-6 fs-md-5 fw-bold">NoteSpace Piano Tuition</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-controls="pianoNavbarMenu"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
      </div>

      <hr className="d-none d-md-block border-secondary my-3" />

      {/* Collapsible Menu */}
      <div
        className={`collapse navbar-collapse flex-md-column align-items-md-stretch flex-md-grow-1 ${isOpen ? 'show mt-3' : ''}`}
        id="pianoNavbarMenu"
      >
        <ul className="nav nav-pills flex-column mb-auto gap-1">
          <li className="nav-item">
            <Link to="/" onClick={closeMenu} className="nav-link text-white">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/hero" onClick={closeMenu} className="nav-link text-white">About</Link>
          </li>
          <li className="nav-item">
            <Link to="/services" onClick={closeMenu} className="nav-link text-white">Services</Link>
          </li>
          <li className="nav-item">
            <Link to="/gallery" onClick={closeMenu} className="nav-link text-white">Gallery</Link>
          </li>
          <li className="nav-item">
            <Link to="/testimonials" onClick={closeMenu} className="nav-link text-white">Testimonials</Link>
          </li>
          <li className="nav-item">
            <Link to="/contacts" onClick={closeMenu} className="nav-link text-white">Contacts</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;