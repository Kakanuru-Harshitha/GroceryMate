import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addCustomItem } from '../services/api';

const CATEGORIES = [
  'Fruits', 'Vegetables', 'Dairy', 'Grains & Pulses',
  'Proteins', 'Spices', 'Oils & Condiments', 'Snacks & Beverages'
];

function AddCustomItem() {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Fruits');
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setSubmitting(true);
    try {
      await addCustomItem({ name: name.trim(), category, description: description.trim() });
      setIsError(false);
      setMessage(`"${name.trim()}" added to ${category}!`);
      setName('');
      setDescription('');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setIsError(true);
      const errorMsg = err.response?.data?.error || 'Failed to add item. Please try again.';
      setMessage(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="add-item-page">
      <h2>Add Custom Grocery Item</h2>
      <p className="page-subtitle">Add your own item to the grocery list</p>

      {message && <div className={isError ? 'error-message' : 'success-message'}>{message}</div>}

      <form className="add-item-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Item Name *</label>
          <input
            id="name"
            type="text"
            placeholder="e.g., Coconut, Jaggery..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description (optional)</label>
          <textarea
            id="description"
            placeholder="Any additional details..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn" disabled={submitting}>
            {submitting ? 'Adding...' : 'Add Item'}
          </button>
          <button type="button" className="cancel-btn" onClick={() => navigate('/')}>
            Back to Home
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddCustomItem;
