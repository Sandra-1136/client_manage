import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Building2,
  Calendar,
  DollarSign,
  Clock,
  MapPin,
  Settings,
  LogOut
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Sidebar = () => {
  const { logout, user } = useAuth();

  const adminNavItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/employees', icon: Users, label: 'Employees' },
    { path: '/departments', icon: Building2, label: 'Departments' },
    { path: '/attendance', icon: Clock, label: 'Attendance' },
    { path: '/location-attendance', icon: MapPin, label: 'Location Tracking' },
    { path: '/leave', icon: Calendar, label: 'Leave' },
    { path: '/salary', icon: DollarSign, label: 'Salary' },
    { path: '/settings', icon: Settings, label: 'Settings' }
  ];

  const employeeNavItems = [
    { path: '/employee-dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/leave', icon: Calendar, label: 'My Leave' },
    { path: '/salary', icon: DollarSign, label: 'My Salary' },
    { path: '/settings', icon: Settings, label: 'Settings' }
  ];

  const navItems = user?.role === 'admin' ? adminNavItems : employeeNavItems;
  const sidebarWidth = user?.role === 'employee' ? 'w-56' : 'w-64';

  return (
    <div className={`fixed left-0 top-0 h-full ${sidebarWidth} bg-slate-800/95 backdrop-blur-md border-r border-slate-700/50 shadow-xl`}>
      <div className="flex items-center px-6 py-4 border-b border-slate-700">
        <Building2 className="h-8 w-8 text-emerald-400" />
        <span className="ml-2 text-xl font-bold text-white">HRFlow</span>
      </div>
      
      <nav className="mt-6 px-3">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-3 py-3 mb-1 text-sm font-medium rounded-lg transition-colors ${
                isActive
                  ? 'bg-gradient-to-r from-emerald-900/50 to-teal-900/50 text-emerald-300 border-r-2 border-emerald-400 shadow-sm'
                  : 'text-gray-300 hover:bg-gradient-to-r hover:from-slate-700/50 hover:to-emerald-900/30 hover:text-white'
              }`
            }
          >
            <item.icon className="h-5 w-5 mr-3" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      
      <div className="absolute bottom-6 left-3 right-3">
        <button
          onClick={logout}
          className="flex items-center w-full px-3 py-3 text-sm font-medium text-red-400 hover:bg-gradient-to-r hover:from-red-900/30 hover:to-pink-900/30 rounded-lg transition-colors"
        >
          <LogOut className="h-5 w-5 mr-3" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;