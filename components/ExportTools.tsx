
import React from 'react';
import { ReviewAnalysis } from '../types';

interface ExportToolsProps {
  data: ReviewAnalysis[];
}

const ExportTools: React.FC<ExportToolsProps> = ({ data }) => {
  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `powerhub-analysis-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };

  const downloadCSV = () => {
    const headers = ['ID', 'Text', 'Sentiment', 'Confidence', 'Keywords', 'Timestamp'];
    const rows = data.map(r => [
      r.id,
      `"${r.text.replace(/"/g, '""')}"`,
      r.sentiment,
      r.confidence,
      `"${r.keywords.join(', ')}"`,
      r.timestamp
    ]);
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `powerhub-analysis-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const handlePrint = () => {
    window.print();
  };

  if (data.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <p className="text-sm font-bold text-slate-500 uppercase tracking-tighter mr-2">Export results:</p>
      <button 
        onClick={downloadJSON}
        className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-semibold rounded-lg hover:bg-slate-50 transition-all flex items-center gap-2"
      >
        <div className="w-2 h-2 rounded-full bg-powerPurple"></div>
        JSON
      </button>
      <button 
        onClick={downloadCSV}
        className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-semibold rounded-lg hover:bg-slate-50 transition-all flex items-center gap-2"
      >
        <div className="w-2 h-2 rounded-full bg-powerGreen"></div>
        CSV
      </button>
      <button 
        onClick={handlePrint}
        className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-semibold rounded-lg hover:bg-slate-50 transition-all flex items-center gap-2"
      >
        <div className="w-2 h-2 rounded-full bg-powerPink"></div>
        PDF Report
      </button>
    </div>
  );
};

export default ExportTools;
