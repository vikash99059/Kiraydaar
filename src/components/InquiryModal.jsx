import { useState } from 'react';
import { FaPaperPlane, FaTimes, FaCheckCircle } from 'react-icons/fa';
import { kiryedarApi } from '../api/kiryedarApi';

export default function InquiryModal({ room, show, onClose }) {
  const [customerName, setCustomerName] = useState('');
  const [customerMobile, setCustomerMobile] = useState('');
  const [message, setMessage] = useState(
    `Hello, I am interested in "${room?.title || 'this room'}" in ${room?.locality || 'Aurangabad'}. Please let me know if it is available.`
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!show) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!customerName.trim() || !customerMobile.trim() || !message.trim()) {
      setError('Please fill in your name, mobile number, and message.');
      return;
    }
    setSubmitting(true);
    try {
      await kiryedarApi.submitInquiry({
        roomId: room.id,
        customerName: customerName.trim(),
        customerMobile: customerMobile.trim(),
        message: message.trim(),
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not send inquiry. Please check your details and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
      style={{ backgroundColor: 'rgba(0,0,0,0.52)', zIndex: 1080 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={resetAndClose}
    >
      <div
        className="bg-white rounded-4 shadow-lg w-100 p-4 position-relative"
        style={{ maxWidth: 480 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="btn btn-sm btn-light position-absolute top-0 end-0 m-3 rounded-circle"
          onClick={resetAndClose}
          aria-label="Close inquiry modal"
        >
          <FaTimes />
        </button>

        {submitted ? (
          <div className="text-center py-3">
            <FaCheckCircle size={46} className="text-success mb-3" />
            <h4 className="fw-bold mb-2">Inquiry Sent to Owner!</h4>
            <p className="text-muted small mb-3">
              The owner ({room.owner?.fullName}) can now see your inquiry in their Kiraydaar dashboard. For an immediate reply, you can also call or chat on WhatsApp directly.
            </p>
            <button type="button" className="btn btn-kr-yellow px-4" onClick={resetAndClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <h5 id="inquiry-modal-title" className="fw-bold mb-1">
              Send Inquiry to Owner
            </h5>
            <p className="small text-muted mb-3">
              No login required. Your contact details are shared only with this room owner.
            </p>

            {error && <div className="alert alert-danger py-2 small">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-semibold" htmlFor="inq-name">
                  Your Name *
                </label>
                <input
                  id="inq-name"
                  type="text"
                  className="form-control"
                  placeholder="Enter your full name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold" htmlFor="inq-mobile">
                  Mobile Number *
                </label>
                <input
                  id="inq-mobile"
                  type="tel"
                  className="form-control"
                  placeholder="10-digit mobile number"
                  pattern="[0-9]{10,13}"
                  value={customerMobile}
                  onChange={(e) => setCustomerMobile(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold" htmlFor="inq-msg">
                  Message *
                </label>
                <textarea
                  id="inq-msg"
                  rows={3}
                  className="form-control"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button type="button" className="btn btn-kr-outline" onClick={resetAndClose}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-kr-yellow" disabled={submitting}>
                  <FaPaperPlane size={12} /> {submitting ? 'Sending...' : 'Send Inquiry'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
