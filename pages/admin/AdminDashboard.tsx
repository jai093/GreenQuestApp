import React from 'react';
import { useData } from '../../contexts/DataContext';

const AdminDashboard: React.FC = () => {
  const { users, taskSubmissions, lessons } = useData();
  return (
    <div className="space-y-12 text-gray-800">
      <section>
        <h1 className="text-4xl font-bold text-forest-green mb-6">Admin Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-lg border">
                <h3 className="font-bold text-lg text-gray-700">Total Users</h3>
                <p className="text-3xl font-bold text-eco-blue">{users.length}</p>
            </div>
             <div className="bg-white p-6 rounded-2xl shadow-lg border">
                <h3 className="font-bold text-lg text-gray-700">Total Tasks Submitted</h3>
                <p className="text-3xl font-bold text-eco-green-light">{taskSubmissions.length}</p>
            </div>
             <div className="bg-white p-6 rounded-2xl shadow-lg border">
                <h3 className="font-bold text-lg text-gray-700">Total Lessons</h3>
                <p className="text-3xl font-bold text-earth-brown">{lessons.length}</p>
            </div>
        </div>
      </section>
      <section>
        <h2 className="text-3xl font-bold text-forest-green mb-6">Manage Users</h2>
        <div className="bg-white p-6 rounded-2xl shadow-lg border overflow-x-auto">
            {/* User management table here */}
            <p className="text-gray-500">User management interface will be here.</p>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;