// RegisterPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    password: '',
    password_confirmation: '',
    role: '',
  });

  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.password_confirmation) {
      alert('Passwords do not match');
      return;
    }

    try {
      const response = await axios.post(
        'https://demo2.enhancor.com/public/api/management/register',
        formData,
        { headers: { 'Content-Type': 'application/json' } }
      );

      alert('Registration successful!');
      console.log('User registered:', response.data);
      navigate('/');
    } catch (error) {
      console.error('Registration failed:', error);
      const message =
        error.response?.data?.message ||
        JSON.stringify(error.response?.data?.errors) ||
        'Registration failed. Please try again.';
      alert(message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <form onSubmit={handleRegister} className="w-full max-w-lg bg-white p-10 rounded-xl shadow-xl">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Create an Account</h2>

        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1">Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full border border-gray-300 px-4 py-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1">Username</label>
          <input
            type="text"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            className="w-full border border-gray-300 px-4 py-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1">Password</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full border border-gray-300 px-4 py-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-1">Confirm Password</label>
          <input
            type="password"
            value={formData.password_confirmation}
            onChange={(e) => setFormData({ ...formData, password_confirmation: e.target.value })}
            className="w-full border border-gray-300 px-4 py-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-1">Select Role</label>
          <select
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            className="w-full border border-gray-300 px-4 py-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
            required
          >
            <option value="">-- Choose Role --</option>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="team-lead">TL</option>
            <option value="senior-analytics">Senior Analyst</option>
            <option value="analytics">Analyst</option>
          </select>
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition">
          Register
        </button>

        <div className="text-center mt-5">
          <p className="text-gray-600">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-blue-600 font-medium hover:underline"
            >
              Log in
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

export default RegisterPage;
