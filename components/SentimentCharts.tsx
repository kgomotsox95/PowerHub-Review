
import React from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as ReTooltip
} from 'recharts';
import { ReviewAnalysis, Sentiment } from '../types';

interface SentimentChartsProps {
  data: ReviewAnalysis[];
}

const SentimentCharts: React.FC<SentimentChartsProps> = ({ data }) => {
  const counts = data.reduce((acc, curr) => {
    acc[curr.sentiment] = (acc[curr.sentiment] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const pieData = [
    { name: 'Positive', value: counts[Sentiment.POSITIVE] || 0, color: '#10b981' },
    { name: 'Negative', value: counts[Sentiment.NEGATIVE] || 0, color: '#ec4899' },
    { name: 'Neutral', value: counts[Sentiment.NEUTRAL] || 0, color: '#8b5cf6' },
  ];

  const productDataMap = data.reduce((acc, curr) => {
    const prod = curr.productType || 'Unknown';
    if (!acc[prod]) acc[prod] = { name: prod, Positive: 0, Negative: 0, Neutral: 0 };
    acc[prod][curr.sentiment]++;
    return acc;
  }, {} as Record<string, any>);

  const barData = Object.values(productDataMap);

  if (data.length === 0) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
        <p>No data to visualize. Start by adding a review.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-md font-bold text-slate-700 mb-6">Sentiment Distribution</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
              />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-md font-bold text-slate-700 mb-6">Sentiment by Product Category</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <ReTooltip cursor={{fill: '#f8fafc'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
              <Bar dataKey="Positive" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
              <Bar dataKey="Neutral" stackId="a" fill="#8b5cf6" radius={[0, 0, 0, 0]} />
              <Bar dataKey="Negative" stackId="a" fill="#ec4899" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default SentimentCharts;
