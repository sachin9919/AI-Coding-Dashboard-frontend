// frontend/src/app/dashboard/page.js
"use client"; // This component needs to run on the client-side

import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext'; // Import useAuth to access authentication state
import { useRouter } from 'next/navigation'; // Import useRouter for client-side navigation
import { motion } from 'framer-motion'; // For animations

export default function DashboardPage() {
  const { user, isAuthenticated, loading, logout } = useAuth(); // Destructure auth state from context
  const router = useRouter(); // Initialize router for redirects

  // Effect to handle redirection for unauthenticated users
  useEffect(() => {
    // If authentication state has loaded and user is not authenticated, redirect to login
    if (!loading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, loading, router]); // Depend on these values to re-run effect

  // Show a loading state while authentication status is being determined
  if (loading) {
    return <div className="page-container">Loading dashboard...</div>;
  }

  // If, after loading, the user is still not authenticated, display a message.
  // (The useEffect above should handle the redirect, but this is a safeguard)
  if (!isAuthenticated) {
    return <div className="page-container">You must be logged in to view this page. Redirecting...</div>;
  }

  // Render the dashboard content for authenticated users
  return (
    <div className="page-container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="form-card" // Reusing the form-card style for consistency
        style={{ textAlign: 'center', maxWidth: '600px', padding: '3rem' }} // Adjust styling for dashboard
      >
        <h2 className="text-accent" style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>
          Welcome, {user ? user.username : 'Dashboard User'}!
        </h2>
        <p className="text-gray mb-4" style={{ fontSize: '1.1rem' }}>
          You are now securely logged in to your personalized coding dashboard.
        </p>
        {user && (
          <div style={{ marginBottom: '2rem', fontSize: '0.9rem', color: 'var(--color-gray-text)' }}>
            <p>Email: {user.email}</p>
            <p>User ID: {user._id}</p>
          </div>
        )}

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={logout} // Call the logout function from AuthContext
          className="btn-primary"
          style={{ padding: '0.9rem 2rem', fontSize: '1.1rem' }}
        >
          Logout
        </motion.button>
      </motion.div>
    </div>
  );
}