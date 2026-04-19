import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaGlobeAmericas, FaUserCircle } from 'react-icons/fa';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  return (
    <nav className="glass sticky top-0 z-50 p-4 shadow-sm">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary-600 flex items-center gap-2">
          <FaGlobeAmericas /> GlobeGuide
        </Link>
        <div className="flex items-center gap-6 font-medium text-slate-700">
          <Link to="/explore" className="hover:text-primary-600 transition-colors">Explore</Link>
          {currentUser ? (
            <>
              <Link to="/dashboard" className="hover:text-primary-600 transition-colors">Dashboard</Link>
              <button 
                onClick={handleLogout}
                className="bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-lg transition-colors shadow-md"
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-primary-600 transition-colors flex items-center gap-2">
                <FaUserCircle /> Log In
              </Link>
              <Link to="/signup" className="border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white px-4 py-2 rounded-lg transition-colors">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
