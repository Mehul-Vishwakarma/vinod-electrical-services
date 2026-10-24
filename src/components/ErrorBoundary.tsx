import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Graceful error logging
    console.error('Unhandled runtime error in application:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '24px', background: '#0b1c2c', color: '#ffffff', fontFamily: 'sans-serif' }}>
          <div style={{ maxWidth: '480px', width: '100%', background: '#112233', border: '1px solid #2c4c6a', borderRadius: '16px', padding: '32px', textAlign: 'center' }}>
            <div style={{ width: '48px', height: '48px', margin: '0 auto 16px', borderRadius: '50%', background: 'rgba(244,189,50,0.18)', display: 'grid', placeItems: 'center', color: '#f4bd32' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 9v4m0 4h.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
              </svg>
            </div>
            <h1 style={{ fontSize: '22px', fontWeight: 800, margin: '0 0 10px', color: '#ffffff' }}>
              Something went wrong
            </h1>
            <p style={{ fontSize: '14px', color: '#9eb0be', margin: '0 0 24px', lineHeight: 1.6 }}>
              An unexpected error occurred. Please reload the page or return to the homepage.
            </p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              <button
                type="button"
                onClick={() => window.location.reload()}
                style={{ padding: '10px 18px', background: '#f4bd32', color: '#0b1c2c', border: 'none', borderRadius: '8px', fontWeight: 700, cursor: 'pointer' }}
              >
                Reload
              </button>
              <a
                href="/"
                style={{ padding: '10px 18px', background: 'transparent', color: '#ffffff', border: '1px solid #2c4c6a', borderRadius: '8px', fontWeight: 700, textDecoration: 'none' }}
              >
                Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
