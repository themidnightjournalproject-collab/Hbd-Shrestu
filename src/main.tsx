import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return {
      hasError: true,
      message: error instanceof Error ? error.message : 'Something went wrong rendering the scrapbook.',
    };
  }

  handleResetAndReload = async () => {
    try {
      indexedDB.deleteDatabase('birthday-keepsake-scrapbook-db');
      localStorage.removeItem('birthday_keepsake_last_saved');
    } catch {
      // Ignore storage errors when recovering
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#181a33] text-[#f5f2ff] p-6">
          <div className="max-w-md w-full bg-[#24274a] border border-[#6e7db3] rounded-[6px] p-6 text-center shadow-2xl space-y-3">
            <h1 className="font-display font-bold text-2xl text-white">
              Preview Recovery
            </h1>
            <p className="text-sm text-[#d9e0f7]">
              {this.state.message}
            </p>
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2 bg-[#4f367a] hover:bg-[#5e4291] text-white text-xs font-mono-tabular uppercase tracking-wider rounded-[3px] cursor-pointer"
              >
                Reload Preview
              </button>
              <button
                type="button"
                onClick={this.handleResetAndReload}
                className="px-4 py-2 bg-[#233c73] hover:bg-[#2c4b91] text-white text-xs font-mono-tabular uppercase tracking-wider rounded-[3px] cursor-pointer"
              >
                Reset Saved State
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
