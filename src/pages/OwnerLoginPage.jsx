import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSignInAlt } from 'react-icons/fa';
import { kiryedarApi } from '../api/kiryedarApi';
import { useAuth } from '../context/AuthContext';

export default function OwnerLoginPage() {
  const navigate = useNavigate();
  const { saveSession } = useAuth();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await kiryedarApi.loginOwner({ identifier: identifier.trim(), password });
      saveSession(data.token, data.owner);
      navigate('/owner/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid email/mobile or password.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoAccount = () => {
    setIdentifier('demo.owner1@kiryedar.example');
    setPassword('Owner@123');
  };

  return (
    <div className="bg-kr-grey py-5 min-vh-100">
      <div className="container" style={{ maxWidth: 460 }}>
        <div className="kr-card-panel p-4 p-md-5">
          <div className="text-center mb-4">
            <span className="badge bg-kr-yellow text-dark px-3 py-2 mb-2">Owner Portal</span>
            <h1 className="h4 fw-bold mb-1">Owner Login</h1>
            <p className="small text-muted mb-0">
              Manage your listed rooms, availability, and student inquiries.
            </p>
          </div>

          {error && <div className="alert alert-danger py-2 small">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label small fw-semibold" htmlFor="login-id">
                Email or Mobile Number
              </label>
              <input
                id="login-id"
                type="text"
                className="form-control"
                placeholder="owner@example.com or 9000000001"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
              />
            </div>

            <div className="mb-2">
              <label className="form-label small fw-semibold" htmlFor="login-password">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                className="form-control"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="text-end mb-3">
              <Link to="/owner/forgot-password" className="small text-muted text-decoration-underline">
                Forgot Password?
              </Link>
            </div>

            <button type="submit" className="btn-kr-yellow w-100 py-2" disabled={loading}>
              <FaSignInAlt /> {loading ? 'Signing in...' : 'Login to Dashboard'}
            </button>
          </form>

          <div className="p-3 bg-kr-grey rounded-3 border mt-4 small">
            <div className="fw-bold mb-1">Demo Owner Account (for testing)</div>
            <div className="text-muted">
              Email: <code>demo.owner1@kiryedar.example</code>
              <br />
              Password: <code>Owner@123</code>
            </div>
            <button
              type="button"
              className="btn-kr-outline py-1 px-3 mt-2"
              style={{ fontSize: '0.8rem' }}
              onClick={fillDemoAccount}
            >
              Fill Demo Credentials
            </button>
          </div>

          <p className="text-center small text-muted mt-3 mb-0">
            New room owner?{' '}
            <Link to="/owner/register" className="fw-bold text-dark text-decoration-underline">
              Register as Owner
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
