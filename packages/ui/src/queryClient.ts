'use client';

import { QueryClient } from "@tanstack/react-query";

// Only mutations are used (contact and newsletter forms).
export const queryClient = new QueryClient({
  defaultOptions: {
    mutations: {
      retry: false,
    },
  },
});
