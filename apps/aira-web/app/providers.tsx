'use client';

import { useEffect } from 'react';
import { QueryClientProvider, queryClient, authStore } from '@repo/core';
import { verifyAuthState } from '@/lib/api';

// Initialize API client on module load
import '@/lib/api';

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  // Verify auth state on mount by calling /users/me API
  // This works with HttpOnly cookies since browser sends them automatically
  useEffect(() => {
    // Optimistic check: if persisted state says authenticated,
    // unblock the UI immediately to prevent spinner hang on refresh
    const state = authStore.getState();
    if (state.isAuthenticated) {
      authStore.setState({ isLoading: false });
    }
    verifyAuthState();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
