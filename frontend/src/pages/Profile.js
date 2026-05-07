import React, { useState } from 'react';
import axios from 'axios';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaLock, FaSave } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { useAuth } from '../context/AuthContext';
import './Profile.css';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const payload = { name: form.name, phone: form.phone, address: form.address };
      if (form.password) payload.password = form.password;
      const { data } = await axios.put('/api/auth/profile', payload);
      updateUser(data);
      Swal.fire({
        icon: 'success',
        title: 'Profile Updated!',
        text: 'Your profile has been updated successfully',
        timer: 2000,
        showConfirmButton: false,
      });
      setForm({ ...form, password: '' });
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Update Failed', text: err.response?.data?.message || 'Something went wrong' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-layout">
          {/* Sidebar */}
          <div className="profile-sidebar">
            <div className="profile-avatar">
              <div className="avatar-circle">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <h2>{user?.name}</h2>
              <span className={`role-badge ${user?.role}`}>{user?.role}</span>
            </div>
            <div className="profile-info-list">
              <div className="pil-item">
                <FaEnvelope />
                <span>{user?.email}</span>
              </div>
              {user?.phone && (
                <div className="pil-item">
                  <FaPhone />
                  <span>{user?.phone}</span>
                </div>
              )}
              {user?.address && (
                <div className="pil-item">
                  <FaMapMarkerAlt />
                  <span>{user?.address}</span>
                </div>
              )}
            </div>
          </div>

          {/* Form */}
          <div className="profile-form-card">
            <h2>Edit Profile</h2>
            <form onSubmit={handleSubmit}>
              <div className="pf-group">
                <label><FaUser /> Full Name</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="pf-group">
                <label><FaEnvelope /> Email</label>
                <input type="email" value={user?.email} disabled className="disabled-input" />
              </div>
              <div className="pf-group">
                <label><FaPhone /> Phone</label>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="Your phone number" />
              </div>
              <div className="pf-group">
                <label><FaMapMarkerAlt /> Address</label>
                <input type="text" name="address" value={form.address} onChange={handleChange} placeholder="Your delivery address" />
              </div>
              <div className="pf-group">
                <label><FaLock /> New Password</label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Leave blank to keep current"
                />
              </div>
              <button type="submit" className="save-btn" disabled={loading}>
                <FaSave />
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
