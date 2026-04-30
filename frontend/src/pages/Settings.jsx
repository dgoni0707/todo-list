import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Bell, Moon, Sun, Save } from 'lucide-react';

const Settings = () => {
  const [settings, setSettings] = useState({ theme: 'dark', notifications: true });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      const res = await axios.get('/settings');
      setSettings(res.data);
      setLoading(false);
    };
    fetchSettings();
  }, []);

  const saveSettings = async () => {
    await axios.put('/settings', settings);
    alert('Settings saved!');
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass-card"
      >
        <h2 className="text-3xl mb-8 flex items-center gap-3">
          <SettingsIcon size={32}/> Account Settings
        </h2>
        
        <div className="space-y-8">
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-indigo-500/20 rounded-full flex items-center justify-center text-indigo-400">
                {settings.theme === 'dark' ? <Moon size={20}/> : <Sun size={20}/>}
              </div>
              <div>
                <p className="font-bold">Dark Mode</p>
                <p className="text-sm text-slate-400">Enable dark theme for the interface</p>
              </div>
            </div>
            <button 
              onClick={() => setSettings({...settings, theme: settings.theme === 'dark' ? 'light' : 'dark'})}
              className={`w-12 h-6 rounded-full transition-colors relative border-none cursor-pointer ${settings.theme === 'dark' ? 'bg-indigo-600' : 'bg-slate-600'}`}
            >
              <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${settings.theme === 'dark' ? 'right-1' : 'left-1'}`}/>
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-indigo-500/20 rounded-full flex items-center justify-center text-indigo-400">
                <Bell size={20}/>
              </div>
              <div>
                <p className="font-bold">Notifications</p>
                <p className="text-sm text-slate-400">Receive alerts about your account</p>
              </div>
            </div>
            <button 
              onClick={() => setSettings({...settings, notifications: !settings.notifications})}
              className={`w-12 h-6 rounded-full transition-colors relative border-none cursor-pointer ${settings.notifications ? 'bg-indigo-600' : 'bg-slate-600'}`}
            >
              <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${settings.notifications ? 'right-1' : 'left-1'}`}/>
            </button>
          </div>

          <button onClick={saveSettings} className="btn-primary w-full py-4 mt-4">
            <Save size={20}/> Save Changes
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Settings;
