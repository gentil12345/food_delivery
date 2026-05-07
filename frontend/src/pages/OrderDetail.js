import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaArrowLeft, FaMapMarkerAlt, FaPhone, FaCreditCard, FaCheckCircle } from 'react-icons/fa';
import './OrderDetail.css';

const steps = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];

const statusClass = {
  'Pending': 'badge-pending',
  'Confirmed': 'badge-confirmed',
  'Preparing': 'badge-preparing',
  'Out for Delivery': 'badge-out',
  'Delivered': 'badge-delivered',
  'Cancelled': 'badge-cancelled',
};

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await axios.get(`/api/orders/${id}`);
        setOrder(data);
      } catch (err) {
        navigate('/orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) return <div className="loading-container"><div className="spinner"></div></div>;
  if (!order) return null;

  const currentStep = steps.indexOf(order.status);

  return (
    <div className="order-detail-page">
      <div className="container">
        <button className="back-btn" onClick={() => navigate('/orders')}>
          <FaArrowLeft /> Back to Orders
        </button>

        <div className="od-header">
          <div>
            <h1>Order #{order._id.slice(-6).toUpperCase()}</h1>
            <p>{new Date(order.createdAt).toLocaleString()}</p>
          </div>
          <span className={`badge ${statusClass[order.status]}`}>{order.status}</span>
        </div>

        {/* Progress Tracker */}
        {order.status !== 'Cancelled' && (
          <div className="order-tracker">
            {steps.map((step, i) => (
              <div key={step} className={`tracker-step ${i <= currentStep ? 'done' : ''} ${i === currentStep ? 'active' : ''}`}>
                <div className="tracker-circle">
                  {i <= currentStep ? <FaCheckCircle /> : <span>{i + 1}</span>}
                </div>
                <span>{step}</span>
                {i < steps.length - 1 && <div className={`tracker-line ${i < currentStep ? 'done' : ''}`}></div>}
              </div>
            ))}
          </div>
        )}

        <div className="od-grid">
          {/* Items */}
          <div className="od-items">
            <h2>Order Items</h2>
            {order.items.map((item, i) => {
              const imageUrl = item.image?.startsWith('http') ? item.image : item.image ? `http://localhost:5000${item.image}` : '';
              return (
                <div key={i} className="od-item">
                  {imageUrl && <img src={imageUrl} alt={item.name} />}
                  <div className="od-item-info">
                    <span>{item.name}</span>
                    <span className="od-qty">Qty: {item.quantity}</span>
                  </div>
                  <span className="od-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              );
            })}
          </div>

          {/* Details */}
          <div className="od-details">
            <div className="od-section">
              <h2><FaMapMarkerAlt /> Delivery Address</h2>
              <p>{order.deliveryAddress.street}</p>
              <p>{order.deliveryAddress.city}</p>
              <p><FaPhone style={{ marginRight: 6 }} />{order.deliveryAddress.phone}</p>
            </div>

            <div className="od-section">
              <h2><FaCreditCard /> Payment</h2>
              <p>{order.paymentMethod}</p>
              <p className={order.isPaid ? 'paid' : 'unpaid'}>{order.isPaid ? '✅ Paid' : '⏳ Pending'}</p>
            </div>

            <div className="od-section od-totals">
              <h2>Price Summary</h2>
              <div className="ot-row"><span>Subtotal</span><span>${order.totalPrice.toFixed(2)}</span></div>
              <div className="ot-row"><span>Delivery Fee</span><span>${order.deliveryFee.toFixed(2)}</span></div>
              <div className="ot-divider"></div>
              <div className="ot-row total"><span>Total</span><span>${(order.totalPrice + order.deliveryFee).toFixed(2)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
