import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { Catalogue } from '@/pages/Catalogue';
import { More } from '@/pages/More';
import { OurProcess } from '@/pages/OurProcess';
import { Contact } from '@/pages/Contact';
import { Login } from '@/pages/Login';
import { Signup } from '@/pages/Signup';
import { AdminDashboard } from '@/pages/AdminDashboard';
import { AdminEnquiries } from '@/pages/AdminEnquiries';
import { AdminStaff } from '@/pages/AdminStaff';
import { AdminCustomOrders } from '@/pages/AdminCustomOrders';
import { DesignStudio } from '@/pages/DesignStudio';
import { StaffDashboard } from '@/pages/StaffDashboard';
import { CustomerDashboard } from '@/pages/CustomerDashboard';
import { UnderConstruction } from '@/pages/UnderConstruction';
import { Settings } from '@/pages/Settings';
import { Navbar } from '@/components/common/Navbar';
import { Footer } from '@/components/common/Footer';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) return null;
  if (!user) return <Navigate to="/login" />;

  // Use text role directly from the login response
  const userRole = user.role || 'customer';

  // Admin has access to everything
  if (userRole === 'admin') return children;

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to={`/dashboard/${userRole}`} />;
  }

  return children;
};

function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="grow pt-20">
          <Routes location={location} key={location.pathname}>
            {/* Public Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/about-us" element={<About />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/product-catalogue" element={<Catalogue />} />
            <Route path="/more" element={<More />} />
            <Route path="/our-process" element={<OurProcess />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/contact-us" element={<Contact />} />

            {/* Auth Protected */}
            <Route path="/settings" element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            } />

            {/* Dashboard Routes (Role-Protected) */}
            <Route path="/dashboard/admin/enquiries" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminEnquiries />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/admin/staff" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminStaff />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/admin/custom-orders" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminCustomOrders />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/admin" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } />

            {/* Admin Sub-pages (Construction) */}
            <Route path="/dashboard/admin/clients" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <UnderConstruction title="Client Management" />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/admin/production" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <UnderConstruction title="Production Analytics" />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/admin/analytics" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <UnderConstruction title="Business Intelligence" />
              </ProtectedRoute>
            } />

            <Route path="/dashboard/staff" element={
              <ProtectedRoute allowedRoles={['staff']}>
                <StaffDashboard />
              </ProtectedRoute>
            } />

            {/* Staff Sub-pages (Construction) */}
            <Route path="/dashboard/staff/attendance" element={
              <ProtectedRoute allowedRoles={['staff']}>
                <UnderConstruction title="Attendance Tracking" />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/staff/salary" element={
              <ProtectedRoute allowedRoles={['staff']}>
                <UnderConstruction title="Payroll Management" />
              </ProtectedRoute>
            } />
            <Route path="/dashboard/staff/info" element={
              <ProtectedRoute allowedRoles={['staff']}>
                <UnderConstruction title="Staff Information" />
              </ProtectedRoute>
            } />

            <Route path="/dashboard/customer" element={
              <ProtectedRoute allowedRoles={['customer']}>
                <CustomerDashboard />
              </ProtectedRoute>
            } />

            <Route path="/design-studio" element={
              <ProtectedRoute allowedRoles={['customer']}>
                <DesignStudio />
              </ProtectedRoute>
            } />

            {/* Solo Pages */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* 404 - Redirect to Home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AnimatePresence>
  );
}

export default App;
