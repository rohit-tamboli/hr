import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Candidate.css"; // you can reuse Signup.css styles if you like

export default function Candidate() {
  const location = useLocation();
  const navigate = useNavigate();
  const { selected } = location.state || {};

  if (!selected) {
    return (
      <div className="continue-page">
        <div className="continue-card">
          <h1>Welcome!</h1>
          <p>No user type selected. Please go back to sign up.</p>
          <button className="back-link" onClick={() => navigate("/signup")}>
            ← Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="signup-container">
      <div className="signup-card">
        {/* Left (same look) */}
        <div className="signup-left">
          <div className="left-gradient"></div>
          <div className="left-circle left-circle1"></div>
          <div className="left-circle left-circle2"></div>
          <h1 className="logo">IamHR</h1>
          <p className="left-desc">
            Join Unstop and find your dream job or recruit talented candidates.
          </p>
        </div>

        {/* Right (form) */}
        <div className="signup-right">
          <div className="step-header">
            <button className="back-btn" onClick={() => navigate(-1)}>
              <i className="fa-solid fa-arrow-left"></i> Back
            </button>
            <span className="pill">{selected === "candidate" ? "Candidate" : "Recruiter"}</span>
          </div>

          <h2 className="right-title">Tell us about you</h2>
          <p className="right-sub">Create your {selected} account to get started.</p>

          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault();
              alert(`Signed up as ${selected}!`);
            }}
          >
            <div className="form-row">
              <label htmlFor="name">Full Name</label>
              <input id="name" name="name" type="text" placeholder="John Doe" required />
            </div>

            <div className="form-row">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" placeholder="you@example.com" required />
            </div>

            <div className="form-row">
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" placeholder="••••••••" required />
            </div>

            {selected === "recruiter" && (
              <div className="form-row">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" type="text" placeholder="Acme Corp" />
              </div>
            )}

            <button type="submit" className="continue-btn">Create account</button>
          </form>

          <p className="login-text form-login">
            Already have an account? <a href="#login">Login</a>
          </p>
        </div>
      </div>
    </div>
  );
}
