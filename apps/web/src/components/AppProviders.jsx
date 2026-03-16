'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { io } from 'socket.io-client';

// Standard Query Client Configuration
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

/**
 * ByLian Gadget - Core Provider Wrapper
 * Handles Global State, Real-time Channels, and Notifications.
 */
export default function AppProviders({ children }) {
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    // INITIALIZING GLOBAL SOCKET (Real-time stock & orders)
    const newSocket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:4005');
    setSocket(newSocket);

    newSocket.on('stock_update', (data) => {
        // Optimistic UI updates or shared state sync here
        console.log('📦 Live Stock Update:', data);
    });

    return () => newSocket.close();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster 
        position="top-right" 
        toastOptions={{
          style: { background: '#121214', color: '#fff', border: '1px solid #ffffff10' },
          success: { iconTheme: { primary: '#D4AF37', secondary: 'black' } }
        }}
      />
      {children}
    </QueryClientProvider>
  );
}
