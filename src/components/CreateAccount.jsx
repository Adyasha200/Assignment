import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const CreateAccount = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="screen create-account-screen">
      <header>
        <Link to="/" className="back-btn">&larr;</Link>
        <h2>Create your PopX account</h2>
      </header>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="fullname">Full Name*</label>
          <input type="text" id="fullname" placeholder="Marry Doe" />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone number*</label>
          <input type="tel" id="phone" placeholder="Marry Doe" />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email address*</label>
          <input type="email" id="email" placeholder="Marry Doe" />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password*</label>
          <input type="password" id="password" placeholder="Marry Doe" />
        </div>
        <div className="form-group">
          <label htmlFor="company">Company name</label>
          <input type="text" id="company" placeholder="Marry Doe" />
        </div>
        <p className="agency-question">Are you an Agency?*</p>
        <div className="radio-group">
          <label>
            <input type="radio" name="agency" value="yes" /> Yes
          </label>
          <label>
            <input type="radio" name="agency" value="no" /> No
          </label>
        </div>
        <button type="submit" className="button create-account-submit">
          Create Account
        </button>
      </form>
    </div>
  );
};

export default CreateAccount;