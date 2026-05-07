import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar, FaClock, FaShoppingCart, FaHeart } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './FoodCard.css';

const FoodCard = ({ food }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!user) {
      Swal.fire({
        icon: 'warning',
        title: 'Login Required',
        text: 'Please login to add items to cart',
        confirmButtonColor: '#ff6b35',
        showCancelButton: true,
        cancelButtonText: 'Cancel',
        confirmButtonText: 'Login Now',
      }).then((result) => {
        if (result.isConfirmed) window.location.href = '/login';
      });
      return;
    }

    try {
      await addToCart(food._id, 1);
      Swal.fire({
        icon: 'success',
        title: 'Added to Cart!',
        text: `${food.name} has been added to your cart`,
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: 'top-end',
      });
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Failed to add to cart' });
    }
  };

  const imageUrl = food.image?.startsWith('http')
    ? food.image
    : food.image
    ? `http://localhost:5000${food.image}`
    : 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400';

  return (
    <div className="food-card fade-in">
      <Link to={`/food/${food._id}`} className="food-card-image-wrap">
        <img src={imageUrl} alt={food.name} className="food-card-image" />
        <div className="food-card-overlay">
          <span className="food-category">{food.category}</span>
        </div>
        {!food.isAvailable && <div className="unavailable-badge">Unavailable</div>}
      </Link>

      <div className="food-card-body">
        <Link to={`/food/${food._id}`}>
          <h3 className="food-name">{food.name}</h3>
        </Link>
        <p className="food-desc">{food.description}</p>

        <div className="food-meta">
          <div className="food-rating">
            <FaStar className="star-icon" />
            <span>{food.rating.toFixed(1)}</span>
            <span className="reviews">({food.numReviews})</span>
          </div>
          <div className="food-time">
            <FaClock />
            <span>{food.preparationTime} min</span>
          </div>
        </div>

        <div className="food-card-footer">
          <span className="food-price">${food.price.toFixed(2)}</span>
          <button
            className="add-cart-btn"
            onClick={handleAddToCart}
            disabled={!food.isAvailable}
          >
            <FaShoppingCart />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
