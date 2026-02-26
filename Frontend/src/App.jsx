import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Catalogue } from './pages/Catalogue';
import { Manufacturing } from './pages/Manufacturing';
import { Printing } from './pages/Printing';
import { Quality } from './pages/Quality';
import { Infrastructure } from './pages/Infrastructure';
import { Contact } from './pages/Contact';
import { Login } from './pages/Login';
import { AdminDashboard } from './pages/AdminDashboard';
import { StaffDashboard } from './pages/StaffDashboard';
import { CustomerDashboard } from './pages/CustomerDashboard';
import { AnimatePresence } from 'framer-motion';

function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Layout Wrapper for Nav/Footer pages */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/catalogue" element={<Catalogue />} />
          <Route path="/product-catalogue" element={<Catalogue />} />
          <Route path="/manufacturing" element={<Manufacturing />} />
          <Route path="/manufacturing-process" element={<Manufacturing />} />
          <Route path="/printing" element={<Printing />} />
          <Route path="/printing-technologies" element={<Printing />} />
          <Route path="/quality" element={<Quality />} />
          <Route path="/quality-assurance" element={<Quality />} />
          <Route path="/infrastructure" element={<Infrastructure />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact-us" element={<Contact />} />
        </Route>

        {/* Dashboard Routes (Private-ready) */}
        <Route path="/dashboard/admin" element={<AdminDashboard />} />
        <Route path="/dashboard/staff" element={<StaffDashboard />} />
        <Route path="/dashboard/customer" element={<CustomerDashboard />} />

        {/* Solo Pages */}
        <Route path="/login" element={<Login />} />

        {/* 404 - Redirect to Home */}
        <Route path="*" element={<Home />} />
      </Routes>
    </AnimatePresence>
  );
}

export default App;
