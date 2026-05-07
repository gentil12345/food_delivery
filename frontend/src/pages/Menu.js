import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { FaSearch, FaFilter, FaSortAmountDown } from 'react-icons/fa';
import FoodCard from '../components/FoodCard';
import './Menu.css';

const categories = ['All', 'Burger', 'Pizza', 'Sushi', 'Pasta', 'Salad', 'Dessert', 'Chicken', 'Drinks', 'Seafood', 'Vegetarian'];

const Menu = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';

  useEffect(() => {
    fetchFoods();
  }, [activeCategory, sort]);

  const fetchFoods = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (activeCategory !== 'All') params.append('category', activeCategory);
      if (search) params.append('search', search);
      if (sort) params.append('sort', sort);
      const { data } = await axios.get(`/api/foods?${params}`);
      setFoods(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchFoods();
  };

  const handleCategoryChange = (cat) => {
    if (cat === 'All') setSearchParams({});
    else setSearchParams({ category: cat });
  };

  return (
    <div className="menu-page">
      <div className="menu-hero">
        <h1>Our Menu 🍽️</h1>
        <p>Explore our wide variety of delicious dishes</p>
      </div>

      <div className="container">
        {/* Search & Filter Bar */}
        <div className="menu-controls">
          <form className="search-bar" onSubmit={handleSearch}>
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search for food..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>

          <div className="sort-select">
            <FaSortAmountDown />
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="">Sort By</option>
              <option value="rating">Top Rated</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Categories */}
        <div className="category-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`cat-tab ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="menu-results">
          <p className="results-count">
            {loading ? 'Loading...' : `${foods.length} items found`}
          </p>

          {loading ? (
            <div className="loading-container"><div className="spinner"></div></div>
          ) : foods.length === 0 ? (
            <div className="empty-state">
              <span>🍽️</span>
              <h3>No items found</h3>
              <p>Try a different category or search term</p>
            </div>
          ) : (
            <div className="menu-grid">
              {foods.map((food) => (
                <FoodCard key={food._id} food={food} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;
