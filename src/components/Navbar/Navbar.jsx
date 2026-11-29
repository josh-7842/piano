import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark" style={{ width: '250px', height: '100vh' }}>
      {/* Logo */}
      <Link to="/" className="d-flex align-items-center mb-3 mb-md-0  text-white text-decoration-none">
        <img src="images/titlelogo.avif" alt="Logo" style={{ height: '50px' }} />
        <span className="fs-5 fw-bold">Rythm's Piano Tuition</span>
      </Link>

      <hr />

      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item">
          <Link to="/" className="nav-link text-white">Home</Link>
        </li>
        <li>
          <Link to="/hero" className="nav-link text-white">About</Link>
        </li>
        <li>
          <Link to="/services" className="nav-link text-white">Services</Link>
        </li>
        <li>
          <Link to="/gallery" className="nav-link text-white">Gallery</Link>
        </li>
        <li>
          <Link to="/testimonials" className="nav-link text-white">Testimonials</Link>
        </li>
        <li>
          <Link to="/contacts" className="nav-link text-white">Contacts</Link>
        </li>
      </ul>

      <hr />
    </div>
  );
};

export default Navbar;
