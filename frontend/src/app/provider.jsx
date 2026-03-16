import { Provider, useSelector } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { store } from './store';
import { useEffect } from 'react';
import { selectDarkMode } from '../features/ui/uiSlice';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

// Component to apply theme class on mount & react to changes
function ThemeApplier({ children }) {
  const darkMode = useSelector(selectDarkMode);

  useEffect(() => {
    document.body.classList.toggle('light-mode', !darkMode);
  }, [darkMode]);

  return children;
}

// Toast styles that adapt to theme
function AdaptiveToaster() {
  const darkMode = useSelector(selectDarkMode);

  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3000,
        style: {
          background: darkMode ? '#1e293b' : '#ffffff',
          color: darkMode ? '#f1f5f9' : '#0f172a',
          border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          borderRadius: '12px',
          boxShadow: darkMode
            ? '0 4px 12px rgba(0, 0, 0, 0.3)'
            : '0 4px 12px rgba(0, 0, 0, 0.1)',
          fontSize: '14px',
          fontWeight: '500',
        },
        success: { iconTheme: { primary: '#22c55e', secondary: darkMode ? '#0a0f1c' : '#ffffff' } },
        error: { iconTheme: { primary: '#ef4444', secondary: darkMode ? '#0a0f1c' : '#ffffff' } },
      }}
    />
  );
}

export function AppProviders({ children }) {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <ThemeApplier>
            {children}
          </ThemeApplier>
          <AdaptiveToaster />
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  );
}

export default AppProviders;
