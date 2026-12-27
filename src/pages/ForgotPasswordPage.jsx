import { useState } from 'react';
import { Link } from 'react-router-dom';
import { kiryedarApi } from '../api/kiryedarApi';

export default function ForgotPasswordPage() {
  const [identifier, setIdentifier] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await kiryedarApi.forgotPassword(identifier);
      setMessage(res.message);
    } catch {
      setMessage('Unable to reach server right now. Demo accounts use password: Owner@123');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-kr-grey py-5 min-vh-100">
      <div className="container" style={{ maxWidth: 440 }}>
        <div className="kr-card-panel p-4">
          <h1 className="h5 fw-bold mb-2">Forgot Password</h1>
          <p className="small text-muted mb-3">
            Enter your registered email or mobile number.
          </p>
          {message && <div className="alert alert-info small py-2">{message}</div>}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label small fw-semibold" htmlFor="fp-id">
                Email or Mobile Number
              </label>
              <input
                id="fp-id"
                type="text"
                className="form-control"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-kr-yellow w-100" disabled={loading}>
              {loading ? 'Submitting...' : 'Request Password Reset'}
            </button>
          </form>
          <div className="text-center mt-3">
            <Link to="/owner/login" className="small fw-semibold text-decoration-underline">
              Back to Owner Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
