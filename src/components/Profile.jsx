import React from 'react';
import { Link } from 'react-router-dom';

const Profile = () => {
  return (
    <div className="screen profile-screen">
      <header>
        <Link to="/" className="back-btn">&larr;</Link>
        <h2>Account Settings</h2>
      </header>
      <div className="profile-card">
        <div className="profile-details">
          <div className="profile-image-container">
            <img
              src="https://via.placeholder.com/150"
              alt="Marry Doe profile"
              className="profile-image"
            />
            <span className="camera-icon">📸</span>
          </div>
          <div className="profile-info">
            <h3>Marry Doe</h3>
            <p>Marry@Gmail.Com</p>
          </div>
        </div>
        <p className="profile-description">
          Lorem Ipsum Dolor Sit Amet, Consectetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
    </div>
  );
};

export default Profile;