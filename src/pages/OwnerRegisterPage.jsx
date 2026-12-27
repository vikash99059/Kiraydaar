import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUserPlus, FaCheckCircle } from 'react-icons/fa';
import { kiryedarApi } from '../api/kiryedarApi';
import { useAuth } from '../context/AuthContext';

export default function OwnerRegisterPage() {
  const navigate = useNavigate();
  const { saveSession } = useAuth();
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    whatsappNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
    city: 'Aurangabad',
    address: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [pendingSubmitted, setPendingSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      setError('Password and Confirm Password do not match.');
      return;
    }
    setLoading(true);
    try {
      const data = await kiryedarApi.registerOwner({
        ...form,
        whatsappNumber: form.whatsappNumber || form.mobile,
      });
      if (data.pendingApproval || !data.token) {
        setPendingSubmitted(true);
      } else {
        saveSession(data.token, data.owner);
        navigate('/owner/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please check your details and try again.');
    } finally {
      setLoading(false);
    }
  };

  if (pendingSubmitted) {
    return (
      <div className="bg-kr-grey py-5 min-vh-100">
        <div className="container" style={{ maxWidth: 500 }}>
          <div className="kr-card-panel p-4 p-md-5 text-center">
            <FaCheckCircle size={48} className="text-success mb-3" />
            <h1 className="h4 fw-bold mb-2">Registration Submitted!</h1>
            <p className="small text-muted mb-4">
              Your owner registration request has been sent to <strong>Super Admin</strong> for review. Once approved, you can log in and publish rooms.
            </p>
            <div className="d-flex justify-content-center gap-2">
              <Link to="/" className="btn-kr-outline">
                Back to Home
              </Link>
              <Link to="/owner/login" className="btn-kr-yellow">
                Go to Owner Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-kr-grey py-5 min-vh-100">
      <div className="container" style={{ maxWidth: 560 }}>
        <div className="kr-card-panel p-4 p-md-5">
          <div className="text-center mb-4">
            <span className="badge bg-kr-yellow text-dark px-3 py-2 mb-2">Owner Only</span>
            <h1 className="h4 fw-bold mb-1">List Your Room on Kiraydaar</h1>
            <p className="small text-muted mb-0">
              Only room owners need an account. Students browse and contact you directly without login.
            </p>
          </div>

          {error && <div className="alert alert-danger py-2 small">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label small fw-semibold" htmlFor="reg-name">
                Full Name *
              </label>
              <input
                id="reg-name"
                name="fullName"
                type="text"
                className="form-control"
                placeholder="e.g. Rajesh Kumar"
                value={form.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="row g-3 mb-3">
              <div className="col-sm-6">
                <label className="form-label small fw-semibold" htmlFor="reg-mobile">
                  Mobile Number *
                </label>
                <input
                  id="reg-mobile"
                  name="mobile"
                  type="tel"
                  pattern="[0-9]{10,13}"
                  className="form-control"
                  placeholder="10-digit mobile"
                  value={form.mobile}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-sm-6">
                <label className="form-label small fw-semibold" htmlFor="reg-wa">
                  WhatsApp Number
                </label>
                <input
                  id="reg-wa"
                  name="whatsappNumber"
                  type="tel"
                  className="form-control"
                  placeholder="Same as mobile if blank"
                  value={form.whatsappNumber}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold" htmlFor="reg-email">
                Email Address *
              </label>
              <input
                id="reg-email"
                name="email"
                type="email"
                className="form-control"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="row g-3 mb-3">
              <div className="col-sm-6">
                <label className="form-label small fw-semibold" htmlFor="reg-password">
                  Password *
                </label>
                <input
                  id="reg-password"
                  name="password"
                  type="password"
                  minLength={6}
                  className="form-control"
                  placeholder="Min 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-sm-6">
                <label className="form-label small fw-semibold" htmlFor="reg-confirm">
                  Confirm Password *
                </label>
                <input
                  id="reg-confirm"
                  name="confirmPassword"
                  type="password"
                  minLength={6}
                  className="form-control"
                  placeholder="Repeat password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="row g-3 mb-4">
              <div className="col-sm-5">
                <label className="form-label small fw-semibold" htmlFor="reg-city">
                  City
                </label>
                <input
                  id="reg-city"
                  name="city"
                  type="text"
                  className="form-control"
                  value={form.city}
                  onChange={handleChange}
                />
              </div>
              <div className="col-sm-7">
                <label className="form-label small fw-semibold" htmlFor="reg-address">
                  Local Address
                </label>
                <input
                  id="reg-address"
                  name="address"
                  type="text"
                  className="form-control"
                  placeholder="e.g. Gandhi Maidan, Aurangabad"
                  value={form.address}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button type="submit" className="btn-kr-yellow w-100 py-2" disabled={loading}>
              <FaUserPlus /> {loading ? 'Creating Account...' : 'Register as Room Owner'}
            </button>
          </form>

          <p className="text-center small text-muted mt-3 mb-0">
            Already registered?{' '}
            <Link to="/owner/login" className="fw-bold text-dark text-decoration-underline">
              Owner Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
