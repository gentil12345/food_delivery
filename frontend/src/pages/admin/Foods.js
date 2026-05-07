import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaPlus, FaEdit, FaTrash, FaSearch } from 'react-icons/fa';
import Swal from 'sweetalert2';
import './AdminFoods.css';

const categories = ['Burger', 'Pizza', 'Sushi', 'Pasta', 'Salad', 'Dessert', 'Chicken', 'Drinks', 'Seafood', 'Vegetarian'];

const emptyForm = { name: '', description: '', price: '', category: 'Burger', preparationTime: 30, isAvailable: true, image: null };

const Foods = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editFood, setEditFood] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchFoods(); }, []);

  const fetchFoods = async () => {
    try {
      const { data } = await axios.get('/api/foods');
      setFoods(data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const openAdd = () => { setEditFood(null); setForm(emptyForm); setShowModal(true); };
  const openEdit = (food) => {
    setEditFood(food);
    setForm({ name: food.name, description: food.description, price: food.price, category: food.category, preparationTime: food.preparationTime, isAvailable: food.isAvailable, image: null });
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'file') setForm({ ...form, image: files[0] });
    else if (type === 'checkbox') setForm({ ...form, [name]: checked });
    else setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (v !== null && v !== undefined) fd.append(k, v); });

      if (editFood) {
        await axios.put(`/api/foods/${editFood._id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        Swal.fire({ icon: 'success', title: 'Food Updated!', timer: 1500, showConfirmButton: false });
      } else {
        await axios.post('/api/foods', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        Swal.fire({ icon: 'success', title: 'Food Added!', timer: 1500, showConfirmButton: false });
      }
      setShowModal(false);
      fetchFoods();
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Error', text: err.response?.data?.message || 'Something went wrong' });
    } finally { setSaving(false); }
  };

  const handleDelete = (food) => {
    Swal.fire({
      title: `Delete "${food.name}"?`,
      text: 'This action cannot be undone!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d63031',
      confirmButtonText: 'Delete',
    }).then(async (result) => {
      if (result.isConfirmed) {
        await axios.delete(`/api/foods/${food._id}`);
        fetchFoods();
        Swal.fire({ icon: 'success', title: 'Deleted!', timer: 1200, showConfirmButton: false });
      }
    });
  };

  const filtered = foods.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div>
          <h1>🍽️ Manage Foods</h1>
          <p>{foods.length} items in menu</p>
        </div>
        <button className="add-btn" onClick={openAdd}><FaPlus /> Add Food</button>
      </div>

      <div className="admin-search">
        <FaSearch />
        <input type="text" placeholder="Search foods..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {loading ? (
        <div className="loading-container"><div className="spinner"></div></div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Rating</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((food) => {
                const img = food.image?.startsWith('http') ? food.image : food.image ? `http://localhost:5000${food.image}` : '';
                return (
                  <tr key={food._id}>
                    <td>
                      {img && <img src={img} alt={food.name} className="food-thumb" />}
                    </td>
                    <td><strong>{food.name}</strong></td>
                    <td><span className="cat-pill">{food.category}</span></td>
                    <td><strong>${food.price.toFixed(2)}</strong></td>
                    <td>⭐ {food.rating.toFixed(1)}</td>
                    <td>
                      <span className={`avail-badge ${food.isAvailable ? 'yes' : 'no'}`}>
                        {food.isAvailable ? 'Available' : 'Unavailable'}
                      </span>
                    </td>
                    <td>
                      <div className="action-btns">
                        <button className="edit-btn" onClick={() => openEdit(food)}><FaEdit /></button>
                        <button className="del-btn" onClick={() => handleDelete(food)}><FaTrash /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>{editFood ? 'Edit Food' : 'Add New Food'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="modal-grid">
                <div className="mf-group">
                  <label>Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} required />
                </div>
                <div className="mf-group">
                  <label>Category *</label>
                  <select name="category" value={form.category} onChange={handleChange}>
                    {categories.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="mf-group">
                  <label>Price ($) *</label>
                  <input type="number" name="price" value={form.price} onChange={handleChange} min="0" step="0.01" required />
                </div>
                <div className="mf-group">
                  <label>Prep Time (min)</label>
                  <input type="number" name="preparationTime" value={form.preparationTime} onChange={handleChange} min="1" />
                </div>
                <div className="mf-group full">
                  <label>Description *</label>
                  <textarea name="description" value={form.description} onChange={handleChange} rows={3} required />
                </div>
                <div className="mf-group">
                  <label>Image</label>
                  <input type="file" name="image" accept="image/*" onChange={handleChange} />
                </div>
                <div className="mf-group checkbox-group">
                  <label>
                    <input type="checkbox" name="isAvailable" checked={form.isAvailable} onChange={handleChange} />
                    Available
                  </label>
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-modal-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="save-modal-btn" disabled={saving}>
                  {saving ? 'Saving...' : editFood ? 'Update Food' : 'Add Food'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Foods;
