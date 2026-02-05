/**
 * Hook for fetching and managing sponsor status
 */

import { useState, useEffect } from 'react';

export function useSponsorStatus() {
  const [isSponsor, setIsSponsor] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchSponsorStatus = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/github/sponsor-status');
      const data = await response.json();
      setIsSponsor(data.isSponsor || false);
    } catch (error) {
      console.error('Error fetching sponsor status:', error);
      setIsSponsor(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSponsorStatus();
  }, []);

  const refresh = () => {
    fetchSponsorStatus();
  };

  return {
    isSponsor,
    loading,
    refresh,
  };
}
