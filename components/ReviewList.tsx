
import React from 'react';
import { ReviewAnalysis, Sentiment } from '../types';

interface ReviewListProps {
  reviews: ReviewAnalysis[];
}

const ReviewList: React.FC<ReviewListProps> = ({ reviews }) => {
  if (reviews.length === 0) return null;

  const getSentimentStyles = (s: Sentiment) => {
    switch (s) {
      case Sentiment.POSITIVE: return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case Sentiment.NEGATIVE: return 'bg-pink-50 text-pink-700 border-pink-100';
      case Sentiment.NEUTRAL: return 'bg-violet-50 text-violet-700 border-violet-100';
      default: return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
        Activity Log
        <span className="text-xs font-normal text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">{reviews.length} total</span>
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <div key={review.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col overflow-hidden hover:shadow-md transition-shadow">
            {/* Product Image Header */}
            {review.productImageUrl && (
              <div className="w-full aspect-video bg-slate-100 relative group overflow-hidden">
                <img src={review.productImageUrl} alt="Product" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-[10px] font-bold text-slate-600 shadow-sm">
                  Product Image
                </div>
              </div>
            )}
            
            <div className="p-5 flex flex-col flex-1">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border tracking-wider ${getSentimentStyles(review.sentiment)}`}>
                  {review.sentiment}
                </span>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">Score</p>
                  <p className={`text-sm font-black ${review.confidence > 0.8 ? 'text-powerGreen' : 'text-slate-700'}`}>
                    {(review.confidence * 100).toFixed(0)}%
                  </p>
                </div>
              </div>
              
              <p className="text-sm text-slate-700 mb-4 line-clamp-3 leading-relaxed font-medium italic">
                "{review.text}"
              </p>

              <div className="mt-auto space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {review.keywords.slice(0, 4).map((kw, i) => (
                    <span key={i} className="px-2 py-1 bg-slate-50 text-slate-500 text-[10px] rounded-md font-semibold border border-slate-100">
                      #{kw.toLowerCase()}
                    </span>
                  ))}
                </div>
                
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100/50">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Visual & Context Analysis</p>
                  <p className="text-xs text-slate-600 leading-relaxed italic">
                    {review.explanation}
                  </p>
                  <div className="mt-2 pt-2 border-t border-slate-200/50 flex items-center justify-between">
                     <span className="text-[10px] font-bold text-powerPurple px-2 py-0.5 bg-powerPurple/5 rounded-full">
                       {review.productType || 'Product'}
                     </span>
                     <span className="text-[10px] text-slate-400">
                       {new Date(review.timestamp).toLocaleDateString()}
                     </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewList;
