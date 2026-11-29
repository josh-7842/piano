import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const Footer = () => {
  const location = useLocation();
  const [showFooter, setShowFooter] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // Show footer only when scrolled to bottom
      if (scrollTop + windowHeight >= docHeight) {
        setShowFooter(true);
      } else {
        setShowFooter(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHomePage = location.pathname === "/";

  // On home page: only show when scrolled to bottom
  if (isHomePage && !showFooter) return null;

  return (
    <footer
      className="text-white py-3"
      style={{ backgroundColor: "rgba(40, 40, 43)" }}
    >
      <div className="container d-flex flex-column flex-md-row justify-content-evenly align-items-center text-center text-md-start">
        <div className="fw-bold">RYTHM PIANO TUITION</div>
        <div>Coimbatore, Tamil Nadu, India</div>
        <div>Email: rythm@gmail.com</div>
        <div>Phone: 4567891230</div>
      </div>
    </footer>
  );
};

export default Footer;
