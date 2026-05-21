import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, User, Shield, BarChart, BookOpen } from 'lucide-react';
import Input from '../components/Input';
import Button from '../components/Button';
import SocialAuth from '../components/SocialAuth';

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="page-container">
      <div className="auth-card">
        {/* Left Form Section */}
        <div className="auth-form-section">
          <div className="animate-fade-in" style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'inline-flex', justifyContent: 'center', alignItems: 'center', width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'rgba(67, 56, 202, 0.1)', color: 'var(--primary)', marginBottom: '1rem' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="12" r="4"></circle>
                <line x1="21.17" y1="8" x2="12" y2="8"></line>
                <line x1="3.95" y1="6.06" x2="8.54" y2="14"></line>
                <line x1="10.88" y1="21.94" x2="15.46" y2="14"></line>
              </svg>
            </div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '0.5rem' }}>Create your account</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Start your journey toward a meaningful career today.</p>
          </div>

          <form onSubmit={handleRegister}>
            <Input 
              label="Full Name" 
              id="name" 
              placeholder="Enter your full name" 
              // no icon according to mockup, wait mockup didn't clearly show icon for name, let's omit or use User. The mockup seems to have no icon for name, email has no icon in register? Let's check the register image. Actually, register form inputs don't have icons in the mockup. Let's omit them.
            />
            
            <Input 
              label="Email Address" 
              id="email" 
              type="email" 
              placeholder="name@company.com" 
            />
            
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1 }}>
                <Input 
                  label="Password"
                  id="password" 
                  type="password" 
                  placeholder="••••••••" 
                />
              </div>
              <div style={{ flex: 1 }}>
                <Input 
                  label="Confirm Password"
                  id="confirm-password" 
                  type="password" 
                  placeholder="••••••••" 
                />
              </div>
            </div>

            <div className="checkbox-container animate-fade-in delay-100">
              <input type="checkbox" id="terms" />
              <label htmlFor="terms">I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.</label>
            </div>

            <Button type="submit">Create Account</Button>
          </form>

          <SocialAuth />

          <div style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.9rem', color: 'var(--text-muted)' }} className="animate-fade-in delay-300">
            Already have an account? <Link to="/login">Log in</Link>
          </div>
        </div>

        {/* Right Promo Section */}
        <div className="auth-promo-section">
          <div className="animate-fade-in delay-100">
            <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1rem', lineHeight: '1.2' }}>Elevate your<br/>career trajectory.</h2>
            <p style={{ fontSize: '1rem', opacity: 0.9, marginBottom: '3rem', maxWidth: '400px', lineHeight: '1.5' }}>
              Join 50,000+ professionals using PathFinder to map their futures and master new skills.
            </p>

            <div className="promo-card animate-fade-in delay-200">
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: '0.75rem', borderRadius: '12px' }}>
                  <Shield size={24} />
                </div>
                <div>
                  <h3 style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Personalized career path</h3>
                  <p style={{ fontSize: '0.85rem', opacity: 0.8, lineHeight: '1.4' }}>AI-driven roadmaps tailored to your unique goals and professional background.</p>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }} className="animate-fade-in delay-300">
              <div className="promo-card" style={{ flex: 1, padding: '1.25rem' }}>
                <div style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: '0.5rem', borderRadius: '8px', display: 'inline-block', marginBottom: '1rem' }}>
                  <BarChart size={20} />
                </div>
                <h3 style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.5rem' }}>Skill tracking</h3>
                <div style={{ height: '4px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ width: '60%', height: '100%', backgroundColor: '#f59e0b' }}></div>
                </div>
              </div>
              
              <div className="promo-card" style={{ flex: 1, padding: '1.25rem' }}>
                <div style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: '0.5rem', borderRadius: '8px', display: 'inline-block', marginBottom: '1rem' }}>
                  <BookOpen size={20} />
                </div>
                <h3 style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '0.5rem' }}>Access to courses</h3>
                <p style={{ fontSize: '0.75rem', opacity: 0.8 }}>300+ industry-recognized certifications and micro-courses.</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '2rem' }} className="animate-fade-in delay-300">
              <div style={{ display: 'flex' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#ccc', border: '2px solid #1e3a8a', zIndex: 3, backgroundImage: 'url(https://i.pravatar.cc/100?img=1)', backgroundSize: 'cover' }}></div>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#ccc', border: '2px solid #1e3a8a', marginLeft: '-10px', zIndex: 2, backgroundImage: 'url(https://i.pravatar.cc/100?img=2)', backgroundSize: 'cover' }}></div>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#ccc', border: '2px solid #1e3a8a', marginLeft: '-10px', zIndex: 1, backgroundImage: 'url(https://i.pravatar.cc/100?img=3)', backgroundSize: 'cover' }}></div>
              </div>
              <p style={{ fontSize: '0.85rem', fontStyle: 'italic', opacity: 0.8 }}>"The best career decision I've ever made."</p>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)', filter: 'blur(40px)' }}></div>
          <div style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%)', filter: 'blur(60px)' }}></div>
        </div>
      </div>
    </div>
  );
};

export default Register;
