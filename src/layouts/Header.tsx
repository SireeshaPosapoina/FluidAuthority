import { Bell, Search, Sun, Moon, Menu, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  onToggleSidebar: () => void;
}

export const Header = ({ onToggleSidebar }: HeaderProps) => {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
  const [searchQuery, setSearchQuery] = useState('');
  const { userData } = useAuth();
  const navigate = useNavigate();
  
  const isAdmin = userData?.role === 'admin';

  const toggleDarkMode = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      if (q.includes('block')) navigate('/blocks');
      else if (q.includes('floor')) navigate('/floors');
      else if (q.includes('room')) navigate('/rooms');
      else if (q.includes('alert') || q.includes('leak')) navigate('/alerts');
      else if (q.includes('report') || q.includes('ticket')) navigate('/reports');
      else if (q.includes('analytic') || q.includes('usage') || q.includes('water')) navigate('/analytics');
      else if (q.includes('suggest') || q.includes('redesign') || q.includes('pipe')) navigate('/suggestions');
      else if (q.includes('admin') || q.includes('override')) navigate('/admin');
      else if (q.includes('setting') || q.includes('pref')) navigate('/settings');
      else navigate('/dashboard');
      setSearchQuery('');
    }
  };

  return (
    <header className={`h-16 ${isAdmin ? 'bg-slate-900 border-red-500/30' : 'bg-white dark:bg-slate-900 border-border dark:border-slate-800'} border-b flex items-center justify-between px-6 shrink-0 z-10 sticky top-0 transition-colors`} role="banner">
      <div className="flex items-center flex-1">
        <button 
          onClick={onToggleSidebar} 
          className="mr-4 lg:hidden text-secondary hover:text-foreground dark:text-slate-400 dark:hover:text-white p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Toggle navigation menu"
        >
          <Menu size={24} />
        </button>
        
        <div className="relative w-full max-w-md hidden sm:block">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 ${isAdmin ? 'text-slate-400' : 'text-secondary'}`} size={18} />
          <input 
            type="text" 
            placeholder="Search blocks, floors, rooms... (press Enter)" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearch}
            className={`w-full pl-10 pr-4 py-2 ${isAdmin ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-400' : 'bg-slate-50 dark:bg-slate-800 border-border dark:border-slate-700 text-slate-900 dark:text-white'} border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow`}
          />
        </div>
      </div>

      {isAdmin && (
        <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center px-4 py-1.5 bg-red-500/10 border border-red-500/30 rounded-full shadow-[0_0_15px_rgba(239,68,68,0.2)] animate-pulse">
          <ShieldAlert size={16} className="text-red-500 mr-2" />
          <span className="text-xs font-bold text-red-500 tracking-widest uppercase">System Admin Mode</span>
        </div>
      )}

      <div className="flex items-center space-x-2 sm:space-x-4">
        <button 
          onClick={toggleDarkMode} 
          className={`p-2 ${isAdmin ? 'text-slate-300 hover:text-white hover:bg-slate-800' : 'text-secondary hover:text-foreground hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800'} rounded-full transition-colors`}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        <div className="relative">
          <button 
            onClick={() => navigate('/alerts')}
            className={`p-2 ${isAdmin ? 'text-slate-300 hover:text-white hover:bg-slate-800' : 'text-secondary hover:text-foreground hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800'} rounded-full transition-colors`}
            aria-label="View system alerts"
          >
            <Bell size={20} />
          </button>
          <span className="absolute top-1 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
        </div>
        
        <div className={`h-8 w-8 rounded-full ${isAdmin ? 'bg-red-500/20 border-red-500/50 text-red-500' : 'bg-primary/10 border-primary/20 text-primary'} border flex items-center justify-center font-semibold overflow-hidden shadow-sm`}>
          <img src={isAdmin ? "https://api.dicebear.com/7.x/notionists/svg?seed=Admin" : "https://api.dicebear.com/7.x/notionists/svg?seed=User"} alt="Profile" className="w-full h-full object-cover" />
        </div>
      </div>
    </header>
  );
};
