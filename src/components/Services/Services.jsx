import React from 'react';

const Services = () => {
  const services = [
    {
      img: '/images/rimg2.webp',
      title: 'Musical Keyboard Lessons',
      text: 'Learn to play the piano and keyboard with our expert instructors.',
    },
    {
      img: '/images/rimg1.jpeg',
      title: 'Customized Lesson Plans',
      text: 'Personalized instruction tailored to your needs.',
    },
    {
      img: '/images/rimg3.jpg',
      title: 'Grand Piano Lessons',
      text: 'Taught by experienced teachers.',
    },
  ];

  return (
    <div className="bg-light py-5 min-vh-100">
      <div className="container">
        <h1 className="text-center mb-4">SERVICES</h1>
        <div className="row g-4 justify-content-center">
          {services.map((item, index) => (
            <div className="col-12 col-sm-6 col-lg-4" key={index}>
              <div className="card h-100 shadow-sm">
                <img
                  src={item.img}
                  className="card-img-top"
                  alt={item.title}
                  style={{ height: '220px', objectFit: 'cover' }}
                />
                <div className="card-body">
                  <h5 className="card-title">{item.title}</h5>
                  <p className="card-text">{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;