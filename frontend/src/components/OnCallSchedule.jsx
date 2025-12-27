import React from 'react'
import { useState, useEffect } from 'react';
import { Calendar, Plus } from 'lucide-react';
import dayjs from 'dayjs';
import api from '../api/axios';

export default function OnCallSchedule() {
  const [services, setServices] = useState([]);
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    serviceId: '',
    userId: '',
    startTime: '',
    endTime: ''
  });

  useEffect(() => {
    fetchServices();
    fetchUsers();
  }, []);

  const fetchServices = async () => {
    try {
      const { data } = await api.get('/services');
      setServices(data.data);
    } catch (error) {
      console.error('Failed to fetch services');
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
      await api.post('/oncall', formData);
      alert('✅ On-call schedule created!');
      setFormData({ serviceId: '', userId: '', startTime: '', endTime: '' });
    } catch (error) {
      alert('❌ Failed to create schedule');
    }
  };

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <Calendar className="text-green-600" size={28} />
        <h2 className="text-2xl font-bold text-gray-800">On-Call Schedule</h2>
      </div>

      <form onSubmit={handleSubmit} className="p-4 bg-gray-50 rounded-lg space-y-4">
        <select
          className="input"
          value={formData.serviceId}
          onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
          required
        >
          <option value="">Select Service</option>
          {services.map((service) => (
            <option key={service._id} value={service._id}>{service.name}</option>
          ))}
        </select>

        <select
          className="input"
          value={formData.userId}
          onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
          required
        >
          <option value="">Select User</option>
          {users.map((user) => (
            <option key={user._id} value={user._id}>{user.name}</option>
          ))}
        </select>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
            <input
              type="datetime-local"
              className="input"
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
            <input
              type="datetime-local"
              className="input"
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              required
            />
          </div>
        </div>

        <button type="submit" className="btn btn-success flex items-center gap-2">
          <Plus size={20} /> Create Schedule
        </button>
      </form>
    </div>
  );
}