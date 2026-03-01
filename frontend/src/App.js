import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navigation from './components/Navigation/Navigation';
import Toast from './components/Toast/Toast';
import JobSelectionPage from './pages/JobSelectionPage';
import RubricBuilderPage from './pages/RubricBuilderPage';
import CandidateDashboardPage from './pages/CandidateDashboardPage';
import BiasMonitorPage from './pages/BiasMonitorPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <div className="app-shell">
          <Navigation />
          <main className="app-main">
            <Routes>
              <Route path="/"                    element={<JobSelectionPage />} />
              <Route path="/rubric/:jobId"        element={<RubricBuilderPage />} />
              <Route path="/candidates/:jobId"    element={<CandidateDashboardPage />} />
              <Route path="/bias/:jobId"          element={<BiasMonitorPage />} />
              <Route path="*"                    element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Toast />
        </div>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
