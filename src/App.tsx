import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Layout from './components/Layout';
import LoginForm from './components/Auth/LoginForm';
import SuperAdminDashboard from './components/Dashboard/SuperAdminDashboard';
import OrgAdminDashboard from './components/Dashboard/OrgAdminDashboard';
import PublicDashboard from './components/Dashboard/PublicDashboard';
import Organizations from './components/SuperAdmin/Organizations';
import KYCReviews from './components/SuperAdmin/KYCReviews';
import Analytics from './components/SuperAdmin/Analytics';
import Projects from './components/OrgAdmin/Projects';
import ProjectDetail from './components/OrgAdmin/ProjectDetail';
import CreateProject from './components/ProjectManagement/CreateProject';
import Applications from './components/OrgAdmin/Applications';
import Wallet from './components/OrgAdmin/Wallet';
import Reports from './components/OrgAdmin/Reports';
import AvailableProjects from './components/Public/AvailableProjects';
import MyApplications from './components/Public/MyApplications';
import Profile from './components/Public/Profile';
import Settings from './components/Settings';

const AppContent: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="h-12 w-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <LoginForm />;
  }

  return (
    <Layout>
      <Routes>
        {/* Super Admin Routes */}
        {user.role === 'super_admin' && (
          <>
            <Route path="/dashboard" element={<SuperAdminDashboard />} />
            <Route path="/organizations" element={<Organizations />} />
            <Route path="/kyc-reviews" element={<KYCReviews />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </>
        )}
        
        {/* Organization Admin Routes */}
        {user.role === 'org_admin' && (
          <>
            <Route path="/dashboard" element={<OrgAdminDashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/create" element={<CreateProject />} />
            <Route path="/projects/:projectId" element={<ProjectDetail />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </>
        )}
        
        {/* Public User Routes */}
        {user.role === 'public' && (
          <>
            <Route path="/dashboard" element={<PublicDashboard />} />
            <Route path="/available-projects" element={<AvailableProjects />} />
            <Route path="/my-applications" element={<MyApplications />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </>
        )}
        
        {/* Fallback route */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Layout>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;