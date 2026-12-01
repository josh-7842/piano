import React from "react";

const Gallery = () => {
  const slides = [
    { src: "/images/rimg1.jpeg", alt: "pict1" },
    { src: "/images/rimg2.webp", alt: "pict2" },
    { src: "/images/rimg3.jpg", alt: "pict3" },
  ];

  return (
    <div className="container-fluid px-0" style={{ height: "100dvh", backgroundColor: "#111", overflow: "hidden" }}>
      <div id="myCarousel" className="carousel slide h-100" data-bs-ride="carousel">
        <div className="carousel-indicators">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              data-bs-target="#myCarousel"
              data-bs-slide-to={idx}
              className={idx === 0 ? "active" : ""}
              aria-current={idx === 0 ? "true" : undefined}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>

        <div className="carousel-inner h-100">
          {slides.map((slide, idx) => (
            <div className={`carousel-item h-100 ${idx === 0 ? "active" : ""}`} key={idx}>
              <img
                src={slide.src}
                className="d-block w-100 h-100 object-fit-cover"
                alt={slide.alt}
              />
            </div>
          ))}
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#myCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#myCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
};

export default Gallery;