import React from 'react';
import { Bell, Search } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useEmployee } from '../contexts/EmployeeContext';

const Header = () => {
  const { user } = useAuth();
  const { employees } = useEmployee();
  
  const currentEmployee = employees.find(emp => emp.id === user?.id);

  return (
    <header className="bg-slate-800/95 backdrop-blur-md border-b border-slate-700/50 px-6 py-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-300 h-4 w-4" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 border border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-slate-700/70 backdrop-blur-sm text-white placeholder-gray-400"
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-slate-700 hover:to-emerald-900/30 rounded-lg transition-colors">
            <Bell className="h-5 w-5" />
          </button>
          
          <div className="flex items-center space-x-3 border-l pl-4">
            {currentEmployee?.profilePicture ? (
              <img
                src={currentEmployee.profilePicture}
                alt={user?.name}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-emerald-400/50"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling.style.display = 'flex';
                }}
              />
            ) : null}
            <div className={`w-8 h-8 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full flex items-center justify-center ring-2 ring-emerald-400/50 ${currentEmployee?.profilePicture ? 'hidden' : ''}`}>
              <span className="text-white text-sm font-medium">
                {user?.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-white">{user?.name}</p>
              <p className="text-xs text-gray-300 capitalize">{user?.role}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;