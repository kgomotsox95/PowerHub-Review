
import React, { useState, useEffect } from 'react';
import { ReviewAnalysis, Sentiment } from './types';
import { analyzeProductReview } from './geminiService';
import Header from './components/Header';
import ReviewInput from './components/ReviewInput';
import SentimentCharts from './components/SentimentCharts';
import ReviewList from './components/ReviewList';
import ExportTools from './components/ExportTools';

const App: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewAnalysis[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('ph_reviews_v2');
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load reviews from cache");
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('ph_reviews_v2', JSON.stringify(reviews));
  }, [reviews]);

  const handleReviewSubmission = async (text?: string, imageData?: { base64: string, mimeType: string }) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await analyzeProductReview(text, imageData);
      setReviews(prev => [result, ...prev].slice(0, 100));
    } catch (err: any) {
      setError(err.message || "Something went wrong during analysis.");
    } finally {
      setIsLoading(false);
    }
  };

  const clearAll = () => {
    if (confirm("Clear all analysis history?")) {
      setReviews([]);
    }
  };

  const stats = {
    total: reviews.length,
    positive: reviews.filter(r => r.sentiment === Sentiment.POSITIVE).length,
    negative: reviews.filter(r => r.sentiment === Sentiment.NEGATIVE).length,
    neutral: reviews.filter(r => r.sentiment === Sentiment.NEUTRAL).length,
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] pb-20">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Summary Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              Sentiment <span className="bg-clip-text text-transparent bg-gradient-to-r from-powerPurple to-powerPink">Insights</span>
            </h2>
            <p className="text-slate-500 max-w-xl text-sm font-medium mt-1">
              Analyze product quality and customer satisfaction using multimodal AI. Submit text, photos, or both for deep analysis.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 md:gap-4">
            <div className="bg-white px-5 py-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
              <span className="text-xl font-black text-powerPurple">{stats.total}</span>
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Total</span>
            </div>
            <div className="bg-white px-5 py-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center border-b-2 border-b-powerGreen">
              <span className="text-xl font-black text-powerGreen">{stats.positive}</span>
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Happy</span>
            </div>
            <div className="bg-white px-5 py-3 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center border-b-2 border-b-powerPink">
              <span className="text-xl font-black text-powerPink">{stats.negative}</span>
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Sad</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-1 sticky top-24 z-40">
            <ReviewInput onAnalyze={handleReviewSubmission} isLoading={isLoading} />
            
            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-xs font-bold animate-pulse">
                {error}
              </div>
            )}

            <div className="mt-6 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <h4 className="font-bold text-slate-700 text-sm mb-3 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-powerGreen"></div>
                How it works
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Gemini processes your <strong>Product Photo</strong> and <strong>Comment</strong> simultaneously. It looks for physical wear, packaging quality, and context clues to verify the sentiment expressed in your text.
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <SentimentCharts data={reviews} />
          </div>
        </div>

        <div className="space-y-6 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
             <ExportTools data={reviews} />
             {reviews.length > 0 && (
               <button 
                 onClick={clearAll}
                 className="text-xs font-black text-slate-400 hover:text-red-500 transition-colors uppercase tracking-widest"
               >
                 Purge History
               </button>
             )}
          </div>
          
          <ReviewList reviews={reviews} />
        </div>
      </main>

      {isLoading && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-md px-8 py-4 rounded-2xl shadow-2xl border border-white/10 flex items-center gap-4 z-[100]">
          <div className="w-5 h-5 border-[3px] border-powerPink border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm font-black text-white tracking-widest uppercase">Analyzing Experience...</span>
        </div>
      )}
    </div>
  );
};

export default App;
