// frontend/src/app/register/page.js
"use client";

import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { register } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const result = await register(username, email, password);
    if (result.success) {
      setSuccess(result.message);
      setUsername('');
      setEmail('');
      setPassword('');
    } else {
      setError(result.message || 'Registration failed.');
    }
  };

  return (
    <div className="page-container">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="form-card"
      >
        <h2 className="text-center text-accent" style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Create Account</h2>
        {error && <p className="text-center text-error mb-4">{error}</p>}
        {success && <p className="text-center text-success mb-4">{success}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium mb-1">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input-field"
              required
            />
          </div>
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
            Register
          </motion.button>
        </form>

        <p className="text-center text-gray mt-6">
          Already have an account?{' '}
          <Link href="/login" className="hover-underline link-blue">
            Login here
          </Link>
        </p>
      </motion.div>
    </div>
  );
}