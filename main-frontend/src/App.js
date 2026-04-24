import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Dashboard from "./pages/Dashboard";
import Admission from "./pages/Admission";
import Registration from "./pages/Registration";
import Scheduling from "./pages/Scheduling";
import Map from "./pages/Map";
import Campuses from "./pages/Campuses";
import RoleSelection from "./pages/auth/RoleSelection";
import "./App.css";

function AppShell() {
  return (
    <div className="app-layout">
      <div className="ambient-bg" />
      <Sidebar />
      <div className="app-main">
        <Navbar />
        <main className="app-content relative z-10">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admission" element={<Admission />} />
            <Route path="/registration" element={<Registration />} />
            <Route path="/scheduling" element={<Scheduling />} />
            <Route path="/map" element={<Map />} />
            <Route path="/campuses" element={<Campuses />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RoleSelection />} />
        <Route path="/*" element={<AppShell />} />
      </Routes>
    </Router>
  );
}

export default App;
