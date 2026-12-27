import { useEffect, useState, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  FaFilter,
  FaSearch,
  FaCrosshairs,
  FaTimes,
  FaSlidersH,
  FaCheck,
  FaThLarge,
  FaList,
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaEye,
  FaRupeeSign,
  FaHome,
} from 'react-icons/fa';
import { kiryedarApi } from '../api/kiryedarApi';
import { resolveMediaUrl } from '../api/client';
import RoomCard from '../components/RoomCard';
import { AURANGABAD_LOCALITIES, BUDGET_RANGES, ROOM_CATEGORIES, formatINR } from '../utils/format';
import {
  buildTelHref,
  buildWhatsAppHref,
  handleCallOwnerClick,
  handleWhatsAppOwnerClick,
} from '../utils/contact';

const PAGE_SIZE = 12;

export default function FindRoomsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [localities, setLocalities] = useState(AURANGABAD_LOCALITIES);
  const [roomTypes, setRoomTypes] = useState(ROOM_CATEGORIES.map((c) => c.type));
  const [rooms, setRooms] = useState([]);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [locLoading, setLocLoading] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [viewMode, setViewMode] = useState(() => localStorage.getItem('kiryedar_view_mode') || 'grid');

  const [filters, setFilters] = useState(() => readParams(searchParams));

  function readParams(sp) {
    return {
      q: sp.get('q') || '',
      city: sp.get('city') || 'Aurangabad',
      locality: sp.get('locality') || '',
      roomType: sp.get('roomType') || '',
      minRent: sp.get('minRent') || '',
      maxRent: sp.get('maxRent') || '',
      furnishingStatus: sp.get('furnishingStatus') || '',
      attachedBathroom: sp.get('attachedBathroom') === 'true',
      foodAvailable: sp.get('foodAvailable') === 'true',
      wifiAvailable: sp.get('wifiAvailable') === 'true',
      studentFriendly: sp.get('studentFriendly') === 'true',
      availableNow: sp.get('availableNow') === 'true',
      lat: sp.get('lat') || '',
      lng: sp.get('lng') || '',
      maxDistanceKm: sp.get('maxDistanceKm') || '',
      sort: sp.get('sort') || 'newest',
      page: parseInt(sp.get('page') || '0', 10) || 0,
    };
  }

  const switchView = (mode) => {
    setViewMode(mode);
    localStorage.setItem('kiryedar_view_mode', mode);
  };

  useEffect(() => {
    kiryedarApi
      .getLocalities()
      .then((d) => {
        if (Array.isArray(d?.localities) && d.localities.length) setLocalities(d.localities);
      })
      .catch(() => {});

    kiryedarApi
      .getRoomTypes()
      .then((types) => {
        if (Array.isArray(types) && types.length) setRoomTypes(types);
      })
      .catch(() => {});
  }, []);

  const fetchRooms = useCallback(async (f) => {
    setLoading(true);
    try {
      const apiParams = { page: f.page, size: PAGE_SIZE, sort: f.sort };
      if (f.q) apiParams.q = f.q;
      if (f.city) apiParams.city = f.city;
      if (f.locality) apiParams.locality = f.locality;
      if (f.roomType) apiParams.roomType = f.roomType;
      if (f.minRent !== '') apiParams.minRent = f.minRent;
      if (f.maxRent !== '') apiParams.maxRent = f.maxRent;
      if (f.furnishingStatus) apiParams.furnishingStatus = f.furnishingStatus;
      if (f.attachedBathroom) apiParams.attachedBathroom = true;
      if (f.foodAvailable) apiParams.foodAvailable = true;
      if (f.wifiAvailable) apiParams.wifiAvailable = true;
      if (f.studentFriendly) apiParams.studentFriendly = true;
      if (f.availableNow) apiParams.availableNow = true;
      if (f.lat && f.lng) {
        apiParams.lat = f.lat;
        apiParams.lng = f.lng;
      }
      if (f.maxDistanceKm) apiParams.maxDistanceKm = f.maxDistanceKm;

      const data = await kiryedarApi.searchRooms(apiParams);
      setRooms(data?.content || []);
      setTotalElements(data?.totalElements || 0);
      setTotalPages(data?.totalPages || 0);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const next = readParams(searchParams);
    setFilters(next);
    fetchRooms(next);
  }, [searchParams, fetchRooms]);

  const applyFilters = (override = null, closeMobile = true) => {
    const f = override || { ...filters, page: 0 };
    const next = new URLSearchParams();
    Object.entries(f).forEach(([k, v]) => {
      if (v === '' || v === false || v === null || v === undefined) return;
      if (k === 'page' && v === 0) return;
      if (k === 'city' && v === 'Aurangabad') return;
      next.set(k, String(v));
    });
    setSearchParams(next);
    if (closeMobile) setShowMobileFilters(false);
  };

  // Instant update helper — filters update live the moment user clicks/selects
  const updateInstant = (patch) => {
    const updated = { ...filters, ...patch, page: 0 };
    setFilters(updated);
    applyFilters(updated, false);
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams());
    setShowMobileFilters(false);
  };

  const removeSingleFilter = (keys) => {
    const updated = { ...filters, page: 0 };
    keys.forEach((k) => {
      updated[k] = typeof updated[k] === 'boolean' ? false : '';
    });
    applyFilters(updated);
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }
    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocLoading(false);
        applyFilters({
          ...filters,
          lat: pos.coords.latitude.toFixed(5),
          lng: pos.coords.longitude.toFixed(5),
          maxDistanceKm: filters.maxDistanceKm || '5',
          sort: 'distance',
          page: 0,
        });
      },
      () => {
        setLocLoading(false);
        alert('Location access denied. Please choose your preferred locality or distance manually.');
      },
      { timeout: 10000 }
    );
  };

  const activeChips = [];
  if (filters.q) activeChips.push({ label: `"${filters.q}"`, clear: () => removeSingleFilter(['q']) });
  if (filters.locality) activeChips.push({ label: filters.locality, clear: () => removeSingleFilter(['locality']) });
  if (filters.roomType) activeChips.push({ label: filters.roomType, clear: () => removeSingleFilter(['roomType']) });
  if (filters.minRent !== '' || filters.maxRent !== '') {
    activeChips.push({
      label: `₹${filters.minRent || 0}–₹${filters.maxRent || 'Any'}`,
      clear: () => removeSingleFilter(['minRent', 'maxRent']),
    });
  }
  if (filters.furnishingStatus) activeChips.push({ label: filters.furnishingStatus, clear: () => removeSingleFilter(['furnishingStatus']) });
  if (filters.availableNow) activeChips.push({ label: 'Available Now', clear: () => removeSingleFilter(['availableNow']) });
  if (filters.studentFriendly) activeChips.push({ label: 'Student Friendly', clear: () => removeSingleFilter(['studentFriendly']) });
  if (filters.attachedBathroom) activeChips.push({ label: 'Attached Bath', clear: () => removeSingleFilter(['attachedBathroom']) });
  if (filters.wifiAvailable) activeChips.push({ label: 'Wi-Fi', clear: () => removeSingleFilter(['wifiAvailable']) });
  if (filters.foodAvailable) activeChips.push({ label: 'Food Available', clear: () => removeSingleFilter(['foodAvailable']) });
  if (filters.maxDistanceKm) {
    activeChips.push({
      label: `Within ${filters.maxDistanceKm} KM`,
      clear: () => removeSingleFilter(['lat', 'lng', 'maxDistanceKm']),
    });
  }

  const facilityToggles = [
    ['availableNow', 'Available'],
    ['studentFriendly', 'Student'],
    ['attachedBathroom', 'Attached Bath'],
    ['wifiAvailable', 'Wi-Fi'],
    ['foodAvailable', 'Food'],
  ];

  return (
    <div className="kr-find-shell">
      {/* FIXED FULL-HEIGHT CLEAN FILTER SIDEBAR */}
      <aside
        className={`kr-find-sidebar ${showMobileFilters ? 'd-flex' : 'd-none d-lg-flex'}`}
        aria-label="Room search filters"
      >
        <div
          className="kr-find-sidebar-head"
          style={{
            background: 'linear-gradient(120deg, #1E1F24 0%, #2A2D36 100%)',
            borderBottom: '3px solid #F5C542',
          }}
        >
          <div className="d-flex align-items-center gap-2">
            <span
              className="rounded-2 d-inline-flex align-items-center justify-content-center"
              style={{ width: 24, height: 24, background: 'rgba(245,197,66,0.18)', color: '#F5C542' }}
            >
              <FaFilter size={10} />
            </span>
            <div>
              <h2 className="fw-bold mb-0 text-white" style={{ fontSize: '0.82rem', lineHeight: 1.1 }}>
                Filter Rooms
              </h2>
              <div style={{ fontSize: '0.6rem', color: '#C7CBD4' }}>
                {loading ? 'Updating...' : `${totalElements} matching`}
                {activeChips.length > 0 ? ` · ${activeChips.length} active` : ''}
              </div>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2">
            {activeChips.length > 0 && (
              <button
                type="button"
                className="btn btn-sm p-0 border-0 fw-bold"
                style={{ fontSize: '0.68rem', color: '#F5C542', background: 'transparent' }}
                onClick={clearFilters}
              >
                Reset
              </button>
            )}
            <button
              type="button"
              className="btn btn-sm btn-light p-1 d-lg-none"
              onClick={() => setShowMobileFilters(false)}
              aria-label="Close filters"
            >
              <FaTimes size={11} />
            </button>
          </div>
        </div>

        <form
          id="kr-filter-form"
          className="kr-find-sidebar-body"
          onSubmit={(e) => {
            e.preventDefault();
            applyFilters();
          }}
        >
          {/* Keyword */}
          <div className="kr-filter-section">
            <label className="kr-filter-label d-flex align-items-center gap-1" htmlFor="filter-q">
              <FaSearch size={9} className="text-kr-gold" /> Search Keyword
            </label>
            <div className="input-group input-group-sm">
              <input
                id="filter-q"
                type="text"
                className="form-control py-1"
                style={{ fontSize: '0.76rem' }}
                placeholder="Locality, title, Wi-Fi..."
                value={filters.q}
                onChange={(e) => setFilters({ ...filters, q: e.target.value })}
              />
              {filters.q && (
                <button
                  type="button"
                  className="btn btn-outline-secondary py-0 px-2"
                  onClick={() => updateInstant({ q: '' })}
                  aria-label="Clear keyword"
                >
                  <FaTimes size={9} />
                </button>
              )}
            </div>
          </div>

          {/* Locality & Dynamic Room Type */}
          <div className="kr-filter-section">
            <label className="kr-filter-label d-flex align-items-center gap-1" htmlFor="filter-locality">
              <FaMapMarkerAlt size={9} className="text-kr-gold" /> Locality
            </label>
            <select
              id="filter-locality"
              className="form-select form-select-sm py-1 mb-2"
              style={{ fontSize: '0.76rem' }}
              value={filters.locality}
              onChange={(e) => updateInstant({ locality: e.target.value })}
            >
              <option value="">All Localities</option>
              {localities.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>

            <label className="kr-filter-label d-flex align-items-center gap-1 mt-2" htmlFor="filter-type">
              <FaHome size={9} className="text-kr-gold" /> Room Type
            </label>
            <select
              id="filter-type"
              className="form-select form-select-sm py-1"
              style={{ fontSize: '0.76rem' }}
              value={filters.roomType}
              onChange={(e) => updateInstant({ roomType: e.target.value })}
            >
              <option value="">All Room Types ({roomTypes.length})</option>
              {roomTypes.map((typeName) => (
                <option key={typeName} value={typeName}>
                  {typeName}
                </option>
              ))}
            </select>
          </div>

          {/* Monthly Budget */}
          <div className="kr-filter-section">
            <span className="kr-filter-label d-flex align-items-center gap-1">
              <FaRupeeSign size={9} className="text-kr-gold" /> Monthly Budget
            </span>
            <div className="d-flex flex-wrap gap-1 mb-2">
              {BUDGET_RANGES.slice(1).map((br) => {
                const active =
                  String(filters.minRent) === br.min && String(filters.maxRent) === br.max;
                return (
                  <button
                    key={br.label}
                    type="button"
                    className={`kr-pill-toggle ${active ? 'active' : ''}`}
                    onClick={() =>
                      updateInstant(
                        active ? { minRent: '', maxRent: '' } : { minRent: br.min, maxRent: br.max }
                      )
                    }
                  >
                    {br.label}
                  </button>
                );
              })}
            </div>
            <div className="row g-2">
              <div className="col-6">
                <input
                  aria-label="Minimum rent"
                  type="number"
                  className="form-control form-control-sm py-1"
                  style={{ fontSize: '0.74rem' }}
                  placeholder="Min ₹"
                  value={filters.minRent}
                  onChange={(e) => setFilters({ ...filters, minRent: e.target.value })}
                />
              </div>
              <div className="col-6">
                <input
                  aria-label="Maximum rent"
                  type="number"
                  className="form-control form-control-sm py-1"
                  style={{ fontSize: '0.74rem' }}
                  placeholder="Max ₹"
                  value={filters.maxRent}
                  onChange={(e) => setFilters({ ...filters, maxRent: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Furnishing */}
          <div className="kr-filter-section">
            <span className="kr-filter-label">Furnishing</span>
            <div className="d-flex flex-wrap gap-1">
              {['', 'Furnished', 'Semi-Furnished', 'Unfurnished'].map((val) => {
                const active = filters.furnishingStatus === val;
                return (
                  <button
                    key={val || 'any'}
                    type="button"
                    className={`kr-pill-toggle ${active ? 'active' : ''}`}
                    onClick={() => updateInstant({ furnishingStatus: val })}
                  >
                    {val || 'Any'}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Facilities */}
          <div className="kr-filter-section">
            <span className="kr-filter-label">Facilities</span>
            <div className="d-flex flex-wrap gap-1">
              {facilityToggles.map(([key, label]) => {
                const active = Boolean(filters[key]);
                return (
                  <button
                    key={key}
                    type="button"
                    className={`kr-pill-toggle ${active ? 'active' : ''}`}
                    onClick={() => updateInstant({ [key]: !filters[key] })}
                  >
                    {active && <FaCheck size={8} />} {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Distance */}
          <div className="kr-filter-section">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <span className="kr-filter-label mb-0">Distance</span>
              <button
                type="button"
                className="btn btn-link btn-sm p-0 text-decoration-none fw-bold"
                style={{ fontSize: '0.67rem', color: '#B8860B' }}
                onClick={handleUseLocation}
                disabled={locLoading}
              >
                <FaCrosshairs size={9} /> {locLoading ? 'Locating...' : 'Use GPS'}
              </button>
            </div>
            <div className="d-flex flex-wrap gap-1">
              {[
                ['', 'All'],
                ['5', '5 KM'],
                ['10', '10 KM'],
                ['20', '20 KM'],
              ].map(([val, label]) => {
                const active = filters.maxDistanceKm === val;
                return (
                  <button
                    key={label}
                    type="button"
                    className={`kr-pill-toggle ${active ? 'active' : ''}`}
                    onClick={() => updateInstant({ maxDistanceKm: val })}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </form>

        <div className="kr-find-sidebar-foot">
          <button
            type="submit"
            form="kr-filter-form"
            className="btn-kr-yellow py-2"
            style={{ fontSize: '0.76rem' }}
          >
            Apply Filters
          </button>
          <button
            type="button"
            className="btn-kr-outline py-2 px-3"
            style={{ fontSize: '0.76rem' }}
            onClick={clearFilters}
          >
            Clear
          </button>
        </div>
      </aside>

      {/* INDEPENDENTLY SCROLLING RIGHT PANEL */}
      <main className="kr-find-main">
        {/* Compact Top Toolbar */}
        <div className="kr-find-toolbar">
          <div>
            <h1 className="fw-bolder mb-0" style={{ fontSize: '1.05rem' }}>
              Find Rooms in Aurangabad, Bihar
            </h1>
            <p className="text-muted mb-0" style={{ fontSize: '0.72rem' }}>
              {loading
                ? 'Searching available rooms...'
                : `${totalElements} room${totalElements === 1 ? '' : 's'} found · Direct owner contact, zero login`}
            </p>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2">
            <button
              type="button"
              className="btn-kr-outline d-lg-none py-1 px-2"
              style={{ fontSize: '0.75rem' }}
              onClick={() => setShowMobileFilters((v) => !v)}
            >
              <FaSlidersH size={11} /> Filters
              {activeChips.length > 0 && (
                <span className="badge bg-dark text-white rounded-pill">{activeChips.length}</span>
              )}
            </button>

            <div className="kr-view-toggle" role="group" aria-label="View format">
              <button
                type="button"
                className={viewMode === 'grid' ? 'active' : ''}
                onClick={() => switchView('grid')}
                title="Grid view (4 cards per row)"
              >
                <FaThLarge size={11} /> Grid
              </button>
              <button
                type="button"
                className={viewMode === 'table' ? 'active' : ''}
                onClick={() => switchView('table')}
                title="Table view"
              >
                <FaList size={11} /> Table
              </button>
            </div>

            <div className="d-inline-flex align-items-center gap-1 bg-kr-grey border rounded-3 px-2 py-1">
              <label htmlFor="sort-rooms" className="fw-semibold text-secondary mb-0" style={{ fontSize: '0.71rem' }}>
                Sort:
              </label>
              <select
                id="sort-rooms"
                className="form-select form-select-sm border-0 fw-bold bg-transparent py-0 ps-1 pe-4"
                style={{ width: 'auto', fontSize: '0.73rem', boxShadow: 'none' }}
                value={filters.sort}
                onChange={(e) => updateInstant({ sort: e.target.value })}
              >
                <option value="newest">Newest</option>
                <option value="price_asc">Low → High</option>
                <option value="price_desc">High → Low</option>
                <option value="distance">Nearest</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        {activeChips.length > 0 && (
          <div className="d-flex flex-wrap align-items-center gap-1 mb-2">
            <span className="text-muted fw-semibold me-1" style={{ fontSize: '0.71rem' }}>
              Active:
            </span>
            {activeChips.map((chip) => (
              <span
                key={chip.label}
                className="kr-active-chip"
                style={{ fontSize: '0.67rem', padding: '0.16rem 0.5rem' }}
              >
                {chip.label}
                <button type="button" onClick={chip.clear} aria-label={`Remove ${chip.label}`}>
                  <FaTimes size={9} />
                </button>
              </span>
            ))}
            <button
              type="button"
              className="btn btn-link btn-sm text-decoration-none text-dark fw-semibold p-0 ms-1"
              style={{ fontSize: '0.71rem' }}
              onClick={clearFilters}
            >
              Clear all
            </button>
          </div>
        )}

        {/* Results */}
        {loading ? (
          <div className="kr-rooms-grid-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className="kr-room-card-compact p-2 placeholder-glow">
                <span className="placeholder col-12 rounded-2" style={{ height: 118 }} />
                <span className="placeholder col-9 mt-2" />
                <span className="placeholder col-6 mt-1" />
              </div>
            ))}
          </div>
        ) : rooms.length === 0 ? (
          <div className="kr-card-panel text-center py-5">
            <h3 className="h6 fw-bold mb-1">No rooms matched your filters</h3>
            <p className="text-muted small mb-3">
              Try expanding your budget, choosing another locality, or clearing some filters.
            </p>
            <button type="button" className="btn-kr-yellow" onClick={clearFilters}>
              Clear All Filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="kr-rooms-grid-4">
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} compact />
            ))}
          </div>
        ) : (
          <div className="kr-rooms-table-card">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0 kr-rooms-table">
                <thead>
                  <tr>
                    <th className="ps-3">Room</th>
                    <th>Locality</th>
                    <th>Type</th>
                    <th>Furnishing</th>
                    <th>Rent</th>
                    <th>Status</th>
                    <th>Dist.</th>
                    <th className="text-end pe-3">Contact</th>
                  </tr>
                </thead>
                <tbody>
                  {rooms.map((room) => {
                    const isAvailable = room.availabilityStatus === 'Available';
                    const ownerMobile = room.owner?.mobile || '';
                    const ownerWhatsapp = room.owner?.whatsappNumber || ownerMobile;
                    return (
                      <tr key={room.id}>
                        <td className="ps-3">
                          <Link
                            to={`/rooms/${room.id}`}
                            className="d-flex align-items-center gap-2 text-decoration-none text-dark"
                          >
                            <img
                              src={resolveMediaUrl(room.coverImageUrl)}
                              alt={room.title}
                              className="rounded-2 border flex-shrink-0"
                              style={{ width: 52, height: 38, objectFit: 'cover' }}
                            />
                            <div className="min-w-0">
                              <div className="fw-bold text-truncate" style={{ maxWidth: 210, fontSize: '0.78rem' }}>
                                {room.title}
                              </div>
                              <div className="text-muted" style={{ fontSize: '0.66rem' }}>
                                {room.numBeds || 1} Bed
                                {room.attachedBathroom ? ' · Attached Bath' : ''}
                                {room.wifiAvailable ? ' · Wi-Fi' : ''}
                              </div>
                            </div>
                          </Link>
                        </td>
                        <td className="text-nowrap">
                          <FaMapMarkerAlt size={9} className="text-kr-gold me-1" />
                          {room.locality}
                        </td>
                        <td className="text-nowrap">
                          <span className="kr-chip" style={{ fontSize: '0.64rem' }}>
                            {room.roomType}
                          </span>
                        </td>
                        <td className="text-nowrap text-muted">{room.furnishingStatus}</td>
                        <td className="text-nowrap fw-bolder">
                          {formatINR(room.monthlyRent)}
                          <span className="text-muted fw-normal" style={{ fontSize: '0.66rem' }}>
                            /{room.rentUnit === 'Month' ? 'mo' : 'p/m'}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`badge rounded-pill ${isAvailable ? 'bg-success' : 'bg-danger'}`}
                            style={{ fontSize: '0.62rem' }}
                          >
                            {room.availabilityStatus}
                          </span>
                        </td>
                        <td className="text-nowrap text-muted">
                          {room.distanceKm != null ? `${room.distanceKm.toFixed(1)} km` : '—'}
                        </td>
                        <td className="text-end pe-3 text-nowrap">
                          <div className="d-inline-flex gap-1">
                            <a
                              href={buildTelHref(ownerMobile)}
                              className="btn-kr-yellow py-1 px-2"
                              style={{ fontSize: '0.68rem', borderRadius: 6 }}
                              onClick={() => handleCallOwnerClick(room)}
                              title="Call Owner"
                            >
                              <FaPhoneAlt size={9} />
                            </a>
                            <a
                              href={buildWhatsAppHref(ownerWhatsapp, room.locality)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-kr-whatsapp py-1 px-2"
                              style={{ fontSize: '0.68rem', borderRadius: 6 }}
                              onClick={() => handleWhatsAppOwnerClick(room)}
                              title="Chat on WhatsApp"
                            >
                              <FaWhatsapp size={11} />
                            </a>
                            <Link
                              to={`/rooms/${room.id}`}
                              className="btn-kr-outline py-1 px-2"
                              style={{ fontSize: '0.68rem', borderRadius: 6 }}
                              title="View Details"
                            >
                              <FaEye size={10} />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <nav className="mt-3 d-flex justify-content-center" aria-label="Rooms pagination">
            <ul className="pagination pagination-sm mb-0">
              <li className={`page-item ${filters.page <= 0 ? 'disabled' : ''}`}>
                <button
                  type="button"
                  className="page-link"
                  onClick={() => applyFilters({ ...filters, page: filters.page - 1 })}
                >
                  Prev
                </button>
              </li>
              {Array.from({ length: totalPages }).map((_, i) => (
                <li key={i} className={`page-item ${i === filters.page ? 'active' : ''}`}>
                  <button
                    type="button"
                    className="page-link"
                    style={
                      i === filters.page
                        ? { backgroundColor: '#F5C542', borderColor: '#F5C542', color: '#292929', fontWeight: 700 }
                        : {}
                    }
                    onClick={() => applyFilters({ ...filters, page: i })}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
              <li className={`page-item ${filters.page >= totalPages - 1 ? 'disabled' : ''}`}>
                <button
                  type="button"
                  className="page-link"
                  onClick={() => applyFilters({ ...filters, page: filters.page + 1 })}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        )}
      </main>
    </div>
  );
}
