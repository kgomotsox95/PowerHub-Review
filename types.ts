
export enum Sentiment {
  POSITIVE = 'Positive',
  NEGATIVE = 'Negative',
  NEUTRAL = 'Neutral'
}

export interface ReviewAnalysis {
  id: string;
  text: string;
  sentiment: Sentiment;
  confidence: number;
  keywords: string[];
  explanation: string;
  timestamp: string;
  productType?: 'Charger' | 'Cable' | 'PowerBank' | 'Unknown';
  productImageUrl?: string; // Base64 representation for display
}

export interface DashboardStats {
  total: number;
  positive: number;
  negative: number;
  neutral: number;
  avgConfidence: number;
}
