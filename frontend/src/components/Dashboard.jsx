
import React from 'react'
import { useState, useEffect } from 'react';
import { Activity, Users, Server, AlertTriangle } from 'lucide-react';
import api from '../api/axios';

export default function Dashboard() {
  const [stats, setStats] = useState({
    users: 0,
    services: 0,
    activeIncidents: 0,
    resolvedIncidents: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [usersRes, servicesRes, incidentsRes] = await Promise.all([
        api.get('/users'),
        api.get('/services'),
        api.get('/incidents')
      ]);

      const incidents = incidentsRes.data.data;
      
      setStats({
        users: usersRes.data.data.length,
        services: servicesRes.data.data.length,
        activeIncidents: incidents.filter(i => i.status !== 'RESOLVED').length,
        resolvedIncidents: incidents.filter(i => i.status === 'RESOLVED').length
      });
    } catch (error) {
      console.error('Failed to fetch stats');
    }
  };

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <Activity className="text-blue-600" size={28} />
        <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <Users className="text-blue-600" size={32} />
            <span className="text-3xl font-bold text-blue-600">{stats.users}</span>
          </div>
          <p className="text-sm text-gray-600 font-medium">Total Users</p>
        </div>

        <div className="p-6 bg-purple-50 rounded-lg border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <Server className="text-purple-600" size={32} />
            <span className="text-3xl font-bold text-purple-600">{stats.services}</span>
          </div>
          <p className="text-sm text-gray-600 font-medium">Services</p>
        </div>

        <div className="p-6 bg-red-50 rounded-lg border border-red-200">
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="text-red-600" size={32} />
            <span className="text-3xl font-bold text-red-600">{stats.activeIncidents}</span>
          </div>
          <p className="text-sm text-gray-600 font-medium">Active Incidents</p>
        </div>

        <div className="p-6 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center justify-between mb-2">
            <Activity className="text-green-600" size={32} />
            <span className="text-3xl font-bold text-green-600">{stats.resolvedIncidents}</span>
          </div>
          <p className="text-sm text-gray-600 font-medium">Resolved</p>
        </div>
      </div>
    </div>
  );
}