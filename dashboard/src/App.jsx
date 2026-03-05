import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardLayout from './components/DashboardLayout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import ClaraCore from './pages/ClaraCore';
import SimulatorPage from './pages/SimulatorPage';
import ApiClusters from './pages/ApiClusters';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Protected/Dashboard Routes */}
          <Route path="/dashboard" element={
            <DashboardLayout>
              <ClaraCore />
            </DashboardLayout>
          } />

          <Route path="/dashboard/simulator" element={
            <DashboardLayout>
              <SimulatorPage />
            </DashboardLayout>
          } />

          <Route path="/dashboard/api" element={
            <DashboardLayout>
              <ApiClusters />
            </DashboardLayout>
          } />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
