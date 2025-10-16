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
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12 border-b-4 border-[#E3120B] pb-8">
          <h1 className="text-6xl font-serif font-bold text-black mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            The Economist
          </h1>
          <h2 className="text-3xl font-serif text-black mb-2" style={{ fontFamily: 'Georgia, serif' }}>
            Your Personal Podcast
          </h2>
          <p className="text-lg text-gray-700 font-serif" style={{ fontFamily: 'Georgia, serif' }}>
            AI-powered audio tailored to your interests
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white border-2 border-black shadow-lg p-8">
          {/* Step 1: Select Interests */}
          <div className="mb-8">
            <h2 className="text-3xl font-serif font-bold text-black mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              What interests you?
            </h2>
            <p className="text-gray-700 mb-6 font-serif" style={{ fontFamily: 'Georgia, serif' }}>
              Select topics you'd like to hear about
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {predefinedInterests.map((interest) => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={`px-4 py-3 border-2 font-serif transition-all ${
                    interests.includes(interest)
                      ? 'bg-[#E3120B] text-white border-[#E3120B] shadow-lg'
                      : 'bg-white text-black border-black hover:bg-gray-100'
                  }`}
                  style={{ fontFamily: 'Georgia, serif' }}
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
                className="flex-1 px-4 py-2 border-2 border-black focus:ring-2 focus:ring-[#E3120B] focus:border-[#E3120B] font-serif text-gray-900"
                style={{ fontFamily: 'Georgia, serif' }}
              />
              <button
                onClick={addCustomInterest}
                className="px-6 py-2 bg-black text-white border-2 border-black hover:bg-gray-800 transition-colors font-serif"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Add
              </button>
            </div>
          </div>

          {/* Selected Interests */}
          {interests.length > 0 && (
            <div className="mb-8">
              <h3 className="text-xl font-serif font-bold text-black mb-3" style={{ fontFamily: 'Georgia, serif' }}>
                Selected Topics ({interests.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#E3120B] text-white border-2 border-[#E3120B] font-serif"
                    style={{ fontFamily: 'Georgia, serif' }}
                  >
                    {interest}
                    <button
                      onClick={() => toggleInterest(interest)}
                      className="hover:text-gray-200 font-bold text-xl"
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
            <h3 className="text-xl font-serif font-bold text-black mb-3" style={{ fontFamily: 'Georgia, serif' }}>
              Any specific focus? (Optional)
            </h3>
            <textarea
              value={additionalContext}
              onChange={(e) => setAdditionalContext(e.target.value)}
              placeholder="E.g., 'Focus on recent developments' or 'Explain like I'm new to this topic'"
              className="w-full px-4 py-3 border-2 border-black focus:ring-2 focus:ring-[#E3120B] focus:border-[#E3120B] resize-none font-serif text-gray-900"
              style={{ fontFamily: 'Georgia, serif' }}
              rows={3}
            />
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={loading || interests.length === 0}
            className="w-full py-4 bg-[#E3120B] text-white text-xl font-serif font-bold border-2 border-[#E3120B] hover:bg-[#C10F09] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {loading ? 'Preparing...' : 'Generate My Podcast'}
          </button>
        </div>

        {/* Features */}
        <div className="mt-12 grid md:grid-cols-3 gap-6 text-center border-t-2 border-black pt-8">
          <div className="p-6 border-2 border-black bg-white">
            <div className="text-4xl mb-3">🎙️</div>
            <h3 className="font-serif font-bold text-black mb-2 text-lg" style={{ fontFamily: 'Georgia, serif' }}>
              AI-Powered
            </h3>
            <p className="text-gray-700 text-sm font-serif" style={{ fontFamily: 'Georgia, serif' }}>
              Content synthesized from The Economist's articles and podcasts
            </p>
          </div>
          <div className="p-6 border-2 border-black bg-white">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="font-serif font-bold text-black mb-2 text-lg" style={{ fontFamily: 'Georgia, serif' }}>
              Fast Generation
            </h3>
            <p className="text-gray-700 text-sm font-serif" style={{ fontFamily: 'Georgia, serif' }}>
              Your personalized podcast ready in under 2 minutes
            </p>
          </div>
          <div className="p-6 border-2 border-black bg-white">
            <div className="text-4xl mb-3">🧠</div>
            <h3 className="font-serif font-bold text-black mb-2 text-lg" style={{ fontFamily: 'Georgia, serif' }}>
              Learn & Reflect
            </h3>
            <p className="text-gray-700 text-sm font-serif" style={{ fontFamily: 'Georgia, serif' }}>
              Reflection questions to help you retain key insights
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
