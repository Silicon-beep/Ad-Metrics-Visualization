import React from 'react';
import { useWebSocket } from '../hooks/useWebSocket';
import { MetricCard } from './MetricCard';
import { CTRChart } from './CTRChart';
import { ImpressionsChart } from './ImpressionsChart';
import { FillRateWidget } from './FillRateWidget';
import './Dashboard.css';

export const Dashboard: React.FC = () => {
  const { metrics, history, isConnected, useFallback } = useWebSocket();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="logo">
          <h1>📊 Ad Metrics</h1>
        </div>
        <nav className="nav">
          <a href="#" className="nav-item active">
            <span className="nav-icon">📈</span>
            <span className="nav-text">Dashboard</span>
          </a>
          <a href="#" className="nav-item">
            <span className="nav-icon">📊</span>
            <span className="nav-text">Analytics</span>
          </a>
          <a href="#" className="nav-item">
            <span className="nav-icon">💰</span>
            <span className="nav-text">Revenue</span>
          </a>
          <a href="#" className="nav-item">
            <span className="nav-icon">⚙️</span>
            <span className="nav-text">Settings</span>
          </a>
        </nav>
        <div className="connection-status">
          <div className={`status-indicator ${isConnected ? 'connected' : 'disconnected'}`}>
            <span className="status-dot"></span>
            <span className="status-text">
              {isConnected ? 'Live Connection' : useFallback ? 'Demo Mode' : 'Connecting...'}
            </span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="header">
          <h2 className="page-title">Real-Time Ad Performance</h2>
          <div className="header-info">
            <span className="last-update">
              {metrics ? new Date(metrics.timestamp).toLocaleTimeString() : '--:--:--'}
            </span>
          </div>
        </header>

        <div className="metrics-grid">
          <MetricCard
            title="CTR"
            value={metrics?.ctr.toFixed(2) || '--'}
            unit="%"
            trend="up"
            icon="🎯"
          />
          <MetricCard
            title="Impressions"
            value={metrics ? formatNumber(metrics.impressions) : '--'}
            trend="up"
            icon="👁️"
          />
          <MetricCard
            title="Revenue"
            value={metrics ? formatCurrency(metrics.revenue) : '--'}
            trend="up"
            icon="💰"
          />
          <MetricCard
            title="Fill Rate"
            value={metrics?.fillRate.toFixed(1) || '--'}
            unit="%"
            trend="neutral"
            icon="📊"
          />
        </div>

        <div className="charts-container">
          <div className="chart-row">
            <div className="chart-item">
              <CTRChart data={history.ctr} />
            </div>
            <div className="chart-item">
              <ImpressionsChart data={history.impressions} />
            </div>
          </div>
          <div className="chart-row">
            <div className="chart-item widget">
              <FillRateWidget fillRate={metrics?.fillRate || 0} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
