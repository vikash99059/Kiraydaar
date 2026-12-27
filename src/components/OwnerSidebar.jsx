import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaPlusSquare,
  FaBed,
  FaEnvelopeOpenText,
  FaUserEdit,
  FaSignOutAlt,
  FaExternalLinkAlt,
  FaRedoAlt,
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { kiryedarApi } from '../api/kiryedarApi';
import { resetDemoData } from '../data/mockStore';

export default function OwnerSidebar() {
  const { owner, logout } = useAuth();
  const navigate = useNavigate();
  const [newInquiries, setNewInquiries] = useState(0);

  useEffect(() => {
    kiryedarApi
      .getInquiries()
      .then((list) => setNewInquiries((list || []).filter((i) => i.inquiryStatus === 'New').length))
      .catch(() => { });
  }, []);

  const initials = (owner?.fullName || 'RO')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleResetDemo = () => {
    if (!window.confirm('Reset all local demo rooms, inquiries, and stats back to default?')) return;
    resetDemoData();
    window.location.reload();
  };

  return (
    <aside className="kr-owner-sidebar" aria-label="Owner dashboard navigation">
      <div className="kr-owner-card">
        {owner?.profileImageUrl ? (
          <img
            src={owner.profileImageUrl}
            alt={owner.fullName}
            className="kr-owner-avatar"
            style={{ objectFit: 'cover', border: '1.5px solid #F5C542' }}
          />
        ) : (
          <div className="kr-owner-avatar" aria-hidden="true">
            {initials}
          </div>
        )}
        <div className="min-w-0">
          <div
            className="fw-bold text-white text-truncate"
            style={{ fontSize: '0.78rem' }}
            title={owner?.fullName}
          >
            {owner?.fullName?.replace(' (DEMO)', '') || 'Room Owner'}
          </div>
          <div className="d-flex align-items-center gap-1 mt-1">
            <span style={{ fontSize: '0.64rem', color: '#9CA3AF' }}>Owner Portal</span>
            {owner?.isDemo && (
              <span
                className="badge"
                style={{
                  fontSize: '0.54rem',
                  background: 'rgba(245,197,66,0.2)',
                  color: '#F5C542',
                  padding: '0.12rem 0.35rem',
                }}
              >
                DEMO
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="kr-owner-nav-list">
        <div className="kr-sidebar-section-label">Menu</div>
        <NavLink
          to="/owner/dashboard"
          className={({ isActive }) => `kr-sidebar-link ${isActive ? 'active' : ''}`}
        >
          <span className="kr-sidebar-link-main">
            <FaTachometerAlt size={13} /> Dashboard
          </span>
        </NavLink>
        <NavLink
          to="/owner/add-room"
          className={({ isActive }) => `kr-sidebar-link ${isActive ? 'active' : ''}`}
        >
          <span className="kr-sidebar-link-main">
            <FaPlusSquare size={13} /> Add Room
          </span>
        </NavLink>
        <NavLink
          to="/owner/rooms"
          className={({ isActive }) => `kr-sidebar-link ${isActive ? 'active' : ''}`}
        >
          <span className="kr-sidebar-link-main">
            <FaBed size={13} /> My Rooms
          </span>
        </NavLink>
        <NavLink
          to="/owner/inquiries"
          className={({ isActive }) => `kr-sidebar-link ${isActive ? 'active' : ''}`}
        >
          <span className="kr-sidebar-link-main">
            <FaEnvelopeOpenText size={13} /> Inquiries
          </span>
          {newInquiries > 0 && <span className="kr-sidebar-badge">{newInquiries}</span>}
        </NavLink>

        <div className="kr-sidebar-section-label mt-2">Account</div>
        <NavLink
          to="/owner/profile"
          className={({ isActive }) => `kr-sidebar-link ${isActive ? 'active' : ''}`}
        >
          <span className="kr-sidebar-link-main">
            <FaUserEdit size={13} /> My Profile
          </span>
        </NavLink>
        <Link to="/" className="kr-sidebar-link">
          <span className="kr-sidebar-link-main">
            <FaExternalLinkAlt size={11} /> Public Site
          </span>
        </Link>
        <button type="button" onClick={handleResetDemo} className="kr-sidebar-link">
          <span className="kr-sidebar-link-main">
            <FaRedoAlt size={11} /> Reset Demo
          </span>
        </button>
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
  );
}
