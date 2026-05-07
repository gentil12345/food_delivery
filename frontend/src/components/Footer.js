import React from 'react';
import { Link } from 'react-router-dom';
import { FaUtensils, FaFacebook, FaTwitter, FaInstagram, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <FaUtensils />
            <span>Food<span>Rush</span></span>
          </div>
          <p>Delivering happiness to your doorstep. Fresh, fast, and delicious food from the best restaurants near you.</p>
          <div className="social-links">
            <a href="#!"><FaFacebook /></a>
            <a href="#!"><FaTwitter /></a>
            <a href="#!"><FaInstagram /></a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/orders">My Orders</Link></li>
            <li><Link to="/profile">Profile</Link></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Categories</h4>
          <ul>
            <li><Link to="/menu?category=Burger">Burgers</Link></li>
            <li><Link to="/menu?category=Pizza">Pizza</Link></li>
            <li><Link to="/menu?category=Sushi">Sushi</Link></li>
            <li><Link to="/menu?category=Dessert">Desserts</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>
          <div className="contact-item">
            <FaPhone />
            <span>+1 (555) 123-4567</span>
          </div>
          <div className="contact-item">
            <FaEnvelope />
            <span>support@foodrush.com</span>
          </div>
          <div className="contact-item">
            <FaMapMarkerAlt />
            <span>123 Food Street, NY 10001</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} FoodRush. All rights reserved. Made with ❤️</p>
      </div>
    </footer>
  );
};

export default Footer;
