import { mockStore } from '../data/mockStore';

// Pure frontend API facade — all data is served & persisted locally via mockStore (localStorage).
export const kiryedarApi = {
  // Public (NO auth required)
  getLocalities: () => mockStore.getLocalities(),
  getRoomTypes: () => mockStore.getRoomTypes(),
  getRooms: (params = {}) => mockStore.searchRooms(params),
  searchRooms: (params = {}) => mockStore.searchRooms(params),
  getRoomById: (id) => mockStore.getRoomById(id),
  submitInquiry: (payload) => mockStore.submitInquiry(payload),
  recordContactEvent: (roomId, eventType) =>
    mockStore.recordContactEvent(roomId, eventType).catch(() => null),

  // Owner Auth (localStorage demo)
  registerOwner: (payload) => mockStore.registerOwner(payload),
  loginOwner: (payload) => mockStore.loginOwner(payload),
  forgotPassword: (identifier) => mockStore.forgotPassword(identifier),

  // Owner Dashboard APIs
  getDashboard: () => mockStore.getDashboard(),
  getProfile: () => mockStore.getProfile(),
  updateProfile: (payload) => mockStore.updateProfile(payload),
  getMyRooms: () => mockStore.getMyRooms(),
  getMyRoom: (id) => mockStore.getMyRoom(id),
  createRoom: (payload) => mockStore.createRoom(payload),
  updateRoom: (id, payload) => mockStore.updateRoom(id, payload),
  deleteRoom: (id) => mockStore.deleteRoom(id),
  updateRoomAvailability: (id, availabilityStatus) =>
    mockStore.updateRoomAvailability(id, availabilityStatus),
  uploadRoomImages: (files) => mockStore.uploadRoomImages(files),
  getInquiries: () => mockStore.getInquiries(),
  updateInquiryStatus: (id, inquiryStatus) =>
    mockStore.updateInquiryStatus(id, inquiryStatus),
};
