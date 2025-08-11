import React, { useState } from 'react';
import VoterRegistration from './VoterRegistration';
import VoterLookup from './VoterLookup';
import AdminPanel from './AdminPanel';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('registration');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const tabs = [
    { id: 'registration', name: 'Voter Registration', icon: '📝', component: VoterRegistration },
    { id: 'lookup', name: 'Voter Lookup', icon: '🔍', component: VoterLookup },
    { id: 'admin', name: 'Admin Panel', icon: '⚙️', component: AdminPanel }
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || VoterRegistration;

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Sidebar Header */}
        <div className="flex items-center justify-between h-20 px-6 border-b border-neutral-200 bg-gradient-to-r from-primary-50 to-primary-100">
          <div className="flex items-center">
            <div className="w-12 h-12 mr-3">
              <img src="/logo.svg" alt="SAAC Election Logo" className="w-full h-full" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-primary-800">SAAC Election</h1>
              <p className="text-xs text-primary-600">Executive Board</p>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-md text-primary-600 hover:text-primary-800 hover:bg-primary-100"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Sidebar Navigation */}
        <nav className="mt-6 px-3">
          <div className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-100 text-primary-700 border-r-2 border-primary-500 shadow-sm'
                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-primary-600'
                }`}
              >
                <span className="text-lg mr-3">{tab.icon}</span>
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
        </nav>

        {/* Sidebar Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-neutral-200 bg-neutral-50">
          <div className="flex items-center justify-between text-sm text-neutral-600">
            <span>System Status</span>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-success-500 rounded-full mr-2"></div>
              <span className="text-success-600 font-medium">Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'ml-0'}`}>
        {/* Top Header */}
        <header className="bg-white shadow-sm border-b border-neutral-200">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-md text-primary-600 hover:text-primary-800 hover:bg-primary-100 mr-4"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div className="flex items-center">
                <div className="w-10 h-10 mr-3">
                  <img src="/logo.svg" alt="SAAC Election Logo" className="w-full h-full" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-primary-800">
                    {tabs.find(tab => tab.id === activeTab)?.name}
                  </h2>
                  <p className="text-sm text-neutral-600">
                    {activeTab === 'registration' && 'Register new voters to the system'}
                    {activeTab === 'lookup' && 'Search and verify voter information'}
                    {activeTab === 'admin' && 'Manage system settings and data'}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-4 text-sm text-neutral-600">
                <span>Welcome, Admin</span>
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="p-6">
          <div className="bg-white rounded-lg shadow-sm border border-neutral-200">
            <ActiveComponent />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
