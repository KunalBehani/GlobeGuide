import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppDataProvider } from './context/AppDataContext';
import Navbar from './components/Navbar';
import Spinner from './components/Spinner';

// Lazy load pages for code splitting
const Explore = React.lazy(() => import('./pages/Explore'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const Login = React.lazy(() => import('./pages/Login'));
const Signup = React.lazy(() => import('./pages/Signup'));
const CountryDetails = React.lazy(() => import('./pages/CountryDetails'));

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  if (!currentUser) return <Navigate to="/login" />;
  return children;
};

// Extracted inner content to have access to Context properly if needed, although here Router is wrapping it all
function AppContent() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Suspense fallback={<div className="h-64 flex justify-center items-center"><Spinner /></div>}>
          <Routes>
            <Route path="/" element={<Navigate to="/explore" />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/country/:name" element={<CountryDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </Suspense>
      </main>
      
      <footer className="glass-dark text-slate-400 py-6 text-center mt-auto border-t border-slate-700">
        <p className="text-sm">© {new Date().getFullYear()} GlobeGuide. All rights reserved.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppDataProvider>
          <AppContent />
        </AppDataProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
