import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Tracking from './pages/Tracking';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminAnalytics from './pages/AdminAnalytics';
import NetworkMap from './pages/NetworkMap';
import CustomerDashboard from './pages/CustomerDashboard';
import DriverDashboard from './pages/DriverDashboard';
import BranchManagerDashboard from './pages/BranchManagerDashboard';
import ManagerDashboard from './pages/ManagerDashboard';
import FleetManagement from './pages/FleetManagement';
import VehicleDetail from './pages/VehicleDetail';
import Services from './pages/Services';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';
import Logo from './components/Logo';

function ProtectedRoute({ children, role }: { children: React.ReactNode, role?: string | string[] }) {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div className="h-screen flex items-center justify-center bg-[#f5f5f7] text-[#1d1d1f] font-semibold">Initiating Session...</div>;
  if (!user) return <Navigate to="/login" replace />;
  
  if (role) {
    const roles = Array.isArray(role) ? role : [role];
    if (!roles.includes(user.role)) {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return <>{children}</>;
}

function DashboardRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  
  if (user.role === 'admin') return <Navigate to="/admin" />;
  if (user.role === 'manager') return <Navigate to="/manager" />;
  if (user.role === 'branch_manager') return <Navigate to="/branch-manager" />;
  if (user.role === 'driver') return <Navigate to="/driver" />;
  return <Navigate to="/my-account" />;
}

function MainApp() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/track/:trackingNumber" element={<Tracking />} />
          <Route path="/services" element={<Services />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<DashboardRedirect />} />
          <Route 
            path="/my-account" 
            element={
              <ProtectedRoute role="user">
                <CustomerDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/driver" 
            element={
              <ProtectedRoute role="driver">
                <DriverDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/manager" 
            element={
              <ProtectedRoute role="manager">
                <ManagerDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/branch-manager" 
            element={
              <ProtectedRoute role="branch_manager">
                <BranchManagerDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/analytics" 
            element={
              <ProtectedRoute role="admin">
                <AdminAnalytics />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/fleet" 
            element={
              <ProtectedRoute role={['admin', 'manager', 'branch_manager']}>
                <FleetManagement />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/vehicle/:id" 
            element={
              <ProtectedRoute role={['admin', 'manager', 'branch_manager', 'driver']}>
                <VehicleDetail />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/network-map" 
            element={
              <ProtectedRoute role={['admin', 'manager', 'branch_manager', 'driver']}>
                <NetworkMap />
              </ProtectedRoute>
            } 
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="bg-[#f5f5f7] py-16 px-8 border-t border-[#d2d2d7]/30">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center space-x-2">
            <Logo size="sm" showText={false} />
            <span className="text-[12px] font-bold tracking-widest text-[#1d1d1f] uppercase">Platinum Courier</span>
          </div>
          <p className="text-[12px] font-medium text-[#86868b] tracking-tight">&copy; 2026 PLATINUM COURIER SERVICES. All rights reserved.</p>
          <div className="flex space-x-8 text-[12px] font-semibold text-[#86868b]">
            <a href="#" className="hover:text-[#1d1d1f] transition-colors">Privacy Information</a>
            <a href="#" className="hover:text-[#1d1d1f] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#1d1d1f] transition-colors">Global Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <MainApp />
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}
