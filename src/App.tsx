import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { 
  Search, 
  Code, 
  DollarSign, 
  Users, 
  Activity,
  Zap,
  Shield,
  Globe,
  TrendingUp,
  Star,
  ExternalLink
} from 'lucide-react';
import AICard from './components/AICard';
import DeveloperDashboard from './components/DeveloperDashboard';
import ConsumerDashboard from './components/ConsumerDashboard';
import PublishAPI from './components/PublishAPI';
import { usePaymentContext } from './hooks/usePaymentContext';

interface AIModel {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  calls: number;
  rating: number;
  developer: string;
  status: 'active' | 'inactive';
}

const mockAIModels: AIModel[] = [
  {
    id: '1',
    name: 'GPT-4 Vision API',
    description: 'Advanced vision model for image analysis and understanding',
    price: '0.001',
    category: 'Computer Vision',
    calls: 15420,
    rating: 4.9,
    developer: '0x1234...5678',
    status: 'active'
  },
  {
    id: '2',
    name: 'Claude 3 Opus',
    description: 'Most capable model for complex reasoning and analysis',
    price: '0.002',
    category: 'Language Model',
    calls: 8930,
    rating: 4.8,
    developer: '0x8765...4321',
    status: 'active'
  },
  {
    id: '3',
    name: 'DALL-E 3 Generator',
    description: 'State-of-the-art image generation from text prompts',
    price: '0.003',
    category: 'Image Generation',
    calls: 22100,
    rating: 4.7,
    developer: '0xabcd...efgh',
    status: 'active'
  },
  {
    id: '4',
    name: 'Whisper Speech-to-Text',
    description: 'High-accuracy speech recognition and transcription',
    price: '0.0005',
    category: 'Audio Processing',
    calls: 5670,
    rating: 4.6,
    developer: '0x9876...5432',
    status: 'active'
  },
];

function App() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState<'marketplace' | 'developer' | 'consumer' | 'publish'>('marketplace');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Language Model', 'Computer Vision', 'Image Generation', 'Audio Processing'];

  const filteredModels = mockAIModels.filter(model => {
    const matchesSearch = model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         model.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || model.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderContent = () => {
    if (!isConnected && activeTab !== 'marketplace') {
      return (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="card max-w-md text-center">
            <Shield className="w-16 h-16 text-accent mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-text-primary mb-2">Connect Your Wallet</h3>
            <p className="text-text-secondary mb-6">Connect your BSC wallet to access developer tools and consumer features.</p>
            <ConnectButton />
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case 'marketplace':
        return (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="text-center py-12">
              <h1 className="text-5xl font-bold text-text-primary mb-4">
                AI API Hub
              </h1>
              <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-8">
                Monetize AI Models, Access Advanced AI, Zero Gas Fees on BSC
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-primary">
                  <Zap className="w-5 h-5 mr-2" />
                  Start Building
                </button>
                <button className="btn-secondary">
                  <Globe className="w-5 h-5 mr-2" />
                  Explore APIs
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="card text-center">
                <Code className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">120+</div>
                <div className="text-text-secondary">AI Models</div>
              </div>
              <div className="card text-center">
                <Users className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">5.2K</div>
                <div className="text-text-secondary">Developers</div>
              </div>
              <div className="card text-center">
                <Activity className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">2.1M</div>
                <div className="text-text-secondary">API Calls</div>
              </div>
              <div className="card text-center">
                <DollarSign className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-bold text-text-primary">$45K</div>
                <div className="text-text-secondary">Paid Out</div>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="card">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search AI models..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-surface border border-slate-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-3 bg-surface border border-slate-600 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* AI Models Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredModels.map(model => (
                <AICard key={model.id} model={model} />
              ))}
            </div>
          </div>
        );

      case 'developer':
        return <DeveloperDashboard />;

      case 'consumer':
        return <ConsumerDashboard />;

      case 'publish':
        return <PublishAPI />;

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-slate-700 bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-black" />
                </div>
                <span className="text-xl font-bold text-text-primary">AI API Hub</span>
              </div>
              
              <nav className="hidden md:flex space-x-6">
                <button
                  onClick={() => setActiveTab('marketplace')}
                  className={`px-3 py-2 rounded-md transition-colors ${
                    activeTab === 'marketplace' 
                      ? 'text-accent bg-accent/10' 
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  Marketplace
                </button>
                {isConnected && (
                  <>
                    <button
                      onClick={() => setActiveTab('developer')}
                      className={`px-3 py-2 rounded-md transition-colors ${
                        activeTab === 'developer' 
                          ? 'text-accent bg-accent/10' 
                          : 'text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      Developer
                    </button>
                    <button
                      onClick={() => setActiveTab('consumer')}
                      className={`px-3 py-2 rounded-md transition-colors ${
                        activeTab === 'consumer' 
                          ? 'text-accent bg-accent/10' 
                          : 'text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      Consumer
                    </button>
                    <button
                      onClick={() => setActiveTab('publish')}
                      className={`px-3 py-2 rounded-md transition-colors ${
                        activeTab === 'publish' 
                          ? 'text-accent bg-accent/10' 
                          : 'text-text-secondary hover:text-text-primary'
                      }`}
                    >
                      Publish API
                    </button>
                  </>
                )}
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-surface/50 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-black" />
              </div>
              <span className="text-text-primary">AI API Hub</span>
            </div>
            <div className="flex space-x-6 text-text-secondary">
              <a href="#" className="hover:text-text-primary transition-colors">Docs</a>
              <a href="#" className="hover:text-text-primary transition-colors">Support</a>
              <a href="#" className="hover:text-text-primary transition-colors">BSC Network</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;