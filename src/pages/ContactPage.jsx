import { useState } from 'react';
import { FaMapMarkerAlt, FaEnvelope, FaClock, FaCheckCircle } from 'react-icons/fa';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-kr-grey py-5 min-vh-100">
      <div className="container" style={{ maxWidth: 960 }}>
        <div className="row g-4">
          <div className="col-12 col-md-5">
            <div className="kr-card-panel h-100">
              <h1 className="h4 fw-bold mb-2">Contact Kiraydaar</h1>
              <p className="small text-muted mb-4">
                Have a question about listing a room in Aurangabad, Bihar or need platform support?
                Reach out to us.
              </p>

              <div className="d-flex gap-3 mb-3">
                <FaMapMarkerAlt className="text-kr-yellow mt-1" size={18} />
                <div>
                  <div className="fw-bold small">Location</div>
                  <div className="small text-muted">Aurangabad, Bihar, India (824101)</div>
                </div>
              </div>

              <div className="d-flex gap-3 mb-3">
                <FaEnvelope className="text-kr-yellow mt-1" size={18} />
                <div>
                  <div className="fw-bold small">Support Email (Demo)</div>
                  <div className="small text-muted">support@kiryedar.example</div>
                </div>
              </div>

              <div className="d-flex gap-3">
                <FaClock className="text-kr-yellow mt-1" size={18} />
                <div>
                  <div className="fw-bold small">Availability</div>
                  <div className="small text-muted">Mon – Sat, 9:00 AM – 7:00 PM IST</div>
                </div>
              </div>

              <div className="p-3 bg-kr-yellow-soft rounded-3 border mt-4 small" style={{ background: '#FFF6D6' }}>
                <strong>Looking for a room?</strong> Please contact the respective room owner directly
                from the room details page using Call Owner or WhatsApp.
              </div>
            </div>
          </div>

          <div className="col-12 col-md-7">
            <div className="kr-card-panel">
              <h2 className="h5 fw-bold mb-3">Send Us a Message</h2>
              {sent ? (
                <div className="text-center py-4">
                  <FaCheckCircle size={40} className="text-success mb-2" />
                  <h3 className="h6 fw-bold">Thank you for reaching out!</h3>
                  <p className="small text-muted">
                    This demo contact form records your submission locally for preview purposes.
                  </p>
                  <button
                    type="button"
                    className="btn btn-kr-yellow btn-sm"
                    onClick={() => setSent(false)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold" htmlFor="c-name">
                      Your Name
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      className="form-control"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold" htmlFor="c-email">
                      Email or Mobile
                    </label>
                    <input
                      id="c-email"
                      type="text"
                      className="form-control"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold" htmlFor="c-msg">
                      Message
                    </label>
                    <textarea
                      id="c-msg"
                      rows={4}
                      className="form-control"
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-kr-yellow px-4">
                    Submit Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
