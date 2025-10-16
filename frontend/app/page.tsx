'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [interests, setInterests] = useState<string[]>([]);
  const [currentInterest, setCurrentInterest] = useState('');
  const [additionalContext, setAdditionalContext] = useState('');
  const [loading, setLoading] = useState(false);

  const predefinedInterests = [
    'AI & Technology',
    'Economics',
    'Climate Change',
    'Politics',
    'Business',
    'Science',
    'Culture',
    'Global Affairs'
  ];

  const toggleInterest = (interest: string) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter(i => i !== interest));
    } else {
      setInterests([...interests, interest]);
    }
  };

  const addCustomInterest = () => {
    if (currentInterest.trim() && !interests.includes(currentInterest.trim())) {
      setInterests([...interests, currentInterest.trim()]);
      setCurrentInterest('');
    }
  };

  const handleGenerate = async () => {
    if (interests.length === 0) {
      alert('Please select at least one interest');
      return;
    }

    setLoading(true);
    
    try {
      // Store interests in sessionStorage to pass to next page
      sessionStorage.setItem('interests', JSON.stringify(interests));
      sessionStorage.setItem('additionalContext', additionalContext);
      
      // Navigate to generation page
      router.push('/generate');
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Your Personal Economist Podcast
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            AI-powered podcasts tailored to your interests, powered by The Economist
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8">
          {/* Step 1: Select Interests */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">
              What interests you?
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              Select topics you'd like to hear about
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {predefinedInterests.map((interest) => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`px-4 py-3 rounded-lg font-medium transition-all ${
                    interests.includes(interest)
                      ? 'bg-blue-600 text-white shadow-lg scale-105'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>

            {/* Custom Interest Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={currentInterest}
                onChange={(e) => setCurrentInterest(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addCustomInterest()}
                placeholder="Add custom interest..."
                className="flex-1 px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
              />
              <button
                onClick={addCustomInterest}
                className="px-6 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
              >
                Add
              </button>
            </div>
          </div>

          {/* Selected Interests */}
          {interests.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
                Selected Topics ({interests.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full"
                  >
                    {interest}
                    <button
                      onClick={() => toggleInterest(interest)}
                      className="hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Additional Context */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
              Any specific focus? (Optional)
            </h3>
            <textarea
              value={additionalContext}
              onChange={(e) => setAdditionalContext(e.target.value)}
              placeholder="E.g., 'Focus on recent developments' or 'Explain like I'm new to this topic'"
              className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white resize-none"
              rows={3}
            />
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={loading || interests.length === 0}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-lg font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
          >
            {loading ? 'Preparing...' : 'Generate My Podcast'}
          </button>
        </div>

        {/* Features */}
        <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
          <div className="p-6">
            <div className="text-4xl mb-3">🎙️</div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
              AI-Powered
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Content synthesized from The Economist's articles and podcasts
            </p>
          </div>
          <div className="p-6">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
              Fast Generation
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Your personalized podcast ready in under 2 minutes
            </p>
          </div>
          <div className="p-6">
            <div className="text-4xl mb-3">🧠</div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
              Learn & Reflect
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Reflection questions to help you retain key insights
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
