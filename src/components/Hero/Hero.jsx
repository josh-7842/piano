import React from 'react';

const Hero = () => {
  const fiboxStyle = {
    backgroundColor: 'antiquewhite',
  };

  return (
    <section className="min-vh-100 d-flex align-items-center py-4 px-3 px-md-4" style={fiboxStyle}>
      <div className="container-fluid">
        <div className="row g-4 align-items-center">
          <div className="col-12 col-md-8 text-center text-md-start">
            <h1 className="mheading fs-2 fs-md-1 mb-3">Experienced Piano Tutor in Coimbatore</h1>
            <p className="fs-6 fs-md-5 lh-base mb-0">
              A piano tuition class offers aspiring musicians a structured and inspiring environment
              to develop their skills. Under the guidance of a patient instructor, students learn
              everything from basic finger positioning to complex compositions. Each lesson blends
              theory with practice, fostering both technical precision and expressive creativity.
              The rhythmic sound of scales and melodies fills the room, echoing the progress of each
              learner. Mistakes are met with encouragement, turning challenges into stepping stones.
            </p>
          </div>

          <div className="col-12 col-md-4 d-flex justify-content-center">
            <img
              src="/images/pport.jpg"
              alt="Piano tutor"
              className="img-fluid rounded-3 w-100 object-fit-cover"
              style={{ maxHeight: '420px' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;