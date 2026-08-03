import { useState, useCallback } from 'react';
import { financialHealthService } from '../services/financialHealthService';

export const useFinancialHealth = () => {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchDashboardData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await financialHealthService.getDashboardData();
      setData(response.data?.data || null);
    } catch (err) {
      setError(err.message || 'Failed to fetch financial health data');
      console.error('Error fetching financial health:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const fetchFullReport = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await financialHealthService.getFullReport();
      return response.data?.data;
    } catch (err) {
      setError(err.message || 'Failed to fetch full report');
      console.error('Error fetching full report:', err);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    data,
    isLoading,
    error,
    fetchDashboardData,
    fetchFullReport,
  };
};