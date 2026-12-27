import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  FaArrowLeft,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
  FaPaperPlane,
  FaCheckCircle,
  FaTimesCircle,
  FaBed,
  FaBolt,
  FaTint,
  FaWifi,
  FaUtensils,
  FaParking,
  FaBath,
  FaGraduationCap,
  FaStar,
  FaExternalLinkAlt,
  FaChevronRight,
  FaChevronLeft,
  FaShieldAlt,
  FaHome,
  FaImages,
} from 'react-icons/fa';
import { kiryedarApi } from '../api/kiryedarApi';
import { resolveMediaUrl } from '../api/client';
import { formatDate, formatINR } from '../utils/format';
import {
  buildTelHref,
  buildWhatsAppHref,
  handleCallOwnerClick,
  handleWhatsAppOwnerClick,
} from '../utils/contact';
import InquiryModal from '../components/InquiryModal';
import RoomCard from '../components/RoomCard';

const GREEN_PATTERN_DARK = {
  backgroundColor: '#0F3D2E',
  backgroundImage: `
    radial-gradient(circle at 88% 22%, rgba(34, 197, 94, 0.30) 0%, transparent 42%),
    radial-gradient(circle at 12% 85%, rgba(245, 197, 66, 0.16) 0%, transparent 38%),
    radial-gradient(rgba(167, 243, 208, 0.22) 1.2px, transparent 1.2px),
    linear-gradient(125deg, #0B2E22 0%, #14533E 62%, #0F3D2E 100%)
  `,
  backgroundSize: 'auto, auto, 16px 16px, auto',
};

const GREEN_PATTERN_SOFT = {
  backgroundColor: '#F1FAF5',
  backgroundImage: `
    radial-gradient(rgba(22, 163, 74, 0.12) 1.15px, transparent 1.15px),
    linear-gradient(180deg, #F1FAF5 0%, #FFFFFF 100%)
  `,
  backgroundSize: '18px 18px, auto',
};

export default function RoomDetailsPage() {
  const { id } = useParams();
  const [room, setRoom] = useState(null);
  const [similarRooms, setSimilarRooms] = useState([]);
  const [activeImage, setActiveImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showInquiryModal, setShowInquiryModal] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    kiryedarApi
      .getRoomById(id)
      .then((data) => {
        if (!active) return;
        setRoom(data);
        setActiveImage(0);
        kiryedarApi.recordContactEvent(data.id, 'VIEW');
        return kiryedarApi.searchRooms({ page: 0, size: 5, availableNow: true });
      })
      .then((listData) => {
        if (active && listData?.content) {
          setSimilarRooms(
            listData.content.filter((r) => Number(r.id) !== Number(id)).slice(0, 4)
          );
        }
      })
      .catch(() => {
        if (active) setError('Room listing not found.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border spinner-border-sm text-success" role="status" />
        <p className="small text-muted mt-2 mb-0">Loading room details...</p>
      </div>
    );
  }

  if (error || !room) {
    return (
      <div className="container py-5">
        <div className="kr-card-panel text-center py-5">
          <h2 className="h6 fw-bold mb-2">{error || 'Room not found'}</h2>
          <Link to="/find-rooms" className="btn-kr-yellow mt-2">
            <FaArrowLeft size={11} /> Back to Find Rooms
          </Link>
        </div>
      </div>
    );
  }

  const images =
    room.images && room.images.length > 0
      ? room.images
      : [{ id: 0, imageUrl: room.coverImageUrl || '/images/cat-single.jpg', isCover: true }];
  const currentImgUrl = resolveMediaUrl(images[activeImage]?.imageUrl || images[0]?.imageUrl);
  const isAvailable = room.availabilityStatus === 'Available';
  const ownerMobile = room.owner?.mobile || '';
  const ownerWhatsapp = room.owner?.whatsappNumber || ownerMobile;

  const getInitials = (name) =>
    (name || 'RO')
      .replace(' (DEMO)', '')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0])
      .join('')
      .toUpperCase();

  const facilities = [
    { label: 'Attached Bath', value: room.attachedBathroom, icon: <FaBath size={11} /> },
    { label: 'Electricity', value: room.electricityAvailable, icon: <FaBolt size={11} /> },
    { label: 'Water Supply', value: room.waterSupply, icon: <FaTint size={11} /> },
    { label: 'Wi-Fi', value: room.wifiAvailable, icon: <FaWifi size={11} /> },
    { label: 'Food Available', value: room.foodAvailable, icon: <FaUtensils size={11} /> },
    { label: 'Parking', value: room.parkingAvailable, icon: <FaParking size={11} /> },
    { label: 'Student Friendly', value: room.studentFriendly, icon: <FaGraduationCap size={12} /> },
  ];

  const mapsQuery =
    room.latitude && room.longitude
      ? `${room.latitude},${room.longitude}`
      : `${room.address}, ${room.locality}, ${room.city}, Bihar`;

  const prevPhoto = () => setActiveImage((i) => (i - 1 + images.length) % images.length);
  const nextPhoto = () => setActiveImage((i) => (i + 1) % images.length);

  return (
    <div style={{ background: '#F6F8F7' }}>
      {/* TOP GREEN PATTERNED HERO HEADER */}
      <section
        className="py-3 border-bottom"
        style={{ ...GREEN_PATTERN_DARK, borderBottom: '3px solid #22C55E' }}
      >
        <div className="container">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
            <nav
              aria-label="Breadcrumb"
              className="d-flex align-items-center gap-2"
              style={{ fontSize: '0.7rem', color: '#BBF7D0' }}
            >
              <Link to="/" className="text-decoration-none" style={{ color: '#D1FAE5' }}>
                <FaHome size={10} className="me-1" /> Home
              </Link>
              <FaChevronRight size={8} opacity={0.7} />
              <Link to="/find-rooms" className="text-decoration-none" style={{ color: '#D1FAE5' }}>
                Find Rooms
              </Link>
              <FaChevronRight size={8} opacity={0.7} />
              <span className="text-white fw-semibold text-truncate" style={{ maxWidth: 230 }}>
                {room.title}
              </span>
            </nav>

            <div className="d-flex align-items-center gap-2">
              {room.isDemo && (
                <span
                  className="badge rounded-pill px-2 py-1"
                  style={{
                    fontSize: '0.58rem',
                    background: 'rgba(255,255,255,0.14)',
                    color: '#FDE68A',
                    border: '1px solid rgba(253,230,138,0.35)',
                  }}
                >
                  DEMO LISTING
                </span>
              )}
              <span
                className="badge rounded-pill px-2 py-1"
                style={{
                  fontSize: '0.6rem',
                  background: isAvailable ? '#22C55E' : '#EF4444',
                  color: '#FFFFFF',
                }}
              >
                {room.availabilityStatus}
              </span>
            </div>
          </div>

          <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2">
            <div>
              <h1 className="h5 fw-bolder text-white mb-1">{room.title}</h1>
              <div className="d-flex flex-wrap align-items-center gap-3" style={{ fontSize: '0.73rem', color: '#D1FAE5' }}>
                <span className="d-inline-flex align-items-center gap-1">
                  <FaMapMarkerAlt style={{ color: '#F5C542' }} size={11} />
                  {room.address}, {room.locality}, {room.city} - {room.pincode}
                </span>
                {room.distanceKm != null && (
                  <span
                    className="badge rounded-pill"
                    style={{ background: 'rgba(34,197,94,0.22)', color: '#DCFCE7', fontSize: '0.63rem' }}
                  >
                    ~{room.distanceKm.toFixed(1)} km away
                  </span>
                )}
              </div>
            </div>

            <div
              className="rounded-3 px-3 py-2 text-md-end flex-shrink-0"
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(167,243,208,0.3)',
                backdropFilter: 'blur(6px)',
              }}
            >
              <div className="h5 fw-bolder mb-0 text-white" style={{ lineHeight: 1.1 }}>
                {formatINR(room.monthlyRent)}
              </div>
              <div style={{ fontSize: '0.64rem', color: '#BBF7D0' }}>
                per {room.rentUnit || 'Month'}
                {room.negotiable ? ' · Negotiable' : ''}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="container py-3 py-md-4">
        <div className="row g-3 align-items-start">
          {/* LEFT: GALLERY & DETAILS */}
          <div className="col-12 col-lg-8 d-flex flex-column gap-3">
            {/* Compact Photo Gallery */}
            <div className="bg-white rounded-4 border shadow-sm p-2 p-md-3">
              <div className="position-relative overflow-hidden rounded-3 bg-kr-grey">
                <img
                  src={currentImgUrl}
                  alt={room.title}
                  className="w-100 d-block"
                  style={{ height: 340, objectFit: 'cover' }}
                  onError={(e) => {
                    e.currentTarget.src = '/images/cat-single.jpg';
                  }}
                />
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevPhoto}
                      aria-label="Previous photo"
                      className="btn btn-sm rounded-circle position-absolute top-50 start-0 translate-middle-y ms-2 shadow"
                      style={{ width: 32, height: 32, background: 'rgba(255,255,255,0.9)', border: 'none' }}
                    >
                      <FaChevronLeft size={11} />
                    </button>
                    <button
                      type="button"
                      onClick={nextPhoto}
                      aria-label="Next photo"
                      className="btn btn-sm rounded-circle position-absolute top-50 end-0 translate-middle-y me-2 shadow"
                      style={{ width: 32, height: 32, background: 'rgba(255,255,255,0.9)', border: 'none' }}
                    >
                      <FaChevronRight size={11} />
                    </button>
                  </>
                )}
                <span
                  className="badge rounded-pill position-absolute bottom-0 end-0 m-2 d-inline-flex align-items-center gap-1"
                  style={{ background: 'rgba(15,61,46,0.85)', color: '#FFFFFF', fontSize: '0.65rem' }}
                >
                  <FaImages size={9} /> {activeImage + 1} / {images.length}
                </span>
              </div>

              {images.length > 1 && (
                <div className="row g-2 mt-2">
                  {images.map((img, idx) => (
                    <div key={img.id || idx} className="col-3 col-sm-2">
                      <img
                        src={resolveMediaUrl(img.imageUrl)}
                        alt={`${room.title} ${idx + 1}`}
                        className="w-100 rounded-2"
                        style={{
                          height: 62,
                          objectFit: 'cover',
                          cursor: 'pointer',
                          border: idx === activeImage ? '2.5px solid #16A34A' : '1px solid #E5E7EB',
                          opacity: idx === activeImage ? 1 : 0.72,
                        }}
                        onClick={() => setActiveImage(idx)}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Compact Quick Specs Strip */}
            <div className="row g-2">
              {[
                { label: 'Category', value: room.roomType },
                { label: 'Furnishing', value: room.furnishingStatus },
                { label: 'Beds', value: `${room.numBeds || 1} Bed${room.numBeds > 1 ? 's' : ''}` },
                { label: 'Suitable For', value: room.suitableFor },
                { label: 'Deposit', value: Number(room.securityDeposit) > 0 ? formatINR(room.securityDeposit) : 'None' },
                { label: 'Maintenance', value: Number(room.maintenanceCharges) > 0 ? formatINR(room.maintenanceCharges) : 'Included' },
              ].map((spec) => (
                <div key={spec.label} className="col-6 col-sm-4 col-md-2">
                  <div
                    className="bg-white rounded-3 border p-2 text-center h-100"
                    style={{ borderTop: '2.5px solid #16A34A' }}
                  >
                    <div className="text-muted text-uppercase fw-bold" style={{ fontSize: '0.57rem', letterSpacing: '0.04em' }}>
                      {spec.label}
                    </div>
                    <div className="fw-bold text-dark mt-1 text-truncate" style={{ fontSize: '0.73rem' }} title={spec.value}>
                      {spec.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Description + Facilities */}
            <div className="bg-white rounded-4 border shadow-sm p-3">
              <h2 className="fw-bolder mb-2 d-flex align-items-center gap-2" style={{ fontSize: '0.86rem' }}>
                <span className="rounded-1 d-inline-block" style={{ width: 4, height: 15, background: '#16A34A' }} />
                About This Room
              </h2>
              <p className="text-secondary mb-3" style={{ fontSize: '0.8rem', lineHeight: 1.65 }}>
                {room.description}
              </p>

              <h2 className="fw-bolder mb-2 d-flex align-items-center gap-2" style={{ fontSize: '0.86rem' }}>
                <span className="rounded-1 d-inline-block" style={{ width: 4, height: 15, background: '#16A34A' }} />
                Facilities &amp; Amenities
              </h2>
              <div className="d-flex flex-wrap gap-2 mb-3">
                {facilities.map((f) => (
                  <span
                    key={f.label}
                    className="rounded-pill px-3 py-1 d-inline-flex align-items-center gap-1 fw-semibold"
                    style={{
                      fontSize: '0.7rem',
                      background: f.value ? '#ECFDF5' : '#F3F4F6',
                      color: f.value ? '#065F46' : '#9CA3AF',
                      border: `1px solid ${f.value ? '#A7F3D0' : '#E5E7EB'}`,
                    }}
                  >
                    {f.value ? <FaCheckCircle size={10} /> : <FaTimesCircle size={10} />}
                    {f.label}
                  </span>
                ))}
                {(room.amenities || [])
                  .filter((a) => !facilities.some((f) => f.label.toLowerCase().includes(a.toLowerCase())))
                  .map((am) => (
                    <span
                      key={am}
                      className="rounded-pill px-3 py-1 fw-semibold"
                      style={{
                        fontSize: '0.7rem',
                        background: '#F0FDF4',
                        color: '#166534',
                        border: '1px solid #BBF7D0',
                      }}
                    >
                      <FaBed size={9} className="me-1" /> {am}
                    </span>
                  ))}
              </div>

              {/* Compact Location Box */}
              <div
                className="rounded-3 p-2 px-3 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2"
                style={{ background: '#F1FAF5', border: '1px solid #BBF7D0' }}
              >
                <div className="min-w-0">
                  <div className="fw-bold text-dark" style={{ fontSize: '0.74rem' }}>
                    <FaMapMarkerAlt className="text-success me-1" size={11} />
                    {room.address}, {room.locality}, {room.city}, Bihar {room.pincode}
                  </div>
                  {room.latitude && room.longitude && (
                    <div className="text-muted" style={{ fontSize: '0.65rem' }}>
                      Coords: {Number(room.latitude).toFixed(4)}, {Number(room.longitude).toFixed(4)}
                      {room.isDemo ? ' (Approximate DEMO)' : ''}
                    </div>
                  )}
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-success py-1 px-3 fw-semibold flex-shrink-0"
                  style={{ fontSize: '0.7rem', borderRadius: 8 }}
                >
                  Open Maps <FaExternalLinkAlt size={9} className="ms-1" />
                </a>
              </div>
            </div>

            {/* Compact Reviews */}
            <div className="bg-white rounded-4 border shadow-sm p-3">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h2 className="fw-bolder mb-0 d-flex align-items-center gap-2" style={{ fontSize: '0.86rem' }}>
                  <span className="rounded-1 d-inline-block" style={{ width: 4, height: 15, background: '#16A34A' }} />
                  Student Reviews
                </h2>
                <span className="text-muted" style={{ fontSize: '0.68rem' }}>
                  {room.reviews?.length || 0} review{(room.reviews?.length || 0) === 1 ? '' : 's'}
                </span>
              </div>

              {!room.reviews || room.reviews.length === 0 ? (
                <p className="text-muted mb-0" style={{ fontSize: '0.74rem' }}>
                  No reviews yet for this listing.
                </p>
              ) : (
                <div className="row g-2">
                  {room.reviews.map((rv) => (
                    <div key={rv.id} className="col-12 col-md-6">
                      <div className="p-2 px-3 rounded-3 border h-100" style={{ background: '#FAFDFB' }}>
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <span className="d-inline-flex align-items-center gap-2 fw-bold" style={{ fontSize: '0.73rem' }}>
                            <span
                              className="rounded-circle d-inline-flex align-items-center justify-content-center"
                              style={{ width: 22, height: 22, background: '#DCFCE7', color: '#166534', fontSize: '0.6rem' }}
                            >
                              {getInitials(rv.customerName)}
                            </span>
                            {rv.customerName.replace(' (DEMO)', '')}
                          </span>
                          <span
                            className="badge rounded-pill d-inline-flex align-items-center gap-1"
                            style={{ background: '#FEF9C3', color: '#854D0E', fontSize: '0.6rem' }}
                          >
                            <FaStar size={9} /> {rv.rating}/5
                          </span>
                        </div>
                        <p className="text-secondary mb-1" style={{ fontSize: '0.7rem', lineHeight: 1.45 }}>
                          {rv.comment}
                        </p>
                        <div className="text-muted" style={{ fontSize: '0.61rem' }}>
                          {formatDate(rv.createdAt)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: STICKY GREEN-PATTERNED OWNER CONTACT CARD */}
          <div className="col-12 col-lg-4">
            <div className="bg-white rounded-4 border shadow-sm overflow-hidden position-sticky" style={{ top: 96 }}>
              <div className="p-3 text-white" style={{ ...GREEN_PATTERN_DARK, borderBottom: '3px solid #22C55E' }}>
                <div className="text-uppercase fw-bold mb-2" style={{ fontSize: '0.58rem', letterSpacing: '0.07em', color: '#BBF7D0' }}>
                  Direct Owner Contact
                </div>
                <div className="d-flex align-items-center gap-2">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center fw-bolder flex-shrink-0"
                    style={{
                      width: 44,
                      height: 44,
                      background: '#F5C542',
                      color: '#0F3D2E',
                      fontSize: '0.95rem',
                      border: '2px solid rgba(255,255,255,0.85)',
                    }}
                  >
                    {getInitials(room.owner?.fullName)}
                  </div>
                  <div className="min-w-0">
                    <div className="fw-bold text-truncate" style={{ fontSize: '0.88rem' }}>
                      {room.owner?.fullName}
                    </div>
                    <div style={{ fontSize: '0.67rem', color: '#D1FAE5' }}>
                      <FaPhoneAlt size={9} className="me-1" style={{ color: '#F5C542' }} />
                      {ownerMobile} · {room.city}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-3">
                <div className="d-grid gap-2 mb-3">
                  <a
                    href={buildTelHref(ownerMobile)}
                    className="btn-kr-yellow py-2"
                    style={{ fontSize: '0.8rem' }}
                    onClick={() => handleCallOwnerClick(room)}
                  >
                    <FaPhoneAlt size={11} /> Call Owner
                  </a>
                  <a
                    href={buildWhatsAppHref(ownerWhatsapp, room.locality)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-kr-whatsapp py-2"
                    style={{ fontSize: '0.8rem' }}
                    onClick={() => handleWhatsAppOwnerClick(room)}
                  >
                    <FaWhatsapp size={15} /> Chat on WhatsApp
                  </a>
                  <button
                    type="button"
                    className="btn py-2 fw-bold text-white"
                    style={{
                      background: '#0F3D2E',
                      borderRadius: 10,
                      fontSize: '0.8rem',
                      border: 'none',
                    }}
                    onClick={() => setShowInquiryModal(true)}
                  >
                    <FaPaperPlane size={11} className="me-1" /> Send Inquiry (No Login)
                  </button>
                </div>

                <div
                  className="p-2 px-3 rounded-3 d-flex gap-2 align-items-start"
                  style={{ background: '#ECFDF5', border: '1px solid #A7F3D0', fontSize: '0.68rem', color: '#065F46' }}
                >
                  <FaShieldAlt size={13} className="flex-shrink-0 mt-1" />
                  <div>
                    <strong>Safety Tip:</strong> Visit the room in person and verify owner details before paying any advance deposit.
                  </div>
                </div>

                <div className="text-muted mt-2 text-center" style={{ fontSize: '0.63rem' }}>
                  Posted {formatDate(room.createdAt)} · Direct calls/WhatsApp open externally.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM GREEN-PATTERNED SIMILAR ROOMS SECTION */}
      {similarRooms.length > 0 && (
        <section className="py-4 border-top" style={GREEN_PATTERN_SOFT}>
          <div className="container">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h2 className="fw-bolder mb-0 d-flex align-items-center gap-2" style={{ fontSize: '1.05rem' }}>
                <span className="rounded-1 d-inline-block" style={{ width: 5, height: 20, background: '#16A34A' }} />
                More Available Rooms in Aurangabad
              </h2>
              <Link to="/find-rooms" className="fw-bold text-success" style={{ fontSize: '0.78rem' }}>
                View All →
              </Link>
            </div>
            <div className="kr-rooms-grid-4">
              {similarRooms.map((rm) => (
                <RoomCard key={rm.id} room={rm} compact />
              ))}
            </div>
          </div>
        </section>
      )}

      <InquiryModal
        room={room}
        show={showInquiryModal}
        onClose={() => setShowInquiryModal(false)}
      />
    </div>
  );
}
