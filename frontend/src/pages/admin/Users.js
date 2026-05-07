import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaTrash, FaSearch, FaUserShield, FaUser } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { useAuth } from '../../context/AuthContext';
import './AdminUsers.css';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const { user: currentUser } = useAuth();

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await axios.get('/api/users');
      setUsers(data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleDelete = (user) => {
    if (user._id === currentUser._id) {
      Swal.fire({ icon: 'warning', title: 'Cannot delete yourself!' });
      return;
    }
    Swal.fire({
      title: `Delete "${user.name}"?`,
      text: 'This will permanently delete the user account',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d63031',
      confirmButtonText: 'Delete User',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`/api/users/${user._id}`);
          fetchUsers();
          Swal.fire({ icon: 'success', title: 'User Deleted!', timer: 1200, showConfirmButton: false });
        } catch (err) {
          Swal.fire({ icon: 'error', title: 'Error', text: err.response?.data?.message || 'Failed to delete user' });
        }
      }
    });
  };

  const handleRoleToggle = (user) => {
    const newRole = user.role === 'admin' ? 'user' : 'admin';
    Swal.fire({
      title: `Change role to "${newRole}"?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#ff6b35',
      confirmButtonText: 'Yes, Change',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.put(`/api/users/${user._id}/role`, { role: newRole });
          fetchUsers();
          Swal.fire({ icon: 'success', title: 'Role Updated!', timer: 1200, showConfirmButton: false });
        } catch (err) {
          Swal.fire({ icon: 'error', title: 'Error', text: 'Failed to update role' });
        }
      }
    });
  };

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <h1>👥 Manage Users</h1>
          <p>{users.length} registered users</p>
        </div>
      </div>

      <div className="admin-search" style={{ marginBottom: 25 }}>
        <FaSearch />
        <input type="text" placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {loading ? (
        <div className="loading-container"><div className="spinner"></div></div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Avatar</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user) => (
                <tr key={user._id}>
                  <td>
                    <div className="user-avatar-sm">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                  </td>
                  <td>
                    <strong>{user.name}</strong>
                    {user._id === currentUser._id && <span className="you-badge">You</span>}
                  </td>
                  <td>{user.email}</td>
                  <td>{user.phone || '—'}</td>
                  <td>
                    <span className={`role-pill ${user.role}`}>
                      {user.role === 'admin' ? <FaUserShield /> : <FaUser />}
                      {user.role}
                    </span>
                  </td>
                  <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="action-btns">
                      <button
                        className="role-btn"
                        onClick={() => handleRoleToggle(user)}
                        title="Toggle Role"
                        disabled={user._id === currentUser._id}
                      >
                        {user.role === 'admin' ? <FaUser /> : <FaUserShield />}
                      </button>
                      <button
                        className="del-btn"
                        onClick={() => handleDelete(user)}
                        disabled={user._id === currentUser._id}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
