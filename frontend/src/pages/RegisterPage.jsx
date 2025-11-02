// src/pages/RegisterPage.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate, Link } from 'react-router-dom';
import './AuthForm.css'; // <-- Reuses the same CSS

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (password.length < 6) {
        setError("Password must be at least 6 characters long");
        return;
    }
    try {
      await register(username, password);
      navigate('/'); 
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to register');
    }
  };

  return (
    <div className="auth-container">
      {/* --- Animated Background --- */}
      <ul className="background-shapes">
          <li></li><li></li><li></li><li></li><li></li>
          <li></li><li></li><li></li><li></li><li></li>
      </ul>

      {/* --- Two-Column Card --- */}
      <div className="auth-wrapper">
        
        {/* --- Left Brand Panel --- */}
        <div className="auth-panel">
          <h2>MindFeed</h2>
          <p>Create your account to get started.</p>
        </div>

        {/* --- Right Form Panel --- */}
        <form className="auth-form" onSubmit={handleSubmit}>
          <h2>Register</h2>
          {error && <p className="auth-error">{error}</p>}
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input 
              type="text" 
              id="username"
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password"
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required
            />
          </div>
          <button type="submit" className="auth-button">Register</button>
          <p className="auth-switch">
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </form>
        
      </div>
    </div>
  );
};

export default RegisterPage;