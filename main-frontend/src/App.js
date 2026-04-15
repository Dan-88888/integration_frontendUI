import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import Admission from "./pages/Admission";
import Registration from "./pages/Registration";
import Scheduling from "./pages/Scheduling";
import Map from "./pages/Map";
import Campuses from "./pages/Campuses";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-layout">
        {/* Ambient Background */}
        <div className="ambient-bg" />

        {/* Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="app-main">
          <Navbar />
          <main className="app-content relative z-10">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/admission" element={<Admission />} />
              <Route path="/registration" element={<Registration />} />
              <Route path="/scheduling" element={<Scheduling />} />
              <Route path="/map" element={<Map />} />
              <Route path="/campuses" element={<Campuses />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;