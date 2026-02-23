import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getItems, searchItems, addToBuy } from '../services/api';
import SearchBar from './SearchBar';

const CATEGORIES = [
  'All', 'Fruits', 'Vegetables', 'Dairy', 'Grains & Pulses',
  'Proteins', 'Spices', 'Oils & Condiments', 'Snacks & Beverages'
];

function Home({ onListUpdate }) {
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [addedItems, setAddedItems] = useState({});
  const [error, setError] = useState({});
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q');

  useEffect(() => {
    setLoading(true);
    setError({});

    const request = searchQuery
      ? searchItems(searchQuery)
      : getItems(activeCategory === 'All' ? null : activeCategory);

    request
      .then((res) => setItems(res.data))
      .catch((err) => console.error('Failed to load items:', err))
      .finally(() => setLoading(false));
  }, [activeCategory, searchQuery]);

  const handleAdd = async (itemId) => {
    try {
      await addToBuy(itemId);
      setAddedItems((prev) => ({ ...prev, [itemId]: true }));
      setError((prev) => ({ ...prev, [itemId]: null }));
      if (onListUpdate) onListUpdate();
      setTimeout(() => setAddedItems((prev) => ({ ...prev, [itemId]: false })), 1500);
    } catch (err) {
      if (err.response?.status === 409) {
        setError((prev) => ({ ...prev, [itemId]: 'Already in list' }));
        setTimeout(() => setError((prev) => ({ ...prev, [itemId]: null })), 2000);
      } else {
        console.error('Failed to add item:', err);
      }
    }
  };

  return (
    <div className="home-page">
      <SearchBar />

      {searchQuery ? (
        <h2>Results for "{searchQuery}"</h2>
      ) : (
        <>
          <h2>Browse Groceries</h2>
          <div className="category-tabs">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </>
      )}

      {loading ? (
        <div className="loading">Loading items...</div>
      ) : items.length === 0 ? (
        <p className="empty-message">No items found.</p>
      ) : (
        <div className="item-grid">
          {items.map((item) => (
            <div key={item.id} className="item-card">
              <div className="item-info">
                <h3>{item.name}</h3>
                <span className="item-category-tag">{item.category}</span>
                {item.description && (
                  <span className="item-description">{item.description}</span>
                )}
              </div>
              <div className="item-actions">
                {error[item.id] && (
                  <span className="item-error">{error[item.id]}</span>
                )}
                <button
                  className={`add-btn ${addedItems[item.id] ? 'added' : ''}`}
                  onClick={() => handleAdd(item.id)}
                  disabled={addedItems[item.id]}
                >
                  {addedItems[item.id] ? 'Added!' : '+ Add to List'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
