import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser } from '../utils/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const token = await loginUser({ email, password });
      localStorage.setItem('token', token);
      navigate('/');
    } catch (err) {
      console.error('Login failed:', err.message);
      alert('❌ Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="form-page-container">
      <div className="auth-card">
        <h2 className="form-title">🔐 Login</h2>
        <form onSubmit={handleLogin} className="form-group">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="📧 Email Address"
            required
            className="form-input"
          />
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="🔑 Password"
            required
            className="form-input"
          />
          <div className="show-password-container">
            <input
              type="checkbox"
              id="show-password"
              checked={showPassword}
              onChange={() => setShowPassword(!showPassword)}
            />
            <label htmlFor="show-password">Show Password</label>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }}>
            ✅ Login
          </button>
          
          <p className="form-footer-link">
            Don't have an account? <Link to="/register">Register here</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
