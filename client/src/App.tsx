import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from '@/components/ui/tooltip';
import { AppRouter } from '@/routes';
import { Toaster } from 'sonner';
import { FloatingMusicPlayer } from '@/components/layout/FloatingMusicPlayer';
import { useAuthInit } from '@/hooks';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function App() {
  // Initialize auth on app load (restore session if token exists)
  useAuthInit();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="dark">
          <AppRouter />
          <Toaster theme="dark" position="top-right" />
          <FloatingMusicPlayer />
        </div>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
