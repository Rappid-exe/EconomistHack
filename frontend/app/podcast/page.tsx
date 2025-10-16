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
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8 border-b-4 border-[#E3120B] pb-6">
          <h1 className="text-5xl font-serif font-bold text-black mb-2" style={{ fontFamily: 'Georgia, serif' }}>
            Your Podcast is Ready
          </h1>
          <p className="text-xl text-gray-700 font-serif" style={{ fontFamily: 'Georgia, serif' }}>
            Duration: ~{formatDuration(podcastData.duration)}
          </p>
        </div>

        {/* Audio Player Card */}
        <div className="bg-white border-2 border-black shadow-lg p-8 mb-8">
          <div className="flex items-center gap-4 mb-6 border-b-2 border-black pb-4">
            <div className="text-5xl">🎙️</div>
            <div>
              <h2 className="text-3xl font-serif font-bold text-black" style={{ fontFamily: 'Georgia, serif' }}>
                Your Personalized Economist Podcast
              </h2>
              <p className="text-gray-700 font-serif" style={{ fontFamily: 'Georgia, serif' }}>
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
              className="flex-1 py-3 bg-[#E3120B] text-white border-2 border-[#E3120B] hover:bg-[#C10F09] transition-colors font-serif font-bold"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              {showQuestions ? 'Hide' : 'Show'} Reflection Questions
            </button>
            <button
              onClick={() => router.push('/')}
              className="flex-1 py-3 bg-white text-black border-2 border-black hover:bg-gray-100 transition-colors font-serif font-bold"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Generate Another
            </button>
          </div>
        </div>

        {/* Reflection Questions */}
        {showQuestions && (
          <div className="bg-white border-2 border-black shadow-lg p-8 mb-8">
            <h3 className="text-3xl font-serif font-bold text-black mb-6 border-b-2 border-[#E3120B] pb-3" style={{ fontFamily: 'Georgia, serif' }}>
              Reflection Questions
            </h3>
            <div className="space-y-4">
              {podcastData.questions.map((question, index) => (
                <div
                  key={index}
                  className="p-4 border-l-4 border-[#E3120B] bg-gray-50"
                >
                  <p className="text-black font-serif" style={{ fontFamily: 'Georgia, serif' }}>
                    {question}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sources */}
        <div className="bg-white border-2 border-black shadow-lg p-8">
          <h3 className="text-3xl font-serif font-bold text-black mb-6 border-b-2 border-[#E3120B] pb-3" style={{ fontFamily: 'Georgia, serif' }}>
            Sources Used
          </h3>
          <div className="space-y-3">
            {podcastData.sources.map((source, index) => (
              <div
                key={index}
                className="p-4 border-l-4 border-[#E3120B] bg-gray-50 flex items-start gap-3"
              >
                <span className="text-2xl">
                  {source.type === 'podcast' ? '🎧' : '📄'}
                </span>
                <div>
                  <h4 className="font-serif font-bold text-black" style={{ fontFamily: 'Georgia, serif' }}>
                    {source.title}
                  </h4>
                  <p className="text-sm text-gray-700 font-serif" style={{ fontFamily: 'Georgia, serif' }}>
                    {source.type} • {source.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transcript (Optional) */}
        <details className="mt-8 bg-white border-2 border-black shadow-lg p-8">
          <summary className="text-2xl font-serif font-bold text-black cursor-pointer hover:text-[#E3120B] transition-colors" style={{ fontFamily: 'Georgia, serif' }}>
            View Full Transcript
          </summary>
          <div className="mt-6 border-t-2 border-gray-300 pt-6">
            <p className="text-black whitespace-pre-wrap font-serif leading-relaxed" style={{ fontFamily: 'Georgia, serif' }}>
              {podcastData.script}
            </p>
          </div>
        </details>
      </div>
    </div>
  );
}
