import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaUtensils, FaShoppingBag, FaUsers, FaDollarSign, FaArrowRight, FaChartLine } from 'react-icons/fa';
import './AdminDashboard.css';

const statusClass = {
  'Pending': 'badge-pending',
  'Confirmed': 'badge-confirmed',
  'Preparing': 'badge-preparing',
  'Out for Delivery': 'badge-out',
  'Delivered': 'badge-delivered',
  'Cancelled': 'badge-cancelled',
};

const Dashboard = () => {
  const [stats, setStats] = useState({ foods: 0, orders: 0, users: 0, revenue: 0 });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [foodsRes, ordersRes, usersRes] = await Promise.all([
          axios.get('/api/foods'),
          axios.get('/api/orders'),
          axios.get('/api/users'),
        ]);

        const orders = ordersRes.data;
        const revenue = orders
          .filter((o) => o.status !== 'Cancelled')
          .reduce((acc, o) => acc + o.totalPrice + o.deliveryFee, 0);

        setStats({
          foods: foodsRes.data.length,
          orders: orders.length,
          users: usersRes.data.length,
          revenue,
        });
        setRecentOrders(orders.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="loading-container"><div className="spinner"></div></div>;

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome back! Here's what's happening today.</p>
        </div>
        <div className="admin-nav-links">
          <Link to="/admin/foods">Manage Foods</Link>
          <Link to="/admin/orders">Manage Orders</Link>
          <Link to="/admin/users">Manage Users</Link>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card orange">
          <div className="stat-icon"><FaUtensils /></div>
          <div className="stat-info">
            <h3>{stats.foods}</h3>
            <p>Total Foods</p>
          </div>
          <Link to="/admin/foods" className="stat-link"><FaArrowRight /></Link>
        </div>
        <div className="stat-card blue">
          <div className="stat-icon"><FaShoppingBag /></div>
          <div className="stat-info">
            <h3>{stats.orders}</h3>
            <p>Total Orders</p>
          </div>
          <Link to="/admin/orders" className="stat-link"><FaArrowRight /></Link>
        </div>
        <div className="stat-card green">
          <div className="stat-icon"><FaUsers /></div>
          <div className="stat-info">
            <h3>{stats.users}</h3>
            <p>Total Users</p>
          </div>
          <Link to="/admin/users" className="stat-link"><FaArrowRight /></Link>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon"><FaDollarSign /></div>
          <div className="stat-info">
            <h3>${stats.revenue.toFixed(0)}</h3>
            <p>Total Revenue</p>
          </div>
          <div className="stat-link"><FaChartLine /></div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="recent-orders">
        <div className="section-title">
          <h2>Recent Orders</h2>
          <Link to="/admin/orders">View All</Link>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order._id}>
                  <td><Link to={`/orders/${order._id}`}>#{order._id.slice(-6).toUpperCase()}</Link></td>
                  <td>{order.user?.name || 'N/A'}</td>
                  <td>{order.items.length} items</td>
                  <td>${(order.totalPrice + order.deliveryFee).toFixed(2)}</td>
                  <td><span className={`badge ${statusClass[order.status]}`}>{order.status}</span></td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
