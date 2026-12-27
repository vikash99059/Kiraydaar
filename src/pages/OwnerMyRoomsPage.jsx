import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPlusCircle, FaEdit, FaTrash, FaEye, FaSearch } from 'react-icons/fa';
import OwnerSidebar from '../components/OwnerSidebar';
import { kiryedarApi } from '../api/kiryedarApi';
import { resolveMediaUrl } from '../api/client';
import { formatINR } from '../utils/format';

export default function OwnerMyRoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadRooms = () => {
    setLoading(true);
    kiryedarApi
      .getMyRooms()
      .then(setRooms)
      .catch(() => setError('Could not load your rooms.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadRooms();
  }, []);

  const handleStatusChange = async (roomId, newStatus) => {
    try {
      const updated = await kiryedarApi.updateRoomAvailability(roomId, newStatus);
      setRooms((prev) => prev.map((r) => (r.id === roomId ? updated : r)));
    } catch {
      alert('Could not update room availability.');
    }
  };

  const handleDelete = async (roomId, title) => {
    if (!window.confirm(`Delete "${title}" permanently?`)) return;
    try {
      await kiryedarApi.deleteRoom(roomId);
      setRooms((prev) => prev.filter((r) => r.id !== roomId));
    } catch {
      alert('Could not delete room.');
    }
  };

  const filteredRooms = rooms.filter((r) => {
    const matchesStatus = statusFilter === 'All' || r.availabilityStatus === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.locality.toLowerCase().includes(q) ||
      r.roomType.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="kr-owner-shell">
      <OwnerSidebar />
      <main className="kr-owner-main">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
          <div>
            <h1 className="h4 fw-bolder mb-1">My Rooms</h1>
            <p className="small text-muted mb-0">
              {rooms.length} listing{rooms.length === 1 ? '' : 's'} · Update rent, details, or availability anytime.
            </p>
          </div>
          <Link to="/owner/add-room" className="btn-kr-yellow">
            <FaPlusCircle /> Add Room
          </Link>
        </div>

        {/* Search & Status Filter Bar */}
        <div className="kr-card-panel p-3 mb-3 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2">
          <div className="d-flex flex-wrap gap-1">
            {['All', 'Available', 'Occupied', 'Inactive'].map((st) => (
              <button
                key={st}
                type="button"
                className={`kr-pill-toggle ${statusFilter === st ? 'active' : ''}`}
                onClick={() => setStatusFilter(st)}
              >
                {st}
              </button>
            ))}
          </div>
          <div className="input-group input-group-sm" style={{ maxWidth: 280 }}>
            <span className="input-group-text bg-white border-end-0">
              <FaSearch size={11} className="text-muted" />
            </span>
            <input
              type="text"
              className="form-control border-start-0"
              placeholder="Search title or locality..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-warning" role="status" />
          </div>
        ) : error ? (
          <div className="alert alert-danger">{error}</div>
        ) : filteredRooms.length === 0 ? (
          <div className="kr-card-panel text-center py-5">
            <h2 className="h6 fw-bold mb-2">
              {rooms.length === 0 ? 'You haven’t uploaded any rooms yet' : 'No matching rooms'}
            </h2>
            <Link to="/owner/add-room" className="btn-kr-yellow mt-2">
              <FaPlusCircle /> Add Room
            </Link>
          </div>
        ) : (
          <div className="kr-card-panel p-0 overflow-hidden">
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th className="ps-4">Room</th>
                    <th>Locality</th>
                    <th>Rent</th>
                    <th>Status</th>
                    <th>Inquiries / Clicks</th>
                    <th className="text-end pe-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRooms.map((r) => (
                    <tr key={r.id}>
                      <td className="ps-4">
                        <div className="d-flex align-items-center gap-3">
                          <img
                            src={resolveMediaUrl(r.coverImageUrl)}
                            alt={r.title}
                            className="rounded-3 flex-shrink-0 border"
                            style={{ width: 68, height: 48, objectFit: 'cover' }}
                          />
                          <div className="min-w-0">
                            <div className="fw-semibold small text-truncate" style={{ maxWidth: 260 }}>
                              {r.title}
                            </div>
                            <div className="text-muted" style={{ fontSize: '0.73rem' }}>
                              {r.roomType} · {r.furnishingStatus}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="small">{r.locality}</td>
                      <td className="small fw-bold">
                        {formatINR(r.monthlyRent)}
                        <div className="fw-normal text-muted" style={{ fontSize: '0.71rem' }}>
                          / {r.rentUnit}
                        </div>
                      </td>
                      <td>
                        <select
                          aria-label={`Availability for ${r.title}`}
                          className="form-select form-select-sm fw-semibold"
                          style={{ width: 124 }}
                          value={r.availabilityStatus}
                          onChange={(e) => handleStatusChange(r.id, e.target.value)}
                        >
                          <option value="Available">Available</option>
                          <option value="Occupied">Occupied</option>
                          <option value="Inactive">Inactive</option>
                        </select>
                      </td>
                      <td className="small">
                        <div className="fw-semibold">{r.inquiryCount || 0} inquiries</div>
                        <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                          {r.callClickCount || 0} call · {r.whatsappClickCount || 0} WA clicks
                        </div>
                      </td>
                      <td className="text-end pe-4">
                        <div className="d-inline-flex gap-1">
                          <Link
                            to={`/rooms/${r.id}`}
                            className="btn btn-sm btn-outline-secondary"
                            title="View public listing"
                          >
                            <FaEye />
                          </Link>
                          <Link
                            to={`/owner/edit-room/${r.id}`}
                            className="btn btn-sm btn-outline-primary"
                            title="Edit room"
                          >
                            <FaEdit />
                          </Link>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            title="Delete room"
                            onClick={() => handleDelete(r.id, r.title)}
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
