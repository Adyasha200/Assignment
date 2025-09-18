import React from 'react';
import { Link } from 'react-router-dom';

const Welcome = () => {
  return (
    <div className="screen welcome-screen">
      <div className="content">
        <h1>Welcome to PopX</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
        <Link to="/create-account" className="button create-account-btn">
          Create Account
        </Link>
        <Link to="/login" className="button login-btn">
          Already Registered? Login
        </Link>
      </div>
    </div>
  );
};

export default Welcome;