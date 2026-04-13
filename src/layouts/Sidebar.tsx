import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Building2, Layers, DoorOpen, Droplet, AlertTriangle, FileText, Lightbulb, UserCog, Settings, LogOut, X, Info, Wrench, Settings2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';

const menuItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Hardware Upgrade', path: '/hardware-upgrade', icon: Wrench },
  { name: 'Pressure Valve Tuning', path: '/pressure-valves', icon: Settings2 },
  { name: 'Blocks Monitoring', path: '/blocks', icon: Building2 },
  { name: 'Floor Monitoring', path: '/floors', icon: Layers },
  { name: 'Room Monitoring', path: '/rooms', icon: DoorOpen },
  { name: 'Water Analytics', path: '/analytics', icon: Droplet },
  { name: 'Alerts', path: '/alerts', icon: AlertTriangle },
  { name: 'Reports', path: '/reports', icon: FileText },
  { name: 'Redesign Suggestions', path: '/suggestions', icon: Lightbulb },
  { name: 'Admin Panel', path: '/admin', icon: UserCog },
  { name: 'Settings', path: '/settings', icon: Settings },
  { name: 'About Platform', path: '/about', icon: Info },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser: user, userData } = useAuth();
  
  // Conditionally render options based on role
  const filteredNavItems = menuItems.filter(item => {
    if (item.name === 'Reports' || item.name === 'Admin Panel' || item.name === 'Settings') {
      return userData?.role === 'admin';
    }
    return true;
  });

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  const handleNavClick = () => {
    // Auto-close sidebar on mobile after navigation
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile overlay backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-slate-900 text-slate-300 flex-shrink-0 min-h-screen flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center">
            <Droplet className="text-blue-500 mr-2" size={24} />
            <h1 className="font-bold text-white text-lg tracking-tight">Smart Hostel</h1>
          </div>
          <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-white transition-colors p-1">
            <X size={20} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-3" role="navigation" aria-label="Main navigation">
            {filteredNavItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={handleNavClick}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-sm' 
                      : 'hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className={`mr-3 h-5 w-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>
        
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center mb-4">
            <div className="h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold uppercase">
              {user?.email?.charAt(0) || 'U'}
            </div>
            <div className="ml-3 overflow-hidden">
              <p className="text-sm font-medium text-white truncate capitalize">{userData?.role || 'Viewer'} Account</p>
              <p className="text-xs text-slate-400 truncate">{user?.email}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center px-3 py-2 rounded-md text-sm font-medium transition-colors bg-slate-800 text-slate-300 hover:bg-red-500/10 hover:text-red-400 border border-slate-700 hover:border-red-500/30"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
};
