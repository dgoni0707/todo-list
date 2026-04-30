import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Users } from 'lucide-react';

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [newName, setNewName] = useState('');

  const fetchUsers = async () => {
    const res = await axios.get('/users');
    setUsers(res.data);
  };

  const addUser = async (e) => {
    e.preventDefault();
    if (!newName) return;
    await axios.post('/users', { name: newName });
    setNewName('');
    fetchUsers();
  };

  const deleteUser = async (id) => {
    await axios.delete(`/users/${id}`);
    fetchUsers();
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="w-full flex flex-col items-center">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full text-center mb-12"
      >
        <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-400">
          Admin Dashboard
        </h1>
        <p className="text-slate-400 text-lg">Manage your application records and users with ease.</p>
      </motion.div>

      <div className="grid lg:grid-cols-12 gap-8 w-full">
        <div className="lg:col-span-4">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card sticky top-24"
          >
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-500/20 rounded-lg flex items-center justify-center text-indigo-400">
                <Plus size={18}/>
              </div>
              Quick Add
            </h3>
            <form onSubmit={addUser}>
              <div className="relative group">
                <input 
                  className="input-field pr-12" 
                  placeholder="Full Name" 
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                />
              </div>
              <button className="btn-primary w-full group" type="submit">
                <span>Add Record</span>
                <Plus size={18} className="transition-transform group-hover:rotate-90"/>
              </button>
            </form>
          </motion.div>
        </div>

        <div className="lg:col-span-8">
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <Users size={28} className="text-indigo-400"/> 
                Recent Activities
              </h2>
              <span className="bg-white/5 px-3 py-1 rounded-full text-xs font-mono text-slate-400 border border-white/5">
                {users.length} Records
              </span>
            </div>
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {users.map((user) => (
                  <motion.div 
                    key={user.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                    className="user-item group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-indigo-500/10 rounded-full flex items-center justify-center text-indigo-400 font-bold group-hover:bg-indigo-500 group-hover:text-white transition-all">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-semibold text-lg">{user.name}</span>
                    </div>
                    <button 
                      onClick={() => deleteUser(user.id)}
                      className="p-3 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all border-none bg-transparent cursor-pointer opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={20}/>
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
              {users.length === 0 && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="text-center text-slate-500 py-16 flex flex-col items-center gap-4"
                >
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center">
                    <Users size={32} className="opacity-20"/>
                  </div>
                  <p className="text-lg">Database is empty.</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
