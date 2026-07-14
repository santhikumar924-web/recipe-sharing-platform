import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../utils/api';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleRegistration = async (e) => {
    e.preventDefault();
    try {
      const token = await registerUser({ email, password });
      localStorage.setItem('token', token);
      alert('🎉 Registration successful! Welcome to RecipeShare!');
      navigate('/');
    } catch (err) {
      console.error('Registration failed:', err.message);
      alert('❌ Registration failed: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="form-page-container">
      <div className="auth-card">
        <h2 className="form-title">📝 Register</h2>
        <form onSubmit={handleRegistration} className="form-group">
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
            placeholder="🔐 Password"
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
            ✅ Register
          </button>

          <p className="form-footer-link">
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
