import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaPlusCircle, FaUserCircle, FaBars, FaTimes, FaTachometerAlt, FaShieldAlt } from 'react-icons/fa';
import KiryedarLogo from './KiryedarLogo';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, owner } = useAuth();
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="kr-navbar">
      <div className="container">
        <div className="d-flex align-items-center justify-content-between gap-3">
          <Link to="/" onClick={closeMenu} className="text-decoration-none flex-shrink-0">
            <KiryedarLogo />
          </Link>

          <button
            type="button"
            className="btn-kr-outline d-lg-none p-2"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </button>

          <nav className="d-none d-lg-flex kr-nav-pill-group" aria-label="Main navigation">
            <NavLink to="/" end className={({ isActive }) => `kr-nav-link ${isActive ? 'active' : ''}`}>
              Home
            </NavLink>
            <NavLink to="/find-rooms" className={({ isActive }) => `kr-nav-link ${isActive ? 'active' : ''}`}>
              Find Rooms
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `kr-nav-link ${isActive ? 'active' : ''}`}>
              About Us
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => `kr-nav-link ${isActive ? 'active' : ''}`}>
              Contact
            </NavLink>
            <a
              href="/superadmin"
              target="_blank"
              rel="noopener noreferrer"
              className="kr-nav-link d-inline-flex align-items-center gap-1"
              title="Open Super Admin in new tab"
            >
              <FaShieldAlt size={12} className="text-kr-gold" /> SuperAdmin
            </a>
          </nav>

          <div className="d-none d-lg-flex align-items-center flex-shrink-0">
            <Link to={isAuthenticated ? '/owner/add-room' : '/owner/register'} className="btn-kr-yellow">
              <FaPlusCircle size={14} /> List Your Room
            </Link>
            <span className="kr-nav-divider" aria-hidden="true" />
            {isAuthenticated ? (
              <button
                type="button"
                className="kr-owner-login-btn border-0 bg-transparent"
                onClick={() => navigate('/owner/dashboard')}
              >
                <FaTachometerAlt size={15} className="text-kr-gold" />
                <span>{owner?.fullName?.split(' ')[0] || 'Dashboard'}</span>
              </button>
            ) : (
              <Link to="/owner/login" className="kr-owner-login-btn">
                <FaUserCircle size={19} /> Owner Login
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="d-lg-none pt-3 pb-2 border-top mt-2">
            <div className="d-flex flex-column gap-1">
              <NavLink to="/" end onClick={closeMenu} className={({ isActive }) => `kr-nav-link ${isActive ? 'active' : ''}`}>
                Home
              </NavLink>
              <NavLink to="/find-rooms" onClick={closeMenu} className={({ isActive }) => `kr-nav-link ${isActive ? 'active' : ''}`}>
                Find Rooms
              </NavLink>
              <NavLink to="/about" onClick={closeMenu} className={({ isActive }) => `kr-nav-link ${isActive ? 'active' : ''}`}>
                About Us
              </NavLink>
              <NavLink to="/contact" onClick={closeMenu} className={({ isActive }) => `kr-nav-link ${isActive ? 'active' : ''}`}>
                Contact
              </NavLink>
              <a
                href="/superadmin"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="kr-nav-link d-inline-flex align-items-center gap-2"
              >
                <FaShieldAlt size={13} className="text-kr-gold" /> SuperAdmin
              </a>
              <hr className="my-2" />
              <Link to={isAuthenticated ? '/owner/add-room' : '/owner/register'} onClick={closeMenu} className="btn-kr-yellow w-100 mb-2">
                <FaPlusCircle /> List Your Room
              </Link>
              {isAuthenticated ? (
                <Link to="/owner/dashboard" onClick={closeMenu} className="btn-kr-outline w-100">
                  <FaTachometerAlt /> Owner Dashboard
                </Link>
              ) : (
                <Link to="/owner/login" onClick={closeMenu} className="btn-kr-outline w-100">
                  <FaUserCircle /> Owner Login
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
