import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import AddCustomItem from './components/AddCustomItem';
import ToBuyList from './components/ToBuyList';
import { getToBuyList } from './services/api';
import './App.css';

function App() {
  const [toBuyCount, setToBuyCount] = useState(0);

  const refreshCount = useCallback(() => {
    getToBuyList()
      .then((res) => setToBuyCount(res.data.length))
      .catch(() => {});
  }, []);

  useEffect(() => {
    refreshCount();
    const interval = setInterval(refreshCount, 5000);
    return () => clearInterval(interval);
  }, [refreshCount]);

  return (
    <Router>
      <div className="app">
        <Navbar toBuyCount={toBuyCount} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home onListUpdate={refreshCount} />} />
            <Route path="/search" element={<Home onListUpdate={refreshCount} />} />
            <Route path="/add-item" element={<AddCustomItem />} />
            <Route path="/tobuy" element={<ToBuyList onListUpdate={refreshCount} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
