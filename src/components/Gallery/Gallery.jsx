import React from "react";

const Gallery = () => {
  return (
    <div className="container-fluid">
      <div id="myCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
      <div className="carousel-inner">
  <div className="carousel-item active">
    <img src="/images/rimg1.jpeg" className="d-block w-100 vh-100 object-fit-cover" alt="pict1" />
  </div>
  <div className="carousel-item">
    <img src="/images/rimg2.webp" className="d-block w-100 vh-100 object-fit-cover" alt="pict2" />
  </div>
  <div className="carousel-item">
    <img src="/images/rimg3.jpg" className="d-block w-100 vh-100 object-fit-cover" alt="pict3" />
  </div>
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
