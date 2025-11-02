import React, { useState } from 'react';
import { 
  Activity, 
  DollarSign, 
  Code, 
  Clock,
  CreditCard,
  Key,
  Copy,
  RefreshCw,
  Eye,
  EyeOff
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockUsageData = [
  { day: 'Mon', calls: 45, cost: 0.09 },
  { day: 'Tue', calls: 62, cost: 0.124 },
  { day: 'Wed', calls: 38, cost: 0.076 },
  { day: 'Thu', calls: 71, cost: 0.142 },
  { day: 'Fri', calls: 55, cost: 0.11 },
  { day: 'Sat', calls: 29, cost: 0.058 },
  { day: 'Sun', calls: 33, cost: 0.066 },
];

const mockSubscriptions = [
  {
    id: '1',
    name: 'GPT-4 Vision API',
    status: 'active',
    callsUsed: 150,
    callsLimit: 1000,
    cost: 0.15,
    lastUsed: '2 hours ago'
  },
  {
    id: '2',
    name: 'Claude Analysis API',
    status: 'active',
    callsUsed: 75,
    callsLimit: 500,
    cost: 0.15,
    lastUsed: '1 day ago'
  },
  {
    id: '3',
    name: 'DALL-E 3 Generator',
    status: 'paused',
    callsUsed: 20,
    callsLimit: 100,
    cost: 0.06,
    lastUsed: '3 days ago'
  }
];

const ConsumerDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'usage' | 'apis' | 'billing'>('overview');
  const [showApiKey, setShowApiKey] = useState(false);
  const apiKey = 'sk-1234567890abcdef1234567890abcdef12345678';

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">This Month Spend</p>
              <p className="text-2xl font-bold text-text-primary">0.675 BNB</p>
              <p className="text-green-400 text-sm">-5.2% vs last month</p>
            </div>
            <DollarSign className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total API Calls</p>
              <p className="text-2xl font-bold text-text-primary">1,283</p>
              <p className="text-green-400 text-sm">+15.3% this week</p>
            </div>
            <Activity className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Active APIs</p>
              <p className="text-2xl font-bold text-text-primary">3</p>
              <p className="text-text-secondary text-sm">2 active, 1 paused</p>
            </div>
            <Code className="w-8 h-8 text-accent" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Avg Cost/Call</p>
              <p className="text-2xl font-bold text-text-primary">0.00053</p>
              <p className="text-text-secondary text-sm">BNB per call</p>
            </div>
            <Clock className="w-8 h-8 text-accent" />
          </div>
        </div>
      </div>

      {/* API Key Management */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">API Key Management</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-text-secondary text-sm mb-2">Your API Key</label>
            <div className="flex space-x-2">
              <div className="flex-1 relative">
                <input 
                  type={showApiKey ? 'text' : 'password'}
                  value={apiKey}
                  readOnly
                  className="w-full px-4 py-3 bg-surface border border-slate-600 rounded-lg text-text-primary focus:outline-none"
                />
                <button
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-secondary hover:text-text-primary"
                >
                  {showApiKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <button className="p-3 bg-surface border border-slate-600 rounded-lg text-text-primary hover:bg-slate-700 transition-colors">
                <Copy className="w-5 h-5" />
              </button>
              <button className="p-3 bg-surface border border-slate-600 rounded-lg text-text-primary hover:bg-slate-700 transition-colors">
                <RefreshCw className="w-5 h-5" />
              </button>
            </div>
          </div>
          <p className="text-text-secondary text-sm">
            Use this API key to authenticate requests to your subscribed AI models.
          </p>
        </div>
      </div>

      {/* Usage Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">7-Day Usage Overview</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={mockUsageData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="day" stroke="#9CA3AF" />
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

  const renderAPIs = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-text-primary">My API Subscriptions</h2>
        <button className="btn-primary">
          Browse More APIs
        </button>
      </div>

      <div className="grid gap-6">
        {mockSubscriptions.map(sub => (
          <div key={sub.id} className="card">
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-text-primary">{sub.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    sub.status === 'active' 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {sub.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-text-secondary">Usage: </span>
                    <span className="text-text-primary font-medium">
                      {sub.callsUsed}/{sub.callsLimit} calls
                    </span>
                  </div>
                  <div>
                    <span className="text-text-secondary">Cost: </span>
                    <span className="text-text-primary font-medium">{sub.cost} BNB</span>
                  </div>
                  <div>
                    <span className="text-text-secondary">Last Used: </span>
                    <span className="text-text-primary font-medium">{sub.lastUsed}</span>
                  </div>
                  <div>
                    <span className="text-text-secondary">Remaining: </span>
                    <span className="text-text-primary font-medium">
                      {sub.callsLimit - sub.callsUsed} calls
                    </span>
                  </div>
                </div>

                {/* Usage Progress Bar */}
                <div className="mt-3">
                  <div className="w-full bg-surface rounded-full h-2">
                    <div 
                      className="bg-accent h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(sub.callsUsed / sub.callsLimit) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="flex space-x-2 mt-4 md:mt-0">
                <button className="btn-secondary text-sm">
                  View Details
                </button>
                <button className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                  sub.status === 'active'
                    ? 'bg-yellow-600/20 border border-yellow-600/50 text-yellow-400 hover:bg-yellow-600/30'
                    : 'btn-primary'
                }`}>
                  {sub.status === 'active' ? 'Pause' : 'Resume'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderBilling = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-text-primary">Billing & Payment</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Payment Methods</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-surface rounded-lg border border-slate-600">
              <CreditCard className="w-5 h-5 text-accent" />
              <div className="flex-1">
                <p className="text-text-primary font-medium">BSC Wallet</p>
                <p className="text-text-secondary text-sm">0x1234...5678</p>
              </div>
              <span className="text-green-400 text-sm">Connected</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Balance</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Available Balance</span>
              <span className="text-text-primary font-bold">2.45 BNB</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-text-secondary">Pending Charges</span>
              <span className="text-text-primary">0.023 BNB</span>
            </div>
            <div className="border-t border-slate-700 pt-3">
              <div className="flex justify-between items-center">
                <span className="text-text-primary font-medium">Total Available</span>
                <span className="text-accent font-bold text-lg">2.427 BNB</span>
              </div>
            </div>
            <button className="w-full btn-primary mt-4">
              Add Funds
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-2">Consumer Dashboard</h1>
        <p className="text-text-secondary">Monitor your AI API usage and manage subscriptions</p>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-slate-700">
        <nav className="flex space-x-8">
          {[
            { key: 'overview', label: 'Overview', icon: Activity },
            { key: 'apis', label: 'My APIs', icon: Code },
            { key: 'billing', label: 'Billing', icon: CreditCard },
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
        {activeTab === 'billing' && renderBilling()}
      </div>
    </div>
  );
};

export default ConsumerDashboard;