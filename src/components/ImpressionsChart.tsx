import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import './ImpressionsChart.css';

interface ImpressionsChartProps {
  data: Array<{ time: string; value: number }>;
}

export const ImpressionsChart: React.FC<ImpressionsChartProps> = ({ data }) => {
  return (
    <div className="chart-container">
      <h2 className="chart-title">Impressions Over Time</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis 
            dataKey="time" 
            stroke="#999" 
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="#999" 
            style={{ fontSize: '12px' }}
            label={{ value: 'Impressions', angle: -90, position: 'insideLeft', fill: '#999' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1a1a1a', 
              border: '1px solid #333',
              borderRadius: '8px',
              color: '#fff'
            }}
            formatter={(value: number) => [value.toLocaleString(), 'Impressions']}
          />
          <Legend 
            wrapperStyle={{ color: '#999' }}
            formatter={() => 'Impressions'}
          />
          <Bar 
            dataKey="value" 
            fill="#46d369" 
            radius={[8, 8, 0, 0]}
            name="Impressions"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
