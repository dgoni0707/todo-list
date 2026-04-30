import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Settings as SettingsIcon, LogOut, User as UserIcon, Plus, Trash2, Home } from 'lucide-react';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SettingsPage from './pages/Settings';

// Set base URL for all axios requests
axios.defaults.baseURL = import.meta.env.VITE_API_URL || '';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [token]);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {token && (
          <nav className="sticky top-0 z-50 w-full bg-slate-900/50 backdrop-blur-md border-b border-white/5">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
              <Link to="/" className="text-2xl font-bold flex items-center gap-3 group">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12">A</div>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">AbyProject</span>
              </Link>
              <div className="flex gap-10 items-center">
                <Link to="/" className="nav-link flex items-center gap-2 text-sm uppercase tracking-wider"><Home size={16}/> Home</Link>
                <Link to="/settings" className="nav-link flex items-center gap-2 text-sm uppercase tracking-wider"><SettingsIcon size={16}/> Settings</Link>
                <button onClick={logout} className="nav-link flex items-center gap-2 border-none bg-transparent cursor-pointer font-bold text-red-400 text-sm uppercase tracking-wider hover:opacity-80">
                  <LogOut size={16}/> Logout
                </button>
              </div>
            </div>
          </nav>
        )}

        <main className="flex-grow flex items-center justify-center p-6">
          <div className="w-full max-w-6xl">
            <Routes>
            <Route path="/login" element={!token ? <Login setToken={setToken} /> : <Navigate to="/" />} />
            <Route path="/register" element={!token ? <Register /> : <Navigate to="/" />} />
            <Route path="/" element={token ? <Dashboard /> : <Navigate to="/login" />} />
            <Route path="/settings" element={token ? <SettingsPage /> : <Navigate to="/login" />} />
          </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
