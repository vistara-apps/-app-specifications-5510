import React, { useState } from 'react';
import { Star, Activity, ExternalLink, Zap } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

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

interface AICardProps {
  model: AIModel;
}

const AICard: React.FC<AICardProps> = ({ model }) => {
  const [loading, setLoading] = useState(false);
  const [purchased, setPurchased] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePurchase = async () => {
    setLoading(true);
    try {
      await createSession();
      setPurchased(true);
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card hover:scale-105 transition-transform duration-250 animate-fade-in">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-1">{model.name}</h3>
          <span className="inline-block px-2 py-1 bg-accent/20 text-accent text-xs rounded-full">
            {model.category}
          </span>
        </div>
        <div className="flex items-center space-x-1">
          <Star className="w-4 h-4 text-accent fill-current" />
          <span className="text-text-secondary text-sm">{model.rating}</span>
        </div>
      </div>

      <p className="text-text-secondary text-sm mb-4 line-clamp-2">
        {model.description}
      </p>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Activity className="w-4 h-4 text-text-secondary" />
          <span className="text-text-secondary text-sm">{model.calls.toLocaleString()} calls</span>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-text-primary">{model.price} BNB</div>
          <div className="text-xs text-text-secondary">per call</div>
        </div>
      </div>

      <div className="flex space-x-2">
        {purchased ? (
          <>
            <button className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
              <ExternalLink className="w-4 h-4 mr-2 inline" />
              Access API
            </button>
            <button className="px-4 py-2 bg-surface border border-slate-600 text-text-primary rounded-lg text-sm hover:bg-slate-700 transition-colors">
              Docs
            </button>
          </>
        ) : (
          <>
            <button
              onClick={handlePurchase}
              disabled={loading}
              className="flex-1 btn-primary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin mr-2 inline-block" />
                  Processing...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 mr-2 inline" />
                  Purchase Access
                </>
              )}
            </button>
            <button className="px-4 py-2 bg-surface border border-slate-600 text-text-primary rounded-lg text-sm hover:bg-slate-700 transition-colors">
              Preview
            </button>
          </>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-slate-700">
        <div className="flex items-center justify-between text-xs text-text-secondary">
          <span>Developer: {model.developer}</span>
          <span className={`px-2 py-1 rounded-full ${
            model.status === 'active' 
              ? 'bg-green-500/20 text-green-400' 
              : 'bg-red-500/20 text-red-400'
          }`}>
            {model.status}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AICard;