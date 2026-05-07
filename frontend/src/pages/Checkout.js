import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaMapMarkerAlt, FaPhone, FaCreditCard, FaMoneyBillWave, FaCheckCircle } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Checkout.css';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const DELIVERY_FEE = 5;

  const [form, setForm] = useState({
    street: user?.address || '',
    city: '',
    phone: user?.phone || '',
    paymentMethod: 'Cash on Delivery',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.street || !form.city || !form.phone) {
      Swal.fire({ icon: 'warning', title: 'Missing Info', text: 'Please fill all delivery details' });
      return;
    }

    const items = cart.items.map((item) => ({
      food: item.food._id,
      name: item.food.name,
      image: item.food.image,
      price: item.food.price,
      quantity: item.quantity,
    }));

    try {
      setLoading(true);
      const { data } = await axios.post('/api/orders', {
        items,
        deliveryAddress: { street: form.street, city: form.city, phone: form.phone },
        paymentMethod: form.paymentMethod,
        totalPrice: cartTotal,
        deliveryFee: DELIVERY_FEE,
      });

      await clearCart();

      Swal.fire({
        icon: 'success',
        title: '🎉 Order Placed!',
        html: `Your order <b>#${data._id.slice(-6).toUpperCase()}</b> has been placed successfully!<br><br>We'll start preparing your food right away.`,
        confirmButtonColor: '#ff6b35',
        confirmButtonText: 'Track Order',
      }).then(() => navigate(`/orders/${data._id}`));
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Order Failed', text: err.response?.data?.message || 'Something went wrong' });
    } finally {
      setLoading(false);
    }
  };

  const items = cart?.items || [];

  return (
    <div className="checkout-page">
      <div className="container">
        <h1>🧾 Checkout</h1>

        <div className="checkout-layout">
          {/* Form */}
          <form className="checkout-form" onSubmit={handleSubmit}>
            <div className="form-section">
              <h2><FaMapMarkerAlt /> Delivery Address</h2>
              <div className="form-group">
                <label>Street Address *</label>
                <input
                  type="text"
                  name="street"
                  value={form.street}
                  onChange={handleChange}
                  placeholder="123 Main Street, Apt 4B"
                  required
                />
              </div>
              <div className="form-group">
                <label>City *</label>
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  placeholder="New York"
                  required
                />
              </div>
              <div className="form-group">
                <label><FaPhone /> Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  required
                />
              </div>
            </div>

            <div className="form-section">
              <h2>💳 Payment Method</h2>
              <div className="payment-options">
                <label className={`payment-option ${form.paymentMethod === 'Cash on Delivery' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={form.paymentMethod === 'Cash on Delivery'}
                    onChange={handleChange}
                  />
                  <FaMoneyBillWave className="pay-icon" />
                  <div>
                    <strong>Cash on Delivery</strong>
                    <span>Pay when your order arrives</span>
                  </div>
                </label>
                <label className={`payment-option ${form.paymentMethod === 'Card' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Card"
                    checked={form.paymentMethod === 'Card'}
                    onChange={handleChange}
                  />
                  <FaCreditCard className="pay-icon" />
                  <div>
                    <strong>Credit / Debit Card</strong>
                    <span>Secure online payment</span>
                  </div>
                </label>
              </div>
            </div>

            <button type="submit" className="place-order-btn" disabled={loading}>
              {loading ? (
                <><div className="spinner" style={{ width: 20, height: 20, borderWidth: 3 }}></div> Placing Order...</>
              ) : (
                <><FaCheckCircle /> Place Order — ${(cartTotal + DELIVERY_FEE).toFixed(2)}</>
              )}
            </button>
          </form>

          {/* Order Summary */}
          <div className="checkout-summary">
            <h2>Order Summary</h2>
            <div className="checkout-items">
              {items.map((item) => {
                const food = item.food;
                if (!food) return null;
                const imageUrl = food.image?.startsWith('http') ? food.image : food.image ? `http://localhost:5000${food.image}` : '';
                return (
                  <div key={food._id} className="checkout-item">
                    <img src={imageUrl} alt={food.name} />
                    <div className="ci-info">
                      <span>{food.name}</span>
                      <span className="ci-qty">x{item.quantity}</span>
                    </div>
                    <span className="ci-price">${(food.price * item.quantity).toFixed(2)}</span>
                  </div>
                );
              })}
            </div>
            <div className="checkout-totals">
              <div className="ct-row"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
              <div className="ct-row"><span>Delivery</span><span>${DELIVERY_FEE.toFixed(2)}</span></div>
              <div className="ct-divider"></div>
              <div className="ct-row total"><span>Total</span><span>${(cartTotal + DELIVERY_FEE).toFixed(2)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
