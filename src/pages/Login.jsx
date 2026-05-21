import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import SocialAuth from '../components/SocialAuth';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="page-container">
      <div className="auth-card auth-card-narrow">
        <div className="auth-form-section auth-form-section-narrow">
          <div className="animate-fade-in" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{ display: 'inline-flex', justifyContent: 'center', alignItems: 'center', width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'rgba(67, 56, 202, 0.1)', color: 'var(--primary)', marginBottom: '1rem' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="12" r="4"></circle>
                <line x1="21.17" y1="8" x2="12" y2="8"></line>
                <line x1="3.95" y1="6.06" x2="8.54" y2="14"></line>
                <line x1="10.88" y1="21.94" x2="15.46" y2="14"></line>
              </svg>
            </div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '0.5rem' }}>Welcome back</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Continue your journey to professional excellence.</p>
          </div>

          <form onSubmit={handleLogin}>
            <Input 
              label="Email Address" 
              id="email" 
              type="email" 
              placeholder="name@company.com" 
              icon={Mail}
            />
            
            <div style={{ position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="form-label" style={{ marginBottom: 0 }}>Password</label>
                <a href="#" style={{ fontSize: '0.875rem' }}>Forgot password?</a>
              </div>
              <div style={{ marginTop: '0.5rem' }}>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="••••••••" 
                  icon={Lock}
                />
              </div>
            </div>

            <div className="checkbox-container animate-fade-in delay-100">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember me for 30 days</label>
            </div>

            <Button type="submit">Log In</Button>
          </form>

          <SocialAuth />

          <div style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.9rem', color: 'var(--text-muted)' }} className="animate-fade-in delay-300">
            Don't have an account? <Link to="/register">Sign up for free</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
