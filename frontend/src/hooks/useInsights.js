import { useState, useCallback } from 'react';
import { analyticsService } from '../services/analyticsService';

export const useInsights = () => {
  const [insights, setInsights] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchInsights = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await analyticsService.getFullReport();
      const data = response.data?.data || {};
      
      setInsights(Array.isArray(data.insights) ? data.insights : []);
      setRecommendations(Array.isArray(data.recommendations) ? data.recommendations : []);
      setAlerts(Array.isArray(data.alerts) ? data.alerts : []);
    } catch (err) {
      setError(err.message || 'Failed to fetch insights');
      console.error('Error fetching insights:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    insights,
    recommendations,
    alerts,
    isLoading,
    error,
    fetchInsights,
  };
};