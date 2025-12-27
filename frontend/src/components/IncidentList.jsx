import React from 'react'
import { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import dayjs from 'dayjs';
import api from '../api/axios';

export default function IncidentList() {
  const [incidents, setIncidents] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    serviceId: '',
    title: '',
    description: ''
  });

  useEffect(() => {
    fetchIncidents();
    fetchServices();
    // Auto-refresh every 10 seconds
    const interval = setInterval(fetchIncidents, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchIncidents = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/incidents');
      setIncidents(data.data);
    } catch (error) {
      console.error('Failed to fetch incidents');
    } finally {
      setLoading(false);
    }
  };

  const fetchServices = async () => {
    try {
      const { data } = await api.get('/services');
      setServices(data.data);
    } catch (error) {
      console.error('Failed to fetch services');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/incidents', formData);
      alert('🚨 Incident created and alert sent!');
      setFormData({ serviceId: '', title: '', description: '' });
      fetchIncidents();
    } catch (error) {
      alert('❌ Failed to create incident: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleAcknowledge = async (id) => {
    try {
      await api.post(`/incidents/${id}/acknowledge`);
      alert('✅ Incident acknowledged!');
      fetchIncidents();
    } catch (error) {
      alert('❌ Failed to acknowledge incident');
    }
  };

  const handleResolve = async (id) => {
    try {
      await api.post(`/incidents/${id}/resolve`);
      alert('✅ Incident resolved!');
      fetchIncidents();
    } catch (error) {
      alert('❌ Failed to resolve incident');
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'TRIGGERED': return <AlertTriangle className="text-red-500" size={20} />;
      case 'ACKNOWLEDGED': return <Clock className="text-yellow-500" size={20} />;
      case 'RESOLVED': return <CheckCircle className="text-green-500" size={20} />;
      default: return null;
    }
  };

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <AlertTriangle className="text-red-600" size={28} />
        <h2 className="text-2xl font-bold text-gray-800">Incident Management</h2>
      </div>

      {/* Create Incident Form */}
      <form onSubmit={handleSubmit} className="mb-8 p-4 bg-gray-50 rounded-lg space-y-4">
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

        <input
          type="text"
          placeholder="Incident Title"
          className="input"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />

        <textarea
          placeholder="Description"
          className="input"
          rows="3"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />

        <button type="submit" className="btn btn-danger flex items-center gap-2">
          <AlertTriangle size={20} /> Create Incident
        </button>
      </form>

      {/* Incidents List */}
      <div className="space-y-3">
        {loading ? (
          <p className="text-gray-500">Loading incidents...</p>
        ) : incidents.length === 0 ? (
          <p className="text-gray-500">No incidents found. Create one above!</p>
        ) : (
          incidents.map((incident) => (
            <div key={incident._id} className="p-4 bg-gray-50 rounded-lg border-l-4 border-red-500">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  {getStatusIcon(incident.status)}
                  <h3 className="font-semibold text-gray-800">{incident.title}</h3>
                </div>
                <span className={`badge badge-${incident.status.toLowerCase()}`}>
                  {incident.status}
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-2">{incident.description}</p>

              <div className="flex flex-wrap gap-2 text-sm text-gray-500 mb-3">
                <span>🆔 {incident.incidentId}</span>
                <span>👤 {incident.assignedTo?.name}</span>
                <span>📦 {incident.serviceId?.name}</span>
                <span>🔢 L{incident.escalationLevel}</span>
                <span>🕐 {dayjs(incident.createdAt).format('MMM DD, HH:mm')}</span>
              </div>

              <div className="flex gap-2">
                {incident.status === 'TRIGGERED' && (
                  <button 
                    onClick={() => handleAcknowledge(incident._id)}
                    className="btn btn-secondary text-sm"
                  >
                    Acknowledge
                  </button>
                )}
                {incident.status !== 'RESOLVED' && (
                  <button 
                    onClick={() => handleResolve(incident._id)}
                    className="btn btn-success text-sm"
                  >
                    Resolve
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}