import { useState, useCallback } from 'react';

interface UseLoadingReturn {
  isLoading: boolean;
  setIsLoading: (value: boolean) => void;
  startLoading: () => void;
  stopLoading: () => void;
}

export const useLoading = (): UseLoadingReturn => {
  const [isLoading, setIsLoading] = useState(false);

  const startLoading = useCallback(() => {
    setIsLoading(true);
  }, []);

  const stopLoading = useCallback(() => {
    setIsLoading(false);
  }, []);

  return {
    isLoading,
    setIsLoading,
    startLoading,
    stopLoading,
  };
};
