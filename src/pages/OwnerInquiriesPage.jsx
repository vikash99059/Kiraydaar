import { useEffect, useState } from 'react';
import { FaPhoneAlt } from 'react-icons/fa';
import OwnerSidebar from '../components/OwnerSidebar';
import { kiryedarApi } from '../api/kiryedarApi';
import { formatDateTime } from '../utils/format';

export default function OwnerInquiriesPage() {
  const [inquiries, setInquiries] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    kiryedarApi
      .getInquiries()
      .then(setInquiries)
      .catch(() => setError('Could not load customer inquiries.'))
      .finally(() => setLoading(false));
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      const updated = await kiryedarApi.updateInquiryStatus(id, status);
      setInquiries((prev) => prev.map((inq) => (inq.id === id ? updated : inq)));
    } catch {
      alert('Failed to update inquiry status.');
    }
  };

  const filtered = inquiries.filter(
    (inq) => statusFilter === 'All' || inq.inquiryStatus === statusFilter
  );

  return (
    <div className="kr-owner-shell">
      <OwnerSidebar />
      <main className="kr-owner-main">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
          <div>
            <h1 className="h4 fw-bolder mb-1">Customer Inquiries</h1>
            <p className="small text-muted mb-0">
              Students who submitted the optional inquiry form for your rooms.
            </p>
          </div>
          <div className="d-flex flex-wrap gap-1">
            {['All', 'New', 'Contacted', 'Closed'].map((st) => (
              <button
                key={st}
                type="button"
                className={`kr-pill-toggle ${statusFilter === st ? 'active' : ''}`}
                onClick={() => setStatusFilter(st)}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-warning" role="status" />
          </div>
        ) : error ? (
          <div className="alert alert-danger">{error}</div>
        ) : filtered.length === 0 ? (
          <div className="kr-card-panel text-center py-5">
            <p className="small text-muted mb-0">
              No inquiries found for this filter.
            </p>
          </div>
        ) : (
          <div className="kr-card-panel p-0 overflow-hidden">
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th className="ps-4">Student</th>
                    <th>Room</th>
                    <th>Message</th>
                    <th>Date</th>
                    <th className="pe-4">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((inq) => (
                    <tr key={inq.id}>
                      <td className="ps-4">
                        <div className="fw-semibold small">{inq.customerName}</div>
                        <a
                          href={`tel:${inq.customerMobile}`}
                          className="small text-decoration-none text-dark d-inline-flex align-items-center gap-1"
                        >
                          <FaPhoneAlt size={10} className="text-kr-gold" /> {inq.customerMobile}
                        </a>
                      </td>
                      <td className="small">
                        <div className="fw-semibold">{inq.roomTitle}</div>
                        <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                          {inq.roomLocality}
                        </div>
                      </td>
                      <td className="small text-secondary" style={{ maxWidth: 320 }}>
                        {inq.message}
                      </td>
                      <td className="small text-muted text-nowrap">{formatDateTime(inq.createdAt)}</td>
                      <td className="pe-4">
                        <select
                          aria-label={`Status for inquiry from ${inq.customerName}`}
                          className="form-select form-select-sm fw-semibold"
                          style={{ width: 124 }}
                          value={inq.inquiryStatus}
                          onChange={(e) => handleStatusUpdate(inq.id, e.target.value)}
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Closed">Closed</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
