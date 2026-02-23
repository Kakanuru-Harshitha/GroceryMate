import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getToBuyList, updateToBuyItem, removeToBuyItem } from '../services/api';

function ToBuyList({ onListUpdate }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savedId, setSavedId] = useState(null);

  const fetchList = () => {
    getToBuyList()
      .then((res) => {
        setItems(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load to-buy list:', err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchList();
    const interval = setInterval(fetchList, 5000);
    return () => clearInterval(interval);
  }, []);

  const showSaved = (id) => {
    setSavedId(id);
    setTimeout(() => setSavedId(null), 1200);
  };

  const handleQuantityChange = async (id, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      await updateToBuyItem(id, { quantity: newQuantity });
      showSaved(id);
      fetchList();
    } catch (err) {
      console.error('Failed to update quantity:', err);
    }
  };

  const handleNotesSave = async (id, notes) => {
    try {
      await updateToBuyItem(id, { notes });
      showSaved(id);
    } catch (err) {
      console.error('Failed to update notes:', err);
    }
  };

  const handleRemove = async (id) => {
    try {
      await removeToBuyItem(id);
      fetchList();
      if (onListUpdate) onListUpdate();
    } catch (err) {
      console.error('Failed to remove item:', err);
    }
  };

  if (loading) return <div className="loading">Loading your list...</div>;

  return (
    <div className="tobuy-page">
      <h2>To-Buy List</h2>
      {items.length === 0 ? (
        <div className="empty-list">
          <p>Your to-buy list is empty.</p>
          <Link to="/" className="shop-link">Browse Groceries</Link>
        </div>
      ) : (
        <>
          <p className="list-summary">
            {items.length} item{items.length !== 1 ? 's' : ''} in your list
          </p>
          <div className="tobuy-list">
            {items.map((item) => (
              <div key={item.id} className="tobuy-item">
                <div className="tobuy-item-info">
                  <span className="tobuy-item-name">{item.name}</span>
                  <span className="tobuy-category-tag">{item.category}</span>
                </div>
                <div className="quantity-controls">
                  <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)}>-</button>
                  <span className="quantity">{item.quantity}</span>
                  <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)}>+</button>
                </div>
                <div className="notes-wrapper">
                  <input
                    type="text"
                    className="notes-input"
                    placeholder="Notes..."
                    defaultValue={item.notes}
                    onBlur={(e) => handleNotesSave(item.id, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.target.blur();
                      }
                    }}
                  />
                </div>
                {savedId === item.id && (
                  <span className="saved-indicator">Saved!</span>
                )}
                <button className="remove-btn" onClick={() => handleRemove(item.id)}>
                  Remove
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default ToBuyList;
