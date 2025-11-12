export interface AdMetrics {
  timestamp: number;
  ctr: number; // Click-through rate (percentage)
  impressions: number;
  fillRate: number; // Percentage
  revenue: number;
}

export interface MetricHistory {
  ctr: Array<{ time: string; value: number }>;
  impressions: Array<{ time: string; value: number }>;
  fillRate: Array<{ time: string; value: number }>;
  revenue: Array<{ time: string; value: number }>;
}

export interface WebSocketMessage {
  type: 'metrics';
  data: AdMetrics;
}

export interface MetricCardProps {
  title: string;
  value: number | string;
  unit?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon?: string;
}
