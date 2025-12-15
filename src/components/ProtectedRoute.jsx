import React from 'react';
import { Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const ProtectedRoute = ({ children }) => {
  // Check if the user is "authenticated"
  // In a real app, this would check a secure token from a database
  const isAuthenticated = localStorage.getItem('isLoggedIn') === 'true';

  if (!isAuthenticated) {
    // If not logged in, show a warning and kick them out
    // We use setTimeout to prevent the toast from firing twice during render
    setTimeout(() => toast.error("Please login to access this page! 🔒"), 10);
    return <Navigate to="/" replace />;
  }

  // If logged in, render the page (children)
  return children;
};

export default ProtectedRoute;