import { useEffect, useState } from 'react';
import {
  FaShieldAlt,
  FaTachometerAlt,
  FaUserClock,
  FaUserCheck,
  FaStar,
  FaCog,
  FaSignOutAlt,
  FaExternalLinkAlt,
  FaSearch,
  FaTrash,
  FaCheck,
  FaTimes,
  FaBan,
  FaCheckCircle,
  FaDownload,
  FaRedoAlt,
  FaLock,
  FaUsers,
  FaPhoneAlt,
  FaFlag,
  FaPlus,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import KiryedarLogo from '../components/KiryedarLogo';
import { mockStore, resetDemoData } from '../data/mockStore';
import { formatDate } from '../utils/format';

const ADMIN_SESSION_KEY = 'kiryedar_superadmin_session';

const MODULES = [
  { id: 'overview', label: 'Dashboard', icon: FaTachometerAlt },
  { id: 'requests', label: 'Owner Requests', icon: FaUserClock },
  { id: 'owners', label: 'Approved Owners', icon: FaUserCheck },
  { id: 'reviews', label: 'Owner Reviews', icon: FaStar },
  { id: 'settings', label: 'Settings', icon: FaCog },
];

export default function SuperAdminPage() {
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(ADMIN_SESSION_KEY) || 'null');
    } catch {
      return null;
    }
  });

  // Login form state
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard state
  const [activeTab, setActiveTab] = useState('overview');
  const [dash, setDash] = useState(null);
  const [toast, setToast] = useState('');

  // Module filters
  const [reqFilter, setReqFilter] = useState('Pending');
  const [reqSearch, setReqSearch] = useState('');
  const [ownerFilter, setOwnerFilter] = useState('All');
  const [ownerSearch, setOwnerSearch] = useState('');
  const [reviewForm, setReviewForm] = useState({
    ownerId: '',
    rating: '5',
    tag: 'Verified & Cooperative',
    comment: '',
  });
  const [settingsForm, setSettingsForm] = useState(null);

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const refreshData = () => {
    const d = mockStore.getAdminDashboardData();
    setDash(d);
    setSettingsForm(d.settings);
    if (!reviewForm.ownerId && d.approvedOwners.length > 0) {
      setReviewForm((prev) => ({ ...prev, ownerId: String(d.approvedOwners[0].id) }));
    }
  };

  useEffect(() => {
    if (session) refreshData();
  }, [session]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await mockStore.adminLogin(identifier, password);
      localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(res));
      setSession(res);
    } catch (err) {
      setLoginError(err.response?.data?.error || 'Invalid credentials.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(ADMIN_SESSION_KEY);
    setSession(null);
    setIdentifier('');
    setPassword('');
    setLoginError('');
  };

  const handleApprove = (owner) => {
    setDash(mockStore.adminSetOwnerApproval(owner.id, 'Approved', 'Approved by Super Admin'));
    notify(`${owner.fullName.replace(' (DEMO)', '')} moved to Approved Owners.`);
  };

  const handleReject = (owner) => {
    setDash(mockStore.adminSetOwnerApproval(owner.id, 'Rejected', 'Rejected by Super Admin'));
    notify(`${owner.fullName.replace(' (DEMO)', '')} marked Rejected.`);
  };

  const handleToggleSuspend = (owner) => {
    setDash(mockStore.adminToggleOwnerStatus(owner.id));
    notify(
      `${owner.fullName.replace(' (DEMO)', '')} is now ${
        owner.accountStatus === 'Suspended' ? 'Active' : 'Suspended'
      }.`
    );
  };

  const handleDeleteOwner = (owner) => {
    if (!window.confirm(`Permanently delete owner account "${owner.fullName}"?`)) return;
    setDash(mockStore.adminDeleteOwner(owner.id));
    notify('Owner account deleted permanently.');
  };

  const handleExport = () => {
    const blob = new Blob([mockStore.adminExportJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kiryedar-owners-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Owners backup JSON downloaded.');
  };

  const getInitials = (name) =>
    (name || 'OW')
      .replace(' (DEMO)', '')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0])
      .join('')
      .toUpperCase();

  // ===========================================================================
  // 1. COMPACT SPLIT-IMAGE SUPER ADMIN LOGIN
  // ===========================================================================
  if (!session) {
    return (
      <div
        className="min-vh-100 d-flex align-items-center justify-content-center p-3"
        style={{
          background:
            'radial-gradient(circle at 12% 18%, rgba(245,197,66,0.22), transparent 40%), linear-gradient(135deg, #16171C 0%, #242730 100%)',
        }}
      >
        <div
          className="bg-white rounded-4 shadow-lg overflow-hidden w-100"
          style={{ maxWidth: 740, border: '1px solid rgba(255,255,255,0.12)' }}
        >
          <div className="row g-0">
            {/* Left Side: Attractive Image Panel */}
            <div className="col-12 col-md-5 position-relative d-none d-md-block">
              <img
                src="/images/cat-pg.jpg"
                alt="Kiraydaar Aurangabad Property Owners"
                className="w-100 h-100"
                style={{ objectFit: 'cover', minHeight: 400 }}
              />
              <div
                className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-between p-4"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(20,21,26,0.72) 0%, rgba(20,21,26,0.45) 45%, rgba(20,21,26,0.88) 100%)',
                }}
              >
                <div>
                  <KiryedarLogo variant="dark" showTagline={false} compact />
                </div>
                <div>
                  <span
                    className="badge rounded-pill mb-2 d-inline-flex align-items-center gap-1"
                    style={{
                      background: '#F5C542',
                      color: '#1A1A1A',
                      fontSize: '0.62rem',
                      fontWeight: 800,
                    }}
                  >
                    <FaShieldAlt size={9} /> OWNER GOVERNANCE
                  </span>
                  <h2 className="h6 fw-bolder text-white mb-1 lh-sm">
                    Approve &amp; Manage Room Owners
                  </h2>
                  <p className="mb-0" style={{ fontSize: '0.7rem', color: '#D1D5DB', lineHeight: 1.5 }}>
                    Review new owner registrations, approve trusted landlords, and manage account access in Aurangabad, Bihar.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side: Sleek Compact Login Form */}
            <div className="col-12 col-md-7 p-4 d-flex flex-column justify-content-center">
              <div className="mb-3">
                <div className="d-md-none mb-2">
                  <KiryedarLogo showTagline={false} compact />
                </div>
                <span
                  className="badge rounded-pill mb-2"
                  style={{
                    fontSize: '0.6rem',
                    background: '#1E1F24',
                    color: '#F5C542',
                    letterSpacing: '0.06em',
                  }}
                >
                  SUPER ADMIN
                </span>
                <h1 className="h5 fw-bolder mb-1">Welcome Back</h1>
                <p className="text-muted mb-0" style={{ fontSize: '0.74rem' }}>
                  Sign in to review owner registrations &amp; accounts.
                </p>
              </div>

              {loginError && (
                <div className="alert alert-danger py-2 mb-3" style={{ fontSize: '0.74rem' }}>
                  {loginError}
                </div>
              )}

              <form onSubmit={handleLogin}>
                <div className="mb-2">
                  <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.73rem' }} htmlFor="sa-id">
                    Admin Email / Username
                  </label>
                  <input
                    id="sa-id"
                    type="text"
                    className="form-control form-control-sm py-2"
                    style={{ fontSize: '0.8rem' }}
                    placeholder="admin@kiryedar.com"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.73rem' }} htmlFor="sa-pw">
                    Password
                  </label>
                  <input
                    id="sa-pw"
                    type="password"
                    className="form-control form-control-sm py-2"
                    style={{ fontSize: '0.8rem' }}
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn-kr-yellow w-100 py-2"
                  style={{ fontSize: '0.82rem' }}
                  disabled={loggingIn}
                >
                  <FaLock size={11} /> {loggingIn ? 'Signing in...' : 'Sign In to Dashboard'}
                </button>
              </form>

              <div
                className="d-flex align-items-center justify-content-between gap-2 p-2 px-3 bg-kr-grey rounded-3 border mt-3"
                style={{ fontSize: '0.69rem' }}
              >
                <div className="text-muted lh-sm">
                  <strong className="text-dark">Demo:</strong>{' '}
                  <code>admin@kiryedar.com</code> / <code>Admin@123</code>
                </div>
                <button
                  type="button"
                  className="btn-kr-outline py-1 px-2 flex-shrink-0"
                  style={{ fontSize: '0.66rem', borderRadius: 7 }}
                  onClick={() => {
                    setIdentifier('admin@kiryedar.com');
                    setPassword('Admin@123');
                  }}
                >
                  Auto Fill
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!dash) return null;

  const { kpis, pendingRequests, rejectedRequests, approvedOwners, ownerReviews } = dash;
  const totalReqPool = Math.max(1, kpis.totalOwners);

  const visibleRequests = (
    reqFilter === 'Pending'
      ? pendingRequests
      : reqFilter === 'Rejected'
      ? rejectedRequests
      : [...pendingRequests, ...rejectedRequests]
  ).filter((o) => {
    const q = reqSearch.trim().toLowerCase();
    return (
      !q ||
      o.fullName.toLowerCase().includes(q) ||
      o.email.toLowerCase().includes(q) ||
      o.mobile.includes(q) ||
      o.address.toLowerCase().includes(q)
    );
  });

  const visibleApproved = approvedOwners.filter((o) => {
    const matchesStatus =
      ownerFilter === 'All' ||
      (ownerFilter === 'Active' && o.accountStatus !== 'Suspended') ||
      (ownerFilter === 'Suspended' && o.accountStatus === 'Suspended');
    const q = ownerSearch.trim().toLowerCase();
    const matchesQ =
      !q ||
      o.fullName.toLowerCase().includes(q) ||
      o.email.toLowerCase().includes(q) ||
      o.mobile.includes(q);
    return matchesStatus && matchesQ;
  });

  // ===========================================================================
  // 2. OWNER-ONLY SUPER ADMIN DASHBOARD
  // ===========================================================================
  return (
    <div className="kr-owner-shell" style={{ height: '100vh' }}>
      {/* Fixed Dark Left Sidebar */}
      <aside className="kr-owner-sidebar" aria-label="Super admin navigation">
        <div className="px-2 pb-2 mb-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <KiryedarLogo variant="dark" showTagline={false} compact />
        </div>

        <div className="kr-owner-card">
          <div className="kr-owner-avatar">SA</div>
          <div className="min-w-0">
            <div className="fw-bold text-white text-truncate" style={{ fontSize: '0.78rem' }}>
              Super Admin
            </div>
            <span
              className="badge"
              style={{
                fontSize: '0.54rem',
                background: 'rgba(245,197,66,0.2)',
                color: '#F5C542',
              }}
            >
              OWNER CONTROL
            </span>
          </div>
        </div>

        <div className="kr-owner-nav-list">
          <div className="kr-sidebar-section-label">Owner Modules</div>
          {MODULES.map((m) => {
            const Icon = m.icon;
            const badge = m.id === 'requests' && kpis.pendingCount > 0 ? kpis.pendingCount : 0;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveTab(m.id)}
                className={`kr-sidebar-link ${activeTab === m.id ? 'active' : ''}`}
              >
                <span className="kr-sidebar-link-main">
                  <Icon size={13} /> {m.label}
                </span>
                {badge > 0 && <span className="kr-sidebar-badge">{badge}</span>}
              </button>
            );
          })}

          <div className="kr-sidebar-section-label mt-2">Quick Links</div>
          <a href="/" target="_blank" rel="noopener noreferrer" className="kr-sidebar-link">
            <span className="kr-sidebar-link-main">
              <FaExternalLinkAlt size={11} /> Live Site
            </span>
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="kr-sidebar-link d-lg-none"
            style={{ color: '#F87171' }}
          >
            <span className="kr-sidebar-link-main">
              <FaSignOutAlt size={12} /> Logout
            </span>
          </button>
        </div>

        <div
          className="mt-auto pt-2 d-none d-lg-block"
          style={{ borderTop: '1px solid rgba(255,255,255,0.09)' }}
        >
          <button
            type="button"
            onClick={handleLogout}
            className="kr-sidebar-link"
            style={{ color: '#F87171' }}
          >
            <span className="kr-sidebar-link-main">
              <FaSignOutAlt size={13} /> Logout
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="kr-owner-main">
        {/* Header Bar */}
        <div className="kr-dash-header">
          <div>
            <div className="d-flex align-items-center gap-2">
              <h1 className="fw-bolder mb-0" style={{ fontSize: '1.05rem' }}>
                {MODULES.find((m) => m.id === activeTab)?.label}
              </h1>
              <span
                className="badge rounded-pill"
                style={{ fontSize: '0.58rem', background: '#1E1F24', color: '#F5C542' }}
              >
                Owners Only
              </span>
            </div>
            <p className="text-muted mb-0" style={{ fontSize: '0.7rem' }}>
              Approve or reject owner registrations, manage active accounts, and review owner conduct.
            </p>
          </div>

          <div className="d-flex align-items-center gap-2">
            {toast && (
              <span
                className="badge bg-success-subtle text-success border border-success-subtle px-2 py-1"
                style={{ fontSize: '0.67rem' }}
              >
                {toast}
              </span>
            )}
            <button
              type="button"
              onClick={handleExport}
              className="btn-kr-outline py-1 px-3"
              style={{ fontSize: '0.73rem' }}
            >
              <FaDownload size={10} /> Export Owners
            </button>
          </div>
        </div>

        {/* ===================== 1. DASHBOARD OVERVIEW (OWNER ONLY) ===================== */}
        {activeTab === 'overview' && (
          <>
            {/* 4 Minimal Owner KPI Cards — NO Avg Rent, NO Total Inquiries */}
            <div className="row g-2 g-md-3 mb-3">
              <div className="col-6 col-xl-3">
                <div className="kr-kpi-card" style={{ '--kpi-accent': '#F5C542' }}>
                  <div>
                    <div className="kr-kpi-label">Total Owners</div>
                    <div className="kr-kpi-value">{kpis.totalOwners}</div>
                    <div className="kr-kpi-sub">All owner records</div>
                  </div>
                  <div className="kr-kpi-icon" style={{ background: '#FFF7DC', color: '#B8860B' }}>
                    <FaUsers />
                  </div>
                </div>
              </div>
              <div className="col-6 col-xl-3">
                <div className="kr-kpi-card" style={{ '--kpi-accent': '#F59E0B' }}>
                  <div>
                    <div className="kr-kpi-label">Pending Requests</div>
                    <div className="kr-kpi-value" style={{ color: '#D97706' }}>
                      {kpis.pendingCount}
                    </div>
                    <div className="kr-kpi-sub">Needs approval</div>
                  </div>
                  <div className="kr-kpi-icon" style={{ background: '#FEF3C7', color: '#D97706' }}>
                    <FaUserClock />
                  </div>
                </div>
              </div>
              <div className="col-6 col-xl-3">
                <div className="kr-kpi-card" style={{ '--kpi-accent': '#1F9D4C' }}>
                  <div>
                    <div className="kr-kpi-label">Approved Owners</div>
                    <div className="kr-kpi-value" style={{ color: '#1F9D4C' }}>
                      {kpis.approvedCount}
                    </div>
                    <div className="kr-kpi-sub">{kpis.activeCount} active now</div>
                  </div>
                  <div className="kr-kpi-icon" style={{ background: '#E8F7EE', color: '#1F9D4C' }}>
                    <FaUserCheck />
                  </div>
                </div>
              </div>
              <div className="col-6 col-xl-3">
                <div className="kr-kpi-card" style={{ '--kpi-accent': '#DC2626' }}>
                  <div>
                    <div className="kr-kpi-label">Suspended / Rejected</div>
                    <div className="kr-kpi-value" style={{ color: '#DC2626' }}>
                      {kpis.suspendedCount + kpis.rejectedCount}
                    </div>
                    <div className="kr-kpi-sub">
                      {kpis.suspendedCount} susp. · {kpis.rejectedCount} rej.
                    </div>
                  </div>
                  <div className="kr-kpi-icon" style={{ background: '#FEECEC', color: '#DC2626' }}>
                    <FaBan />
                  </div>
                </div>
              </div>
            </div>

            {/* Compact Owner Graphs Row (Donut + Bar Chart — pure SVG, zero extra packages) */}
            {(() => {
              const donutRadius = 42;
              const circumference = 2 * Math.PI * donutRadius;
              const segments = [
                { label: 'Approved', value: kpis.approvedCount, color: '#1F9D4C' },
                { label: 'Pending', value: kpis.pendingCount, color: '#F5C542' },
                { label: 'Suspended', value: kpis.suspendedCount, color: '#F97316' },
                { label: 'Rejected', value: kpis.rejectedCount, color: '#DC2626' },
              ];
              let offset = 0;
              const barData = [
                { label: 'Approved', value: kpis.approvedCount, color: '#1F9D4C' },
                { label: 'Active', value: kpis.activeCount, color: '#2563EB' },
                { label: 'Pending', value: kpis.pendingCount, color: '#F5C542' },
                { label: 'Susp.', value: kpis.suspendedCount, color: '#F97316' },
                { label: 'Rejected', value: kpis.rejectedCount, color: '#DC2626' },
              ];
              const maxBar = Math.max(1, ...barData.map((b) => b.value));

              return (
                <div className="row g-3 mb-3">
                  {/* Donut Chart Card */}
                  <div className="col-12 col-lg-5">
                    <div className="kr-dash-panel">
                      <div className="kr-dash-panel-head">
                        <h2 className="kr-dash-panel-title">Owner Verification Split</h2>
                        <span className="text-muted" style={{ fontSize: '0.65rem' }}>
                          {kpis.totalOwners} total
                        </span>
                      </div>
                      <div className="kr-dash-panel-body d-flex align-items-center justify-content-around gap-3 py-3">
                        <svg width="112" height="112" viewBox="0 0 112 112" aria-label="Owner status donut chart">
                          <circle
                            cx="56"
                            cy="56"
                            r={donutRadius}
                            fill="none"
                            stroke="#EEF0F4"
                            strokeWidth="13"
                          />
                          {segments.map((seg) => {
                            if (seg.value <= 0) return null;
                            const segLen = (seg.value / totalReqPool) * circumference;
                            const dashArray = `${segLen} ${circumference - segLen}`;
                            const curOffset = -offset;
                            offset += segLen;
                            return (
                              <circle
                                key={seg.label}
                                cx="56"
                                cy="56"
                                r={donutRadius}
                                fill="none"
                                stroke={seg.color}
                                strokeWidth="13"
                                strokeDasharray={dashArray}
                                strokeDashoffset={curOffset}
                                transform="rotate(-90 56 56)"
                                style={{ transition: 'stroke-dasharray 0.35s ease' }}
                              >
                                <title>{`${seg.label}: ${seg.value}`}</title>
                              </circle>
                            );
                          })}
                          <text
                            x="56"
                            y="52"
                            textAnchor="middle"
                            fontSize="18"
                            fontWeight="800"
                            fill="#292929"
                            fontFamily="Plus Jakarta Sans, sans-serif"
                          >
                            {kpis.totalOwners}
                          </text>
                          <text
                            x="56"
                            y="66"
                            textAnchor="middle"
                            fontSize="8.5"
                            fontWeight="600"
                            fill="#6B7280"
                          >
                            OWNERS
                          </text>
                        </svg>

                        <div className="d-flex flex-column gap-2 flex-grow-1" style={{ maxWidth: 165 }}>
                          {segments.map((seg) => {
                            const pct = Math.round((seg.value / totalReqPool) * 100);
                            return (
                              <div key={seg.label} className="d-flex align-items-center justify-content-between" style={{ fontSize: '0.72rem' }}>
                                <span className="d-inline-flex align-items-center gap-2 text-secondary fw-semibold">
                                  <span
                                    className="rounded-circle flex-shrink-0"
                                    style={{ width: 8, height: 8, background: seg.color }}
                                  />
                                  {seg.label}
                                </span>
                                <span className="fw-bold text-dark">
                                  {seg.value}{' '}
                                  <span className="text-muted fw-normal" style={{ fontSize: '0.64rem' }}>
                                    ({pct}%)
                                  </span>
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bar Chart Card */}
                  <div className="col-12 col-lg-7">
                    <div className="kr-dash-panel">
                      <div className="kr-dash-panel-head">
                        <h2 className="kr-dash-panel-title">Owner Status Graph</h2>
                        <span className="text-muted" style={{ fontSize: '0.65rem' }}>
                          Live account breakdown
                        </span>
                      </div>
                      <div className="kr-dash-panel-body py-3">
                        <svg
                          viewBox="0 0 360 124"
                          className="w-100"
                          style={{ height: 112, display: 'block' }}
                          aria-label="Owner status bar chart"
                        >
                          {/* Subtle horizontal grid lines */}
                          {[16, 44, 72, 100].map((y) => (
                            <line
                              key={y}
                              x1="12"
                              x2="348"
                              y1={y}
                              y2={y}
                              stroke="#EEF0F4"
                              strokeDasharray={y === 100 ? undefined : '3 3'}
                            />
                          ))}
                          {barData.map((bar, idx) => {
                            const slotWidth = 320 / barData.length;
                            const barWidth = 34;
                            const x = 20 + idx * slotWidth + (slotWidth - barWidth) / 2;
                            const barH = Math.max(bar.value > 0 ? 6 : 2, (bar.value / maxBar) * 76);
                            const y = 100 - barH;
                            return (
                              <g key={bar.label}>
                                <rect
                                  x={x}
                                  y={y}
                                  width={barWidth}
                                  height={barH}
                                  rx="6"
                                  fill={bar.color}
                                  style={{ transition: 'height 0.35s ease, y 0.35s ease' }}
                                >
                                  <title>{`${bar.label}: ${bar.value}`}</title>
                                </rect>
                                <text
                                  x={x + barWidth / 2}
                                  y={y - 5}
                                  textAnchor="middle"
                                  fontSize="10"
                                  fontWeight="800"
                                  fill="#292929"
                                >
                                  {bar.value}
                                </text>
                                <text
                                  x={x + barWidth / 2}
                                  y="116"
                                  textAnchor="middle"
                                  fontSize="9.5"
                                  fontWeight="600"
                                  fill="#6B7280"
                                >
                                  {bar.label}
                                </text>
                              </g>
                            );
                          })}
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* 2-Column Live Action Panels */}
            <div className="row g-3">
              <div className="col-12 col-xl-6">
                <div className="kr-dash-panel">
                  <div className="kr-dash-panel-head">
                    <h2 className="kr-dash-panel-title">
                      <FaUserClock className="text-warning" size={12} /> Pending Registration Requests
                    </h2>
                    <button
                      type="button"
                      className="btn btn-link p-0 fw-bold text-kr-gold text-decoration-none"
                      style={{ fontSize: '0.69rem' }}
                      onClick={() => setActiveTab('requests')}
                    >
                      Open Queue →
                    </button>
                  </div>
                  <div className="kr-dash-panel-body d-flex flex-column gap-2">
                    {pendingRequests.length === 0 ? (
                      <p className="small text-muted py-3 text-center mb-0">
                        All owner registrations have been reviewed.
                      </p>
                    ) : (
                      pendingRequests.slice(0, 4).map((o) => (
                        <div key={o.id} className="kr-dash-room-row flex-wrap">
                          <div className="d-flex align-items-center gap-2 min-w-0">
                            <span className="kr-inq-avatar" style={{ background: '#FEF3C7', color: '#B45309' }}>
                              {getInitials(o.fullName)}
                            </span>
                            <div className="min-w-0">
                              <div className="fw-bold text-truncate" style={{ fontSize: '0.76rem' }}>
                                {o.fullName.replace(' (DEMO)', '')}
                              </div>
                              <div className="text-muted text-truncate" style={{ fontSize: '0.65rem' }}>
                                <FaPhoneAlt size={8} className="me-1" />{o.mobile} · {o.address}
                              </div>
                            </div>
                          </div>
                          <div className="btn-group btn-group-sm" role="group" aria-label="Approve or Reject">
                            <button
                              type="button"
                              className="btn btn-success py-0 px-2 fw-bold"
                              style={{ fontSize: '0.66rem' }}
                              onClick={() => handleApprove(o)}
                            >
                              <FaCheck size={9} /> Approve
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline-danger py-0 px-2 fw-bold"
                              style={{ fontSize: '0.66rem' }}
                              onClick={() => handleReject(o)}
                            >
                              <FaTimes size={9} /> Reject
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              <div className="col-12 col-xl-6">
                <div className="kr-dash-panel">
                  <div className="kr-dash-panel-head">
                    <h2 className="kr-dash-panel-title">
                      <FaUserCheck className="text-success" size={12} /> Recent Approved Owners
                    </h2>
                    <button
                      type="button"
                      className="btn btn-link p-0 fw-bold text-kr-gold text-decoration-none"
                      style={{ fontSize: '0.69rem' }}
                      onClick={() => setActiveTab('owners')}
                    >
                      Manage All →
                    </button>
                  </div>
                  <div className="kr-dash-panel-body d-flex flex-column gap-2">
                    {approvedOwners.slice(0, 4).map((o) => (
                      <div key={o.id} className="kr-dash-room-row">
                        <div className="d-flex align-items-center gap-2 min-w-0">
                          <span className="kr-inq-avatar" style={{ background: '#E8F7EE', color: '#1F9D4C' }}>
                            {getInitials(o.fullName)}
                          </span>
                          <div className="min-w-0">
                            <div className="fw-bold text-truncate" style={{ fontSize: '0.76rem' }}>
                              {o.fullName.replace(' (DEMO)', '')}
                            </div>
                            <div className="text-muted text-truncate" style={{ fontSize: '0.65rem' }}>
                              {o.address} · {o.mobile}
                            </div>
                          </div>
                        </div>
                        <span
                          className={`badge rounded-pill ${
                            o.accountStatus === 'Suspended'
                              ? 'bg-danger-subtle text-danger border border-danger-subtle'
                              : 'bg-success-subtle text-success border border-success-subtle'
                          }`}
                          style={{ fontSize: '0.61rem' }}
                        >
                          {o.accountStatus}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* ===================== 2. OWNER REGISTRATION REQUESTS ===================== */}
        {activeTab === 'requests' && (
          <div className="kr-dash-panel">
            <div className="kr-dash-panel-head flex-wrap">
              <div className="d-flex flex-wrap align-items-center gap-2">
                <h2 className="kr-dash-panel-title">
                  <FaUserClock className="text-warning" size={13} /> Registration Requests ({visibleRequests.length})
                </h2>
                <div className="d-flex gap-1">
                  {['Pending', 'Rejected', 'All'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`kr-pill-toggle ${reqFilter === st ? 'active' : ''}`}
                      onClick={() => setReqFilter(st)}
                    >
                      {st}
                      {st === 'Pending' && ` (${pendingRequests.length})`}
                      {st === 'Rejected' && ` (${rejectedRequests.length})`}
                    </button>
                  ))}
                </div>
              </div>
              <div className="input-group input-group-sm" style={{ maxWidth: 230 }}>
                <span className="input-group-text bg-white border-end-0">
                  <FaSearch size={10} className="text-muted" />
                </span>
                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="Search applicant..."
                  value={reqSearch}
                  onChange={(e) => setReqSearch(e.target.value)}
                  style={{ fontSize: '0.74rem' }}
                />
              </div>
            </div>

            {visibleRequests.length === 0 ? (
              <div className="text-center py-5 text-muted small">
                No {reqFilter.toLowerCase()} owner registration requests found.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0 kr-dash-table">
                  <thead>
                    <tr>
                      <th>Owner Applicant</th>
                      <th>Contact</th>
                      <th>Address / Note</th>
                      <th>Status</th>
                      <th>Applied</th>
                      <th className="text-end">Decision Toggle</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleRequests.map((o) => (
                      <tr key={o.id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <span className="kr-inq-avatar" style={{ background: '#FEF3C7', color: '#B45309' }}>
                              {getInitials(o.fullName)}
                            </span>
                            <div>
                              <div className="fw-bold">{o.fullName}</div>
                              <div className="text-muted" style={{ fontSize: '0.64rem' }}>
                                {o.city}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div>{o.email}</div>
                          <div className="text-muted" style={{ fontSize: '0.65rem' }}>
                            📞 {o.mobile}
                          </div>
                        </td>
                        <td>
                          <div className="small">
                            <FaMapMarkerAlt size={9} className="text-kr-gold me-1" />
                            {o.address || '—'}
                          </div>
                          <div className="text-muted" style={{ fontSize: '0.63rem' }}>
                            {o.idProofNote}
                          </div>
                        </td>
                        <td>
                          <span
                            className={`badge rounded-pill ${
                              o.approvalStatus === 'Pending'
                                ? 'bg-warning-subtle text-dark border border-warning-subtle'
                                : 'bg-danger-subtle text-danger border border-danger-subtle'
                            }`}
                            style={{ fontSize: '0.62rem' }}
                          >
                            {o.approvalStatus}
                          </span>
                        </td>
                        <td className="text-muted text-nowrap">{formatDate(o.createdAt)}</td>
                        <td className="text-end text-nowrap">
                          <div className="d-inline-flex align-items-center gap-1">
                            <div className="btn-group btn-group-sm" role="group" aria-label="Approve or reject toggle">
                              <button
                                type="button"
                                className={`btn py-1 px-2 fw-bold ${
                                  o.approvalStatus === 'Approved' ? 'btn-success' : 'btn-outline-success'
                                }`}
                                style={{ fontSize: '0.67rem' }}
                                onClick={() => handleApprove(o)}
                              >
                                <FaCheck size={9} /> Approve
                              </button>
                              <button
                                type="button"
                                className={`btn py-1 px-2 fw-bold ${
                                  o.approvalStatus === 'Rejected' ? 'btn-danger' : 'btn-outline-danger'
                                }`}
                                style={{ fontSize: '0.67rem' }}
                                onClick={() => handleReject(o)}
                              >
                                <FaTimes size={9} /> Reject
                              </button>
                            </div>
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-secondary py-1 px-2"
                              title="Delete request"
                              onClick={() => handleDeleteOwner(o)}
                            >
                              <FaTrash size={10} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ===================== 3. APPROVED OWNERS ===================== */}
        {activeTab === 'owners' && (
          <div className="kr-dash-panel">
            <div className="kr-dash-panel-head flex-wrap">
              <div className="d-flex flex-wrap align-items-center gap-2">
                <h2 className="kr-dash-panel-title">
                  <FaUserCheck className="text-success" size={13} /> Approved Owners ({visibleApproved.length})
                </h2>
                <div className="d-flex gap-1">
                  {['All', 'Active', 'Suspended'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`kr-pill-toggle ${ownerFilter === st ? 'active' : ''}`}
                      onClick={() => setOwnerFilter(st)}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
              <div className="input-group input-group-sm" style={{ maxWidth: 230 }}>
                <span className="input-group-text bg-white border-end-0">
                  <FaSearch size={10} className="text-muted" />
                </span>
                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="Search approved owner..."
                  value={ownerSearch}
                  onChange={(e) => setOwnerSearch(e.target.value)}
                  style={{ fontSize: '0.74rem' }}
                />
              </div>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0 kr-dash-table">
                <thead>
                  <tr>
                    <th>Owner</th>
                    <th>Contact</th>
                    <th>Locality / Note</th>
                    <th>Account Toggle</th>
                    <th>Approved</th>
                    <th className="text-end">Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleApproved.map((o) => {
                    const isActive = o.accountStatus !== 'Suspended';
                    return (
                      <tr key={o.id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <span
                              className="kr-inq-avatar"
                              style={{
                                background: isActive ? '#E8F7EE' : '#FEECEC',
                                color: isActive ? '#1F9D4C' : '#DC2626',
                              }}
                            >
                              {getInitials(o.fullName)}
                            </span>
                            <div>
                              <div className="fw-bold">{o.fullName}</div>
                              <span
                                className="badge bg-success-subtle text-success border border-success-subtle"
                                style={{ fontSize: '0.56rem' }}
                              >
                                APPROVED
                              </span>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div>{o.email}</div>
                          <div className="text-muted" style={{ fontSize: '0.65rem' }}>
                            📞 {o.mobile}
                          </div>
                        </td>
                        <td>
                          <div>{o.address || o.city}</div>
                          <div className="text-muted" style={{ fontSize: '0.63rem' }}>
                            {o.idProofNote}
                          </div>
                        </td>
                        <td>
                          <div className="btn-group btn-group-sm" role="group" aria-label="Account status toggle">
                            <button
                              type="button"
                              className={`btn py-0 px-2 fw-semibold ${
                                isActive ? 'btn-success' : 'btn-outline-secondary'
                              }`}
                              style={{ fontSize: '0.65rem' }}
                              onClick={() => !isActive && handleToggleSuspend(o)}
                            >
                              <FaCheckCircle size={9} /> Active
                            </button>
                            <button
                              type="button"
                              className={`btn py-0 px-2 fw-semibold ${
                                !isActive ? 'btn-danger' : 'btn-outline-secondary'
                              }`}
                              style={{ fontSize: '0.65rem' }}
                              onClick={() => isActive && handleToggleSuspend(o)}
                            >
                              <FaBan size={9} /> Suspend
                            </button>
                          </div>
                        </td>
                        <td className="text-muted text-nowrap">{formatDate(o.createdAt)}</td>
                        <td className="text-end">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger py-1 px-2 fw-semibold"
                            style={{ fontSize: '0.66rem' }}
                            title="Delete owner account permanently"
                            onClick={() => handleDeleteOwner(o)}
                          >
                            <FaTrash size={9} /> Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===================== 4. OWNER REVIEWS (OWNER ONLY) ===================== */}
        {activeTab === 'reviews' && (
          <div className="row g-3">
            <div className="col-12 col-lg-4">
              <div className="kr-dash-panel">
                <div className="kr-dash-panel-head">
                  <h2 className="kr-dash-panel-title">
                    <FaPlus size={11} className="text-kr-gold" /> Add Owner Review
                  </h2>
                </div>
                <form
                  className="kr-dash-panel-body"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!reviewForm.ownerId || !reviewForm.comment.trim()) return;
                    setDash(mockStore.adminAddOwnerReview(reviewForm));
                    setReviewForm((prev) => ({ ...prev, comment: '' }));
                    notify('Owner review saved.');
                  }}
                >
                  <div className="mb-2">
                    <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.7rem' }}>
                      Select Approved Owner
                    </label>
                    <select
                      className="form-select form-select-sm"
                      value={reviewForm.ownerId}
                      onChange={(e) => setReviewForm({ ...reviewForm, ownerId: e.target.value })}
                      required
                    >
                      {approvedOwners.map((o) => (
                        <option key={o.id} value={o.id}>
                          {o.fullName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="row g-2 mb-2">
                    <div className="col-5">
                      <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.7rem' }}>
                        Rating
                      </label>
                      <select
                        className="form-select form-select-sm"
                        value={reviewForm.rating}
                        onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
                      >
                        <option value="5">★★★★★ (5)</option>
                        <option value="4">★★★★ (4)</option>
                        <option value="3">★★★ (3)</option>
                        <option value="2">★★ (2)</option>
                        <option value="1">★ (1)</option>
                      </select>
                    </div>
                    <div className="col-7">
                      <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.7rem' }}>
                        Tag
                      </label>
                      <select
                        className="form-select form-select-sm"
                        value={reviewForm.tag}
                        onChange={(e) => setReviewForm({ ...reviewForm, tag: e.target.value })}
                      >
                        <option>Verified &amp; Cooperative</option>
                        <option>Trusted Host</option>
                        <option>Good Conduct</option>
                        <option>Needs Follow-up</option>
                        <option>Policy Warning</option>
                      </select>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.7rem' }}>
                      Review Note
                    </label>
                    <textarea
                      rows={3}
                      className="form-control form-control-sm"
                      placeholder="Write verification or conduct review for this owner..."
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                      required
                    />
                  </div>
                  <button type="submit" className="btn-kr-yellow w-100 py-1" style={{ fontSize: '0.76rem' }}>
                    Save Owner Review
                  </button>
                </form>
              </div>
            </div>

            <div className="col-12 col-lg-8">
              <div className="kr-dash-panel">
                <div className="kr-dash-panel-head">
                  <h2 className="kr-dash-panel-title">
                    <FaStar className="text-warning" size={12} /> Owner Conduct &amp; Verification Reviews ({ownerReviews.length})
                  </h2>
                </div>
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0 kr-dash-table">
                    <thead>
                      <tr>
                        <th>Owner</th>
                        <th>Rating &amp; Tag</th>
                        <th>Note</th>
                        <th>Status</th>
                        <th className="text-end">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ownerReviews.map((rv) => (
                        <tr key={rv.id}>
                          <td className="fw-bold text-nowrap">{rv.ownerName.replace(' (DEMO)', '')}</td>
                          <td className="text-nowrap">
                            <div className="text-warning fw-bold" style={{ fontSize: '0.72rem' }}>
                              {'★'.repeat(rv.rating)} {rv.rating}/5
                            </div>
                            <span className="kr-chip" style={{ fontSize: '0.6rem' }}>{rv.tag}</span>
                          </td>
                          <td className="text-muted" style={{ maxWidth: 260 }}>{rv.comment}</td>
                          <td>
                            <span
                              className={`badge rounded-pill ${
                                rv.status === 'Flagged'
                                  ? 'bg-danger-subtle text-danger border border-danger-subtle'
                                  : 'bg-success-subtle text-success border border-success-subtle'
                              }`}
                              style={{ fontSize: '0.6rem' }}
                            >
                              {rv.status}
                            </span>
                          </td>
                          <td className="text-end text-nowrap">
                            <div className="d-inline-flex gap-1">
                              <button
                                type="button"
                                className="btn btn-sm btn-outline-warning py-0 px-2"
                                title={rv.status === 'Flagged' ? 'Mark Approved' : 'Flag review'}
                                onClick={() => {
                                  setDash(mockStore.adminToggleOwnerReviewStatus(rv.id));
                                  notify('Review status toggled.');
                                }}
                              >
                                <FaFlag size={9} />
                              </button>
                              <button
                                type="button"
                                className="btn btn-sm btn-outline-danger py-0 px-2"
                                onClick={() => {
                                  setDash(mockStore.adminDeleteOwnerReview(rv.id));
                                  notify('Owner review deleted.');
                                }}
                              >
                                <FaTrash size={9} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================== 5. SETTINGS ===================== */}
        {activeTab === 'settings' && settingsForm && (
          <div className="row g-3">
            <div className="col-12 col-lg-7">
              <div className="kr-dash-panel">
                <div className="kr-dash-panel-head">
                  <h2 className="kr-dash-panel-title">
                    <FaCog className="text-secondary" size={12} /> Owner Onboarding Settings
                  </h2>
                </div>
                <form
                  className="kr-dash-panel-body"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setDash(mockStore.adminSaveSettings(settingsForm));
                    notify('Settings saved.');
                  }}
                >
                  <div className="form-check form-switch mb-3">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="sw-approve"
                      checked={settingsForm.requireOwnerApproval !== false}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, requireOwnerApproval: e.target.checked })
                      }
                    />
                    <label className="form-check-label small fw-semibold" htmlFor="sw-approve">
                      Require Super Admin approval before new owners can log in
                    </label>
                  </div>
                  <div className="form-check form-switch mb-3">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="sw-signup"
                      checked={settingsForm.allowNewOwnerSignup !== false}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, allowNewOwnerSignup: e.target.checked })
                      }
                    />
                    <label className="form-check-label small fw-semibold" htmlFor="sw-signup">
                      Allow new owner registrations on website
                    </label>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-semibold" style={{ fontSize: '0.72rem' }}>
                      Admin Support Email
                    </label>
                    <input
                      type="email"
                      className="form-control form-control-sm"
                      value={settingsForm.supportEmail || ''}
                      onChange={(e) => setSettingsForm({ ...settingsForm, supportEmail: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="btn-kr-yellow py-1 px-3" style={{ fontSize: '0.75rem' }}>
                    Save Settings
                  </button>
                </form>
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <div className="kr-dash-panel">
                <div className="kr-dash-panel-head">
                  <h2 className="kr-dash-panel-title">Backup &amp; Reset</h2>
                </div>
                <div className="kr-dash-panel-body d-flex flex-column gap-2">
                  <button
                    type="button"
                    className="btn-kr-outline w-100 py-2"
                    style={{ fontSize: '0.76rem' }}
                    onClick={handleExport}
                  >
                    <FaDownload size={11} /> Export Owners JSON
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-danger w-100 py-2 fw-semibold"
                    style={{ fontSize: '0.76rem', borderRadius: 10 }}
                    onClick={() => {
                      if (!window.confirm('Reset all demo owner accounts & requests?')) return;
                      resetDemoData();
                      refreshData();
                      notify('Demo data restored.');
                    }}
                  >
                    <FaRedoAlt size={11} /> Reset Demo Data
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
