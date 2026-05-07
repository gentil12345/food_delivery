import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaEye, FaSearch } from 'react-icons/fa';
import Swal from 'sweetalert2';
import './AdminOrders.css';

const statusOptions = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];

const statusClass = {
  'Pending': 'badge-pending',
  'Confirmed': 'badge-confirmed',
  'Preparing': 'badge-preparing',
  'Out for Delivery': 'badge-out',
  'Delivered': 'badge-delivered',
  'Cancelled': 'badge-cancelled',
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get('/api/orders');
      setOrders(data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    Swal.fire({
      title: 'Update Status?',
      text: `Change order status to "${newStatus}"?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#ff6b35',
      confirmButtonText: 'Update',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.put(`/api/orders/${orderId}/status`, { status: newStatus });
          fetchOrders();
          Swal.fire({ icon: 'success', title: 'Status Updated!', timer: 1200, showConfirmButton: false });
        } catch (err) {
          Swal.fire({ icon: 'error', title: 'Error', text: 'Failed to update status' });
        }
      }
    });
  };

  const filtered = orders.filter((o) => {
    const matchSearch = o._id.includes(search) || o.user?.name?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || o.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <h1>📦 Manage Orders</h1>
          <p>{orders.length} total orders</p>
        </div>
      </div>

      <div className="orders-controls">
        <div className="admin-search">
          <FaSearch />
          <input type="text" placeholder="Search by ID or customer..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="status-filter">
          {['All', ...statusOptions].map((s) => (
            <button key={s} className={`filter-btn ${filterStatus === s ? 'active' : ''}`} onClick={() => setFilterStatus(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="loading-container"><div className="spinner"></div></div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order._id}>
                  <td><strong>#{order._id.slice(-6).toUpperCase()}</strong></td>
                  <td>{order.user?.name || 'N/A'}<br /><small>{order.user?.email}</small></td>
                  <td>{order.items.length} items</td>
                  <td><strong>${(order.totalPrice + order.deliveryFee).toFixed(2)}</strong></td>
                  <td>{order.paymentMethod}</td>
                  <td>
                    <select
                      className={`status-select ${statusClass[order.status]}`}
                      value={order.status}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    >
                      {statusOptions.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td>
                    <Link to={`/orders/${order._id}`} className="view-btn"><FaEye /></Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--gray)' }}>No orders found</div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
