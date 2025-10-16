'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function GeneratePage() {
  const router = useRouter();
  const [status, setStatus] = useState('Analyzing your interests...');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    generatePodcast();
  }, []);

  const generatePodcast = async () => {
    try {
      // Get interests from sessionStorage
      const interestsStr = sessionStorage.getItem('interests');
      const additionalContext = sessionStorage.getItem('additionalContext') || '';
      
      if (!interestsStr) {
        router.push('/');
        return;
      }

      const interests = JSON.parse(interestsStr);

      // Step 1: Analyze interests
      setStatus('Analyzing your interests...');
      setProgress(20);
      
      const analyzeRes = await fetch('http://localhost:8000/api/analyze-interests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ interests, additional_context: additionalContext })
      });
      
      if (!analyzeRes.ok) throw new Error('Failed to analyze interests');
      const analyzeData = await analyzeRes.json();

      // Step 2: Generate script
      setStatus('Retrieving relevant content from The Economist...');
      setProgress(40);
      
      await new Promise(resolve => setTimeout(resolve, 1000)); // Brief pause for UX
      
      const scriptRes = await fetch('http://localhost:8000/api/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: analyzeData.query, num_sources: 5 })
      });
      
      if (!scriptRes.ok) throw new Error('Failed to generate script');
      const scriptData = await scriptRes.json();

      // Step 3: Synthesize audio
      setStatus('Creating your personalized podcast audio...');
      setProgress(70);
      
      const audioRes = await fetch('http://localhost:8000/api/synthesize-audio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ script: scriptData.script })
      });
      
      if (!audioRes.ok) throw new Error('Failed to synthesize audio');
      const audioData = await audioRes.json();

      // Step 4: Generate questions
      setStatus('Generating reflection questions...');
      setProgress(90);
      
      const questionsRes = await fetch('http://localhost:8000/api/generate-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ script: scriptData.script, num_questions: 3 })
      });
      
      if (!questionsRes.ok) throw new Error('Failed to generate questions');
      const questionsData = await questionsRes.json();

      // Store results
      sessionStorage.setItem('podcastData', JSON.stringify({
        script: scriptData.script,
        sources: scriptData.sources,
        audioUrl: audioData.audio_url,
        duration: audioData.duration,
        questions: questionsData.questions
      }));

      setStatus('Complete! Redirecting...');
      setProgress(100);
      
      // Navigate to podcast page
      setTimeout(() => router.push('/podcast'), 500);

    } catch (err: any) {
      console.error('Generation error:', err);
      setError(err.message || 'Something went wrong. Please try again.');
      setProgress(0);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-12 text-center">
          {error ? (
            <>
              <div className="text-6xl mb-6">❌</div>
              <h2 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-4">
                Generation Failed
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mb-8">
                {error}
              </p>
              <button
                onClick={() => router.push('/')}
                className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Try Again
              </button>
            </>
          ) : (
            <>
              {/* Animated Icon */}
              <div className="text-6xl mb-6 animate-bounce">
                🎙️
              </div>

              {/* Status */}
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                {status}
              </h2>

              {/* Progress Bar */}
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-4 mb-8 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-600 to-blue-700 h-full transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Progress Percentage */}
              <p className="text-slate-600 dark:text-slate-400 text-lg font-semibold">
                {progress}%
              </p>

              {/* Tip */}
              <p className="mt-8 text-sm text-slate-500 dark:text-slate-400">
                💡 Tip: This usually takes 1-2 minutes
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
