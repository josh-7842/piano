import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/contacts');
  };

  // Full-screen background style
  const homeStyle = {
    backgroundImage: 'url("/images/homebg.jpg")',
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  return (
    <div style={homeStyle}>
      
      <div className="col-5 rounded-5 bg-white opacity-85 p-5 text-center mt-4 mb-4">
        <h1 className="fw-bold">RYTHM PIANO <br />TUITION</h1>
        <h3 className="mt-3">Piano and Musical Keyboard Lessons</h3>
        <button
          className="btn btn-primary mt-4"
          onClick={handleClick}
        >
          BOOK A LESSON
        </button>
      </div>
    </div>
  );
};

export default Home;
