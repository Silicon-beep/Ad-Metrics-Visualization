import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import './CTRChart.css';

interface CTRChartProps {
  data: Array<{ time: string; value: number }>;
}

export const CTRChart: React.FC<CTRChartProps> = ({ data }) => {
  return (
    <div className="chart-container">
      <h2 className="chart-title">Click-Through Rate (CTR)</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#333" />
          <XAxis 
            dataKey="time" 
            stroke="#999" 
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="#999" 
            style={{ fontSize: '12px' }}
            label={{ value: 'CTR (%)', angle: -90, position: 'insideLeft', fill: '#999' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1a1a1a', 
              border: '1px solid #333',
              borderRadius: '8px',
              color: '#fff'
            }}
            formatter={(value: number) => [`${value.toFixed(2)}%`, 'CTR']}
          />
          <Legend 
            wrapperStyle={{ color: '#999' }}
            formatter={() => 'CTR'}
          />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke="#e50914" 
            strokeWidth={3}
            dot={{ fill: '#e50914', r: 4 }}
            activeDot={{ r: 6 }}
            name="CTR"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
