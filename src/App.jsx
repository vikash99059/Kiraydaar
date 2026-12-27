import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import FindRoomsPage from './pages/FindRoomsPage';
import RoomDetailsPage from './pages/RoomDetailsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';

import OwnerRegisterPage from './pages/OwnerRegisterPage';
import OwnerLoginPage from './pages/OwnerLoginPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import OwnerDashboardPage from './pages/OwnerDashboardPage';
import OwnerAddRoomPage from './pages/OwnerAddRoomPage';
import OwnerMyRoomsPage from './pages/OwnerMyRoomsPage';
import OwnerInquiriesPage from './pages/OwnerInquiriesPage';
import OwnerProfilePage from './pages/OwnerProfilePage';
import SuperAdminPage from './pages/SuperAdminPage';

export default function App() {
  const location = useLocation();
  const isSuperAdmin = location.pathname.startsWith('/superadmin');
  const hideFooter =
    isSuperAdmin ||
    location.pathname === '/find-rooms' ||
    (location.pathname.startsWith('/owner/') &&
      !['/owner/login', '/owner/register', '/owner/forgot-password'].includes(location.pathname));

  if (isSuperAdmin) {
    return (
      <Routes>
        <Route path="/superadmin" element={<SuperAdminPage />} />
        <Route path="*" element={<Navigate to="/superadmin" replace />} />
      </Routes>
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <div className="flex-grow-1 kr-app-body">
        <Routes>
          {/* Public Customer Website — NO login required */}
          <Route path="/" element={<HomePage />} />
          <Route path="/find-rooms" element={<FindRoomsPage />} />
          <Route path="/rooms/:id" element={<RoomDetailsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
          <Route path="/terms" element={<LegalPage type="terms" />} />

          {/* Owner Auth */}
          <Route path="/owner/register" element={<OwnerRegisterPage />} />
          <Route path="/owner/login" element={<OwnerLoginPage />} />
          <Route path="/owner/forgot-password" element={<ForgotPasswordPage />} />

          {/* Protected Owner Dashboard Routes */}
          <Route
            path="/owner/dashboard"
            element={
              <ProtectedRoute>
                <OwnerDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/add-room"
            element={
              <ProtectedRoute>
                <OwnerAddRoomPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/edit-room/:id"
            element={
              <ProtectedRoute>
                <OwnerAddRoomPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/rooms"
            element={
              <ProtectedRoute>
                <OwnerMyRoomsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/inquiries"
            element={
              <ProtectedRoute>
                <OwnerInquiriesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner/profile"
            element={
              <ProtectedRoute>
                <OwnerProfilePage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      {!hideFooter && <Footer />}
    </div>
  );
}
