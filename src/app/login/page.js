// frontend/src/app/login/page.js
"use client";

import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = await login(email, password);
    if (!result.success) {
      setError(result.message || 'Login failed. Please check your credentials.');
    }
  };

  const handleGitHubLogin = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_BACKEND_URL}/auth/github`;
  };

  return (
    <div className="page-container">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="form-card"
      >
        {/* Confirmation message for base CSS */}
        <div style={{ backgroundColor: 'lightblue', color: 'darkblue', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1rem', textAlign: 'center' }}>
          Base CSS is working!
        </div>

        <h2 className="text-center text-accent" style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Welcome Back!</h2>
        {error && <p className="text-center text-error mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-field"
              required
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="btn-primary"
          >
            Login
          </motion.button>
        </form>

        <div className="flex items-center justify-center my-6">
          <span className="border-b w-1/4" style={{ borderColor: 'var(--color-dark-border)' }}></span>
          <span className="mx-4 text-gray">OR</span>
          <span className="border-b w-1/4" style={{ borderColor: 'var(--color-dark-border)' }}></span>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGitHubLogin}
          className="btn-secondary"
        >
          <img src="/github-logo.svg" alt="GitHub" style={{ width: '1.5rem', height: '1.5rem' }} />
          <span>Login with GitHub</span>
        </motion.button>

        <p className="text-center text-gray mt-6">
          Don't have an account?{' '}
          <Link href="/register" className="hover-underline link-blue">
            Register here
          </Link>
        </p>
      </motion.div>
    </div>
  );
}