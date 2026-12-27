import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaMapMarkerAlt,
  FaHome,
  FaSearch,
  FaCrosshairs,
  FaGraduationCap,
  FaShieldAlt,
  FaHandshake,
  FaArrowRight,
  FaBuilding,
  FaCheckCircle,
} from 'react-icons/fa';
import { kiryedarApi } from '../api/kiryedarApi';
import RoomCard from '../components/RoomCard';
import { AURANGABAD_LOCALITIES, ROOM_CATEGORIES } from '../utils/format';

export default function HomePage() {
  const navigate = useNavigate();
  const [localities, setLocalities] = useState(AURANGABAD_LOCALITIES);
  const [city, setCity] = useState('Aurangabad');
  const [locality, setLocality] = useState('');
  const [roomType, setRoomType] = useState('');
  const [maxRent, setMaxRent] = useState('');
  const [featuredRooms, setFeaturedRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [locLoading, setLocLoading] = useState(false);

  useEffect(() => {
    let active = true;
    kiryedarApi
      .getLocalities()
      .then((data) => {
        if (active && Array.isArray(data?.localities) && data.localities.length > 0) {
          setLocalities(data.localities);
        }
      })
      .catch(() => { });

    kiryedarApi
      .getRooms({ page: 0, size: 8, availableNow: true })
      .then((data) => {
        if (active) setFeaturedRooms(data?.content || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (locality) params.set('locality', locality);
    if (roomType) params.set('roomType', roomType);
    if (maxRent) params.set('maxRent', maxRent);
    navigate(`/find-rooms?${params.toString()}`);
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser. Please select a locality manually.');
      return;
    }
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocLoading(false);
        const params = new URLSearchParams({
          lat: pos.coords.latitude.toFixed(5),
          lng: pos.coords.longitude.toFixed(5),
          maxDistanceKm: '5',
          sort: 'distance',
        });
        navigate(`/find-rooms?${params.toString()}`);
      },
      () => {
        setLocLoading(false);
        alert('Location permission was denied. You can choose a locality manually from the search bar.');
      },
      { timeout: 10000 }
    );
  };

  return (
    <>
      {/* Hero Section */}
      <section className="kr-hero">
        <div className="container">
          <div className="kr-hero-grid">
            <div className="kr-hero-left">
              <div className="kr-hero-eyebrow">
                <FaMapMarkerAlt size={11} /> Aurangabad, Bihar · 30+ Demo Student Listings
              </div>

              <h1 className="kr-hero-title">
                Find Your Perfect Room in{' '}
                <span className="text-kr-yellow">Aurangabad</span>
              </h1>
              <p className="kr-hero-subtitle">
                Looking for an affordable room near your college or coaching centre?
                Discover rooms and contact owners directly — with zero broker hassle.
              </p>

              <form onSubmit={handleSearch} className="kr-hero-search-card" aria-label="Search rooms in Aurangabad">
                <div className="kr-search-field">
                  <FaMapMarkerAlt className="text-dark flex-shrink-0" size={16} />
                  <div className="kr-search-field-meta">
                    <span className="kr-search-field-label">City</span>
                    <select
                      aria-label="Select City"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    >
                      <option value="Aurangabad">Aurangabad (Bihar)</option>
                    </select>
                  </div>
                </div>

                <div className="kr-search-field">
                  <FaMapMarkerAlt className="text-kr-gold flex-shrink-0" size={15} />
                  <div className="kr-search-field-meta">
                    <span className="kr-search-field-label">Locality</span>
                    <select
                      aria-label="Select Locality"
                      value={locality}
                      onChange={(e) => setLocality(e.target.value)}
                    >
                      <option value="">All Localities</option>
                      {localities.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="kr-search-field">
                  <FaHome className="text-dark flex-shrink-0" size={15} />
                  <div className="kr-search-field-meta">
                    <span className="kr-search-field-label">Room Type</span>
                    <select
                      aria-label="Select Room Type"
                      value={roomType}
                      onChange={(e) => setRoomType(e.target.value)}
                    >
                      <option value="">Any Room</option>
                      {ROOM_CATEGORIES.map((c) => (
                        <option key={c.type} value={c.type}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button type="submit" className="btn-kr-yellow px-4 py-3">
                  <FaSearch size={14} /> Search Rooms
                </button>
              </form>

              <div className="kr-hero-actions-row">
                <button
                  type="button"
                  className="kr-location-btn"
                  onClick={handleUseLocation}
                  disabled={locLoading}
                >
                  <FaCrosshairs size={13} className="text-dark" />
                  {locLoading ? 'Finding location...' : 'Use My Current Location'}
                </button>

                <div className="kr-budget-chip-wrap">
                  <label htmlFor="hero-max-budget" className="small fw-semibold text-secondary mb-0">
                    Budget:
                  </label>
                  <select
                    id="hero-max-budget"
                    className="form-select form-select-sm border-0 bg-transparent fw-bold py-1 ps-1 pe-4"
                    style={{ width: 'auto', fontSize: '0.82rem', boxShadow: 'none' }}
                    value={maxRent}
                    onChange={(e) => setMaxRent(e.target.value)}
                  >
                    <option value="">Any Rent</option>
                    <option value="2000">Under ₹2,000</option>
                    <option value="3000">Under ₹3,000</option>
                    <option value="5000">Under ₹5,000</option>
                    <option value="8000">Under ₹8,000</option>
                  </select>
                </div>
              </div>

              <div className="kr-hero-trust-note">
                <FaCheckCircle className="text-success" size={14} />
                <span>Explore Local Rooms. Talk Directly to Owners. No Complicated Registration.</span>
              </div>
            </div>

            <div className="kr-hero-media">
              <div className="kr-hero-frame">
                <img
                  src="/images/hero-study-room.jpg"
                  alt="Clean affordable student study bedroom in Aurangabad, Bihar"
                />
                <div className="kr-hero-quote">
                  Dream Big
                  <br />
                  Study Hard
                </div>
                <div className="kr-hero-stat-pill">
                  <FaGraduationCap className="text-kr-yellow" size={16} />
                  <span>Direct Owner Contact · Zero Student Login</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Room Categories Strip */}
      <section className="py-4 pt-5 bg-white">
        <div className="container">
          <div className="kr-section-heading">
            <h2 className="kr-section-title">Room Categories</h2>
            <Link to="/find-rooms" className="kr-section-link">
              Explore More <FaArrowRight size={12} />
            </Link>
          </div>

          <div className="kr-categories-grid">
            {ROOM_CATEGORIES.map((cat) => (
              <Link
                key={cat.type}
                to={`/find-rooms?roomType=${encodeURIComponent(cat.type)}`}
                className="kr-category-card text-decoration-none"
              >
                <div className="kr-category-img-wrap">
                  <img src={cat.image} alt={cat.name} loading="lazy" />
                </div>
                <p className="kr-category-name">{cat.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rooms in Aurangabad */}
      <section className="py-4 pb-5 bg-white">
        <div className="container">
          <div className="kr-section-heading">
            <h2 className="kr-section-title">Featured Rooms in Aurangabad</h2>
            <Link to="/find-rooms" className="kr-section-link">
              View All Rooms <FaArrowRight size={12} />
            </Link>
          </div>

          {loading ? (
            <div className="kr-rooms-grid-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="kr-room-card-compact p-2 placeholder-glow">
                  <span className="placeholder col-12 rounded-2" style={{ height: 120 }} />
                  <span className="placeholder col-9 mt-2" />
                  <span className="placeholder col-6 mt-1" />
                </div>
              ))}
            </div>
          ) : (
            <div className="kr-rooms-grid-4">
              {featuredRooms.slice(0, 8).map((room, idx) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  compact
                  badgeOverride={
                    idx === 3
                      ? { label: 'Recently Added', className: 'kr-status-recent' }
                      : null
                  }
                />
              ))}
            </div>
          )}

          {!loading && featuredRooms.length > 0 && (
            <div className="text-center mt-4 pt-1">
              <Link to="/find-rooms" className="btn-kr-yellow px-4 py-2">
                Browse All Aurangabad Rooms <FaArrowRight size={13} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Upcoming Cities Section */}
      <section className="py-4 kr-upcoming-section">
        <div className="container">
          <div className="kr-section-heading mb-3">
            <div>
              <h2 className="kr-section-title" style={{ fontSize: '1.18rem' }}>
                Upcoming Cities in Bihar
              </h2>
              <p className="text-muted mb-0" style={{ fontSize: '0.75rem', marginLeft: 14 }}>
                Currently live in Aurangabad — expanding soon to major Bihar student hubs.
              </p>
            </div>
            <span
              className="badge rounded-pill px-3 py-1 fw-bold"
              style={{
                background: '#FFF7DC',
                color: '#7A5800',
                border: '1px solid #F2D67B',
                fontSize: '0.66rem',
              }}
            >
              Expanding Soon
            </span>
          </div>

          <div className="row g-3">
            {[
              {
                name: 'Aurangabad',
                state: 'Bihar',
                image: '/images/city-aurangabad.jpg',
                status: 'Live Now',
                live: true,
                desc: '30+ student rooms & direct owner contacts',
                to: '/find-rooms',
                objectPosition: 'center 25%',
              },
              {
                name: 'Gaya Ji',
                state: 'Bihar',
                image: '/images/city-gaya.jpg',
                status: 'Coming Soon',
                live: false,
                desc: 'College areas & student hostels near town',
                objectPosition: 'center 22%',
              },
              {
                name: 'Patna',
                state: 'Bihar',
                image: '/images/city-patna.jpg',
                status: 'Coming Soon',
                live: false,
                desc: 'Boring Road, Kankarbagh & coaching hubs',
                objectPosition: 'center 30%',
              },
            ].map((c) => {
              const cardInner = (
                <>
                  <img
                    src={c.image}
                    alt={`${c.name}, ${c.state}`}
                    loading="lazy"
                    style={{ objectPosition: c.objectPosition || 'center' }}
                    onError={(e) => {
                      e.currentTarget.src = '/images/cat-pg.jpg';
                    }}
                  />
                  <div className="kr-city-overlay">
                    <span
                      className={`kr-city-badge ${c.live ? 'kr-city-badge-live' : 'kr-city-badge-soon'
                        }`}
                    >
                      {c.status}
                    </span>
                    <div>
                      <div className="d-flex align-items-center gap-1 text-white fw-bolder" style={{ fontSize: '1.02rem' }}>
                        <FaMapMarkerAlt className="text-kr-yellow" size={12} /> {c.name}, {c.state}
                      </div>
                      <div style={{ fontSize: '0.69rem', color: '#E5E7EB' }}>{c.desc}</div>
                    </div>
                  </div>
                </>
              );

              return (
                <div key={c.name} className="col-12 col-md-4">
                  {c.to ? (
                    <Link to={c.to} className="kr-city-card text-decoration-none">
                      {cardInner}
                    </Link>
                  ) : (
                    <div className="kr-city-card" aria-label={`${c.name} coming soon`}>
                      {cardInner}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Redesigned Sleek Trust Strip */}
      <section className="kr-trust-strip">
        <div className="container">
          <div className="kr-trust-bar-card">
            <div className="row g-0 align-items-stretch">
              <div className="col-12 col-lg-8 d-flex align-items-center">
                <div className="row g-0 w-100 px-2 py-1">
                  <div className="col-6 col-md-3">
                    <div className="kr-trust-item">
                      <span className="kr-trust-icon">
                        <FaGraduationCap />
                      </span>
                      <span>
                        Student Friendly
                        <small>Budget rooms</small>
                      </span>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div className="kr-trust-item">
                      <span className="kr-trust-icon">
                        <FaShieldAlt />
                      </span>
                      <span>
                        Direct Contact
                        <small>No broker fees</small>
                      </span>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div className="kr-trust-item">
                      <span className="kr-trust-icon">
                        <FaBuilding />
                      </span>
                      <span>
                        Local Listings
                        <small>Aurangabad areas</small>
                      </span>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div className="kr-trust-item">
                      <span className="kr-trust-icon">
                        <FaHandshake />
                      </span>
                      <span>
                        Trusted Platform
                        <small>Owner verified</small>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-12 col-lg-4">
                <div className="kr-trust-banner-cta">
                  <div>
                    <div className="fw-bolder text-white" style={{ fontSize: '0.94rem' }}>
                      Own a Room in Aurangabad?
                    </div>
                    <div style={{ fontSize: '0.7rem', color: '#D1D5DB' }}>
                      List it free and get direct student calls.
                    </div>
                  </div>
                  <Link
                    to="/owner/register"
                    className="btn-kr-yellow py-1 px-3 flex-shrink-0"
                    style={{ fontSize: '0.76rem' }}
                  >
                    List Room <FaArrowRight size={10} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
