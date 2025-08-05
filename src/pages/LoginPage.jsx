import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import notyf from '../Notyf';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(
        'https://movieapp-api-lms1.onrender.com/users/login',
        { email, password }
      );

      console.log("Login Response:", response.data);

      // ✅ Save token
      const token = response.data.access;
      localStorage.setItem('token', token);

      // ✅ Decode token to check role
      const decoded = JSON.parse(atob(token.split('.')[1]));
      if (decoded.isAdmin) {
        localStorage.setItem('role', 'admin');
      } else {
        localStorage.setItem('role', 'user');
      }

      notyf.success('Logged in successfully!');
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
      notyf.error('Invalid email or password!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="login-page">
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
          <p>
            Don&apos;t have an account?{' '}
            <Link to="/register">Register</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
