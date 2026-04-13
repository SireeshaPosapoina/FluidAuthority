import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layout & Auth Protections
import { MainLayout } from './layouts/MainLayout';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute, AdminRoute } from './components/auth/ProtectedRoute';

// Pages
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { HardwareTaps } from './pages/HardwareTaps';
import { PressureValves } from './pages/PressureValves';
import { Blocks } from './pages/Blocks';
import { Floors } from './pages/Floors';
import { Rooms } from './pages/Rooms';
import { Analytics } from './pages/Analytics';
import { Alerts } from './pages/Alerts';
import { Reports } from './pages/Reports';
import { Suggestions } from './pages/Suggestions';
import { Admin } from './pages/Admin';
import { Settings } from './pages/Settings';
import { About } from './pages/About';


function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          {/* Protected Generic Dashboard Routes */}
          <Route path="/" element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="hardware-upgrade" element={<HardwareTaps />} />
              <Route path="pressure-valves" element={<PressureValves />} />
              <Route path="blocks" element={<Blocks />} />
              <Route path="floors" element={<Floors />} />
              <Route path="rooms" element={<Rooms />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="alerts" element={<Alerts />} />
              <Route path="suggestions" element={<Suggestions />} />
              <Route path="settings" element={<Settings />} />
              <Route path="about" element={<About />} />
              
              {/* Strictly Admin-Only Protected Routes */}
              <Route element={<AdminRoute />}>
                <Route path="reports" element={<Reports />} />
                <Route path="admin" element={<Admin />} />
              </Route>
            </Route>
          </Route>
          
          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
