import React, { useState } from 'react';
import { 
  Upload, 
  Code, 
  DollarSign, 
  Globe, 
  Check,
  AlertCircle,
  FileText,
  Key
} from 'lucide-react';

interface APIFormData {
  name: string;
  description: string;
  category: string;
  apiUrl: string;
  price: string;
  documentation: string;
  accessType: 'public' | 'private';
  rateLimits: string;
}

const PublishAPI: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<APIFormData>({
    name: '',
    description: '',
    category: 'Language Model',
    apiUrl: '',
    price: '',
    documentation: '',
    accessType: 'public',
    rateLimits: '1000'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    'Language Model',
    'Computer Vision', 
    'Image Generation',
    'Audio Processing',
    'Data Analysis',
    'Custom Model'
  ];

  const steps = [
    { id: 1, title: 'Basic Info', icon: FileText },
    { id: 2, title: 'Technical Details', icon: Code },
    { id: 3, title: 'Pricing & Access', icon: DollarSign },
    { id: 4, title: 'Review & Deploy', icon: Globe }
  ];

  const handleInputChange = (field: keyof APIFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API deployment
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    alert('API published successfully!');
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-text-primary mb-4">Basic Information</h3>
        <p className="text-text-secondary mb-6">Provide basic details about your AI model API.</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-text-secondary text-sm mb-2">API Name *</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            placeholder="e.g., GPT-4 Vision API"
            className="w-full px-4 py-3 bg-surface border border-slate-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <div>
          <label className="block text-text-secondary text-sm mb-2">Description *</label>
          <textarea
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            placeholder="Describe what your API does and its capabilities..."
            rows={4}
            className="w-full px-4 py-3 bg-surface border border-slate-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <div>
          <label className="block text-text-secondary text-sm mb-2">Category *</label>
          <select
            value={formData.category}
            onChange={(e) => handleInputChange('category', e.target.value)}
            className="w-full px-4 py-3 bg-surface border border-slate-600 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-text-primary mb-4">Technical Details</h3>
        <p className="text-text-secondary mb-6">Configure the technical aspects of your API.</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-text-secondary text-sm mb-2">API Endpoint URL *</label>
          <input
            type="url"
            value={formData.apiUrl}
            onChange={(e) => handleInputChange('apiUrl', e.target.value)}
            placeholder="https://api.yourservice.com/v1/model"
            className="w-full px-4 py-3 bg-surface border border-slate-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <div>
          <label className="block text-text-secondary text-sm mb-2">Rate Limits (calls per hour)</label>
          <input
            type="number"
            value={formData.rateLimits}
            onChange={(e) => handleInputChange('rateLimits', e.target.value)}
            placeholder="1000"
            className="w-full px-4 py-3 bg-surface border border-slate-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <div>
          <label className="block text-text-secondary text-sm mb-2">API Documentation</label>
          <textarea
            value={formData.documentation}
            onChange={(e) => handleInputChange('documentation', e.target.value)}
            placeholder="Provide API documentation, example requests, response formats, etc."
            rows={6}
            className="w-full px-4 py-3 bg-surface border border-slate-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-text-primary mb-4">Pricing & Access</h3>
        <p className="text-text-secondary mb-6">Set pricing and access controls for your API.</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-text-secondary text-sm mb-2">Price per API Call (BNB) *</label>
          <input
            type="number"
            step="0.0001"
            value={formData.price}
            onChange={(e) => handleInputChange('price', e.target.value)}
            placeholder="0.001"
            className="w-full px-4 py-3 bg-surface border border-slate-600 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <p className="text-text-secondary text-xs mt-1">
            Recommended: 0.001 - 0.01 BNB per call depending on model complexity
          </p>
        </div>

        <div>
          <label className="block text-text-secondary text-sm mb-2">Access Type</label>
          <div className="space-y-2">
            <label className="flex items-center space-x-3">
              <input
                type="radio"
                name="accessType"
                value="public"
                checked={formData.accessType === 'public'}
                onChange={(e) => handleInputChange('accessType', e.target.value)}
                className="w-4 h-4 text-accent"
              />
              <span className="text-text-primary">Public (Available to all users)</span>
            </label>
            <label className="flex items-center space-x-3">
              <input
                type="radio"
                name="accessType"
                value="private"
                checked={formData.accessType === 'private'}
                onChange={(e) => handleInputChange('accessType', e.target.value)}
                className="w-4 h-4 text-accent"
              />
              <span className="text-text-primary">Private (Invitation only)</span>
            </label>
          </div>
        </div>

        <div className="card bg-accent/10 border border-accent/20">
          <div className="flex items-start space-x-3">
            <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-accent font-medium text-sm">Zero Gas Fee Benefits</p>
              <p className="text-text-secondary text-sm mt-1">
                Your API will use our zero-fee micro-payment system. Users pay only for API calls without gas fees, and you receive payments automatically via payment channels.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-text-primary mb-4">Review & Deploy</h3>
        <p className="text-text-secondary mb-6">Review your API configuration before deployment.</p>
      </div>

      <div className="card">
        <h4 className="text-lg font-semibold text-text-primary mb-4">API Summary</h4>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-text-secondary">Name:</span>
            <span className="text-text-primary font-medium">{formData.name || 'Not specified'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Category:</span>
            <span className="text-text-primary font-medium">{formData.category}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Price:</span>
            <span className="text-text-primary font-medium">{formData.price || '0'} BNB per call</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Access:</span>
            <span className="text-text-primary font-medium capitalize">{formData.accessType}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Rate Limit:</span>
            <span className="text-text-primary font-medium">{formData.rateLimits} calls/hour</span>
          </div>
        </div>
      </div>

      <div className="card bg-green-500/10 border border-green-500/20">
        <div className="flex items-start space-x-3">
          <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-green-400 font-medium text-sm">Ready to Deploy</p>
            <p className="text-text-secondary text-sm mt-1">
              Your API configuration looks good. Click deploy to publish your API to the marketplace.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-text-primary mb-2">Publish AI API</h1>
        <p className="text-text-secondary">Share your AI model with the world and start earning</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
              currentStep >= step.id
                ? 'bg-accent border-accent text-black'
                : 'border-slate-600 text-text-secondary'
            }`}>
              <step.icon className="w-5 h-5" />
            </div>
            <div className="ml-3 hidden sm:block">
              <p className={`text-sm font-medium ${
                currentStep >= step.id ? 'text-text-primary' : 'text-text-secondary'
              }`}>
                {step.title}
              </p>
            </div>
            {index < steps.length - 1 && (
              <div className={`w-8 h-px mx-4 ${
                currentStep > step.id ? 'bg-accent' : 'bg-slate-600'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Form Content */}
      <div className="card">
        {currentStep === 1 && renderStep1()}
        {currentStep === 2 && renderStep2()}
        {currentStep === 3 && renderStep3()}
        {currentStep === 4 && renderStep4()}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <button
          onClick={handlePrevious}
          disabled={currentStep === 1}
          className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Previous
        </button>

        {currentStep < 4 ? (
          <button
            onClick={handleNext}
            className="btn-primary"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin mr-2 inline-block" />
                Deploying...
              </>
            ) : (
              <>
                <Upload className="w-5 h-5 mr-2" />
                Deploy API
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default PublishAPI;