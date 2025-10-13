import React from 'react';
import { Users, Building2, DollarSign, Calendar, Check, Clock, X, TrendingUp, Filter } from 'lucide-react';
import { useEmployee } from '../contexts/EmployeeContext';
import LeaveAnalytics from '../components/LeaveAnalytics';

const Dashboard = () => {
  const { employees, departments, leaves } = useEmployee();

  const totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);
  const monthlyPay = totalSalary;

  const leaveStats = {
    applied: leaves.length,
    approved: leaves.filter(l => l.status === 'approved').length,
    pending: leaves.filter(l => l.status === 'pending').length,
    rejected: leaves.filter(l => l.status === 'rejected').length
  };

  const statsCards = [
    {
      title: 'Total Employees',
      value: employees.length,
      icon: Users,
      color: 'blue',
      change: '+2.5%'
    },
    {
      title: 'Total Departments',
      value: departments.length,
      icon: Building2,
      color: 'green',
      change: '+1.2%'
    },
    {
      title: 'Monthly Pay',
      value: `$${monthlyPay.toLocaleString()}`,
      icon: DollarSign,
      color: 'purple',
      change: '+3.1%'
    }
  ];

  const leaveCards = [
    { title: 'Leave Applied', value: leaveStats.applied, icon: Calendar, color: 'blue' },
    { title: 'Approved', value: leaveStats.approved, icon: Check, color: 'green' },
    { title: 'Pending', value: leaveStats.pending, icon: Clock, color: 'yellow' },
    { title: 'Rejected', value: leaveStats.rejected, icon: X, color: 'red' }
  ];

  const recentEmployees = employees.slice(-3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-300">Welcome back! Here's what's happening at your company.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statsCards.map((card) => (
          <div key={card.title} className="bg-slate-800/90 backdrop-blur-sm rounded-lg shadow-lg border border-slate-700/50 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-300">{card.title}</p>
                <p className="text-2xl font-bold text-white mt-2">{card.value}</p>
                <div className="flex items-center mt-2">
                  <span className="text-sm font-medium text-emerald-600">{card.change}</span>
                  <span className="text-sm text-gray-400 ml-2">from last month</span>
                </div>
              </div>
              <div className={`p-3 rounded-lg ${
                card.color === 'blue' ? 'bg-emerald-900/50' :
                card.color === 'green' ? 'bg-teal-900/50' :
                card.color === 'purple' ? 'bg-emerald-900/50' :
                'bg-emerald-900/50'
              }`}>
                <card.icon className={`h-6 w-6 ${
                  card.color === 'blue' ? 'text-emerald-400' :
                  card.color === 'green' ? 'text-teal-400' :
                  card.color === 'purple' ? 'text-emerald-400' :
                  'text-emerald-400'
                }`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leave Details */}
        <div className="bg-slate-800/90 backdrop-blur-sm rounded-lg shadow-lg border border-slate-700/50 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">Leave Details</h2>
            <Calendar className="h-5 w-5 text-gray-300" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {leaveCards.map((card) => (
              <div key={card.title} className="flex items-center space-x-3 p-3 rounded-lg bg-slate-700/50">
                <div className={`p-2 rounded-lg ${
                  card.color === 'blue' ? 'bg-emerald-900/50' :
                  card.color === 'green' ? 'bg-teal-900/50' :
                  card.color === 'yellow' ? 'bg-yellow-900/50' :
                  card.color === 'red' ? 'bg-red-900/50' :
                  'bg-emerald-900/50'
                }`}>
                  <card.icon className={`h-4 w-4 ${
                    card.color === 'blue' ? 'text-emerald-400' :
                    card.color === 'green' ? 'text-teal-400' :
                    card.color === 'yellow' ? 'text-yellow-400' :
                    card.color === 'red' ? 'text-red-400' :
                    'text-emerald-400'
                  }`} />
                </div>
                <div>
                  <p className="text-sm text-gray-300">{card.title}</p>
                  <p className="text-xl font-bold text-white">{card.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Employees */}
        <div className="bg-slate-800/90 backdrop-blur-sm rounded-lg shadow-lg border border-slate-700/50 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">Recent Employees</h2>
            <Users className="h-5 w-5 text-gray-300" />
          </div>
          <div className="space-y-4">
            {recentEmployees.map((employee) => (
              <div key={employee.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-700/50 transition-colors">
                <div className="w-10 h-10 bg-emerald-900/50 rounded-full flex items-center justify-center">
                  <span className="text-emerald-400 font-medium text-sm">
                    {employee.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{employee.name}</p>
                  <p className="text-sm text-gray-300">{employee.position}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-white">{employee.department}</p>
                  <p className="text-xs text-emerald-400">Joined {new Date(employee.joinDate).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Leave Analytics Section */}
      <div className="bg-slate-800/90 backdrop-blur-sm rounded-lg shadow-lg border border-slate-700/50 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <TrendingUp className="h-6 w-6 text-emerald-400 mr-3" />
            <div>
              <h2 className="text-lg font-semibold text-white">Leave Analytics</h2>
              <p className="text-sm text-gray-300">Track individual employee leave patterns</p>
            </div>
          </div>
          <Filter className="h-5 w-5 text-gray-300" />
        </div>
        <LeaveAnalytics />
      </div>

      {/* Department Overview */}
      <div className="bg-slate-800/90 backdrop-blur-sm rounded-lg shadow-lg border border-slate-700/50 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-white">Department Overview</h2>
          <Building2 className="h-5 w-5 text-gray-300" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {departments.map((dept) => (
            <div key={dept.id} className="p-4 border border-slate-600 rounded-lg bg-slate-700/30">
              <h3 className="font-medium text-white">{dept.name}</h3>
              <p className="text-sm text-gray-300 mt-1">{dept.description}</p>
              <div className="mt-3 flex items-center justify-between text-sm">
                <span className="text-gray-300">Manager: {dept.manager}</span>
                <span className="font-medium text-emerald-400">{dept.employeeCount} employees</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;