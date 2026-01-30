
import React, { useState, useRef } from 'react';

interface ReviewInputProps {
  onAnalyze: (text?: string, imageData?: { base64: string, mimeType: string }) => void;
  isLoading: boolean;
}

const ReviewInput: React.FC<ReviewInputProps> = ({ onAnalyze, isLoading }) => {
  const [comment, setComment] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageRaw, setImageRaw] = useState<{ base64: string, mimeType: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setImagePreview(result);
        setImageRaw({
          base64: result.split(',')[1],
          mimeType: file.type
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    setImageRaw(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (comment.trim() || imageRaw) {
      onAnalyze(comment.trim() || undefined, imageRaw || undefined);
      setComment('');
      removeImage();
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
        <span className="w-2 h-6 bg-powerPurple rounded-full"></span>
        Post a Review
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Text Input */}
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="What did you think of your purchase? (e.g. 'This power bank is fast!')"
          className="w-full h-24 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-powerPurple/20 focus:border-powerPurple outline-none transition-all resize-none text-slate-700 text-sm"
        />

        {/* Image Preview Area */}
        {imagePreview && (
          <div className="relative group w-full aspect-video rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
            <img src={imagePreview} alt="Preview" className="w-full h-full object-contain" />
            <button
              type="button"
              onClick={removeImage}
              className="absolute top-2 right-2 p-2 bg-white/90 backdrop-blur rounded-full text-slate-600 hover:text-red-500 shadow-sm transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
              </svg>
            </button>
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              disabled={isLoading}
              onClick={() => fileInputRef.current?.click()}
              className="w-full sm:w-auto px-4 py-2.5 text-sm font-semibold text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {imagePreview ? 'Change Photo' : 'Attach Item Photo'}
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageUpload}
              accept="image/*"
              className="hidden"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || (!comment.trim() && !imageRaw)}
            className={`w-full sm:w-auto px-10 py-3 rounded-xl font-bold text-white shadow-lg transition-all ${
              isLoading || (!comment.trim() && !imageRaw)
              ? 'bg-slate-300 cursor-not-allowed shadow-none' 
              : 'bg-gradient-to-r from-powerPurple to-powerPink hover:scale-[1.02] active:scale-95 shadow-powerPink/20'
            }`}
          >
            {isLoading ? 'Analyzing...' : 'Submit Review'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReviewInput;
