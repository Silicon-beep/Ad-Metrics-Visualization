import { useState, useEffect, useCallback, useRef } from 'react';
import { AdMetrics, MetricHistory, WebSocketMessage } from '../types/metrics';

const WS_URL = 'ws://localhost:8080';
const MAX_HISTORY_LENGTH = 20;

// Generate dummy data for fallback
const generateDummyMetrics = (): AdMetrics => ({
  timestamp: Date.now(),
  ctr: Math.random() * 5 + 2, // 2-7%
  impressions: Math.floor(Math.random() * 10000) + 5000,
  fillRate: Math.random() * 20 + 75, // 75-95%
  revenue: Math.random() * 500 + 200, // $200-$700
});

const formatTime = (timestamp: number): string => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit' 
  });
};

export const useWebSocket = () => {
  const [metrics, setMetrics] = useState<AdMetrics | null>(null);
  const [history, setHistory] = useState<MetricHistory>({
    ctr: [],
    impressions: [],
    fillRate: [],
    revenue: [],
  });
  const [isConnected, setIsConnected] = useState(false);
  const [useFallback, setUseFallback] = useState(false);
  
  const wsRef = useRef<WebSocket | null>(null);
  const fallbackIntervalRef = useRef<number | null>(null);
  const reconnectTimeoutRef = useRef<number | null>(null);

  const addToHistory = useCallback((newMetrics: AdMetrics) => {
    const timeStr = formatTime(newMetrics.timestamp);
    
    setHistory(prev => ({
      ctr: [...prev.ctr.slice(-MAX_HISTORY_LENGTH + 1), { time: timeStr, value: newMetrics.ctr }],
      impressions: [...prev.impressions.slice(-MAX_HISTORY_LENGTH + 1), { time: timeStr, value: newMetrics.impressions }],
      fillRate: [...prev.fillRate.slice(-MAX_HISTORY_LENGTH + 1), { time: timeStr, value: newMetrics.fillRate }],
      revenue: [...prev.revenue.slice(-MAX_HISTORY_LENGTH + 1), { time: timeStr, value: newMetrics.revenue }],
    }));
  }, []);

  const handleMessage = useCallback((data: AdMetrics) => {
    setMetrics(data);
    addToHistory(data);
  }, [addToHistory]);

  const startFallbackMode = useCallback(() => {
    console.log('Starting fallback mode with dummy data');
    setUseFallback(true);
    
    // Generate initial data
    const initialMetrics = generateDummyMetrics();
    handleMessage(initialMetrics);
    
    // Update every 3 seconds
    fallbackIntervalRef.current = setInterval(() => {
      const dummyMetrics = generateDummyMetrics();
      handleMessage(dummyMetrics);
    }, 3000) as unknown as number;
  }, [handleMessage]);

  const connectWebSocket = useCallback(() => {
    try {
      const ws = new WebSocket(WS_URL);
      wsRef.current = ws;

      ws.onopen = () => {
        console.log('WebSocket connected');
        setIsConnected(true);
        setUseFallback(false);
        
        // Clear fallback interval if it exists
        if (fallbackIntervalRef.current) {
          clearInterval(fallbackIntervalRef.current);
          fallbackIntervalRef.current = null;
        }
      };

      ws.onmessage = (event) => {
        try {
          const message: WebSocketMessage = JSON.parse(event.data);
          if (message.type === 'metrics' && message.data) {
            handleMessage(message.data);
          }
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
      };

      ws.onclose = () => {
        console.log('WebSocket disconnected');
        setIsConnected(false);
        wsRef.current = null;
        
        // Try to reconnect after 5 seconds, or start fallback
        reconnectTimeoutRef.current = setTimeout(() => {
          console.log('Attempting to reconnect...');
          connectWebSocket();
        }, 5000) as unknown as number;
      };
    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
      startFallbackMode();
    }
  }, [handleMessage, startFallbackMode]);

  useEffect(() => {
    // Try to connect to WebSocket
    connectWebSocket();
    
    // If not connected after 3 seconds, start fallback mode
    const fallbackTimeout = setTimeout(() => {
      if (!isConnected && !useFallback) {
        startFallbackMode();
      }
    }, 3000);

    return () => {
      clearTimeout(fallbackTimeout);
      
      if (wsRef.current) {
        wsRef.current.close();
      }
      
      if (fallbackIntervalRef.current) {
        clearInterval(fallbackIntervalRef.current);
      }
      
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    metrics,
    history,
    isConnected,
    useFallback,
  };
};
