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

      if (scrollTop + windowHeight >= docHeight - 20) {
        setShowFooter(true);
      } else {
        setShowFooter(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHomePage = location.pathname === "/";

  if (isHomePage && !showFooter) return null;

  return (
    <footer
      className="text-white py-3"
      style={{ backgroundColor: "rgb(40, 40, 43)" }}
    >
      <div className="container d-flex flex-column flex-md-row justify-content-evenly align-items-center gap-2 text-center text-md-start">
        <div className="fw-bold">NoteSpace Piano Tuition</div>
        <div>Coimbatore, Tamil Nadu, India</div>
        <div>Email: notespace@gmail.com</div>
        <div>Phone: 4567891230</div>
      </div>
    </footer>
  );
};

export default Footer;