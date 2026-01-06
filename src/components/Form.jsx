import React, { useState } from 'react';
import axios from 'axios';

function Form({ category, item, onSubmit, onBack }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    governorate: '',
    position: '',
    committee: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // List of Egyptian Governorates
  const governorates = [
    'Alexandria',
    'Aswan',
    'Assiut',
    'Beheira',
    'Beni Suef',
    'Cairo',
    'Dakahlia',
    'Damietta',
    'Faiyum',
    'Gharbia',
    'Giza',
    'Ismailia',
    'Kafr El Sheikh',
    'Luxor',
    'Matruh',
    'Minya',
    'Monufia',
    'New Valley',
    'North Sinai',
    'Port Said',
    'Qalyubia',
    'Qena',
    'Red Sea',
    'Sharqia',
    'Sohag',
    'South Sinai',
    'Suez'
  ];

  // List of Team Positions
  const positions = [
    'Team Leader',
    'Vice Team Leader',
    'Leader',
    'Head',
    'Marketing Specialist',
    'Content Creator',
    'Analyst',
    'Coordinator',
    'Member',
    'Other'
  ];

  // List of Committees
  const committees = [
    'R&D Committee',
    'Traning  Committee',
    'Media Committee',
    'Logistics Committee',
    'HR Committee',
    'Public Relations',
    'Operations Committee',
    'Other'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Log data being sent for debugging
    console.log('Submitting form data:', {
      ...formData,
      category: category.name,
      item: item.name
    });

    try {
      const response = await axios.post('https://testbackend-production-966c.up.railway.app/submit', {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        governorate: formData.governorate,
        position: formData.position,
        committee: formData.committee,
        notes: formData.notes,
        category: category.name,
        item: item.name
      });

      if (response.data.success) {
        console.log('✅ Booking successful! Data saved to Excel.');
        // Pass updated data back to parent
        onSubmit(response.data.data);
      } else {
        setError(response.data.message || 'Booking failed');
      }
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message || 'Booking failed');
        console.error('Server error:', err.response.data);
      } else {
        setError('Failed to submit. Please ensure the backend server is running.');
        console.error('Connection error:', err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-slide-up max-w-2xl mx-auto">
      <button 
        onClick={onBack}
        className="btn-secondary mb-6 inline-flex items-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Items
      </button>
      
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
          <h2 className="text-3xl font-bold mb-2">Registration Form</h2>
          <p className="text-indigo-100">Complete your booking details</p>
        </div>

        {/* Selection Summary */}
        <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 m-6">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 text-3xl">{category.icon}</div>
            <div>
              <p className="text-sm text-gray-600 mb-1">You are booking:</p>
              <p className="font-bold text-gray-800 text-lg">{item.name}</p>
              <p className="text-sm text-indigo-600">Category: {category.name}</p>
              <div className="mt-2 inline-flex items-center bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {item.count} Available
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Ahmed Mohamed"
              className="input-field"
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="ahmed@example.com"
              className="input-field"
            />
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="+20 100 123 4567"
              className="input-field"
            />
          </div>

          {/* Governorate */}
          <div>
            <label htmlFor="governorate" className="block text-sm font-semibold text-gray-700 mb-2">
              Governorate <span className="text-red-500">*</span>
            </label>
            <select
              id="governorate"
              name="governorate"
              value={formData.governorate}
              onChange={handleChange}
              required
              className="input-field"
            >
              <option value="">Select your governorate</option>
              {governorates.map((gov) => (
                <option key={gov} value={gov}>
                  {gov}
                </option>
              ))}
            </select>
          </div>

          {/* Position in Team */}
          <div>
            <label htmlFor="position" className="block text-sm font-semibold text-gray-700 mb-2">
              Position in Team <span className="text-red-500">*</span>
            </label>
            <select
              id="position"
              name="position"
              value={formData.position}
              onChange={handleChange}
              required
              className="input-field"
            >
              <option value="">Select your position</option>
              {positions.map((pos) => (
                <option key={pos} value={pos}>
                  {pos}
                </option>
              ))}
            </select>
          </div>

          {/* Committee */}
          <div>
            <label htmlFor="committee" className="block text-sm font-semibold text-gray-700 mb-2">
              Committee <span className="text-red-500">*</span>
            </label>
            <select
              id="committee"
              name="committee"
              value={formData.committee}
              onChange={handleChange}
              required
              className="input-field"
            >
              <option value="">Select your committee</option>
              {committees.map((com) => (
                <option key={com} value={com}>
                  {com}
                </option>
              ))}
            </select>
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="notes" className="block text-sm font-semibold text-gray-700 mb-2">
              Additional Notes <span className="text-gray-400 font-normal">(Optional)</span>
            </label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
              placeholder="Any special requests or additional information..."
              className="input-field resize-none"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-red-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-red-700 font-medium">{error}</p>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : (
              <>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Confirm Booking
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Form;