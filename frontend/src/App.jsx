import React from 'react'
import { useState } from 'react';
import Dashboard from './components/Dashboard';
import UserManagement from './components/UserManagement';
import ServiceManagement from './components/ServiceManagement';
import OnCallSchedule from './components/OnCallSchedule';
import IncidentList from './components/IncidentList';
import { Activity } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', component: Dashboard },
    { id: 'users', label: 'Users', component: UserManagement },
    { id: 'services', label: 'Services', component: ServiceManagement },
    { id: 'oncall', label: 'On-Call', component: OnCallSchedule },
    { id: 'incidents', label: 'Incidents', component: IncidentList },
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || Dashboard;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Activity className="text-blue-600" size={32} />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">On-Call Incident Manager</h1>
              <p className="text-sm text-gray-500">PagerDuty-like System</p>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <ActiveComponent />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
          <p>© 2024 On-Call Incident Manager | Built with React + Node.js</p>
        </div>
      </footer>
    </div>
  );
}

export default App;