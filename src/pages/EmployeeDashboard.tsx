import React from 'react';
import { User, Calendar, DollarSign, Clock, Check, X, Building2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useEmployee } from '../contexts/EmployeeContext';

export default function EmployeeDashboard() {
  const { user } = useAuth();
  const { employees, leaves, departments } = useEmployee();

  // Get current employee data
  const currentEmployee = employees.find(emp => emp.id === user?.id);
  const employeeLeaves = leaves.filter(leave => leave.employeeId === user?.id);
  const employeeDepartment = departments.find(dept => dept.name === currentEmployee?.department);

  if (!currentEmployee) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <p className="text-gray-500">Employee data not found</p>
        </div>
      </div>
    );
  }

  const leaveStats = {
    total: employeeLeaves.length,
    approved: employeeLeaves.filter(l => l.status === 'approved').length,
    pending: employeeLeaves.filter(l => l.status === 'pending').length,
    rejected: employeeLeaves.filter(l => l.status === 'rejected').length
  };

  const upcomingLeaves = employeeLeaves
    .filter(leave => new Date(leave.startDate) > new Date() && leave.status === 'approved')
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
    .slice(0, 3);

  const recentLeaves = employeeLeaves
    .sort((a, b) => new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime())
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {currentEmployee.name}!</h1>
        <p className="text-gray-600">Here's your personal dashboard overview</p>
      </div>

      {/* Employee Info Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-6">
          {currentEmployee.profilePicture ? (
            <img
              src={currentEmployee.profilePicture}
              alt={currentEmployee.name}
              className="w-20 h-20 rounded-full object-cover border-4 border-blue-100"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling.style.display = 'flex';
              }}
            />
          ) : null}
          <div className={`w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center ${currentEmployee.profilePicture ? 'hidden' : ''}`}>
            <span className="text-blue-600 font-bold text-2xl">
              {currentEmployee.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-900">{currentEmployee.name}</h2>
            <p className="text-gray-600 mb-2">{currentEmployee.position}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center">
                <Building2 className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-gray-600">Department:</span>
                <span className="ml-2 font-medium text-gray-900">{currentEmployee.department}</span>
              </div>
              <div className="flex items-center">
                <User className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-gray-600">Employee ID:</span>
                <span className="ml-2 font-medium text-gray-900">#{currentEmployee.id}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                <span className="text-gray-600">Joined:</span>
                <span className="ml-2 font-medium text-gray-900">
                  {new Date(currentEmployee.joinDate).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Monthly Salary</p>
              <p className="text-2xl font-bold text-gray-900">${currentEmployee.salary.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Calendar className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Leaves</p>
              <p className="text-2xl font-bold text-gray-900">{leaveStats.total}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending Leaves</p>
              <p className="text-2xl font-bold text-gray-900">{leaveStats.pending}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <Check className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Approved Leaves</p>
              <p className="text-2xl font-bold text-gray-900">{leaveStats.approved}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leave Summary */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Leave Summary</h2>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-3 p-3 rounded-lg bg-blue-50">
              <div className="p-2 rounded-lg bg-blue-100">
                <Calendar className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Applied</p>
                <p className="text-xl font-bold text-gray-900">{leaveStats.total}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 rounded-lg bg-green-50">
              <div className="p-2 rounded-lg bg-green-100">
                <Check className="h-4 w-4 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Approved</p>
                <p className="text-xl font-bold text-gray-900">{leaveStats.approved}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 rounded-lg bg-yellow-50">
              <div className="p-2 rounded-lg bg-yellow-100">
                <Clock className="h-4 w-4 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-xl font-bold text-gray-900">{leaveStats.pending}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 rounded-lg bg-red-50">
              <div className="p-2 rounded-lg bg-red-100">
                <X className="h-4 w-4 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Rejected</p>
                <p className="text-xl font-bold text-gray-900">{leaveStats.rejected}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Department Info */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Department Info</h2>
            <Building2 className="h-5 w-5 text-gray-400" />
          </div>
          {employeeDepartment && (
            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-gray-900 text-lg">{employeeDepartment.name}</h3>
                <p className="text-gray-600 text-sm mt-1">{employeeDepartment.description}</p>
              </div>
              <div className="grid grid-cols-1 gap-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Department Manager</span>
                  <span className="font-medium text-gray-900">{employeeDepartment.manager}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Total Employees</span>
                  <span className="font-medium text-blue-600">{employeeDepartment.employeeCount}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recent Leave Requests */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Recent Leave Requests</h2>
          <Calendar className="h-5 w-5 text-gray-400" />
        </div>
        {recentLeaves.length > 0 ? (
          <div className="space-y-4">
            {recentLeaves.map((leave) => (
              <div key={leave.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800 capitalize">
                      {leave.type}
                    </span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      leave.status === 'approved' ? 'bg-green-100 text-green-800' :
                      leave.status === 'rejected' ? 'bg-red-100 text-red-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {leave.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-900 mt-1">
                    {new Date(leave.startDate).toLocaleDateString()} - {new Date(leave.endDate).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-500">{leave.reason}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{leave.days} day{leave.days > 1 ? 's' : ''}</p>
                  <p className="text-xs text-gray-500">Applied: {new Date(leave.appliedDate).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No leave requests found</p>
          </div>
        )}
      </div>
    </div>
  );
}