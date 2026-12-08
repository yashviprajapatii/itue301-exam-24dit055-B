
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Appointments from "./pages/Appointments";
import MyAppointments from "./pages/MyAppointments";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

const DoctorPanel = lazy(() => import("./pages/DoctorPanel"));

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Suspense fallback={<h3>Loading doctor tools...</h3>}>
          <Routes>
            <Route path="/" element={<Login />} />

            <Route path="/book" element={
              <ProtectedRoute>
                <Appointments />
              </ProtectedRoute>
            } />

            <Route path="/my-appointments" element={
              <ProtectedRoute>
                <MyAppointments />
              </ProtectedRoute>
            } />

            <Route path="/doctor" element={
              <ProtectedRoute requiredRole="doctor">
                <DoctorPanel />
              </ProtectedRoute>
            } />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
