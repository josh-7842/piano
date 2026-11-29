import React from 'react';

const Hero = () => {
  const fiboxStyle = {
    backgroundColor: 'antiquewhite',
    backgroundRepeat: 'no-repeat',
  };

  return (
    <div className="row p-4 min-vh-60" style={fiboxStyle}>
      <div className="col-8 text-center">
        <h1 className="mheading">Experienced Piano Tutor in Coimbatore</h1>
        <h3>
          A piano tuition class offers aspiring musicians a <br />
          structured and inspiring environment to develop their skills. <br />
          Under the guidance of a patient instructor, students <br />
          learn everything from basic finger positioning to <br />
          complex compositions. Each lesson blends theory <br />
          with practice, fostering both technical precision and <br />
          expressive creativity. The rhythmic sound of scales <br />
          and melodies fills the room, echoing the progress of <br />
          each learner. Mistakes are met with encouragement, <br />
          turning challenges into stepping stones.
        </h3>
      </div>
<div className="col-4 d-flex align-items-stretch">
  <img src="images/pport.jpg" alt="Piano tutor" className="img-fluid h-100 w-100 object-fit-cover" />
</div>

    </div>
  );
};

export default Hero;
