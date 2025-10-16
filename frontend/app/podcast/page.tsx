'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface PodcastData {
  script: string;
  sources: Array<{ title: string; type: string; date: string }>;
  audioUrl: string;
  duration: number;
  questions: string[];
}

export default function PodcastPage() {
  const router = useRouter();
  const [podcastData, setPodcastData] = useState<PodcastData | null>(null);
  const [showQuestions, setShowQuestions] = useState(false);

  useEffect(() => {
    const dataStr = sessionStorage.getItem('podcastData');
    if (!dataStr) {
      router.push('/');
      return;
    }
    setPodcastData(JSON.parse(dataStr));
  }, [router]);

  if (!podcastData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
        <div className="text-2xl text-slate-600 dark:text-slate-300">Loading...</div>
      </div>
    );
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Your Podcast is Ready! 🎉
          </h1>
          <p className="text-slate-600 dark:text-slate-300">
            Duration: ~{formatDuration(podcastData.duration)}
          </p>
        </div>

        {/* Audio Player Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="text-5xl">🎙️</div>
            <div>
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
                Your Personalized Economist Podcast
              </h2>
              <p className="text-slate-600 dark:text-slate-300">
                Based on {podcastData.sources.length} sources
              </p>
            </div>
          </div>

          {/* Audio Player */}
          <audio
            controls
            className="w-full mb-6"
            src={`http://localhost:8000${podcastData.audioUrl}`}
          >
            Your browser does not support the audio element.
          </audio>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => setShowQuestions(!showQuestions)}
              className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              {showQuestions ? 'Hide' : 'Show'} Reflection Questions
            </button>
            <button
              onClick={() => router.push('/')}
              className="flex-1 py-3 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors font-semibold"
            >
              Generate Another
            </button>
          </div>
        </div>

        {/* Reflection Questions */}
        {showQuestions && (
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 mb-8 animate-in fade-in duration-300">
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">
              Reflection Questions 🧠
            </h3>
            <div className="space-y-4">
              {podcastData.questions.map((question, index) => (
                <div
                  key={index}
                  className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg"
                >
                  <p className="text-slate-800 dark:text-slate-200">
                    {question}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sources */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8">
          <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-6">
            Sources Used 📚
          </h3>
          <div className="space-y-3">
            {podcastData.sources.map((source, index) => (
              <div
                key={index}
                className="p-4 bg-slate-50 dark:bg-slate-700 rounded-lg flex items-start gap-3"
              >
                <span className="text-2xl">
                  {source.type === 'podcast' ? '🎧' : '📄'}
                </span>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white">
                    {source.title}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {source.type} • {source.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transcript (Optional) */}
        <details className="mt-8 bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8">
          <summary className="text-xl font-semibold text-slate-900 dark:text-white cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            View Full Transcript
          </summary>
          <div className="mt-6 prose dark:prose-invert max-w-none">
            <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
              {podcastData.script}
            </p>
          </div>
        </details>
      </div>
    </div>
  );
}
