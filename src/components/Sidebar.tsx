import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building, 
  FolderOpen, 
  Users, 
  Wallet, 
  BarChart3, 
  Settings,
  Shield
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  
  const getNavItems = () => {
    if (user?.role === 'super_admin') {
      return [
        { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
        { icon: Building, label: 'Organizations', href: '/organizations' },
        { icon: Shield, label: 'KYC Reviews', href: '/kyc-reviews' },
        { icon: BarChart3, label: 'Analytics', href: '/analytics' },
        { icon: Settings, label: 'Settings', href: '/settings' },
      ];
    }

    if (user?.role === 'org_admin') {
      return [
        { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
        { icon: FolderOpen, label: 'Projects', href: '/projects' },
        { icon: Users, label: 'Applications', href: '/applications' },
        { icon: Wallet, label: 'Wallet', href: '/wallet' },
        { icon: BarChart3, label: 'Reports', href: '/reports' },
        { icon: Settings, label: 'Settings', href: '/settings' },
      ];
    }

    return [
      { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
      { icon: FolderOpen, label: 'Available Projects', href: '/available-projects' },
      { icon: Users, label: 'My Applications', href: '/my-applications' },
      { icon: Settings, label: 'Profile', href: '/profile' },
    ];
  };

  const navItems = getNavItems();

  return (
    <aside className="w-64 bg-slate-800/50 backdrop-blur-md border-r border-slate-700/50">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="h-10 w-10 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">D</span>
          </div>
          <span className="text-white font-bold text-xl">Disbursify</span>
        </div>
        
        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                location.pathname === item.href
                  ? 'bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;