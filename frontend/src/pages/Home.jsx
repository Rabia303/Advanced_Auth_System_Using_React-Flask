// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../App.css'; 

export default function Home() {
  const { currentUser } = useAuth();

  return (
    <div className="home-container">
      <header className="dashboard-header">
        <div className="home-header-container">
          <h1 className="auth-logo">AuthMaster</h1>
          <div className="home-btn-container">
            {currentUser ? (
              <Link
                to="/dashboard"
                className="btn btn-primary"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="btn btn-secondary"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="btn btn-primary"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="home-hero">
          <h1 className="home-title">
            Advanced Authentication
            <span className="home-title-accent">Made Simple</span>
          </h1>
          <p className="home-subtitle">
            Secure your applications with our advanced authentication system featuring social logins, OTP verification, and more.
          </p>
          <div className="home-cta">
            {!currentUser && (
              <>
                <Link
                  to="/signup"
                  className="btn btn-primary home-cta-btn"
                >
                  Get Started
                </Link>
                <Link
                  to="/login"
                  className="btn btn-secondary home-cta-btn"
                >
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="home-features" >
          <h2 className="home-section-title">Features</h2>
          <div className="home-features-grid" >
            <div className="feature-card">
              <div className="feature-icon">🔐</div>
              <h3 className="feature-title">Social Login</h3>
              <p className="feature-description">Seamless authentication with Google, GitHub, and other providers.</p>
            </div>
            <div className="feature-card" >
              <div className="feature-icon" >📱</div>
              <h3 className="feature-title">OTP Verification</h3>
              <p className="feature-description">Secure one-time password verification for added security.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔄</div>
              <h3 className="feature-title">Password Recovery</h3>
              <p className="feature-description">Easy and secure password reset process with email verification.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}