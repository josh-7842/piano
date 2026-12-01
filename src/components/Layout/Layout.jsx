import React from 'react';
import Navbar from '../Navbar/Navbar';
import './Layout.css'; 

const Layout = ({ children }) => {
  return (
    <div className="layout-wrapper d-flex flex-column flex-md-row">
      <div className="sidebar-container">
        <Navbar />
      </div>

      <div className="main-content flex-grow-1">
        {children}
      </div>
    </div>
  );
};

export default Layout;