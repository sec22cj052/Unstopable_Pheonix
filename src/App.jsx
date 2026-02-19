import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

// Pages
import Auth from './pages/Auth';

// Citizen
import CitizenHome from './pages/CitizenHome';
import IssueReport from './pages/IssueReport';
import MyIssues from './pages/MyIssues';
import SuccessFeed from './pages/SuccessFeed';
import Funds from './pages/Funds';
import Profile from './pages/Profile';

// Sarpanch
import SarpanchDashboard from './pages/sarpanch/Dashboard';
import ProjectManagement from './pages/sarpanch/ProjectManagement';
import IssueResolution from './pages/sarpanch/IssueResolution';
import RiskAlerts from './pages/sarpanch/RiskAlerts';
import SarpanchProfile from './pages/sarpanch/Profile';
import TrustIndex from './pages/sarpanch/TrustIndex';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Suspense fallback={<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100dvh', background: '#F1F5F9', color: '#0F172A', fontWeight: 700 }}>Loading…</div>}>
          <Routes>
            {/* Auth */}
            <Route path="/" element={<Auth />} />

            {/* Citizen Zone */}
            <Route path="/app" element={
              <ProtectedRoute role="citizen"><Layout /></ProtectedRoute>
            }>
              <Route index element={<CitizenHome />} />
              <Route path="report" element={<IssueReport />} />
              <Route path="issues" element={<MyIssues />} />
              <Route path="village" element={<SuccessFeed />} />
              <Route path="funds" element={<Funds />} />
              <Route path="profile" element={<Profile />} />
            </Route>

            {/* Sarpanch Zone */}
            <Route path="/sarpanch" element={
              <ProtectedRoute role="sarpanch"><Layout /></ProtectedRoute>
            }>
              <Route index element={<SarpanchDashboard />} />
              <Route path="projects" element={<ProjectManagement />} />
              <Route path="issues" element={<IssueResolution />} />
              <Route path="alerts" element={<RiskAlerts />} />
              <Route path="trust" element={<TrustIndex />} />
              <Route path="profile" element={<SarpanchProfile />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
