import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaArrowRight, FaStar, FaTruck, FaClock, FaShieldAlt, FaFire } from 'react-icons/fa';
import FoodCard from '../components/FoodCard';
import './Home.css';

const categories = [
  { name: 'Burger', emoji: '🍔' },
  { name: 'Pizza', emoji: '🍕' },
  { name: 'Sushi', emoji: '🍣' },
  { name: 'Pasta', emoji: '🍝' },
  { name: 'Salad', emoji: '🥗' },
  { name: 'Dessert', emoji: '🍰' },
  { name: 'Chicken', emoji: '🍗' },
  { name: 'Drinks', emoji: '🥤' },
];

const Home = () => {
  const [featuredFoods, setFeaturedFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await axios.get('/api/foods?sort=rating');
        setFeaturedFoods(data.slice(0, 8));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <FaFire /> Free delivery on first order
          </div>
          <h1>
            Delicious Food <br />
            <span>Delivered Fast</span> 🚀
          </h1>
          <p>
            Order from the best local restaurants with easy, on-demand delivery.
            Fresh ingredients, amazing taste, right to your door.
          </p>
          <div className="hero-actions">
            <Link to="/menu" className="btn-primary">
              Order Now <FaArrowRight />
            </Link>
            <Link to="/menu" className="btn-outline">
              Explore Menu
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <strong>500+</strong>
              <span>Menu Items</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <strong>4.8★</strong>
              <span>Rating</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat">
              <strong>30min</strong>
              <span>Avg Delivery</span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-img-circle">
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500"
              alt="Delicious Food"
            />
          </div>
          <div className="floating-card card-1">
            <FaStar className="fc-icon" />
            <div>
              <strong>4.9</strong>
              <span>Top Rated</span>
            </div>
          </div>
          <div className="floating-card card-2">
            <FaTruck className="fc-icon" />
            <div>
              <strong>Free</strong>
              <span>Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon"><FaTruck /></div>
              <h3>Fast Delivery</h3>
              <p>Get your food delivered in 30 minutes or less</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><FaStar /></div>
              <h3>Top Quality</h3>
              <p>Only the best restaurants and freshest ingredients</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><FaClock /></div>
              <h3>24/7 Service</h3>
              <p>Order anytime, we're always here for you</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><FaShieldAlt /></div>
              <h3>Secure Payment</h3>
              <p>100% secure and encrypted payment methods</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2>Browse by Category</h2>
            <Link to="/menu" className="see-all">See All <FaArrowRight /></Link>
          </div>
          <div className="categories-grid">
            {categories.map((cat) => (
              <Link key={cat.name} to={`/menu?category=${cat.name}`} className="category-card">
                <span className="cat-emoji">{cat.emoji}</span>
                <span className="cat-name">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Foods */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>🔥 Popular Items</h2>
            <Link to="/menu" className="see-all">View All <FaArrowRight /></Link>
          </div>
          {loading ? (
            <div className="loading-container"><div className="spinner"></div></div>
          ) : (
            <div className="foods-grid">
              {featuredFoods.map((food) => (
                <FoodCard key={food._id} food={food} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Order?</h2>
            <p>Join thousands of happy customers enjoying great food every day</p>
            <Link to="/register" className="btn-primary">
              Get Started Free <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
