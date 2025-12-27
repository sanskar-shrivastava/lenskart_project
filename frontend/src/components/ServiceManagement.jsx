import React from 'react'
import { useState, useEffect } from 'react';
import { Server, Plus } from 'lucide-react';
import api from '../api/axios';

export default function ServiceManagement() {
  const [services, setServices] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    escalationPolicy: []
  });

  useEffect(() => {
    fetchServices();
    fetchUsers();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/services');
      setServices(data.data);
    } catch (error) {
      alert('Failed to fetch services');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/users');
      setUsers(data.data);
    } catch (error) {
      console.error('Failed to fetch users');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/services', formData);
      alert('✅ Service created successfully!');
      setFormData({ name: '', description: '', escalationPolicy: [] });
      fetchServices();
    } catch (error) {
      alert('❌ Failed to create service');
    }
  };

  const toggleUser = (userId) => {
    setFormData(prev => ({
      ...prev,
      escalationPolicy: prev.escalationPolicy.includes(userId)
        ? prev.escalationPolicy.filter(id => id !== userId)
        : [...prev.escalationPolicy, userId]
    }));
  };

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <Server className="text-purple-600" size={28} />
        <h2 className="text-2xl font-bold text-gray-800">Service Management</h2>
      </div>

      {/* Create Service Form */}
      <form onSubmit={handleSubmit} className="mb-8 p-4 bg-gray-50 rounded-lg">
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Service Name"
            className="input"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <textarea
            placeholder="Description"
            className="input"
            rows="3"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Escalation Policy (select users in order)
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {users.map((user) => (
                <label key={user._id} className="flex items-center gap-2 p-2 bg-white rounded border cursor-pointer hover:bg-blue-50">
                  <input
                    type="checkbox"
                    checked={formData.escalationPolicy.includes(user._id)}
                    onChange={() => toggleUser(user._id)}
                  />
                  <span className="text-sm">{user.name} (L{user.escalationLevel})</span>
                </label>
              ))}
            </div>
          </div>
        </div>
        <button type="submit" className="btn btn-primary mt-4 flex items-center gap-2">
          <Plus size={20} /> Create Service
        </button>
      </form>

      {/* Services List */}
      <div className="space-y-3">
        {loading ? (
          <p className="text-gray-500">Loading services...</p>
        ) : services.length === 0 ? (
          <p className="text-gray-500">No services found. Create one above!</p>
        ) : (
          services.map((service) => (
            <div key={service._id} className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-2">{service.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{service.description}</p>
              <div className="flex flex-wrap gap-2">
                {service.escalationPolicy?.map((user, index) => (
                  <span key={user._id} className="badge bg-purple-100 text-purple-700">
                    {index + 1}. {user.name}
                  </span>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}