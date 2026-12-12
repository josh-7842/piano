import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/contacts');
  };
  const homeStyle = {
    backgroundImage: 'url("/images/homebg.jpg")',
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    minHeight: '100dvh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1.5rem',
  };  

  return (
    <div style={homeStyle}>
      <div className="col-11 col-sm-9 col-md-7 col-lg-5 rounded-5 bg-white bg-opacity-85 p-4 p-md-5 text-center my-4">
        <h1 className="fw-bold fs-2 fs-md-1">NoteSpace Piano <br />Tuition</h1>
        <h3 className="mt-3 fs-5 fs-md-4 fw-normal">Piano and Musical Keyboard Lessons</h3>
        <button
          className="btn btn-primary mt-4 px-4 py-2"
          onClick={handleClick}
        >
          BOOK A LESSON
        </button>
      </div>
    </div>
  );
};

export default Home;