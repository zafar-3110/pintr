import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';

const AppLayout = ({ children }) => {
  return (
    <>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {children}
      </div>
      <footer className="footer">
        <div>
          <span style={{ fontWeight: '600', color: 'var(--text-main)', marginRight: '0.5rem' }}>PathFinder</span>
          <span style={{ opacity: 0.8 }}>© 2024 PathFinder Career Guidance. Empowering your professional journey.</span>
        </div>
        <div className="footer-links">
          <a href="#">About Us</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Support</a>
          <a href="#">Contact</a>
        </div>
      </footer>
    </>
  );
};

function App() {
  return (
    <Router>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </AppLayout>
    </Router>
  );
}

export default App;
