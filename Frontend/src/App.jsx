import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavbarComponent from "./Components/Navbar";
import Home from "./Pages/Home";
import GovernmentSchemes from "./Pages/GovernmentSchemes";
import VaccinationSchedule from "./Pages/VaccinationSchedule";
import Signup from "./Pages/Signup";
import Login from "./Pages/Login";
import PatientDashboard from "./Pages/PatientDashboard";
import DoctorDashboard from "./Pages/DoctorDashboard";
import AdminDashboard from "./Pages/AdminDashboard";
import DoctorSignup from "./Pages/DoctorSignup";
import DoctorLogin from "./Pages/DoctorLogin";
import DoctorProfile from "./Pages/DoctorProfile";
import DoctorProfileEdit from "./Pages/DoctorProfileEdit";
import AdminLogin from "./Pages/AdminLogin";
import AuthorityLogin from "./Pages/AuthorityLogin";
import AuthorityRegister from "./Pages/AuthorityRegister";
import ProfilePage from "./Pages/ProfilePage";
import VaccinationPage from "./Pages/VaccinationPage";
import ReminderPage from "./Pages/ReminderPage";
import UserProfileEdit from "./Pages/UserProfileEdit";
import VaccinationCertificate from "./Pages/VaccinationCertificate";
import "./App.css";

function App() {
  return (
    <Router>
      <NavbarComponent />
      <div className="mt-20 p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/government-schemes" element={<GovernmentSchemes />} />
          <Route
            path="/vaccination-schedule"
            element={<VaccinationSchedule />}
          />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          {/* User Dashboard */}
          <Route path="/patient/dashboard" element={<PatientDashboard />} />
          {/* Doctor Routes */}
          <Route path="/doctor/login" element={<DoctorLogin />} />
          <Route path="/doctor/signup" element={<DoctorSignup />} />
          <Route path="/doctor/profile" element={<DoctorProfile />} />
          <Route path="/doctor/profile/edit" element={<DoctorProfileEdit />} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          {/* Authority Routes */}
          <Route path="/authority/login" element={<AuthorityLogin />} />
          <Route path="/authority/register" element={<AuthorityRegister />} />
          {/* Profile & Vaccination */}
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/edit-profile" element={<UserProfileEdit />} />
          <Route path="/vaccination-records" element={<VaccinationPage />} />
          <Route path="/reminders" element={<ReminderPage />} />
          <Route path="/vaccination-certificate" element={<VaccinationCertificate />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
