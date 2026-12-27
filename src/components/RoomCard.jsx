import { Link } from 'react-router-dom';
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
  FaArrowRight,
  FaBed,
  FaBath,
  FaWifi,
} from 'react-icons/fa';
import { resolveMediaUrl } from '../api/client';
import { formatINR } from '../utils/format';
import {
  buildTelHref,
  buildWhatsAppHref,
  handleCallOwnerClick,
  handleWhatsAppOwnerClick,
} from '../utils/contact';

export default function RoomCard({ room, badgeOverride, compact = false }) {
  const isAvailable = room.availabilityStatus === 'Available';
  const ownerMobile = room.owner?.mobile || '';
  const ownerWhatsapp = room.owner?.whatsappNumber || ownerMobile;
  const coverUrl = resolveMediaUrl(room.coverImageUrl);

  return (
    <article className={compact ? 'kr-room-card-compact' : 'kr-room-card'}>
      <Link to={`/rooms/${room.id}`} className="kr-room-img-wrap d-block">
        <img
          src={coverUrl}
          alt={room.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = '/images/cat-single.jpg';
          }}
        />
        {room.isDemo && <span className="kr-demo-badge">DEMO</span>}
        {badgeOverride ? (
          <span className={`kr-status-badge ${badgeOverride.className}`}>{badgeOverride.label}</span>
        ) : (
          <span
            className={`kr-status-badge ${isAvailable ? 'kr-status-available' : 'kr-status-occupied'}`}
          >
            {room.availabilityStatus}
          </span>
        )}
        {room.distanceKm !== null && room.distanceKm !== undefined && (
          <span className="kr-distance-badge">
            <FaMapMarkerAlt size={compact ? 8 : 10} /> {room.distanceKm.toFixed(1)} km
          </span>
        )}
      </Link>

      <div className="kr-room-body">
        <Link to={`/rooms/${room.id}`} className="text-decoration-none">
          <h3 className="kr-room-title" title={room.title}>
            {room.title}
          </h3>
        </Link>

        <div className="kr-room-location">
          <FaMapMarkerAlt className="text-kr-gold flex-shrink-0" size={compact ? 10 : 12} />
          <span className="text-truncate">
            {room.locality}, {room.city || 'Aurangabad'}
          </span>
        </div>

        <div className="kr-room-price-row">
          <div className="kr-room-price">
            {formatINR(room.monthlyRent)}{' '}
            <span>/ {room.rentUnit || 'Month'}</span>
          </div>
          {compact && room.studentFriendly && (
            <span className="kr-chip kr-chip-student" style={{ fontSize: '0.57rem', padding: '0.1rem 0.35rem' }}>
              Student
            </span>
          )}
        </div>

        {compact && (
          <div className="kr-room-meta-strip">
            <span><FaBed size={9} /> {room.numBeds || 1} Bed</span>
            {room.attachedBathroom && <span><FaBath size={9} /> Bath</span>}
            {room.wifiAvailable && <span><FaWifi size={9} /> Wi-Fi</span>}
          </div>
        )}

        <div className="kr-room-chips">
          <span className="kr-chip">{room.roomType}</span>
          <span className="kr-chip">{room.furnishingStatus}</span>
          {!compact && room.studentFriendly && (
            <span className="kr-chip kr-chip-student">Student Friendly</span>
          )}
        </div>

        <div className="kr-room-actions">
          <div className="kr-room-actions-top">
            <a
              href={buildTelHref(ownerMobile)}
              className="btn-kr-yellow"
              onClick={() => handleCallOwnerClick(room)}
              aria-label={`Call owner of ${room.title}`}
            >
              <FaPhoneAlt size={compact ? 9 : 11} /> {compact ? 'Call' : 'Call Owner'}
            </a>
            <a
              href={buildWhatsAppHref(ownerWhatsapp, room.locality)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-kr-whatsapp"
              onClick={() => handleWhatsAppOwnerClick(room)}
              aria-label={`WhatsApp owner of ${room.title}`}
            >
              <FaWhatsapp size={compact ? 11 : 13} /> WhatsApp
            </a>
          </div>
          <Link to={`/rooms/${room.id}`} className="btn-kr-outline">
            View Details <FaArrowRight size={compact ? 8 : 10} />
          </Link>
        </div>
      </div>
    </article>
  );
}
