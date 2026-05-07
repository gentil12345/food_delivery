import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaStar, FaClock, FaShoppingCart, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './FoodDetail.css';

const FoodDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchFood = async () => {
      try {
        const { data } = await axios.get(`/api/foods/${id}`);
        setFood(data);
      } catch (err) {
        navigate('/menu');
      } finally {
        setLoading(false);
      }
    };
    fetchFood();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      Swal.fire({
        icon: 'warning',
        title: 'Login Required',
        text: 'Please login to add items to cart',
        confirmButtonColor: '#ff6b35',
        showCancelButton: true,
        confirmButtonText: 'Login Now',
      }).then((r) => { if (r.isConfirmed) navigate('/login'); });
      return;
    }
    try {
      await addToCart(food._id, quantity);
      Swal.fire({
        icon: 'success',
        title: '🛒 Added to Cart!',
        html: `<b>${food.name}</b> x${quantity} added successfully`,
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Error', text: 'Failed to add to cart' });
    }
  };

  if (loading) return <div className="loading-container"><div className="spinner"></div></div>;
  if (!food) return null;

  const imageUrl = food.image?.startsWith('http')
    ? food.image
    : food.image
    ? `http://localhost:5000${food.image}`
    : 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600';

  return (
    <div className="food-detail-page">
      <div className="container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </button>

        <div className="food-detail-grid">
          <div className="food-detail-image">
            <img src={imageUrl} alt={food.name} />
            {!food.isAvailable && <div className="unavail-overlay">Currently Unavailable</div>}
          </div>

          <div className="food-detail-info">
            <span className="detail-category">{food.category}</span>
            <h1>{food.name}</h1>

            <div className="detail-meta">
              <div className="detail-rating">
                <FaStar />
                <strong>{food.rating.toFixed(1)}</strong>
                <span>({food.numReviews} reviews)</span>
              </div>
              <div className="detail-time">
                <FaClock />
                <span>{food.preparationTime} min prep time</span>
              </div>
            </div>

            <p className="detail-desc">{food.description}</p>

            <div className="detail-price">${food.price.toFixed(2)}</div>

            <div className="quantity-selector">
              <span>Quantity:</span>
              <div className="qty-controls">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              <span className="qty-total">= ${(food.price * quantity).toFixed(2)}</span>
            </div>

            <div className="detail-actions">
              <button
                className="btn-add-cart"
                onClick={handleAddToCart}
                disabled={!food.isAvailable}
              >
                <FaShoppingCart />
                {food.isAvailable ? 'Add to Cart' : 'Unavailable'}
              </button>
            </div>

            <div className="detail-features">
              <div className="df-item"><FaCheckCircle /> Fresh ingredients</div>
              <div className="df-item"><FaCheckCircle /> Fast preparation</div>
              <div className="df-item"><FaCheckCircle /> Quality guaranteed</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetail;
