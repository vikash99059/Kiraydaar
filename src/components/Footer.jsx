import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaFacebookF, FaWhatsapp, FaYoutube } from 'react-icons/fa';
import KiryedarLogo from './KiryedarLogo';

export default function Footer() {
  return (
    <footer className="kr-footer">
      <div className="container">
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-2">
          <div className="d-flex align-items-center gap-3">
            <Link to="/" className="text-decoration-none">
              <KiryedarLogo variant="dark" showTagline={false} compact />
            </Link>
            <span className="d-none d-lg-inline-flex align-items-center gap-1 text-secondary" style={{ fontSize: '0.72rem' }}>
              <FaMapMarkerAlt className="text-kr-yellow" size={10} /> Aurangabad, Bihar
            </span>
          </div>

          <nav className="d-flex flex-wrap align-items-center justify-content-center gap-2 gap-md-3" aria-label="Footer links">
            <Link to="/find-rooms">Find Rooms</Link>
            <span className="text-secondary opacity-50">·</span>
            <Link to="/about">About Us</Link>
            <span className="text-secondary opacity-50">·</span>
            <Link to="/contact">Contact</Link>
            <span className="text-secondary opacity-50">·</span>
            <Link to="/owner/register">List Room</Link>
            <span className="text-secondary opacity-50">·</span>
            <Link to="/privacy-policy">Privacy</Link>
            <span className="text-secondary opacity-50">·</span>
            <Link to="/terms">Terms</Link>
          </nav>

          <div className="d-flex align-items-center gap-2">
            <a href="#facebook" onClick={(e) => e.preventDefault()} className="kr-footer-social" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#whatsapp" onClick={(e) => e.preventDefault()} className="kr-footer-social" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
            <a href="#youtube" onClick={(e) => e.preventDefault()} className="kr-footer-social" aria-label="YouTube">
              <FaYoutube />
            </a>
          </div>
        </div>

        <div
          className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-1 mt-2 pt-2"
          style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            fontSize: '0.67rem',
            color: '#9CA3AF',
          }}
        >
          <span>© {new Date().getFullYear()} Kiraydaar — Student Room Rental Platform.</span>
          <span>DEMO listings use fictional details &amp; approximate Aurangabad coordinates.</span>
        </div>
      </div>
    </footer>
  );
}
