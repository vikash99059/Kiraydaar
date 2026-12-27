import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  FaCloudUploadAlt,
  FaStar,
  FaTrash,
  FaSave,
  FaImages,
  FaInfoCircle,
  FaMapMarkerAlt,
  FaRupeeSign,
  FaCheckCircle,
  FaPhoneAlt,
  FaWhatsapp,
  FaArrowRight,
  FaBed,
  FaBath,
  FaWifi,
  FaPlus,
  FaEye,
  FaTag,
  FaClipboardCheck,
  FaHome,
} from 'react-icons/fa';
import OwnerSidebar from '../components/OwnerSidebar';
import { kiryedarApi } from '../api/kiryedarApi';
import { resolveMediaUrl } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { AURANGABAD_LOCALITIES, formatINR } from '../utils/format';

const MAX_ROOM_IMAGES = 4;
const CUSTOM_CAT_STORAGE = 'kiraydaar_custom_categories';
const SUGGESTED_CATEGORIES = [
  'Single Room',
  'Double Room',
  'Double Sharing',
  'Student Room',
  'Furnished Room',
  'Unfurnished Room',
  'Family Room',
  'PG / Hostel',
  '1 BHK',
];

const EXTRA_AMENITIES = [
  'Bed',
  'Fan',
  'AC',
  'Kitchen',
  'Study Table',
  'Wardrobe',
  'Inverter Backup',
  'RO Water',
];

const SAMPLE_PHOTOS = [
  { label: 'Single', url: '/images/cat-single.jpg' },
  { label: 'Double', url: '/images/cat-double.jpg' },
  { label: 'Furnished', url: '/images/cat-furnished.jpg' },
  { label: 'Study', url: '/images/cat-student.jpg' },
  { label: 'Bath', url: '/images/room-bath.jpg' },
];

export default function OwnerAddRoomPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { owner } = useAuth();

  const [savedCustomCats, setSavedCustomCats] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(CUSTOM_CAT_STORAGE) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({
    title: '',
    description: '',
    roomType: '',
    suitableFor: 'Students',
    city: 'Aurangabad',
    state: 'Bihar',
    locality: 'Gandhi Maidan',
    address: '',
    pincode: '824101',
    latitude: '',
    longitude: '',
    monthlyRent: '',
    rentUnit: 'Month',
    securityDeposit: '0',
    maintenanceCharges: '0',
    negotiable: false,
    numBeds: '1',
    furnishingStatus: 'Semi-Furnished',
    attachedBathroom: false,
    electricityAvailable: true,
    waterSupply: true,
    wifiAvailable: false,
    foodAvailable: false,
    parkingAvailable: false,
    studentFriendly: true,
    availabilityStatus: 'Available',
    ownerContactName: owner?.fullName || '',
    ownerContactMobile: owner?.mobile || '',
    ownerContactWhatsapp: owner?.whatsappNumber || owner?.mobile || '',
    amenities: ['Fan', 'Bed'],
  });

  const [customAmenity, setCustomAmenity] = useState('');
  const [imageUrls, setImageUrls] = useState([]);
  const [coverIndex, setCoverIndex] = useState(0);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [reviewConfirmed, setReviewConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [loadingExisting, setLoadingExisting] = useState(isEditing);

  useEffect(() => {
    if (!isEditing) return;
    kiryedarApi
      .getMyRoom(id)
      .then((room) => {
        setForm({
          title: room.title || '',
          description: room.description || '',
          roomType: room.roomType || '',
          suitableFor: room.suitableFor || 'Students',
          city: room.city || 'Aurangabad',
          state: room.state || 'Bihar',
          locality: room.locality || 'Gandhi Maidan',
          address: room.address || '',
          pincode: room.pincode || '824101',
          latitude: room.latitude ?? '',
          longitude: room.longitude ?? '',
          monthlyRent: room.monthlyRent ?? '',
          rentUnit: room.rentUnit || 'Month',
          securityDeposit: room.securityDeposit ?? '0',
          maintenanceCharges: room.maintenanceCharges ?? '0',
          negotiable: Boolean(room.negotiable),
          numBeds: String(room.numBeds || 1),
          furnishingStatus: room.furnishingStatus || 'Semi-Furnished',
          attachedBathroom: Boolean(room.attachedBathroom),
          electricityAvailable: Boolean(room.electricityAvailable),
          waterSupply: Boolean(room.waterSupply),
          wifiAvailable: Boolean(room.wifiAvailable),
          foodAvailable: Boolean(room.foodAvailable),
          parkingAvailable: Boolean(room.parkingAvailable),
          studentFriendly: Boolean(room.studentFriendly),
          availabilityStatus: room.availabilityStatus || 'Available',
          ownerContactName: room.owner?.fullName || owner?.fullName || '',
          ownerContactMobile: room.owner?.mobile || owner?.mobile || '',
          ownerContactWhatsapp: room.owner?.whatsappNumber || owner?.whatsappNumber || '',
          amenities: room.amenities || [],
        });
        const imgs = (room.images || []).map((i) => i.imageUrl);
        setImageUrls(imgs);
        const covIdx = (room.images || []).findIndex((i) => i.isCover);
        setCoverIndex(covIdx >= 0 ? covIdx : 0);
        setReviewConfirmed(true);
      })
      .catch(() => setError('Could not load room details for editing.'))
      .finally(() => setLoadingExisting(false));
  }, [id, isEditing, owner]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const allCategoryChips = Array.from(new Set([...savedCustomCats, ...SUGGESTED_CATEGORIES]));

  const toggleExtraAmenity = (label) => {
    setForm((prev) => {
      const exists = prev.amenities.includes(label);
      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((a) => a !== label)
          : [...prev.amenities, label],
      };
    });
  };

  const handleAddCustomAmenity = () => {
    const clean = customAmenity.trim();
    if (!clean) return;
    if (!form.amenities.includes(clean)) {
      setForm((prev) => ({ ...prev, amenities: [...prev.amenities, clean] }));
    }
    setCustomAmenity('');
  };

  const processFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (!files.length) return;
    const remaining = MAX_ROOM_IMAGES - imageUrls.length;
    if (remaining <= 0) {
      setError(`Maximum ${MAX_ROOM_IMAGES} images are allowed per room. Remove a photo to add another.`);
      return;
    }
    const toUpload = files.slice(0, remaining);
    if (files.length > remaining) {
      setError(`Maximum ${MAX_ROOM_IMAGES} images allowed per room. Only the first ${remaining} photo(s) were added.`);
    } else {
      setError('');
    }
    setUploadingImages(true);
    try {
      const res = await kiryedarApi.uploadRoomImages(toUpload);
      setImageUrls((prev) => [...prev, ...(res.urls || [])].slice(0, MAX_ROOM_IMAGES));
    } catch (err) {
      setError(err.response?.data?.error || 'Image upload failed. Max 5 MB per JPG/PNG/WEBP file.');
    } finally {
      setUploadingImages(false);
    }
  };

  const handleFileUpload = async (e) => {
    await processFiles(e.target.files);
    e.target.value = '';
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);
    await processFiles(e.dataTransfer.files);
  };

  const addSamplePhoto = (url) => {
    if (imageUrls.includes(url)) return;
    if (imageUrls.length >= MAX_ROOM_IMAGES) {
      setError(`Maximum ${MAX_ROOM_IMAGES} images are allowed per room. Remove a photo to switch.`);
      return;
    }
    setError('');
    setImageUrls((prev) => [...prev, url].slice(0, MAX_ROOM_IMAGES));
  };

  const removeImage = (idx) => {
    setImageUrls((prev) => prev.filter((_, i) => i !== idx));
    if (coverIndex === idx) setCoverIndex(0);
    else if (coverIndex > idx) setCoverIndex((c) => c - 1);
  };

  // Pre-publish checklist
  const checklist = [
    { label: 'Room title added', done: form.title.trim().length >= 3 },
    { label: 'Custom category entered', done: form.roomType.trim().length >= 2 },
    { label: 'Locality & address filled', done: Boolean(form.locality && form.address.trim()) },
    { label: 'Monthly rent set', done: Number(form.monthlyRent) >= 300 },
    { label: 'Room photo uploaded', done: imageUrls.length > 0 },
    {
      label: 'Owner phone & WhatsApp',
      done: Boolean(form.ownerContactMobile.trim() && form.ownerContactWhatsapp.trim()),
    },
  ];
  const doneCount = checklist.filter((c) => c.done).length;
  const readyPct = Math.round((doneCount / checklist.length) * 100);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setError('');

    if (!form.title.trim()) return setError('Please enter a room title.');
    if (!form.roomType.trim()) return setError('Please enter a room category (e.g. Single Room, Double Room, 1 BHK).');
    if (!form.description.trim()) return setError('Please add a short room description.');
    if (!form.address.trim()) return setError('Please enter the complete room address.');
    if (!form.monthlyRent || Number(form.monthlyRent) < 300) {
      return setError('Please enter a valid monthly rent (₹300 or more).');
    }
    if (!form.ownerContactMobile.trim() || !form.ownerContactWhatsapp.trim()) {
      return setError('Please enter both owner mobile and WhatsApp number.');
    }
    if (!reviewConfirmed) {
      return setError('Please check the review confirmation box on the right card before publishing.');
    }

    // Remember custom category in localStorage for future listings
    const cleanCat = form.roomType.trim();
    if (!allCategoryChips.some((c) => c.toLowerCase() === cleanCat.toLowerCase())) {
      const updatedCats = [cleanCat, ...savedCustomCats].slice(0, 12);
      setSavedCustomCats(updatedCats);
      localStorage.setItem(CUSTOM_CAT_STORAGE, JSON.stringify(updatedCats));
    }

    setSubmitting(true);
    const payload = {
      ...form,
      roomType: cleanCat,
      monthlyRent: Number(form.monthlyRent),
      securityDeposit: Number(form.securityDeposit || 0),
      maintenanceCharges: Number(form.maintenanceCharges || 0),
      numBeds: Number(form.numBeds || 1),
      latitude: form.latitude === '' ? null : Number(form.latitude),
      longitude: form.longitude === '' ? null : Number(form.longitude),
      imageUrls: imageUrls.length > 0 ? imageUrls : ['/images/cat-single.jpg'],
      coverImageIndex: coverIndex,
    };

    try {
      if (isEditing) {
        await kiryedarApi.updateRoom(id, payload);
      } else {
        await kiryedarApi.createRoom(payload);
      }
      navigate('/owner/rooms');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save room. Please verify all required fields.');
    } finally {
      setSubmitting(false);
    }
  };

  const previewCover = imageUrls[coverIndex]
    ? resolveMediaUrl(imageUrls[coverIndex])
    : '/images/cat-single.jpg';
  const previewIsAvail = form.availabilityStatus === 'Available';

  return (
    <div className="kr-owner-shell">
      <OwnerSidebar />
      <main className="kr-owner-main">
        {/* TOP FULL-WIDTH PATTERNED HEADER BOX */}
        <div
          className="rounded-4 overflow-hidden mb-3 shadow-sm border"
          style={{
            backgroundColor: '#1E1F24',
            backgroundImage: `
              radial-gradient(circle at 88% 30%, rgba(245, 197, 66, 0.34) 0%, transparent 42%),
              radial-gradient(rgba(245, 197, 66, 0.22) 1.2px, transparent 1.2px),
              linear-gradient(120deg, #16171C 0%, #262933 65%, #1E1F24 100%)
            `,
            backgroundSize: 'auto, 16px 16px, auto',
            borderBottom: '3px solid #F5C542',
          }}
        >
          <div className="px-4 py-3 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
            <div>
              <span
                className="badge rounded-pill d-inline-flex align-items-center gap-1 mb-1 px-2 py-1"
                style={{
                  background: 'rgba(245, 197, 66, 0.16)',
                  color: '#F5C542',
                  border: '1px solid rgba(245, 197, 66, 0.35)',
                  fontSize: '0.6rem',
                  letterSpacing: '0.06em',
                }}
              >
                <FaHome size={9} /> {isEditing ? 'EDIT LISTING' : 'LIST PROPERTY'} · AURANGABAD, BIHAR
              </span>
              <h1 className="h5 fw-bolder text-white mb-1">
                {isEditing ? 'Edit Room Listing' : 'Add New Room'}
              </h1>
              <p className="mb-0" style={{ fontSize: '0.73rem', color: '#C7CBD4' }}>
                Upload room photos, create your own custom category, and review the live card on the right before posting.
              </p>
            </div>

            <div className="d-flex align-items-center gap-2 flex-shrink-0">
              <div
                className="rounded-3 px-3 py-2 text-white"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  minWidth: 150,
                }}
              >
                <div className="d-flex justify-content-between mb-1" style={{ fontSize: '0.64rem' }}>
                  <span style={{ color: '#D1D5DB' }}>Listing Ready</span>
                  <strong style={{ color: '#F5C542' }}>{readyPct}%</strong>
                </div>
                <div className="rounded-pill overflow-hidden" style={{ height: 5, background: 'rgba(255,255,255,0.14)' }}>
                  <div
                    style={{
                      width: `${readyPct}%`,
                      height: '100%',
                      background: readyPct === 100 ? '#22C55E' : '#F5C542',
                      transition: 'width 0.25s ease',
                    }}
                  />
                </div>
              </div>
              <Link
                to="/owner/rooms"
                className="btn-kr-outline py-2 px-3 flex-shrink-0"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  color: '#FFFFFF',
                  borderColor: 'rgba(255,255,255,0.2)',
                  fontSize: '0.74rem',
                }}
              >
                My Rooms
              </Link>
            </div>
          </div>
        </div>

        {loadingExisting ? (
          <div className="text-center py-5">
            <div className="spinner-border spinner-border-sm text-warning" role="status" />
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {error && (
              <div className="alert alert-danger py-2 mb-3 small fw-semibold">{error}</div>
            )}

            <div className="row g-3 align-items-start">
              {/* ================= LEFT COLUMN: ALL FORM CARDS ================= */}
              <div className="col-12 col-xl-8 d-flex flex-column gap-3">
                {/* 1. ROOM PHOTOS UPLOAD (MAX 4) */}
                <section className="kr-dash-panel">
                  <div className="kr-dash-panel-head">
                    <h2 className="kr-dash-panel-title">
                      <FaImages className="text-kr-gold" size={13} /> 1. Room Photos &amp; Cover Image (Max 4)
                    </h2>
                    <span
                      className={`badge rounded-pill border ${
                        imageUrls.length >= MAX_ROOM_IMAGES
                          ? 'bg-success-subtle text-success border-success-subtle'
                          : 'bg-light text-dark'
                      }`}
                      style={{ fontSize: '0.62rem' }}
                    >
                      {imageUrls.length} / {MAX_ROOM_IMAGES} photos
                    </span>
                  </div>
                  <div className="kr-dash-panel-body p-3">
                    {imageUrls.length < MAX_ROOM_IMAGES ? (
                      <div
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDragging(true);
                        }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleDrop}
                        className="rounded-3 text-center p-3 mb-3"
                        style={{
                          border: `2px dashed ${isDragging ? '#F5C542' : '#D5D9E0'}`,
                          background: isDragging ? '#FFF9E2' : '#FAFBFD',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        <FaCloudUploadAlt size={26} className="text-kr-gold mb-1" />
                        <div className="fw-bold small">
                          Upload up to {MAX_ROOM_IMAGES} room photos at once ({MAX_ROOM_IMAGES - imageUrls.length} left)
                        </div>
                        <div className="text-muted mb-2" style={{ fontSize: '0.68rem' }}>
                          JPG, PNG, or WEBP · Up to 5 MB each · Select 1–{MAX_ROOM_IMAGES - imageUrls.length} image(s)
                        </div>
                        <label className="btn-kr-yellow py-1 px-3" style={{ fontSize: '0.74rem', cursor: 'pointer' }}>
                          <FaCloudUploadAlt size={13} /> {uploadingImages ? 'Uploading...' : 'Select Photos'}
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            multiple
                            className="d-none"
                            onChange={handleFileUpload}
                            disabled={uploadingImages}
                          />
                        </label>
                      </div>
                    ) : (
                      <div className="alert alert-success py-2 px-3 mb-3 small d-flex align-items-center justify-content-between">
                        <span>
                          <FaCheckCircle className="me-1" /> All <strong>4 / 4 room photos</strong> added. Click any photo&apos;s star to set cover or trash icon to replace.
                        </span>
                      </div>
                    )}

                    {/* Quick sample photo helpers */}
                    <div className="d-flex flex-wrap align-items-center gap-1 mb-3">
                      <span className="text-muted fw-semibold me-1" style={{ fontSize: '0.67rem' }}>
                        Quick sample photos:
                      </span>
                      {SAMPLE_PHOTOS.map((sp) => {
                        const used = imageUrls.includes(sp.url);
                        const disabled = !used && imageUrls.length >= MAX_ROOM_IMAGES;
                        return (
                          <button
                            key={sp.url}
                            type="button"
                            disabled={disabled}
                            className={`kr-pill-toggle ${used ? 'active' : ''}`}
                            onClick={() => addSamplePhoto(sp.url)}
                            style={{ fontSize: '0.65rem', opacity: disabled ? 0.5 : 1 }}
                          >
                            <FaPlus size={8} /> {sp.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* 4 Dedicated Photo Slots */}
                    <div className="row g-2">
                      {Array.from({ length: MAX_ROOM_IMAGES }).map((_, idx) => {
                        const url = imageUrls[idx];
                        const isCover = Boolean(url) && idx === coverIndex;
                        if (url) {
                          return (
                            <div key={`${url}-${idx}`} className="col-6 col-sm-3">
                              <div
                                className={`rounded-3 p-1 bg-white position-relative h-100 ${
                                  isCover ? 'border border-warning border-2 shadow-sm' : 'border'
                                }`}
                              >
                                <img
                                  src={resolveMediaUrl(url)}
                                  alt={`Room photo ${idx + 1}`}
                                  className="w-100 rounded-2"
                                  style={{ height: 86, objectFit: 'cover', display: 'block' }}
                                />
                                {isCover && (
                                  <span
                                    className="badge position-absolute top-0 start-0 m-2"
                                    style={{ fontSize: '0.52rem', background: '#F5C542', color: '#1A1A1A' }}
                                  >
                                    COVER
                                  </span>
                                )}
                                <div className="d-flex justify-content-between align-items-center mt-1 px-1">
                                  <button
                                    type="button"
                                    className={`btn btn-sm p-0 border-0 ${
                                      isCover ? 'text-warning fw-bold' : 'text-muted'
                                    }`}
                                    style={{ fontSize: '0.64rem' }}
                                    onClick={() => setCoverIndex(idx)}
                                  >
                                    <FaStar size={9} /> {isCover ? 'Cover' : 'Set Cover'}
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-sm p-0 border-0 text-danger"
                                    onClick={() => removeImage(idx)}
                                    aria-label={`Remove photo ${idx + 1}`}
                                  >
                                    <FaTrash size={10} />
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        }
                        return (
                          <div key={`slot-${idx}`} className="col-6 col-sm-3">
                            <label
                              className="rounded-3 d-flex flex-column align-items-center justify-content-center w-100 text-muted mb-0"
                              style={{
                                height: 112,
                                border: '1.5px dashed #D5D9E0',
                                background: '#FAFBFD',
                                cursor: 'pointer',
                                fontSize: '0.66rem',
                              }}
                            >
                              <FaPlus size={14} className="mb-1 text-secondary opacity-50" />
                              <span className="fw-semibold">Photo {idx + 1}</span>
                              <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                multiple
                                className="d-none"
                                onChange={handleFileUpload}
                                disabled={uploadingImages}
                              />
                            </label>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </section>

                {/* 2. BASIC DETAILS & CUSTOM CATEGORY */}
                <section className="kr-dash-panel">
                  <div className="kr-dash-panel-head">
                    <h2 className="kr-dash-panel-title">
                      <FaInfoCircle className="text-primary" size={12} /> 2. Basic Details &amp; Custom Category
                    </h2>
                    <span className="text-muted" style={{ fontSize: '0.65rem' }}>
                      Type your own category freely
                    </span>
                  </div>
                  <div className="kr-dash-panel-body p-3">
                    <div className="row g-3">
                      <div className="col-12">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.73rem' }} htmlFor="room-title">
                          Room Title *
                        </label>
                        <input
                          id="room-title"
                          name="title"
                          type="text"
                          className="form-control form-control-sm py-2"
                          style={{ fontSize: '0.8rem' }}
                          placeholder="e.g. Clean Student Single Room near Gandhi Maidan"
                          value={form.title}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="col-12">
                        <label className="form-label fw-semibold mb-1 d-flex align-items-center gap-1" style={{ fontSize: '0.73rem' }} htmlFor="room-type">
                          <FaTag size={10} className="text-kr-gold" /> Room Category (Create Your Own) *
                        </label>
                        <input
                          id="room-type"
                          name="roomType"
                          type="text"
                          className="form-control form-control-sm py-2"
                          style={{ fontSize: '0.8rem' }}
                          placeholder="Type any category: e.g. Single Room, Double Room, Study Room, 1 BHK, Girls PG..."
                          value={form.roomType}
                          onChange={handleChange}
                          required
                        />
                        <div className="d-flex flex-wrap align-items-center gap-1 mt-2">
                          <span className="text-muted me-1" style={{ fontSize: '0.64rem' }}>
                            Or click a suggestion:
                          </span>
                          {allCategoryChips.map((cat) => {
                            const active = form.roomType.trim().toLowerCase() === cat.toLowerCase();
                            return (
                              <button
                                key={cat}
                                type="button"
                                className={`kr-pill-toggle ${active ? 'active' : ''}`}
                                style={{ fontSize: '0.64rem' }}
                                onClick={() => setForm((prev) => ({ ...prev, roomType: cat }))}
                              >
                                {cat}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.73rem' }} htmlFor="room-suitable">
                          Suitable For
                        </label>
                        <select
                          id="room-suitable"
                          name="suitableFor"
                          className="form-select form-select-sm py-2"
                          style={{ fontSize: '0.79rem' }}
                          value={form.suitableFor}
                          onChange={handleChange}
                        >
                          <option value="Students">Students</option>
                          <option value="Boys">Boys</option>
                          <option value="Girls">Girls</option>
                          <option value="Family">Family</option>
                          <option value="Anyone">Anyone</option>
                        </select>
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.73rem' }} htmlFor="room-furnish">
                          Furnishing Status
                        </label>
                        <select
                          id="room-furnish"
                          name="furnishingStatus"
                          className="form-select form-select-sm py-2"
                          style={{ fontSize: '0.79rem' }}
                          value={form.furnishingStatus}
                          onChange={handleChange}
                        >
                          <option value="Furnished">Furnished</option>
                          <option value="Semi-Furnished">Semi-Furnished</option>
                          <option value="Unfurnished">Unfurnished</option>
                        </select>
                      </div>

                      <div className="col-12">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.73rem' }} htmlFor="room-desc">
                          Room Description *
                        </label>
                        <textarea
                          id="room-desc"
                          name="description"
                          rows={3}
                          className="form-control form-control-sm"
                          style={{ fontSize: '0.79rem' }}
                          placeholder="Mention nearby college/coaching centres, water & electricity rules, ventilation, and floor..."
                          value={form.description}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>
                </section>

                {/* 3. LOCATION */}
                <section className="kr-dash-panel">
                  <div className="kr-dash-panel-head">
                    <h2 className="kr-dash-panel-title">
                      <FaMapMarkerAlt className="text-danger" size={12} /> 3. Location Details
                    </h2>
                  </div>
                  <div className="kr-dash-panel-body p-3">
                    <div className="row g-2">
                      <div className="col-md-4">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.72rem' }} htmlFor="room-city">
                          City
                        </label>
                        <input id="room-city" name="city" type="text" className="form-control form-control-sm py-2" value={form.city} onChange={handleChange} />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.72rem' }} htmlFor="room-locality">
                          Locality *
                        </label>
                        <select id="room-locality" name="locality" className="form-select form-select-sm py-2" value={form.locality} onChange={handleChange}>
                          {AURANGABAD_LOCALITIES.map((l) => (
                            <option key={l} value={l}>{l}</option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-4">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.72rem' }} htmlFor="room-pin">
                          PIN Code
                        </label>
                        <input id="room-pin" name="pincode" type="text" className="form-control form-control-sm py-2" value={form.pincode} onChange={handleChange} />
                      </div>
                      <div className="col-md-8">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.72rem' }} htmlFor="room-addr">
                          Complete Address *
                        </label>
                        <input id="room-addr" name="address" type="text" className="form-control form-control-sm py-2" placeholder="House / Lane / Landmark" value={form.address} onChange={handleChange} required />
                      </div>
                      <div className="col-6 col-md-2">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.72rem' }} htmlFor="room-lat">
                          Lat (opt.)
                        </label>
                        <input id="room-lat" name="latitude" type="number" step="any" className="form-control form-control-sm py-2" placeholder="24.75" value={form.latitude} onChange={handleChange} />
                      </div>
                      <div className="col-6 col-md-2">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.72rem' }} htmlFor="room-lng">
                          Lng (opt.)
                        </label>
                        <input id="room-lng" name="longitude" type="number" step="any" className="form-control form-control-sm py-2" placeholder="84.37" value={form.longitude} onChange={handleChange} />
                      </div>
                    </div>
                  </div>
                </section>

                {/* 4. RENTAL DETAILS */}
                <section className="kr-dash-panel">
                  <div className="kr-dash-panel-head">
                    <h2 className="kr-dash-panel-title">
                      <FaRupeeSign className="text-success" size={12} /> 4. Rental Details
                    </h2>
                  </div>
                  <div className="kr-dash-panel-body p-3">
                    <div className="row g-2">
                      <div className="col-6 col-md-3">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.72rem' }} htmlFor="room-rent">
                          Monthly Rent (₹) *
                        </label>
                        <input id="room-rent" name="monthlyRent" type="number" min="300" className="form-control form-control-sm py-2" placeholder="e.g. 2500" value={form.monthlyRent} onChange={handleChange} required />
                      </div>
                      <div className="col-6 col-md-3">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.72rem' }} htmlFor="room-unit">
                          Rent Basis
                        </label>
                        <select id="room-unit" name="rentUnit" className="form-select form-select-sm py-2" value={form.rentUnit} onChange={handleChange}>
                          <option value="Month">Per Month</option>
                          <option value="Person / Month">Per Person / Month</option>
                        </select>
                      </div>
                      <div className="col-6 col-md-3">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.72rem' }} htmlFor="room-deposit">
                          Security Deposit (₹)
                        </label>
                        <input id="room-deposit" name="securityDeposit" type="number" min="0" className="form-control form-control-sm py-2" value={form.securityDeposit} onChange={handleChange} />
                      </div>
                      <div className="col-6 col-md-3">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.72rem' }} htmlFor="room-beds">
                          No. of Beds
                        </label>
                        <input id="room-beds" name="numBeds" type="number" min="1" max="10" className="form-control form-control-sm py-2" value={form.numBeds} onChange={handleChange} />
                      </div>
                      <div className="col-6 col-md-3">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.72rem' }} htmlFor="room-maint">
                          Maintenance (₹)
                        </label>
                        <input id="room-maint" name="maintenanceCharges" type="number" min="0" className="form-control form-control-sm py-2" value={form.maintenanceCharges} onChange={handleChange} />
                      </div>
                      <div className="col-6 col-md-3">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.72rem' }} htmlFor="room-status">
                          Availability
                        </label>
                        <select id="room-status" name="availabilityStatus" className="form-select form-select-sm py-2" value={form.availabilityStatus} onChange={handleChange}>
                          <option value="Available">Available</option>
                          <option value="Occupied">Occupied</option>
                          <option value="Inactive">Inactive</option>
                        </select>
                      </div>
                      <div className="col-12 col-md-6 d-flex align-items-end">
                        <div className="form-check form-switch mb-2">
                          <input id="chk-neg" name="negotiable" type="checkbox" className="form-check-input" checked={form.negotiable} onChange={handleChange} />
                          <label className="form-check-label small fw-semibold" htmlFor="chk-neg">
                            Rent is negotiable
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* 5. FACILITIES & AMENITIES */}
                <section className="kr-dash-panel">
                  <div className="kr-dash-panel-head">
                    <h2 className="kr-dash-panel-title">
                      <FaCheckCircle className="text-success" size={12} /> 5. Room Facilities &amp; Amenities
                    </h2>
                  </div>
                  <div className="kr-dash-panel-body p-3">
                    <div className="d-flex flex-wrap gap-1 mb-3">
                      {[
                        ['attachedBathroom', 'Attached Bathroom'],
                        ['electricityAvailable', 'Electricity'],
                        ['waterSupply', 'Water Supply'],
                        ['wifiAvailable', 'Wi-Fi'],
                        ['foodAvailable', 'Food Available'],
                        ['parkingAvailable', 'Parking'],
                        ['studentFriendly', 'Student Friendly'],
                      ].map(([name, label]) => {
                        const active = Boolean(form[name]);
                        return (
                          <button
                            key={name}
                            type="button"
                            className={`kr-pill-toggle py-1 px-3 ${active ? 'active' : ''}`}
                            style={{ fontSize: '0.7rem' }}
                            onClick={() => setForm((prev) => ({ ...prev, [name]: !prev[name] }))}
                          >
                            {active && <FaCheckCircle size={9} />} {label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="d-flex flex-wrap gap-1 mb-2">
                      {Array.from(new Set([...EXTRA_AMENITIES, ...form.amenities])).map((label) => {
                        const active = form.amenities.includes(label);
                        return (
                          <button
                            key={label}
                            type="button"
                            className={`kr-pill-toggle ${active ? 'active' : ''}`}
                            style={{ fontSize: '0.66rem' }}
                            onClick={() => toggleExtraAmenity(label)}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="input-group input-group-sm mt-2" style={{ maxWidth: 300 }}>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Add custom facility (e.g. Geyser)"
                        style={{ fontSize: '0.74rem' }}
                        value={customAmenity}
                        onChange={(e) => setCustomAmenity(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddCustomAmenity();
                          }
                        }}
                      />
                      <button
                        type="button"
                        className="btn-kr-outline py-1 px-2"
                        style={{ fontSize: '0.72rem' }}
                        onClick={handleAddCustomAmenity}
                      >
                        <FaPlus size={9} /> Add
                      </button>
                    </div>
                  </div>
                </section>

                {/* 6. OWNER CONTACT */}
                <section className="kr-dash-panel">
                  <div className="kr-dash-panel-head">
                    <h2 className="kr-dash-panel-title">
                      <FaPhoneAlt className="text-kr-gold" size={11} /> 6. Owner Contact Details (Public)
                    </h2>
                  </div>
                  <div className="kr-dash-panel-body p-3">
                    <div className="row g-2">
                      <div className="col-md-4">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.72rem' }} htmlFor="ow-name">
                          Owner Name
                        </label>
                        <input id="ow-name" name="ownerContactName" type="text" className="form-control form-control-sm py-2" value={form.ownerContactName} onChange={handleChange} />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.72rem' }} htmlFor="ow-mob">
                          Mobile Number *
                        </label>
                        <input id="ow-mob" name="ownerContactMobile" type="tel" className="form-control form-control-sm py-2" value={form.ownerContactMobile} onChange={handleChange} required />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label fw-semibold mb-1" style={{ fontSize: '0.72rem' }} htmlFor="ow-wa">
                          WhatsApp Number *
                        </label>
                        <input id="ow-wa" name="ownerContactWhatsapp" type="tel" className="form-control form-control-sm py-2" value={form.ownerContactWhatsapp} onChange={handleChange} required />
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              {/* ================= RIGHT COLUMN: STICKY LIVE PREVIEW & REVIEW ================= */}
              <div className="col-12 col-xl-4">
                <div className="position-sticky d-flex flex-column gap-3" style={{ top: 12 }}>
                  {/* Live Listing Card Preview */}
                  <div className="kr-dash-panel">
                    <div className="kr-dash-panel-head">
                      <h2 className="kr-dash-panel-title">
                        <FaEye className="text-kr-gold" size={12} /> Live Card Preview
                      </h2>
                      <span
                        className="badge rounded-pill"
                        style={{ fontSize: '0.58rem', background: '#E8F7EE', color: '#1F9D4C' }}
                      >
                        REAL-TIME
                      </span>
                    </div>
                    <div className="kr-dash-panel-body p-3">
                      <article className="kr-room-card-compact">
                        <div className="kr-room-img-wrap">
                          <img src={previewCover} alt="Live preview" />
                          <span
                            className={`kr-status-badge ${
                              previewIsAvail ? 'kr-status-available' : 'kr-status-occupied'
                            }`}
                          >
                            {form.availabilityStatus}
                          </span>
                          {imageUrls.length > 0 && (
                            <span className="kr-distance-badge">
                              <FaImages size={9} /> {imageUrls.length}/{MAX_ROOM_IMAGES} photos
                            </span>
                          )}
                        </div>
                        <div className="kr-room-body">
                          <h3 className="kr-room-title">
                            {form.title.trim() || 'Your Room Title Will Appear Here'}
                          </h3>
                          <div className="kr-room-location">
                            <FaMapMarkerAlt className="text-kr-gold flex-shrink-0" size={10} />
                            <span className="text-truncate">
                              {form.locality || 'Locality'}, {form.city || 'Aurangabad'}
                            </span>
                          </div>
                          <div className="kr-room-price-row">
                            <div className="kr-room-price">
                              {form.monthlyRent ? formatINR(form.monthlyRent) : '₹—'}{' '}
                              <span>
                                / {form.rentUnit || 'Month'}
                                {form.negotiable ? ' · Neg.' : ''}
                              </span>
                            </div>
                            {form.studentFriendly && (
                              <span className="kr-chip kr-chip-student" style={{ fontSize: '0.57rem', padding: '0.1rem 0.35rem' }}>
                                Student
                              </span>
                            )}
                          </div>
                          <div className="kr-room-meta-strip">
                            <span><FaBed size={9} /> {form.numBeds || 1} Bed</span>
                            {form.attachedBathroom && <span><FaBath size={9} /> Bath</span>}
                            {form.wifiAvailable && <span><FaWifi size={9} /> Wi-Fi</span>}
                          </div>
                          <div className="kr-room-chips">
                            <span className="kr-chip fw-bold">
                              {form.roomType.trim() || 'Custom Category'}
                            </span>
                            <span className="kr-chip">{form.furnishingStatus}</span>
                          </div>
                          <div className="kr-room-actions">
                            <div className="kr-room-actions-top">
                              <span className="btn-kr-yellow">
                                <FaPhoneAlt size={9} /> Call
                              </span>
                              <span className="btn-kr-whatsapp">
                                <FaWhatsapp size={11} /> WhatsApp
                              </span>
                            </div>
                            <span className="btn-kr-outline">
                              View Details <FaArrowRight size={8} />
                            </span>
                          </div>
                        </div>
                      </article>
                    </div>
                  </div>

                  {/* Pre-Publish Review Checklist & Submit */}
                  <div className="kr-dash-panel">
                    <div className="kr-dash-panel-head">
                      <h2 className="kr-dash-panel-title">
                        <FaClipboardCheck className="text-success" size={12} /> Final Review
                      </h2>
                      <span className="fw-bold text-muted" style={{ fontSize: '0.66rem' }}>
                        {doneCount}/{checklist.length} done
                      </span>
                    </div>
                    <div className="kr-dash-panel-body p-3">
                      <div className="d-flex flex-column gap-1 mb-3">
                        {checklist.map((item) => (
                          <div
                            key={item.label}
                            className="d-flex align-items-center gap-2"
                            style={{ fontSize: '0.72rem' }}
                          >
                            <FaCheckCircle
                              size={11}
                              className={item.done ? 'text-success' : 'text-secondary opacity-25'}
                            />
                            <span className={item.done ? 'text-dark fw-semibold' : 'text-muted'}>
                              {item.label}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="p-2 px-3 bg-kr-yellow-soft border rounded-3 mb-3">
                        <div className="form-check mb-0">
                          <input
                            id="confirm-review"
                            type="checkbox"
                            className="form-check-input"
                            checked={reviewConfirmed}
                            onChange={(e) => setReviewConfirmed(e.target.checked)}
                          />
                          <label
                            htmlFor="confirm-review"
                            className="form-check-label fw-semibold text-dark"
                            style={{ fontSize: '0.7rem', lineHeight: 1.35 }}
                          >
                            I reviewed all details, category &amp; photos — everything looks OK to post.
                          </label>
                        </div>
                      </div>

                      <div className="d-grid gap-2">
                        <button
                          type="submit"
                          className="btn-kr-yellow py-2"
                          style={{ fontSize: '0.82rem' }}
                          disabled={submitting}
                        >
                          <FaSave size={12} />{' '}
                          {submitting
                            ? 'Posting Room...'
                            : isEditing
                            ? 'Save Room Changes'
                            : 'Publish Room Now'}
                        </button>
                        <button
                          type="button"
                          className="btn-kr-outline py-1"
                          style={{ fontSize: '0.75rem' }}
                          onClick={() => navigate('/owner/rooms')}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
