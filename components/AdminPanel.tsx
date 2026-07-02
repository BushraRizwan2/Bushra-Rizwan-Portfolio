import React, { useState } from 'react';
import { useAdmin } from '../AdminContext';
import { useTheme } from '../ThemeContext';

const AdminPanel: React.FC = () => {
  const { isLoggedIn, login, logout, siteData, updateValue, resetData } = useAdmin();
  const { theme } = useTheme();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isPanelVisible, setIsPanelVisible] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      setError('');
    } else {
      setError('Incorrect password.');
    }
  };

  const handleColorChange = (colorType: 'background' | 'primaryFrom' | 'primaryTo', value: string) => {
    updateValue(`theme.${theme}.${colorType}`, value.split(',').map(s => s.trim()).join(' '));
  };
  
  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all content and styles to their default state? This cannot be undone.')) {
        resetData();
        logout();
        setIsPanelVisible(false);
    }
  }

  if (!isPanelVisible) {
    return (
      <button 
        onClick={() => setIsPanelVisible(true)} 
        className="fixed bottom-4 right-4 z-[100] bg-slate-800 text-white px-3 py-2 rounded-lg shadow-lg text-sm"
        aria-label="Open Admin Panel"
      >
        Admin
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center" onClick={() => setIsPanelVisible(false)}>
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl p-8 w-full max-w-md" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{isLoggedIn ? 'Admin Controls' : 'Admin Login'}</h2>
            <button onClick={() => setIsPanelVisible(false)} className="text-slate-500 dark:text-slate-400">&times;</button>
        </div>

        {!isLoggedIn ? (
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block text-slate-700 dark:text-slate-300 mb-2" htmlFor="password">Password</label>
              <div className="relative">
                <input
                  id="password"
                  type={isPasswordVisible ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-cyan-500 focus:border-cyan-500"
                  required
                />
                <button type="button" onClick={() => setIsPasswordVisible(!isPasswordVisible)} className="absolute inset-y-0 right-0 px-3 flex items-center text-slate-500 dark:text-slate-400">
                  {isPasswordVisible ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
            <button type="submit" className="w-full btn-primary text-white font-bold py-2 px-4 rounded-lg">
              Login
            </button>
          </form>
        ) : (
          <div className="space-y-6">
            <div>
                <h3 className="font-semibold text-lg mb-2 text-slate-700 dark:text-slate-200">Theme Colors ({theme})</h3>
                <div className="space-y-3">
                    <ColorInput label="Background (RGB)" value={siteData.theme[theme].background} onChange={val => handleColorChange('background', val)} />
                    <ColorInput label="Primary Gradient From (RGB)" value={siteData.theme[theme].primaryFrom} onChange={val => handleColorChange('primaryFrom', val)} />
                    <ColorInput label="Primary Gradient To (RGB)" value={siteData.theme[theme].primaryTo} onChange={val => handleColorChange('primaryTo', val)} />
                </div>
            </div>
            <div className="border-t border-slate-200 dark:border-slate-700 pt-6 space-y-4">
                 <button onClick={handleReset} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    Reset to Defaults
                </button>
                <button onClick={logout} className="w-full bg-slate-600 hover:bg-slate-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    Logout
                </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const ColorInput = ({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) => (
    <div>
        <label className="block text-sm text-slate-600 dark:text-slate-400 mb-1">{label}</label>
        <input 
            type="text" 
            value={value.split(' ').join(', ')}
            onChange={e => onChange(e.target.value)}
            className="w-full px-3 py-1 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md text-sm"
            placeholder="e.g. 255, 255, 255"
        />
    </div>
);


export default AdminPanel;