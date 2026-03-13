import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(formData.email, formData.password);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-inner">
        <div className="card glass-card">
          <div className="card-body">
            <h3 className="text-center mb-4 neon-text">Login</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3 form-check">
                <input type="checkbox" className="form-check-input" id="remember" />
                <label className="form-check-label" htmlFor="remember">Remember me</label>
              </div>
              <button type="submit" className="btn btn-warning w-100 mb-3">Login</button>
              {/* <div className="text-center">
                <Link to="/signup">Don't have an account? Sign up</Link>
              </div> */}
            </form>
            {/* <div className="social-login mt-3">
              <p className="text-center">Or login with</p>
              <div className="d-flex justify-content-center gap-2">
                <button className="btn btn-outline-danger">Google</button>
                <button className="btn btn-outline-dark">GitHub</button>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;