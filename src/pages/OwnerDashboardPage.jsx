import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaPlusCircle,
  FaPhoneAlt,
  FaWhatsapp,
  FaEye,
  FaEnvelopeOpenText,
  FaBed,
  FaCheckCircle,
  FaTimesCircle,
  FaExternalLinkAlt,
  FaInfoCircle,
  FaClock,
} from 'react-icons/fa';
import OwnerSidebar from '../components/OwnerSidebar';
import { kiryedarApi } from '../api/kiryedarApi';
import { resolveMediaUrl } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { formatDateTime, formatINR } from '../utils/format';

export default function OwnerDashboardPage() {
  const { owner } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    kiryedarApi
      .getDashboard()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  const eventMeta = (type) => {
    if (type === 'CALL_CLICK')
      return { text: 'Call Click', icon: <FaPhoneAlt size={9} />, cls: 'bg-warning-subtle text-dark border border-warning-subtle' };
    if (type === 'WHATSAPP_CLICK')
      return { text: 'WhatsApp Click', icon: <FaWhatsapp size={10} />, cls: 'bg-success-subtle text-success border border-success-subtle' };
    return { text: 'Room View', icon: <FaEye size={9} />, cls: 'bg-primary-subtle text-primary border border-primary-subtle' };
  };

  const inqStatusBadge = (status) => {
    if (status === 'New') return 'bg-warning-subtle text-dark border border-warning-subtle';
    if (status === 'Contacted') return 'bg-info-subtle text-info-emphasis border border-info-subtle';
    return 'bg-light text-secondary border';
  };

  const getInitials = (name) =>
    (name || 'ST')
      .replace(' (DEMO)', '')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0])
      .join('')
      .toUpperCase();

  const totalEng = data ? Math.max(1, data.totalViews + data.totalCallClicks + data.totalWhatsappClicks) : 1;
  const firstName = (owner?.fullName || 'Owner').replace(' (DEMO)', '').split(' ')[0];

  return (
    <div className="kr-owner-shell">
      <OwnerSidebar />
      <main className="kr-owner-main">
        {/* Compact Executive Header Strip */}
        <div className="kr-dash-header">
          <div>
            <div className="d-flex align-items-center gap-2">
              <h1 className="fw-bolder mb-0" style={{ fontSize: '1.08rem' }}>
                Welcome back, {firstName}
              </h1>
              {!loading && data && (
                <span
                  className="badge rounded-pill"
                  style={{
                    fontSize: '0.62rem',
                    background: '#FFF4C4',
                    color: '#7A5800',
                    border: '1px solid #F2D67B',
                  }}
                >
                  {data.availableRooms} Active · {data.newInquiries} New Inquiries
                </span>
              )}
            </div>
            <p className="text-muted mb-0" style={{ fontSize: '0.72rem' }}>
              Aurangabad, Bihar · Manage rooms, availability, inquiries &amp; click activity.
            </p>
          </div>
          <div className="d-flex align-items-center gap-2">
            <Link to="/" className="btn-kr-outline py-1 px-3" style={{ fontSize: '0.75rem' }}>
              <FaExternalLinkAlt size={10} /> View Site
            </Link>
            <Link to="/owner/add-room" className="btn-kr-yellow py-1 px-3" style={{ fontSize: '0.75rem' }}>
              <FaPlusCircle size={12} /> Add Room
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border spinner-border-sm text-warning" role="status" />
          </div>
        ) : (
          <>
            {/* 4 Sleek Top KPI Cards */}
            <div className="row g-2 g-md-3 mb-3">
              <div className="col-6 col-xl-3">
                <div className="kr-kpi-card" style={{ '--kpi-accent': '#F5C542' }}>
                  <div>
                    <div className="kr-kpi-label">Total Rooms</div>
                    <div className="kr-kpi-value">{data.totalRooms}</div>
                    <div className="kr-kpi-sub">Listed properties</div>
                  </div>
                  <div className="kr-kpi-icon" style={{ background: '#FFF7DC', color: '#B8860B' }}>
                    <FaBed />
                  </div>
                </div>
              </div>
              <div className="col-6 col-xl-3">
                <div className="kr-kpi-card" style={{ '--kpi-accent': '#1F9D4C' }}>
                  <div>
                    <div className="kr-kpi-label">Available</div>
                    <div className="kr-kpi-value" style={{ color: '#1F9D4C' }}>
                      {data.availableRooms}
                    </div>
                    <div className="kr-kpi-sub">Open for students</div>
                  </div>
                  <div className="kr-kpi-icon" style={{ background: '#E8F7EE', color: '#1F9D4C' }}>
                    <FaCheckCircle />
                  </div>
                </div>
              </div>
              <div className="col-6 col-xl-3">
                <div className="kr-kpi-card" style={{ '--kpi-accent': '#DC2626' }}>
                  <div>
                    <div className="kr-kpi-label">Occupied</div>
                    <div className="kr-kpi-value" style={{ color: '#DC2626' }}>
                      {data.occupiedRooms}
                    </div>
                    <div className="kr-kpi-sub">Currently filled</div>
                  </div>
                  <div className="kr-kpi-icon" style={{ background: '#FEECEC', color: '#DC2626' }}>
                    <FaTimesCircle />
                  </div>
                </div>
              </div>
              <div className="col-6 col-xl-3">
                <div className="kr-kpi-card" style={{ '--kpi-accent': '#2563EB' }}>
                  <div>
                    <div className="kr-kpi-label">Inquiries</div>
                    <div className="kr-kpi-value" style={{ color: '#1D4ED8' }}>
                      {data.totalInquiries}
                    </div>
                    <div className="kr-kpi-sub">{data.newInquiries} awaiting reply</div>
                  </div>
                  <div className="kr-kpi-icon" style={{ background: '#EBF2FF', color: '#2563EB' }}>
                    <FaEnvelopeOpenText />
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Engagement Progress Mini-Cards */}
            <div className="row g-2 g-md-3 mb-3">
              <div className="col-12 col-md-4">
                <div className="kr-eng-card">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-2">
                      <span
                        className="d-inline-flex align-items-center justify-content-center rounded-2"
                        style={{ width: 26, height: 26, background: '#EEF2FF', color: '#2563EB' }}
                      >
                        <FaEye size={12} />
                      </span>
                      <span className="fw-semibold text-secondary" style={{ fontSize: '0.73rem' }}>
                        Room Views
                      </span>
                    </div>
                    <span className="fw-bolder" style={{ fontSize: '1.05rem' }}>
                      {data.totalViews}
                    </span>
                  </div>
                  <div className="kr-eng-bar-track">
                    <div
                      className="kr-eng-bar-fill"
                      style={{
                        width: `${Math.round((data.totalViews / totalEng) * 100)}%`,
                        background: '#3B82F6',
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="kr-eng-card">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-2">
                      <span
                        className="d-inline-flex align-items-center justify-content-center rounded-2"
                        style={{ width: 26, height: 26, background: '#FFF7DC', color: '#B8860B' }}
                      >
                        <FaPhoneAlt size={10} />
                      </span>
                      <span className="fw-semibold text-secondary" style={{ fontSize: '0.73rem' }}>
                        Call Clicks
                      </span>
                    </div>
                    <span className="fw-bolder" style={{ fontSize: '1.05rem' }}>
                      {data.totalCallClicks}
                    </span>
                  </div>
                  <div className="kr-eng-bar-track">
                    <div
                      className="kr-eng-bar-fill"
                      style={{
                        width: `${Math.round((data.totalCallClicks / totalEng) * 100)}%`,
                        background: '#F5C542',
                      }}
                    />
                  </div>
                </div>
              </div>
              <div className="col-12 col-md-4">
                <div className="kr-eng-card">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center gap-2">
                      <span
                        className="d-inline-flex align-items-center justify-content-center rounded-2"
                        style={{ width: 26, height: 26, background: '#E8F7EE', color: '#1F9D4C' }}
                      >
                        <FaWhatsapp size={13} />
                      </span>
                      <span className="fw-semibold text-secondary" style={{ fontSize: '0.73rem' }}>
                        WhatsApp Clicks
                      </span>
                    </div>
                    <span className="fw-bolder" style={{ fontSize: '1.05rem' }}>
                      {data.totalWhatsappClicks}
                    </span>
                  </div>
                  <div className="kr-eng-bar-track">
                    <div
                      className="kr-eng-bar-fill"
                      style={{
                        width: `${Math.round((data.totalWhatsappClicks / totalEng) * 100)}%`,
                        background: '#25D366',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Balanced 2-Column Overview */}
            <div className="row g-3 mb-3">
              {/* My Rooms */}
              <div className="col-12 col-xl-6">
                <div className="kr-dash-panel">
                  <div className="kr-dash-panel-head">
                    <h2 className="kr-dash-panel-title">
                      <FaBed className="text-kr-gold" size={13} /> Recently Uploaded Rooms
                    </h2>
                    <Link
                      to="/owner/rooms"
                      className="fw-bold text-kr-gold"
                      style={{ fontSize: '0.7rem' }}
                    >
                      Manage All →
                    </Link>
                  </div>
                  <div className="kr-dash-panel-body d-flex flex-column gap-2">
                    {data.recentRooms.length === 0 ? (
                      <p className="small text-muted mb-0 py-2">No rooms uploaded yet.</p>
                    ) : (
                      data.recentRooms.map((r) => (
                        <Link
                          key={r.id}
                          to={`/owner/edit-room/${r.id}`}
                          className="kr-dash-room-row text-decoration-none text-dark"
                        >
                          <div className="d-flex align-items-center gap-2 min-w-0">
                            <img
                              src={resolveMediaUrl(r.coverImageUrl)}
                              alt={r.title}
                              className="rounded-2 border flex-shrink-0"
                              style={{ width: 48, height: 36, objectFit: 'cover' }}
                            />
                            <div className="min-w-0">
                              <div className="fw-bold text-truncate" style={{ fontSize: '0.76rem' }}>
                                {r.title}
                              </div>
                              <div className="text-muted" style={{ fontSize: '0.66rem' }}>
                                {r.locality} · <strong className="text-dark">{formatINR(r.monthlyRent)}</strong>/{r.rentUnit === 'Month' ? 'mo' : 'p/m'}
                              </div>
                            </div>
                          </div>
                          <span
                            className={`badge rounded-pill flex-shrink-0 ${
                              r.availabilityStatus === 'Available'
                                ? 'bg-success-subtle text-success border border-success-subtle'
                                : 'bg-danger-subtle text-danger border border-danger-subtle'
                            }`}
                            style={{ fontSize: '0.62rem' }}
                          >
                            {r.availabilityStatus}
                          </span>
                        </Link>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Recent Inquiries */}
              <div className="col-12 col-xl-6">
                <div className="kr-dash-panel">
                  <div className="kr-dash-panel-head">
                    <h2 className="kr-dash-panel-title">
                      <FaEnvelopeOpenText className="text-primary" size={12} /> Recent Inquiries
                    </h2>
                    <Link
                      to="/owner/inquiries"
                      className="fw-bold text-kr-gold"
                      style={{ fontSize: '0.7rem' }}
                    >
                      View All →
                    </Link>
                  </div>
                  <div className="kr-dash-panel-body d-flex flex-column gap-2">
                    {data.recentInquiries.length === 0 ? (
                      <p className="small text-muted mb-0 py-2">No student inquiries yet.</p>
                    ) : (
                      data.recentInquiries.slice(0, 4).map((inq) => (
                        <div key={inq.id} className="kr-dash-inq-row">
                          <div className="d-flex align-items-start gap-2 min-w-0">
                            <span className="kr-inq-avatar">{getInitials(inq.customerName)}</span>
                            <div className="min-w-0">
                              <div className="d-flex align-items-center gap-2">
                                <span className="fw-bold text-truncate" style={{ fontSize: '0.76rem' }}>
                                  {inq.customerName.replace(' (DEMO)', '')}
                                </span>
                                <a
                                  href={`tel:${inq.customerMobile}`}
                                  className="text-dark fw-semibold text-nowrap"
                                  style={{ fontSize: '0.66rem' }}
                                >
                                  <FaPhoneAlt size={8} className="text-kr-gold me-1" />
                                  {inq.customerMobile}
                                </a>
                              </div>
                              <div
                                className="text-muted text-truncate"
                                style={{ fontSize: '0.66rem', maxWidth: 320 }}
                              >
                                {inq.roomTitle}
                              </div>
                            </div>
                          </div>
                          <span
                            className={`badge rounded-pill flex-shrink-0 ${inqStatusBadge(inq.inquiryStatus)}`}
                            style={{ fontSize: '0.61rem' }}
                          >
                            {inq.inquiryStatus}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Activity Log Table */}
            <div className="kr-dash-panel">
              <div className="kr-dash-panel-head">
                <h2 className="kr-dash-panel-title">
                  <FaClock className="text-secondary" size={12} /> Recent Contact Button Clicks &amp; Views
                </h2>
                <span
                  className="text-muted d-inline-flex align-items-center gap-1"
                  style={{ fontSize: '0.65rem' }}
                >
                  <FaInfoCircle size={10} /> Click attempts only · calls/chats happen externally
                </span>
              </div>
              {data.recentContactEvents.length === 0 ? (
                <p className="small text-muted p-3 mb-0">No activity recorded yet.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0 kr-dash-table">
                    <thead>
                      <tr>
                        <th>Event</th>
                        <th>Room</th>
                        <th>Locality</th>
                        <th className="text-end">Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.recentContactEvents.slice(0, 10).map((ev) => {
                        const meta = eventMeta(ev.eventType);
                        return (
                          <tr key={ev.id}>
                            <td>
                              <span
                                className={`badge rounded-pill d-inline-flex align-items-center gap-1 ${meta.cls}`}
                                style={{ fontSize: '0.62rem' }}
                              >
                                {meta.icon} {meta.text}
                              </span>
                            </td>
                            <td className="fw-semibold">{ev.roomTitle}</td>
                            <td className="text-muted">{ev.roomLocality}</td>
                            <td className="text-muted text-end text-nowrap">
                              {formatDateTime(ev.createdAt)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
