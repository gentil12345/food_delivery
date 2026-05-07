import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaClipboardList, FaEye, FaTimes } from 'react-icons/fa';
import Swal from 'sweetalert2';
import './Orders.css';

const statusClass = {
  'Pending': 'badge-pending',
  'Confirmed': 'badge-confirmed',
  'Preparing': 'badge-preparing',
  'Out for Delivery': 'badge-out',
  'Delivered': 'badge-delivered',
  'Cancelled': 'badge-cancelled',
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get('/api/orders/myorders');
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (orderId) => {
    Swal.fire({
      title: 'Cancel Order?',
      text: 'Are you sure you want to cancel this order?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d63031',
      confirmButtonText: 'Yes, Cancel',
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.put(`/api/orders/${orderId}/cancel`);
          fetchOrders();
          Swal.fire({ icon: 'success', title: 'Order Cancelled', timer: 1500, showConfirmButton: false });
        } catch (err) {
          Swal.fire({ icon: 'error', title: 'Error', text: err.response?.data?.message || 'Cannot cancel this order' });
        }
      }
    });
  };

  if (loading) return <div className="loading-container"><div className="spinner"></div></div>;

  return (
    <div className="orders-page">
      <div className="container">
        <h1>📦 My Orders</h1>

        {orders.length === 0 ? (
          <div className="no-orders">
            <FaClipboardList className="no-orders-icon" />
            <h2>No orders yet</h2>
            <p>Start ordering your favorite food!</p>
            <Link to="/menu" className="btn-primary">Browse Menu</Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order._id} className="order-card">
                <div className="order-card-header">
                  <div>
                    <span className="order-id">Order #{order._id.slice(-6).toUpperCase()}</span>
                    <span className="order-date">
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                      })}
                    </span>
                  </div>
                  <span className={`badge ${statusClass[order.status] || 'badge-pending'}`}>
                    {order.status}
                  </span>
                </div>

                <div className="order-items-preview">
                  {order.items.slice(0, 3).map((item, i) => (
                    <div key={i} className="order-item-preview">
                      <span className="oi-name">{item.name}</span>
                      <span className="oi-qty">x{item.quantity}</span>
                      <span className="oi-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  {order.items.length > 3 && (
                    <p className="more-items">+{order.items.length - 3} more items</p>
                  )}
                </div>

                <div className="order-card-footer">
                  <div className="order-total">
                    <span>Total:</span>
                    <strong>${(order.totalPrice + order.deliveryFee).toFixed(2)}</strong>
                    <span className="payment-method">• {order.paymentMethod}</span>
                  </div>
                  <div className="order-actions">
                    {['Pending', 'Confirmed'].includes(order.status) && (
                      <button className="cancel-order-btn" onClick={() => handleCancel(order._id)}>
                        <FaTimes /> Cancel
                      </button>
                    )}
                    <Link to={`/orders/${order._id}`} className="view-order-btn">
                      <FaEye /> View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
