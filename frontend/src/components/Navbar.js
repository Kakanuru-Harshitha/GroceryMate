import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar({ toBuyCount }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link';

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="navbar-icon">🛒</span>
        GroceryMate
      </Link>
      <div className="navbar-links">
        <Link to="/" className={isActive('/')}>Home</Link>
        <Link to="/add-item" className={isActive('/add-item')}>Add Item</Link>
        <Link to="/tobuy" className={`${isActive('/tobuy')} tobuy-link`}>
          To-Buy
          {toBuyCount > 0 && <span className="tobuy-badge">{toBuyCount}</span>}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
