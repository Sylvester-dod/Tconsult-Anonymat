import React from "react";
import { Routes, Route } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import PublicLayout from "./layouts/PublicLayout";
import AuthenticatedLayout from "./layouts/AuthenticatedLayout";
import ProtectedRoute from "./components/ProtectedRoute";

// Public pages
import HomePage from "./pages/common/HomePage";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import NotFoundPage from "./pages/common/NotFoundPage";

// Patient pages
import PatientDashboard from "./pages/patient/PatientDashboard";
import PatientProfile from "./pages/patient/PatientProfile";
import BookAppointment from "./pages/patient/BookAppointment";
import PatientAppointments from "./pages/patient/PatientAppointments";
import MedicalRecord from "./pages/patient/MedicalRecord";
import PatientMessages from "./pages/patient/PatientMessages";

// Doctor pages
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import DoctorProfile from "./pages/doctor/DoctorProfile";
import PatientsList from "./pages/doctor/PatientsList";
import PatientDetails from "./pages/doctor/PatientDetails";
import DoctorSchedule from "./pages/doctor/DoctorSchedule";
import DoctorMessages from "./pages/doctor/DoctorMessages";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import UserManagement from "./pages/admin/UserManagement";
import DoctorVerification from "./pages/admin/DoctorVerification";
import AdminSettings from "./pages/admin/AdminSettings";
import ActivityLogs from "./pages/admin/ActivityLogs";

function App() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="forgot-password" element={<ForgotPasswordPage />} />
        </Route>

        {/* Protected routes */}
        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <AuthenticatedLayout />
            </ProtectedRoute>
          }
        >
          {/* Patient routes */}
          <Route
            path="patient/dashboard"
            element={
              <ProtectedRoute role="patient">
                <PatientDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="patient/profile"
            element={
              <ProtectedRoute role="patient">
                <PatientProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="patient/book-appointment"
            element={
              <ProtectedRoute role="patient">
                <BookAppointment />
              </ProtectedRoute>
            }
          />
          <Route
            path="patient/appointments"
            element={
              <ProtectedRoute role="patient">
                <PatientAppointments />
              </ProtectedRoute>
            }
          />
          <Route
            path="patient/medical-record"
            element={
              <ProtectedRoute role="patient">
                <MedicalRecord />
              </ProtectedRoute>
            }
          />
          <Route
            path="patient/messages"
            element={
              <ProtectedRoute role="patient">
                <PatientMessages />
              </ProtectedRoute>
            }
          />

          {/* Doctor routes */}
          <Route
            path="doctor/dashboard"
            element={
              <ProtectedRoute role="doctor">
                <DoctorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="doctor/profile"
            element={
              <ProtectedRoute role="doctor">
                <DoctorProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="doctor/patients"
            element={
              <ProtectedRoute role="doctor">
                <PatientsList />
              </ProtectedRoute>
            }
          />
          <Route
            path="doctor/patients/:id"
            element={
              <ProtectedRoute role="doctor">
                <PatientDetails />
              </ProtectedRoute>
            }
          />
          <Route
            path="doctor/schedule"
            element={
              <ProtectedRoute role="doctor">
                <DoctorSchedule />
              </ProtectedRoute>
            }
          />
          <Route
            path="doctor/messages"
            element={
              <ProtectedRoute role="doctor">
                <DoctorMessages />
              </ProtectedRoute>
            }
          />

          {/* Admin routes */}
          <Route
            path="admin/dashboard"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin/users"
            element={
              <ProtectedRoute role="admin">
                <UserManagement />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin/doctor-verification"
            element={
              <ProtectedRoute role="admin">
                <DoctorVerification />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin/settings"
            element={
              <ProtectedRoute role="admin">
                <AdminSettings />
              </ProtectedRoute>
            }
          />
          <Route
            path="admin/logs"
            element={
              <ProtectedRoute role="admin">
                <ActivityLogs />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* 404 page */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;
