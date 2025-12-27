import React from 'react'
import { useState, useEffect } from 'react';
import { Users, Plus, Trash2 } from 'lucide-react';
import api from '../api/axios';

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    escalationLevel: 1
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/users');
      setUsers(data.data);
    } catch (error) {
      alert('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/users', formData);
      alert('✅ User created successfully!');
      setFormData({ name: '', email: '', phone: '', escalationLevel: 1 });
      fetchUsers();
    } catch (error) {
      alert('❌ Failed to create user');
    }
  };

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <Users className="text-blue-600" size={28} />
        <h2 className="text-2xl font-bold text-gray-800">User Management</h2>
      </div>

      {/* Create User Form */}
      <form onSubmit={handleSubmit} className="mb-8 p-4 bg-gray-50 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Name"
            className="input"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="input"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <input
            type="tel"
            placeholder="Phone (optional)"
            className="input"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
          <select
            className="input"
            value={formData.escalationLevel}
            onChange={(e) => setFormData({ ...formData, escalationLevel: Number(e.target.value) })}
          >
            <option value={1}>Level 1</option>
            <option value={2}>Level 2</option>
            <option value={3}>Level 3</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary mt-4 flex items-center gap-2">
          <Plus size={20} /> Add User
        </button>
      </form>

      {/* Users List */}
      <div className="space-y-3">
        {loading ? (
          <p className="text-gray-500">Loading users...</p>
        ) : users.length === 0 ? (
          <p className="text-gray-500">No users found. Create one above!</p>
        ) : (
          users.map((user) => (
            <div key={user._id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
              <div>
                <h3 className="font-semibold text-gray-800">{user.name}</h3>
                <p className="text-sm text-gray-600">{user.email}</p>
                {user.phone && <p className="text-sm text-gray-500">📞 {user.phone}</p>}
              </div>
              <div className="flex items-center gap-3">
                <span className="badge bg-blue-100 text-blue-700">Level {user.escalationLevel}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}