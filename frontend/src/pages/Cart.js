import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaShoppingCart, FaArrowRight, FaMinus, FaPlus } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cart, cartTotal, cartLoading, updateCartItem, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();
  const DELIVERY_FEE = 5;

  const handleRemove = (foodId, foodName) => {
    Swal.fire({
      title: 'Remove Item?',
      text: `Remove "${foodName}" from cart?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d63031',
      cancelButtonColor: '#636e72',
      confirmButtonText: 'Remove',
    }).then((result) => {
      if (result.isConfirmed) {
        removeFromCart(foodId);
        Swal.fire({ icon: 'success', title: 'Removed!', timer: 1000, showConfirmButton: false });
      }
    });
  };

  const handleClear = () => {
    Swal.fire({
      title: 'Clear Cart?',
      text: 'This will remove all items from your cart',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d63031',
      confirmButtonText: 'Clear All',
    }).then((result) => {
      if (result.isConfirmed) {
        clearCart();
        Swal.fire({ icon: 'success', title: 'Cart Cleared!', timer: 1000, showConfirmButton: false });
      }
    });
  };

  if (cartLoading) return <div className="loading-container"><div className="spinner"></div></div>;

  const items = cart?.items || [];

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <FaShoppingCart className="empty-cart-icon" />
        <h2>Your cart is empty</h2>
        <p>Add some delicious items to get started!</p>
        <Link to="/menu" className="btn-primary">Browse Menu</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>🛒 Your Cart</h1>
          <button className="clear-btn" onClick={handleClear}>
            <FaTrash /> Clear All
          </button>
        </div>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            {items.map((item) => {
              const food = item.food;
              if (!food) return null;
              const imageUrl = food.image?.startsWith('http')
                ? food.image
                : food.image
                ? `http://localhost:5000${food.image}`
                : 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=200';

              return (
                <div key={food._id} className="cart-item">
                  <img src={imageUrl} alt={food.name} className="cart-item-img" />
                  <div className="cart-item-info">
                    <h3>{food.name}</h3>
                    <span className="cart-item-category">{food.category}</span>
                    <span className="cart-item-price">${food.price.toFixed(2)} each</span>
                  </div>
                  <div className="cart-item-controls">
                    <div className="qty-btns">
                      <button onClick={() => updateCartItem(food._id, item.quantity - 1)}>
                        <FaMinus />
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateCartItem(food._id, item.quantity + 1)}>
                        <FaPlus />
                      </button>
                    </div>
                    <span className="item-subtotal">${(food.price * item.quantity).toFixed(2)}</span>
                    <button className="remove-btn" onClick={() => handleRemove(food._id, food.name)}>
                      <FaTrash />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal ({items.length} items)</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>${DELIVERY_FEE.toFixed(2)}</span>
            </div>
            <div className="summary-row discount">
              <span>Discount</span>
              <span>-$0.00</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total">
              <span>Total</span>
              <span>${(cartTotal + DELIVERY_FEE).toFixed(2)}</span>
            </div>
            <button
              className="checkout-btn"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout <FaArrowRight />
            </button>
            <Link to="/menu" className="continue-shopping">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
