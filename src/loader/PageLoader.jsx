
import React from 'react';
import '../assets/css/PageLoader.css';

const PageLoader = () => {
  return (
    <div className="loader-overlay">
      <div className="bullet-spinner">
        <div></div><div></div><div></div><div></div>
        <div></div><div></div><div></div><div></div>
      </div>
      <p className="loader-text">Loading...</p>
    </div>
  );
};

export default PageLoader;
