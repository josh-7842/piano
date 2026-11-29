import React from 'react';
import Navbar from '../Navbar/Navbar';

const Layout = ({ children }) => {
  return (
    <div className="d-flex">
      <div className="position-fixed top-0 start-0" style={{ width: '250px', zIndex: 1000, height: '100vh' }}>
        <Navbar />
      </div>

      <div className="flex-grow-1" style={{ marginLeft: '250px', minHeight: '100vh' }}>
        {children}
      </div>
    </div>
  );
};

export default Layout;