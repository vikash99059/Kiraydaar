import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaSave,
  FaCamera,
  FaTrash,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaCheckCircle,
  FaBed,
  FaPlusCircle,
  FaShieldAlt,
} from 'react-icons/fa';
import OwnerSidebar from '../components/OwnerSidebar';
import { kiryedarApi } from '../api/kiryedarApi';
import { useAuth } from '../context/AuthContext';
import { formatDate } from '../utils/format';

export default function OwnerProfilePage() {
  const { updateOwnerProfileState } = useAuth();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    whatsappNumber: '',
    city: 'Aurangabad',
    address: '',
    profileImageUrl: '',
    createdAt: '',
    approvalStatus: 'Approved',
    isDemo: false,
  });
  const [stats, setStats] = useState({ totalRooms: 0, availableRooms: 0, totalInquiries: 0 });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([kiryedarApi.getProfile(), kiryedarApi.getDashboard()])
      .then(([p, d]) => {
        setForm({
          fullName: p.fullName || '',
          email: p.email || '',
          mobile: p.mobile || '',
          whatsappNumber: p.whatsappNumber || '',
          city: p.city || 'Aurangabad',
          address: p.address || '',
          profileImageUrl: p.profileImageUrl || '',
          createdAt: p.createdAt || '',
          approvalStatus: p.approvalStatus || 'Approved',
          isDemo: Boolean(p.isDemo),
        });
        setStats({
          totalRooms: d?.totalRooms || 0,
          availableRooms: d?.availableRooms || 0,
          totalInquiries: d?.totalInquiries || 0,
        });
      })
      .catch(() => setError('Could not load profile.'))
      .finally(() => setLoading(false));
  }, []);

  const initials = (form.fullName || 'RO')
    .replace(' (DEMO)', '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setError('Please choose an image smaller than 3 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, profileImageUrl: String(reader.result) }));
      setError('');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    setError('');
    setSaving(true);
    try {
      const updated = await kiryedarApi.updateProfile({
        fullName: form.fullName,
        mobile: form.mobile,
        whatsappNumber: form.whatsappNumber,
        city: form.city,
        address: form.address,
        profileImageUrl: form.profileImageUrl,
      });
      updateOwnerProfileState(updated);
      setMsg('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.error || 'Could not update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="kr-owner-shell">
      <OwnerSidebar />
      <main className="kr-owner-main">
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border spinner-border-sm text-warning" role="status" />
          </div>
        ) : (
          <div className="w-100">
            {/* FULL-WIDTH PATTERNED PROFILE BANNER */}
            <div className="kr-dash-panel mb-3 overflow-hidden">
              <div
                className="position-relative"
                style={{
                  height: 122,
                  backgroundColor: '#1E1F24',
                  backgroundImage: `
                    radial-gradient(circle at 85% 25%, rgba(245, 197, 66, 0.32) 0%, transparent 45%),
                    radial-gradient(rgba(245, 197, 66, 0.22) 1.25px, transparent 1.25px),
                    linear-gradient(120deg, #17181C 0%, #262933 60%, #1E1F24 100%)
                  `,
                  backgroundSize: 'auto, 18px 18px, auto',
                  borderBottom: '3px solid #F5C542',
                }}
              >
                <div className="position-absolute top-0 end-0 m-3 d-flex align-items-center gap-2">
                  <span
                    className="badge rounded-pill d-inline-flex align-items-center gap-1 px-3 py-1"
                    style={{
                      background: 'rgba(255,255,255,0.12)',
                      backdropFilter: 'blur(6px)',
                      color: '#F5C542',
                      fontSize: '0.66rem',
                      border: '1px solid rgba(245,197,66,0.35)',
                    }}
                  >
                    <FaShieldAlt size={10} /> {form.approvalStatus} Owner
                  </span>
                </div>
              </div>

              <div className="px-4 py-3">
                <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                  <div className="d-flex flex-column flex-sm-row align-items-sm-center gap-3">
                    {/* Avatar with Upload Overlay */}
                    <div
                      className="position-relative flex-shrink-0"
                      style={{ marginTop: -42, width: 92, height: 92 }}
                    >
                      {form.profileImageUrl ? (
                        <img
                          src={form.profileImageUrl}
                          alt={form.fullName}
                          className="rounded-circle w-100 h-100 shadow"
                          style={{
                            objectFit: 'cover',
                            border: '4px solid #FFFFFF',
                            background: '#F4F5F7',
                          }}
                        />
                      ) : (
                        <div
                          className="rounded-circle w-100 h-100 shadow d-flex align-items-center justify-content-center fw-bolder"
                          style={{
                            background: 'linear-gradient(135deg, #F5C542 0%, #E8B01D 100%)',
                            color: '#1E1F24',
                            fontSize: '1.85rem',
                            fontFamily: "'Plus Jakarta Sans', sans-serif",
                            border: '4px solid #FFFFFF',
                          }}
                        >
                          {initials}
                        </div>
                      )}

                      <label
                        htmlFor="owner-photo-upload"
                        title="Upload owner photo"
                        className="position-absolute bottom-0 end-0 rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                        style={{
                          width: 30,
                          height: 30,
                          background: '#1E1F24',
                          color: '#F5C542',
                          border: '2px solid #FFFFFF',
                          cursor: 'pointer',
                        }}
                      >
                        <FaCamera size={12} />
                        <input
                          id="owner-photo-upload"
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="d-none"
                          onChange={handlePhotoUpload}
                        />
                      </label>
                    </div>

                    <div className="py-1">
                      <div className="d-flex flex-wrap align-items-center gap-2">
                        <h1 className="h5 fw-bolder mb-0">
                          {form.fullName || 'Room Owner'}
                        </h1>
                        {form.isDemo && (
                          <span
                            className="badge bg-dark text-warning"
                            style={{ fontSize: '0.58rem' }}
                          >
                            DEMO
                          </span>
                        )}
                      </div>
                      <div className="d-flex flex-wrap align-items-center gap-3 text-muted mt-1" style={{ fontSize: '0.73rem' }}>
                        <span className="d-inline-flex align-items-center gap-1">
                          <FaMapMarkerAlt className="text-kr-gold" size={11} />
                          {form.address || form.city}
                        </span>
                        <span className="d-inline-flex align-items-center gap-1">
                          <FaEnvelope size={10} /> {form.email}
                        </span>
                      </div>
                      {form.profileImageUrl && (
                        <button
                          type="button"
                          className="btn btn-link btn-sm text-danger text-decoration-none p-0 mt-1"
                          style={{ fontSize: '0.7rem' }}
                          onClick={() => setForm((prev) => ({ ...prev, profileImageUrl: '' }))}
                        >
                          <FaTrash size={9} className="me-1" /> Remove Photo
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Quick Right Stats */}
                  <div className="d-flex gap-2 py-1">
                    <div className="bg-kr-grey border rounded-3 px-3 py-2 text-center" style={{ minWidth: 82 }}>
                      <div className="fw-bolder" style={{ fontSize: '1.05rem', lineHeight: 1.1 }}>
                        {stats.totalRooms}
                      </div>
                      <div className="text-muted" style={{ fontSize: '0.62rem' }}>Rooms</div>
                    </div>
                    <div className="bg-kr-grey border rounded-3 px-3 py-2 text-center" style={{ minWidth: 82 }}>
                      <div className="fw-bolder text-success" style={{ fontSize: '1.05rem', lineHeight: 1.1 }}>
                        {stats.availableRooms}
                      </div>
                      <div className="text-muted" style={{ fontSize: '0.62rem' }}>Available</div>
                    </div>
                    <div className="bg-kr-grey border rounded-3 px-3 py-2 text-center" style={{ minWidth: 82 }}>
                      <div className="fw-bolder text-primary" style={{ fontSize: '1.05rem', lineHeight: 1.1 }}>
                        {stats.totalInquiries}
                      </div>
                      <div className="text-muted" style={{ fontSize: '0.62rem' }}>Inquiries</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* FULL-WIDTH 2-COLUMN BODY */}
            <div className="row g-3">
              <div className="col-12 col-lg-8">
                <div className="kr-dash-panel">
                  <div className="kr-dash-panel-head">
                    <h2 className="kr-dash-panel-title">Personal &amp; Contact Information</h2>
                    <span className="text-muted" style={{ fontSize: '0.66rem' }}>
                      Shown on your public room listings
                    </span>
                  </div>
                  <form className="kr-dash-panel-body p-3 p-md-4" onSubmit={handleSubmit}>
                    {msg && (
                      <div className="alert alert-success py-2 small d-flex align-items-center gap-2">
                        <FaCheckCircle /> {msg}
                      </div>
                    )}
                    {error && <div className="alert alert-danger py-2 small">{error}</div>}

                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.75rem' }} htmlFor="p-name">
                          Full Name
                        </label>
                        <input
                          id="p-name"
                          type="text"
                          className="form-control form-control-sm py-2"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.75rem' }} htmlFor="p-email">
                          Email Address (read-only)
                        </label>
                        <input
                          id="p-email"
                          type="email"
                          className="form-control form-control-sm py-2 bg-light"
                          value={form.email}
                          readOnly
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.75rem' }} htmlFor="p-mobile">
                          Mobile Number
                        </label>
                        <input
                          id="p-mobile"
                          type="tel"
                          className="form-control form-control-sm py-2"
                          value={form.mobile}
                          onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.75rem' }} htmlFor="p-wa">
                          WhatsApp Number
                        </label>
                        <input
                          id="p-wa"
                          type="tel"
                          className="form-control form-control-sm py-2"
                          value={form.whatsappNumber}
                          onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                        />
                      </div>

                      <div className="col-md-4">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.75rem' }} htmlFor="p-city">
                          City
                        </label>
                        <input
                          id="p-city"
                          type="text"
                          className="form-control form-control-sm py-2"
                          value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                        />
                      </div>

                      <div className="col-md-8">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.75rem' }} htmlFor="p-addr">
                          Local Address
                        </label>
                        <input
                          id="p-addr"
                          type="text"
                          className="form-control form-control-sm py-2"
                          value={form.address}
                          onChange={(e) => setForm({ ...form, address: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mt-4 pt-3 border-top">
                      <span className="text-muted" style={{ fontSize: '0.7rem' }}>
                        Tip: Click the camera icon on your profile photo to update your owner image.
                      </span>
                      <button type="submit" className="btn-kr-yellow px-4 py-2" style={{ fontSize: '0.8rem' }} disabled={saving}>
                        <FaSave size={12} /> {saving ? 'Saving...' : 'Save Profile'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              <div className="col-12 col-lg-4">
                <div className="kr-dash-panel">
                  <div className="kr-dash-panel-head">
                    <h2 className="kr-dash-panel-title">Public Contact Preview</h2>
                  </div>
                  <div className="kr-dash-panel-body p-3 d-flex flex-column gap-2">
                    <div className="p-2 px-3 bg-kr-grey rounded-3 border d-flex align-items-center gap-2">
                      <FaPhoneAlt className="text-kr-gold" size={12} />
                      <div>
                        <div className="text-muted" style={{ fontSize: '0.62rem' }}>Direct Call</div>
                        <div className="fw-bold small">{form.mobile || '—'}</div>
                      </div>
                    </div>
                    <div className="p-2 px-3 bg-kr-grey rounded-3 border d-flex align-items-center gap-2">
                      <FaWhatsapp className="text-success" size={14} />
                      <div>
                        <div className="text-muted" style={{ fontSize: '0.62rem' }}>WhatsApp</div>
                        <div className="fw-bold small">{form.whatsappNumber || form.mobile || '—'}</div>
                      </div>
                    </div>
                    <div className="p-2 px-3 bg-kr-grey rounded-3 border d-flex align-items-center gap-2">
                      <FaCheckCircle className="text-success" size={13} />
                      <div>
                        <div className="text-muted" style={{ fontSize: '0.62rem' }}>Account Status</div>
                        <div className="fw-bold small">
                          {form.approvalStatus}
                          {form.createdAt ? ` · Since ${formatDate(form.createdAt)}` : ''}
                        </div>
                      </div>
                    </div>

                    <div className="d-grid gap-2 mt-2 pt-2 border-top">
                      <Link to="/owner/add-room" className="btn-kr-yellow py-2" style={{ fontSize: '0.76rem' }}>
                        <FaPlusCircle size={12} /> Add New Room
                      </Link>
                      <Link to="/owner/rooms" className="btn-kr-outline py-2" style={{ fontSize: '0.76rem' }}>
                        <FaBed size={12} /> Manage My Rooms
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
