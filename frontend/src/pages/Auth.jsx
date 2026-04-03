import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Auth = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, signup } = useAuth();

  const isLoginMode = location.pathname === '/login';
  const targetPath = location.state?.from || '/marketplace';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'buyer',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password.trim()) {
      toast.error('Email and password are required.');
      return;
    }

    setIsSubmitting(true);

    if (!isLoginMode) {
      if (!formData.name.trim()) {
        toast.error('Name is required for sign up.');
        setIsSubmitting(false);
        return;
      }

      if (formData.password.length < 6) {
        toast.error('Password must be at least 6 characters.');
        setIsSubmitting(false);
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        toast.error('Passwords do not match.');
        setIsSubmitting(false);
        return;
      }

      const result = await signup({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      if (!result.success) {
        toast.error(result.message);
        setIsSubmitting(false);
        return;
      }

      toast.success('Account created successfully.');
      navigate(targetPath, { replace: true });
      setIsSubmitting(false);
      return;
    }

    const result = await login({
      email: formData.email,
      password: formData.password,
    });

    if (!result.success) {
      toast.error(result.message);
      setIsSubmitting(false);
      return;
    }

    toast.success('Logged in successfully.');
    navigate(targetPath, { replace: true });
    setIsSubmitting(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>{isLoginMode ? 'Welcome Back' : 'Create Account'}</h1>
        <p>
          {isLoginMode
            ? 'Log in to continue buying, listing, and engaging with the community.'
            : 'Create your account and choose how you want to participate.'}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLoginMode && (
            <div className="auth-field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
              />
            </div>
          )}

          <div className="auth-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </div>

          {!isLoginMode && (
            <div className="auth-field">
              <label htmlFor="role">Role</label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="buyer">Buyer (can purchase)</option>
                <option value="seller">Seller (can list agents)</option>
              </select>
            </div>
          )}

          {!isLoginMode && (
            <div className="auth-field">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                required
              />
            </div>
          )}

          <button type="submit" className="auth-submit-btn" disabled={isSubmitting}>
            {isSubmitting ? 'Please wait...' : isLoginMode ? 'Log In' : 'Sign Up'}
          </button>
        </form>

        <div className="auth-footer">
          {isLoginMode ? (
            <p>
              No account? <Link to="/signup">Create one</Link>
            </p>
          ) : (
            <p>
              Already have an account? <Link to="/login">Log in</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
