import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Register = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/register', { username, password });
      setMsg('Registration successful! Redirecting...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setMsg(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="flex justify-center items-center py-12">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-card w-full max-w-md relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent"></div>
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-2">Join Us</h2>
          <p className="text-slate-400">Create your administrative account</p>
        </div>

        {msg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`p-4 rounded-xl mb-6 text-sm text-center ${msg.includes('successful') ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20' : 'bg-red-400/10 text-red-400 border border-red-400/20'}`}
          >
            {msg}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-2">
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1 mb-2 block">New Username</label>
            <input 
              className="input-field" 
              placeholder="choose_a_name" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1 mb-2 block">Secure Password</label>
            <input 
              className="input-field" 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button className="btn-primary w-full py-4 text-lg mt-6" type="submit">
            Create Account
          </button>
        </form>
        <p className="mt-8 text-center text-slate-400 text-sm">
          Already a member? <Link to="/login" className="text-indigo-400 font-bold hover:underline underline-offset-4 transition-all">Sign In</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
