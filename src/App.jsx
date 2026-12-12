import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { AuthProvider, AuthContext } from './contexts/AuthContext';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import Ranking from './pages/Ranking';
import CommunityManager from './pages/CommunityManager';
import ContentManager from './pages/ContentManager';
import NotificationCenter from './pages/NotificationCenter';
import Settings from './pages/Settings';
import AuthCallback from './pages/AuthCallback';
import ResetPassword from './pages/ResetPassword';
import ModelTester from './pages/ModelTester';
import DataStudio from './pages/DataStudio';
import './App.css'; 

function PrivateRoute({ children }) {
  const { signed, loading } = useContext(AuthContext);
  if (loading) return <div className="h-screen flex items-center justify-center bg-slate-900 text-white">Carregando...</div>;
  return signed ? children : <Navigate to="/login" replace />;
}

function PublicRoute({ children }) {
  const { signed, loading } = useContext(AuthContext);
  if (loading) return <div className="h-screen flex items-center justify-center bg-slate-900 text-white">Carregando...</div>;
  return signed ? <Navigate to="/dashboard" replace /> : children;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <Routes location={location}>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/auth/callback" element={<AuthCallback />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      
      <Route path="/dashboard" element={<PrivateRoute><DashboardLayout /></PrivateRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="ranking" element={<Ranking />} />
        <Route path="content" element={<ContentManager />} />
        <Route path="users" element={<CommunityManager />} />
        <Route path="coleta" element={<DataStudio />} />
        <Route path="data-studio" element={<Navigate to="/dashboard/coleta" replace />} />
        <Route path="tester" element={<ModelTester />} />
        <Route path="notifications" element={<NotificationCenter />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
