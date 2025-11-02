import React, { useState } from 'react';
import { 
  DollarSign, 
  Activity, 
  TrendingUp, 
  Code, 
  Settings,
  Plus,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const mockRevenueData = [
  { month: 'Jan', revenue: 2400, calls: 1200 },
  { month: 'Feb', revenue: 1398, calls: 800 },
  { month: 'Mar', revenue: 9800, calls: 4500 },
  { month: 'Apr', revenue: 3908, calls: 2100 },
  { month: 'May', revenue: 4800, calls: 2800 },
  { month: 'Jun', revenue: 3800, calls: 2200 },
];

const mockAPIs = [
  {
    id: '1',
    name: 'GPT-4 Vision API',
    status: 'active',
    calls: 15420,
    revenue: 15.42,
    price: '0.001'
  },
  {
    id: '2',
    name: 'Claude Analysis API',
    status: 'active', 
    calls: 8930,
    revenue: 17.86,
    price: '0.002'
  },
  {
    id: '3',
    name: 'Custom NLP Model',
    status: 'inactive',
    calls: 0,
    revenue: 0,
    price: '0.0015'
  }
];

const DeveloperDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'apis' | 'analytics' | 'settings'>('overview');

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Revenue</p>
              <p className="text-2xl font-bold text-text-primary">33.28 BNB</p>
              <p className="text-green-400 text-sm">+12.5% this month</p>
            </div>
            <DollarSign className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total API Calls</p>
              <p className="text-2xl font-bold text-text-primary">24,350</p>
              <p className="text-green-400 text-sm">+8.2% this month</p>
            </div>
            <Activity className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Active APIs</p>
              <p className="text-2xl font-bold text-text-primary">2</p>
              <p className="text-text-secondary text-sm">1 inactive</p>
            </div>
            <Code className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Avg Call Price</p>
              <p className="text-2xl font-bold text-text-primary">0.0014</p>
              <p className="text-text-secondary text-sm">BNB per call</p>
            </div>
            <TrendingUp className="w-8 h-8 text-accent" />
          </div>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Revenue & Usage Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={mockRevenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="month" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1F2937', 
                border: '1px solid #374151',
                borderRadius: '8px'
              }} 
            />
            <Bar dataKey="revenue" fill="#F59E0B" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  const renderAPIs = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-text-primary">My APIs</h2>
        <button className="btn-primary">
          <Plus className="w-5 h-5 mr-2" />
          Publish New API
        </button>
      </div>

      <div className="grid gap-6">
        {mockAPIs.map(api => (
          <div key={api.id} className="card">
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-text-primary">{api.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    api.status === 'active' 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-red-500/20 text-red-400'
                  }`}>
                    {api.status}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-text-secondary">Calls: </span>
                    <span className="text-text-primary font-medium">{api.calls.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-text-secondary">Revenue: </span>
                    <span className="text-text-primary font-medium">{api.revenue} BNB</span>
                  </div>
                  <div>
                    <span className="text-text-secondary">Price: </span>
                    <span className="text-text-primary font-medium">{api.price} BNB</span>
                  </div>
                </div>
              </div>
              <div className="flex space-x-2 mt-4 md:mt-0">
                <button className="p-2 bg-surface border border-slate-600 rounded-lg text-text-primary hover:bg-slate-700 transition-colors">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="p-2 bg-surface border border-slate-600 rounded-lg text-text-primary hover:bg-slate-700 transition-colors">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="p-2 bg-red-600/20 border border-red-600/50 rounded-lg text-red-400 hover:bg-red-600/30 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-text-primary">Analytics</h2>
      
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">API Call Trends</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={mockRevenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="month" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1F2937', 
                border: '1px solid #374151',
                borderRadius: '8px'
              }} 
            />
            <Line 
              type="monotone" 
              dataKey="calls" 
              stroke="#F59E0B" 
              strokeWidth={3}
              dot={{ fill: '#F59E0B', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-text-primary">Developer Settings</h2>
      
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Payment Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-text-secondary text-sm mb-2">Payout Address</label>
            <input 
              type="text" 
              defaultValue="0x1234567890abcdef1234567890abcdef12345678"
              className="w-full px-4 py-3 bg-surface border border-slate-600 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div>
            <label className="block text-text-secondary text-sm mb-2">Minimum Payout Threshold</label>
            <input 
              type="number" 
              defaultValue="1.0"
              step="0.1"
              className="w-full px-4 py-3 bg-surface border border-slate-600 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <button className="btn-primary">
            Update Settings
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-2">Developer Dashboard</h1>
        <p className="text-text-secondary">Manage your AI APIs and track performance</p>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-slate-700">
        <nav className="flex space-x-8">
          {[
            { key: 'overview', label: 'Overview', icon: TrendingUp },
            { key: 'apis', label: 'My APIs', icon: Code },
            { key: 'analytics', label: 'Analytics', icon: Activity },
            { key: 'settings', label: 'Settings', icon: Settings },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`flex items-center space-x-2 pb-4 border-b-2 transition-colors ${
                activeTab === key
                  ? 'border-accent text-accent'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="animate-fade-in">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'apis' && renderAPIs()}
        {activeTab === 'analytics' && renderAnalytics()}
        {activeTab === 'settings' && renderSettings()}
      </div>
    </div>
  );
};

export default DeveloperDashboard;